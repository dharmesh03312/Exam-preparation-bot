import React, { useEffect, useState } from "react";
import summaryService from "../../services/summaryService";
import pdfService from "../../services/pdfService";
import { toast } from "react-toastify";
import { FileText, Sparkles, Loader2 } from "lucide-react";

export default function SummaryGenerator() {
  const [pdfs, setPdfs] = useState([]);
  const [selectedPdf, setSelectedPdf] = useState("");
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    pdfService.list().then((res) => setPdfs(res.results || res));
  }, []);

  const generate = async () => {
    if (!selectedPdf) return;
    setLoading(true);
    try {
      const res = await summaryService.generate(Number(selectedPdf));
      setSummary(res);
    } catch (e) {
      toast.error("Failed to summarize");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 space-y-6">
      {/* PDF Selector */}
      <div className="bg-white rounded-2xl shadow p-6 border">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-600" /> Choose a PDF
        </h2>
        <div className="flex gap-3">
          <select
            value={selectedPdf}
            onChange={(e) => setSelectedPdf(e.target.value)}
            className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select PDF</option>
            {pdfs.map((p) => (
              <option key={p.id} value={p.id}>
                {p.original_filename}
              </option>
            ))}
          </select>
          <button
            onClick={generate}
            disabled={!selectedPdf || loading}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Summarizing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> Generate
              </>
            )}
          </button>
        </div>
      </div>

      {/* Summary Card */}
      {summary && (
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-6 border">
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" /> Summary
          </h3>
          <p className="whitespace-pre-wrap text-gray-800 leading-relaxed">
            {summary.summary}
          </p>
          <div className="mt-4 text-sm text-gray-600 border-t pt-3 flex flex-wrap gap-4">
            <span>Original length: <b>{summary.original_length}</b></span>
            <span>Summary length: <b>{summary.summary_length}</b></span>
            <span>Ratio: <b>{summary.compression_ratio}</b></span>
          </div>
        </div>
      )}
    </div>
  );
}
