"use client";

import React, { useState } from "react";
import { Plus, Search, Edit } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PromotionRecord, ApprovalStatus } from "@/types";
import { toast } from "sonner";

export default function PromotionsPage() {
  const { promotions, addPromotion, updatePromotion, personnel } = useApp();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PromotionRecord | null>(null);

  const [personnelName, setPersonnelName] = useState("");
  const [policeId, setPoliceId] = useState("");
  const [previousRank, setPreviousRank] = useState("");
  const [newRank, setNewRank] = useState("");
  const [previousRankDate, setPreviousRankDate] = useState("");
  const [promotionDate, setPromotionDate] = useState("");
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState<ApprovalStatus>("Pending");
  const [remarks, setRemarks] = useState("");

  const openCreate = () => {
    setEditing(null);
    setPersonnelName("");
    setPoliceId("");
    setPreviousRank("");
    setNewRank("");
    setPreviousRankDate("");
    setPromotionDate("");
    setReason("");
    setStatus("Pending");
    setRemarks("");
    setModalOpen(true);
  };

  const openEdit = (pr: PromotionRecord) => {
    setEditing(pr);
    setPersonnelName(pr.personnelName);
    setPoliceId(pr.policeId);
    setPreviousRank(pr.previousRank);
    setNewRank(pr.newRank);
    setPreviousRankDate(pr.previousRankDate);
    setPromotionDate(pr.promotionDate);
    setReason(pr.reason);
    setStatus(pr.status);
    setRemarks(pr.remarks);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personnelName.trim() || !newRank.trim()) {
      toast.error("Personnel name and new rank are required.");
      return;
    }
    const payload = {
      personnelId: editing?.personnelId || personnel.find((p) => p.fullName === personnelName)?.id || `pr-p-${Date.now()}`,
      personnelName,
      policeId: policeId || "N/A",
      previousRank: previousRank || "N/A",
      newRank,
      previousRankDate: previousRankDate || "",
      promotionDate: promotionDate || new Date().toISOString().slice(0, 10),
      reason: reason || "Merit & seniority",
      status,
      remarks,
    };

    if (editing) {
      updatePromotion(editing.id, payload);
      toast.success("Promotion updated");
    } else {
      addPromotion(payload);
      toast.success("Promotion recorded");
    }
    setModalOpen(false);
  };

  const filtered = promotions.filter(
    (p) =>
      (statusFilter === "All" || p.status === statusFilter) &&
      (p.personnelName.toLowerCase().includes(search.toLowerCase()) ||
        p.policeId.toLowerCase().includes(search.toLowerCase()) ||
        p.newRank.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Promotions Management</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Track rank advancements, promotion history & board approvals</p>
        </div>
        <button onClick={openCreate} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-xs font-semibold text-white">
          <Plus className="w-4 h-4" /> Record Promotion
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, Police ID, or rank..." className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500">No promotion records yet. Click “Record Promotion” to add one.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-600">
                <th className="py-3 px-4">Personnel</th>
                <th className="py-3 px-4">Previous Rank</th>
                <th className="py-3 px-4">New Rank</th>
                <th className="py-3 px-4">Promotion Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((pr) => (
                <tr key={pr.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-900">{pr.personnelName}</p>
                    <p className="font-mono text-[11px] text-[#1D4ED8]">{pr.policeId}</p>
                  </td>
                  <td className="py-3 px-4 text-slate-600">{pr.previousRank}</td>
                  <td className="py-3 px-4 font-bold text-[#1D4ED8]">{pr.newRank}</td>
                  <td className="py-3 px-4 text-slate-600">{pr.promotionDate}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        pr.status === "Approved"
                          ? "bg-emerald-50 text-[#059669]"
                          : pr.status === "Pending"
                          ? "bg-amber-50 text-[#D97706]"
                          : "bg-red-50 text-[#DC2626]"
                      }`}
                    >
                      {pr.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button onClick={() => openEdit(pr)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600">
                      <Edit className="w-4 h-4 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <form onSubmit={handleSave} className="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-6 space-y-3 max-h-[90vh] overflow-y-auto">
            <h2 className="text-base font-bold text-slate-900">{editing ? "Edit Promotion" : "Record Promotion"}</h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Personnel Name *</label>
                <input value={personnelName} onChange={(e) => setPersonnelName(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Police ID</label>
                <input value={policeId} onChange={(e) => setPoliceId(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Previous Rank</label>
                <input value={previousRank} onChange={(e) => setPreviousRank(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">New Rank *</label>
                <input value={newRank} onChange={(e) => setNewRank(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Previous Rank Date</label>
                <input type="date" value={previousRankDate} onChange={(e) => setPreviousRankDate(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Promotion Date</label>
                <input type="date" value={promotionDate} onChange={(e) => setPromotionDate(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Approval Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as ApprovalStatus)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Reason</label>
              <input value={reason} onChange={(e) => setReason(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Remarks</label>
              <textarea rows={2} value={remarks} onChange={(e) => setRemarks(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}