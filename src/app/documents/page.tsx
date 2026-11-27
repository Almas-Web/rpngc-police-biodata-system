"use client";

import React, { useState } from "react";
import { Upload, Search, Eye, Download, Trash2, FileText } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { DocumentCategory, PersonnelDocument } from "@/types";
import { toast } from "sonner";

const CATEGORIES: DocumentCategory[] = [
  "Identity Documents",
  "Appointment Letters",
  "Service Certificates",
  "Training Certificates",
  "Promotion Letters",
  "Transfer Orders",
  "Other Documents",
];

export default function DocumentsPage() {
  const { documents, addDocument, deleteDocument } = useApp();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<PersonnelDocument | null>(null);

  const [docName, setDocName] = useState("");
  const [personnelName, setPersonnelName] = useState("");
  const [policeId, setPoliceId] = useState("");
  const [docType, setDocType] = useState<DocumentCategory>("Appointment Letters");
  const [fileType, setFileType] = useState<PersonnelDocument["fileType"]>("PDF");
  const [summary, setSummary] = useState("");

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim() || !personnelName.trim()) {
      toast.error("Document name and personnel name are required.");
      return;
    }
    addDocument({
      name: docName,
      personnelId: `doc-p-${Date.now()}`,
      personnelName,
      policeId: policeId || "N/A",
      type: docType,
      uploadDate: new Date().toISOString().slice(0, 10),
      fileType,
      fileSize: "1.1 MB",
      summary: summary || "Uploaded administrative document record.",
    });
    setUploadOpen(false);
    setDocName("");
    setPersonnelName("");
    setPoliceId("");
    setSummary("");
    toast.success("Document metadata saved");
  };

  const handleDownload = (doc: PersonnelDocument) => {
    const blob = new Blob(
      [`RPNGC BioData Document Record\nTitle: ${doc.name}\nPersonnel: ${doc.personnelName} (${doc.policeId})\nCategory: ${doc.type}\nDate: ${doc.uploadDate}\nSummary: ${doc.summary}`],
      { type: "text/plain;charset=utf-8" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${doc.name}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${doc.name}`);
  };

  const filtered = documents.filter(
    (d) =>
      (typeFilter === "All" || d.type === typeFilter) &&
      (d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.personnelName.toLowerCase().includes(search.toLowerCase()) ||
        d.policeId.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Documents Management</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Appointment letters, service certificates, transfer orders & personnel files</p>
        </div>
        <button onClick={() => setUploadOpen(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-xs font-semibold text-white">
          <Upload className="w-4 h-4" /> Upload Document
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search document name, personnel, or Police ID..." className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg" />
        </div>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
          <option value="All">All Document Types</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500">No documents uploaded yet.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-600">
                <th className="py-3 px-4">Document Name</th>
                <th className="py-3 px-4">Personnel</th>
                <th className="py-3 px-4">Document Type</th>
                <th className="py-3 px-4">Upload Date</th>
                <th className="py-3 px-4">Format</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                    {doc.name}
                  </td>
                  <td className="py-3 px-4">{doc.personnelName} <span className="font-mono text-slate-500">({doc.policeId})</span></td>
                  <td className="py-3 px-4 text-slate-600">{doc.type}</td>
                  <td className="py-3 px-4 text-slate-600">{doc.uploadDate}</td>
                  <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-slate-100 font-mono text-[11px]">{doc.fileType}</span></td>
                  <td className="py-3 px-4 text-right whitespace-nowrap space-x-1">
                    <button onClick={() => setPreviewDoc(doc)} className="p-1.5 rounded-lg hover:bg-blue-50 text-[#1D4ED8]" title="Preview"><Eye className="w-4 h-4 inline" /></button>
                    <button onClick={() => handleDownload(doc)} className="p-1.5 rounded-lg hover:bg-emerald-50 text-[#059669]" title="Download"><Download className="w-4 h-4 inline" /></button>
                    <button onClick={() => { deleteDocument(doc.id); toast.success("Document deleted"); }} className="p-1.5 rounded-lg hover:bg-red-50 text-[#DC2626]" title="Delete"><Trash2 className="w-4 h-4 inline" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Upload Modal */}
      {uploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <form onSubmit={handleUpload} className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900">Upload Document Record</h2>
            <div>
              <label className="block text-xs font-semibold mb-1">Document Title / File Name *</label>
              <input value={docName} onChange={(e) => setDocName(e.target.value)} placeholder="e.g. Service_Certificate.pdf" className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Personnel Name *</label>
                <input value={personnelName} onChange={(e) => setPersonnelName(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Police ID</label>
                <input value={policeId} onChange={(e) => setPoliceId(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Document Category</label>
                <select value={docType} onChange={(e) => setDocType(e.target.value as DocumentCategory)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                  {CATEGORIES.map((c) => (<option key={c} value={c}>{c}</option>))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">File Format</label>
                <select value={fileType} onChange={(e) => setFileType(e.target.value as PersonnelDocument["fileType"])} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                  <option value="PDF">PDF</option>
                  <option value="DOCX">DOCX</option>
                  <option value="JPG">JPG</option>
                  <option value="PNG">PNG</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Document Summary</label>
              <textarea rows={2} value={summary} onChange={(e) => setSummary(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setUploadOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold">Save Document</button>
            </div>
          </form>
        </div>
      )}

      {/* Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <div className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 space-y-3 text-xs">
            <h2 className="text-base font-bold text-slate-900">Document Preview</h2>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <p><strong>File:</strong> {previewDoc.name} ({previewDoc.fileType})</p>
              <p><strong>Personnel:</strong> {previewDoc.personnelName} ({previewDoc.policeId})</p>
              <p><strong>Category:</strong> {previewDoc.type}</p>
              <p><strong>Uploaded:</strong> {previewDoc.uploadDate}</p>
              <p className="pt-2 text-slate-600">{previewDoc.summary}</p>
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => handleDownload(previewDoc)} className="px-4 py-2 rounded-lg bg-[#059669] text-white font-semibold">Download</button>
              <button onClick={() => setPreviewDoc(null)} className="px-4 py-2 rounded-lg border border-slate-300 font-semibold">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}