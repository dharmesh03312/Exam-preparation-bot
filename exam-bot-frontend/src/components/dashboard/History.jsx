import React, { useEffect, useState } from "react";
import qaService from "../../services/qaService";
import summaryService from "../../services/summaryService";
import { MessageSquare, FileText } from "lucide-react";

export default function History() {
  const [qa, setQa] = useState([]);
  const [sums, setSums] = useState([]);

  useEffect(() => {
    qaService.history().then((res) => setQa(res.results || res));
    summaryService.list().then((res) => setSums(res.results || res));
  }, []);

  return (
    <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto mt-10">
      {/* Q&A Section */}
      <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b bg-gray-50">
          <MessageSquare className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-800">Q&A Sessions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-600 text-xs uppercase">
              <tr>
                <th className="p-3 text-left">Question</th>
                <th className="p-3 text-left">Answer</th>
                <th className="p-3 text-center">Confidence</th>
                <th className="p-3 text-left">When</th>
              </tr>
            </thead>
            <tbody>
              {qa.map((x, i) => (
                <tr
                  key={x.id}
                  className={`${
                    i % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-blue-50 transition`}
                >
                  <td className="p-3">{x.question.slice(0, 80)}...</td>
                  <td className="p-3">{x.answer.slice(0, 80)}...</td>
                  <td className="p-3 text-center font-medium text-blue-700">
                    {(x.confidence * 100).toFixed(1)}%
                  </td>
                  <td className="p-3 text-gray-600">
                    {new Date(x.timestamp).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summaries Section */}
      <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b bg-gray-50">
          <FileText className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold text-gray-800">Summaries</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-600 text-xs uppercase">
              <tr>
                <th className="p-3 text-left">Model</th>
                <th className="p-3 text-left">Length</th>
                <th className="p-3 text-left">When</th>
              </tr>
            </thead>
            <tbody>
              {sums.map((s, i) => (
                <tr
                  key={s.id}
                  className={`${
                    i % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-purple-50 transition`}
                >
                  <td className="p-3">{s.model_name}</td>
                  <td className="p-3">{s.summary_length}</td>
                  <td className="p-3 text-gray-600">
                    {new Date(s.generated_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
