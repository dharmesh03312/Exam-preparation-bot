import time
import math
import faiss
import numpy as np
import torch

from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
from sentence_transformers import SentenceTransformer

# ---------------- CONFIG ----------------
_SUMMARY_MODEL_NAME = "sshleifer/distilbart-cnn-12-6"
_EMBED_MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"

_MAX_CHUNK_WORDS = 400
_TOP_K = 5
_MAX_NEW_TOKENS = 150

# ---------------- GLOBAL OBJECTS ----------------
_TOKENIZER = None
_SUMMARY_MODEL = None
_EMBED_MODEL = None


# ---------------- LOAD MODELS ----------------
def get_summarization_model():
    global _TOKENIZER, _SUMMARY_MODEL

    if _TOKENIZER is None or _SUMMARY_MODEL is None:
        _TOKENIZER = AutoTokenizer.from_pretrained(_SUMMARY_MODEL_NAME)
        _SUMMARY_MODEL = AutoModelForSeq2SeqLM.from_pretrained(_SUMMARY_MODEL_NAME)

    return _TOKENIZER, _SUMMARY_MODEL


def get_embedding_model():
    global _EMBED_MODEL
    if _EMBED_MODEL is None:
        _EMBED_MODEL = SentenceTransformer(_EMBED_MODEL_NAME)
    return _EMBED_MODEL


# ---------------- TEXT CHUNKING ----------------
def chunk_text(text, max_words):
    words = text.split()
    chunks = []
    total = math.ceil(len(words) / max_words)

    for i in range(total):
        chunk = words[i * max_words:(i + 1) * max_words]
        chunks.append(" ".join(chunk))

    return chunks


# ---------------- VECTOR DB ----------------
def build_vector_db(chunks):
    embed_model = get_embedding_model()
    embeddings = embed_model.encode(chunks, convert_to_numpy=True)

    dim = embeddings.shape[1]
    index = faiss.IndexFlatL2(dim)
    index.add(embeddings)

    return index, chunks


# ---------------- RETRIEVAL ----------------
def retrieve_relevant_chunks(query, index, chunks, top_k):
    embed_model = get_embedding_model()
    q_embedding = embed_model.encode([query], convert_to_numpy=True)

    _, indices = index.search(q_embedding, top_k)
    return [chunks[i] for i in indices[0]]


# ---------------- RAG SUMMARIZATION ----------------
def run_summarization(text: str):
    start_time = time.time()

    tokenizer, model = get_summarization_model()

    # 1. Chunk document
    chunks = chunk_text(text, _MAX_CHUNK_WORDS)

    # 2. Build vector DB
    index, stored_chunks = build_vector_db(chunks)

    # 3. Retrieve important chunks
    query = "Summarize the main ideas of this document"
    relevant_chunks = retrieve_relevant_chunks(
        query, index, stored_chunks, _TOP_K
    )

    # 4. Generate summaries
    summaries = []

    for chunk in relevant_chunks:
        inputs = tokenizer(
            chunk,
            return_tensors="pt",
            truncation=True,
            max_length=1024
        )

        with torch.no_grad():
            summary_ids = model.generate(
                **inputs,
                max_new_tokens=_MAX_NEW_TOKENS,
                do_sample=False
            )

        summary = tokenizer.decode(
            summary_ids[0],
            skip_special_tokens=True
        )

        summaries.append(summary)

    final_summary = " ".join(summaries)
    duration_ms = int((time.time() - start_time) * 1000)

    return {
        "summary_text": final_summary,
        "model_name": _SUMMARY_MODEL_NAME,
        "embedding_model": _EMBED_MODEL_NAME,
        "response_time_ms": duration_ms
    }