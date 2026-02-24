import React, { useEffect, useState, useRef } from "react";
import qaService from "../../services/qaService";
import pdfService from "../../services/pdfService";
import { toast } from "react-toastify";
import { Bot, Send } from "lucide-react";

export default function QnAInterface() {
  const [pdfs, setPdfs] = useState([]);
  const [selectedPdf, setSelectedPdf] = useState("");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    pdfService.list().then((res) => setPdfs(res.results || res));
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    if (!selectedPdf || !question.trim()) return;
    setLoading(true);
    try {
      const res = await qaService.ask(Number(selectedPdf), question);
      setMessages((m) => [
        ...m,
        { type: "q", text: question },
        {
          type: "a",
          text: res.answer,
          confidence: res.confidence,
          id: res.session_id,
        },
      ]);
      setQuestion("");
    } catch (e) {
      toast.error("Failed to get answer");
    } finally {
      setLoading(false);
    }
  };

  const feedback = async (id, is_helpful) => {
    await qaService.feedback(id, is_helpful);
    toast.success("Thanks for the feedback");
  };

  return (
    <div
      className="h-screen flex flex-col bg-gray-50 overflow-hidden"
      style={{
        position: "sticky",
        bottom: "16px",
        zIndex: 10,
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 p-6 border-b bg-white shadow-sm">
        <Bot className="w-6 h-6 text-blue-600" />
        <h1 className="text-lg font-semibold">PDF Q&A Assistant</h1>
      </div>

      {/* Chat Section */}
      <div className="flex-1 overflow-y-auto p-1 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-20">
            <Bot className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h2 className="text-lg font-medium">Ready to help!</h2>
            <p className="text-sm">
              Select a PDF and ask me anything about it.
            </p>
          </div>
        )}

        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`max-w-xl p-3 rounded-lg ${
              m.type === "q"
                ? "bg-blue-600 text-white self-end ml-auto"
                : "bg-gray-200 text-gray-900"
            }`}
          >
            <div className="text-sm font-medium mb-1">
              {m.type === "q" ? "You" : "Answer"}
            </div>
            <div>{m.text}</div>
            {m.type === "a" && (
              <div className="flex items-center gap-2 text-xs mt-2">
                <span className="italic">
                  Confidence: {(m.confidence * 100).toFixed(1)}%
                </span>
                <button
                  onClick={() => feedback(m.id, true)}
                  className="px-2 py-0.5 border rounded hover:bg-gray-100"
                >
                  Helpful
                </button>
                <button
                  onClick={() => feedback(m.id, false)}
                  className="px-2 py-0.5 border rounded hover:bg-gray-100"
                >
                  Not Helpful
                </button>
              </div>
            )}
          </div>
        ))}
        <div ref={chatEndRef}></div>
        {loading && <p className="text-sm text-gray-500">Thinking...</p>}
      </div>

      {/* Input Section */}
      <div className="p-4 border-t bg-white flex gap-2">
        <select
          value={selectedPdf}
          onChange={(e) => setSelectedPdf(e.target.value)}
          className="border p-2 rounded w-1/4"
        >
          <option value="">Choose a PDF...</option>
          {pdfs.map((p) => (
            <option key={p.id} value={p.id}>
              {p.original_filename}
            </option>
          ))}
        </select>
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question..."
          className="flex-1 border p-2 rounded"
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button
          onClick={send}
          className="px-4 py-2 bg-blue-600 text-white rounded flex items-center gap-1 hover:bg-blue-700"
        >
          <Send className="w-4 h-4" />
          Send
        </button>
      </div>
    </div>
  );
}
