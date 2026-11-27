"use client";

import React, { useState } from "react";
import { ShieldAlert, Plus, Search } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { DisciplinaryRecord } from "@/types";
import { toast } from "sonner";

export default function DisciplinaryRecordsPage() {
  const { disciplinary, addDisciplinary, updateDisciplinary } = useApp();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const [personnelName, setPersonnelName] = useState("");
  const [policeId, setPoliceId] = useState("");
  const [category, setCategory] = useState<DisciplinaryRecord["category"]>("Administrative Inquiry");
  const [incidentDate, setIncidentDate] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<DisciplinaryRecord["status"]>("Under Investigation");
  const [resolution, setResolution] = useState("");
  const [remarks, setRemarks] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personnelName.trim() || !description.trim()) {
      toast.error("Personnel name and description are required.");
      return;
    }
    addDisciplinary({
      personnelId: `dr-p-${Date.now()}`,
      personnelName,
      policeId: policeId || "N/A",
      category,
      incidentDate: incidentDate || new Date().toISOString().slice(0, 10),
      description,
      status,
      resolution: resolution || "Pending review",
      remarks,
    });
    setModalOpen(false);
    setPersonnelName("");
    setPoliceId("");
    setDescription("");
    setResolution("");
    setRemarks("");
    toast.success("Disciplinary record logged");
  };

  const filtered = disciplinary.filter(
    (d) =>
      d.personnelName.toLowerCase().includes(search.toLowerCase()) ||
      d.policeId.toLowerCase().includes(search.toLowerCase()) ||
      d.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Restricted Access Notice */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
        <div className="text-xs">
          <p className="font-bold text-[#DC2626] uppercase tracking-wide">Restricted Administrative Module — Authorized Personnel Only</p>
          <p className="text-slate-700 mt-0.5">
            Access to Internal Affairs & Disciplinary Records is logged for audit compliance. Do not upload sensitive real-world personal records in this frontend preview.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Disciplinary Records</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Internal standards inquiries, resolutions & administrative statuses</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-red-700 text-xs font-semibold text-white">
          <Plus className="w-4 h-4" /> Log Record
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, Police ID, or category..." className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg" />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500">No disciplinary records logged.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-600">
                <th className="py-3 px-4">Personnel</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Incident Date</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Resolution</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((dr) => (
                <tr key={dr.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-900">{dr.personnelName}</p>
                    <p className="font-mono text-[11px] text-slate-500">{dr.policeId}</p>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-700">{dr.category}</td>
                  <td className="py-3 px-4 text-slate-600">{dr.incidentDate}</td>
                  <td className="py-3 px-4 text-slate-600 max-w-xs">{dr.description}</td>
                  <td className="py-3 px-4 text-slate-600 max-w-xs">{dr.resolution}</td>
                  <td className="py-3 px-4">
                    <select
                      value={dr.status}
                      onChange={(e) => {
                        updateDisciplinary(dr.id, { status: e.target.value as DisciplinaryRecord["status"] });
                        toast.success("Status updated");
                      }}
                      className="px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                    >
                      <option value="Under Investigation">Under Investigation</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Cleared">Cleared</option>
                      <option value="Sanctioned">Sanctioned</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <form onSubmit={handleSave} className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900">Log Disciplinary Record</h2>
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
                <label className="block text-xs font-semibold mb-1">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value as DisciplinaryRecord["category"])} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                  <option value="Code of Conduct">Code of Conduct</option>
                  <option value="Dereliction of Duty">Dereliction of Duty</option>
                  <option value="Procedural Breach">Procedural Breach</option>
                  <option value="Administrative Inquiry">Administrative Inquiry</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Incident Date</label>
                <input type="date" value={incidentDate} onChange={(e) => setIncidentDate(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Description *</label>
              <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as DisciplinaryRecord["status"])} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                <option value="Under Investigation">Under Investigation</option>
                <option value="Resolved">Resolved</option>
                <option value="Cleared">Cleared</option>
                <option value="Sanctioned">Sanctioned</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Resolution & Remarks</label>
              <input value={resolution} onChange={(e) => setResolution(e.target.value)} placeholder="Resolution details" className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg mb-2" />
              <input value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder="Additional remarks" className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#DC2626] text-white text-xs font-semibold">Save Record</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}