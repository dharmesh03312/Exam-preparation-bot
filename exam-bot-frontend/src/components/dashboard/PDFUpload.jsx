import React, { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { toast } from 'react-toastify';
import { Upload, FileText, Trash2, Loader2 } from 'lucide-react';
import pdfService from '../../services/pdfService';

export default function PDFUpload() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    multiple: false,
    onDropAccepted: async (accepted) => {
      if (!accepted.length) return;
      setLoading(true);
      try {
        const res = await pdfService.upload(accepted[0]);
        toast.success('Uploaded and processed');
        setFiles([res, ...files]);
      } catch (e) {
        toast.error('Upload failed');
      } finally {
        setLoading(false);
      }
    }
  });

  const load = async () => {
    const res = await pdfService.list();
    setFiles(res.results || res);
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    await pdfService.remove(id);
    setFiles(files.filter(f => f.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 space-y-6">
      {/* Upload Box */}
      <div
        {...getRootProps({
          className:
            'border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 cursor-pointer hover:shadow-lg transition',
        })}
      >
        <input {...getInputProps()} />
        <Upload className="w-10 h-10 text-gray-500 mb-3" />
        {isDragActive ? (
          <p className="text-gray-700 font-medium">Drop the PDF here...</p>
        ) : (
          <p className="text-gray-600">Drag & drop a PDF here, or <span className="text-blue-600 font-semibold">click to browse</span></p>
        )}
      </div>

      {loading && (
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Processing...</span>
        </div>
      )}

      {/* PDF List */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Your PDFs</h3>
        {files.length === 0 ? (
          <p className="text-gray-500 text-sm">No PDFs uploaded yet</p>
        ) : (
          <ul className="space-y-3">
            {files.map((f) => (
              <li
                key={f.id}
                className="p-4 bg-white rounded-xl shadow-sm border flex items-center justify-between hover:shadow-md transition"
              >
                <div className="flex items-center space-x-3">
                  <FileText className="w-8 h-8 text-blue-500" />
                  <div>
                    <div className="font-medium text-gray-800">{f.original_filename}</div>
                    <div className="text-sm text-gray-500">
                      Pages: {f.page_count} •{" "}
                      <span className={f.processed ? "text-green-600 font-medium" : "text-orange-500"}>
                        {f.processed ? "Processed" : "Pending"}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => remove(f.id)}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
