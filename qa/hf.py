import time
import math
import faiss
import numpy as np
from transformers import pipeline
from sentence_transformers import SentenceTransformer

# ---------------- CONFIG ----------------
_QA_MODEL_NAME = "distilbert/distilbert-base-cased-distilled-squad"
_EMBED_MODEL_NAME = "all-MiniLM-L6-v2"
_MAX_TOKENS = 450
_TOP_K = 3
_MIN_SCORE = 0.3

# ---------------- GLOBAL OBJECTS ----------------
_QA_PIPELINE = None
_EMBED_MODEL = None


# ---------------- LOAD MODELS ----------------
def get_qa_pipeline():
    global _QA_PIPELINE
    if _QA_PIPELINE is None:
        _QA_PIPELINE = pipeline(
            "question-answering",
            model=_QA_MODEL_NAME
        )
    return _QA_PIPELINE


def get_embedding_model():
    global _EMBED_MODEL
    if _EMBED_MODEL is None:
        _EMBED_MODEL = SentenceTransformer(_EMBED_MODEL_NAME)
    return _EMBED_MODEL


# ---------------- TEXT CHUNKING ----------------
def chunk_text(text, max_words):
    words = text.split()
    chunks = []
    num_chunks = math.ceil(len(words) / max_words)

    for i in range(num_chunks):
        chunk = words[i * max_words:(i + 1) * max_words]
        chunks.append(" ".join(chunk))

    return chunks


# ---------------- VECTOR DB BUILD ----------------
def build_vector_db(chunks):
    embed_model = get_embedding_model()
    embeddings = embed_model.encode(chunks)

    dim = embeddings.shape[1]
    index = faiss.IndexFlatL2(dim)
    index.add(np.array(embeddings))

    return index, chunks


# ---------------- RETRIEVAL ----------------
def retrieve_relevant_chunks(question, index, chunks, top_k):
    embed_model = get_embedding_model()
    q_embedding = embed_model.encode([question])

    _, indices = index.search(np.array(q_embedding), top_k)
    return [chunks[i] for i in indices[0]]


# ---------------- RAG QA PIPELINE ----------------
def run_rag_qa(question: str, context: str):
    start_time = time.time()

    qa = get_qa_pipeline()

    # 1. Chunk document
    chunks = chunk_text(context, _MAX_TOKENS)

    # 2. Build Vector DB
    index, stored_chunks = build_vector_db(chunks)

    # 3. Retrieve relevant chunks
    relevant_chunks = retrieve_relevant_chunks(
        question, index, stored_chunks, _TOP_K
    )

    best_answer = ""
    best_score = 0.0

    for chunk in relevant_chunks:
        result = qa(
            question=question,
            context=chunk,
            handle_impossible_answer=True
        )

        score = float(result.get("score", 0.0))
        answer = result.get("answer", "").strip()

        if score > best_score and answer:
            best_score = score
            best_answer = answer

    if best_score < _MIN_SCORE:
        best_answer = "No suitable answer found in the provided context."

    response_time_ms = int((time.time() - start_time) * 1000)

    return {
        "answer": best_answer,
        "score": best_score,
        "model_name": _QA_MODEL_NAME,        # ✅ FIXED
        "embedding_model": _EMBED_MODEL_NAME,
        "response_time_ms": response_time_ms
    }