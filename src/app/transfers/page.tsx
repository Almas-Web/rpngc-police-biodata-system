"use client";

import React, { useState } from "react";
import { Plus, Search, Check, X, Eye } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TransferRecord } from "@/types";
import { toast } from "sonner";

export default function TransfersPage() {
  const { transfers, addTransfer, updateTransferStatus, personnel } = useApp();
  const [tab, setTab] = useState<"All" | "Pending" | "Approved" | "Rejected">("All");
  const [search, setSearch] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [detailModal, setDetailModal] = useState<TransferRecord | null>(null);

  const [selectedPersonId, setSelectedPersonId] = useState("");
  const [personnelName, setPersonnelName] = useState("");
  const [policeId, setPoliceId] = useState("");
  const [previousDepartment, setPreviousDepartment] = useState("");
  const [previousPosting, setPreviousPosting] = useState("");
  const [newDepartment, setNewDepartment] = useState("");
  const [newPosting, setNewPosting] = useState("");
  const [transferDate, setTransferDate] = useState("");
  const [reason, setReason] = useState("");

  const onSelectPerson = (id: string) => {
    setSelectedPersonId(id);
    const found = personnel.find((p) => p.id === id);
    if (found) {
      setPersonnelName(found.fullName);
      setPoliceId(found.policeId);
      setPreviousDepartment(found.department);
      setPreviousPosting(found.currentPosting);
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personnelName.trim() || !newPosting.trim()) {
      toast.error("Personnel name and new posting are required.");
      return;
    }
    addTransfer({
      personnelId: selectedPersonId || `p-custom-${Date.now()}`,
      personnelName,
      policeId: policeId || "N/A",
      previousDepartment: previousDepartment || "N/A",
      previousPosting: previousPosting || "N/A",
      newDepartment: newDepartment || previousDepartment || "General",
      newPosting,
      transferDate: transferDate || new Date().toISOString().slice(0, 10),
      reason: reason || "Administrative posting",
      status: "Pending",
      approvedBy: "Pending Command Review",
    });
    setCreateOpen(false);
    setSelectedPersonId("");
    setPersonnelName("");
    setPoliceId("");
    setPreviousDepartment("");
    setPreviousPosting("");
    setNewDepartment("");
    setNewPosting("");
    setTransferDate("");
    setReason("");
    toast.success("Transfer request created");
  };

  const filtered = transfers.filter((t) => {
    const matchesTab = tab === "All" || t.status === tab;
    const matchesSearch =
      t.personnelName.toLowerCase().includes(search.toLowerCase()) ||
      t.policeId.toLowerCase().includes(search.toLowerCase()) ||
      t.newPosting.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Transfers & Postings</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Manage personnel transfers, posting orders & approval statuses</p>
        </div>
        <button onClick={() => setCreateOpen(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-xs font-semibold text-white">
          <Plus className="w-4 h-4" /> Create Transfer
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 overflow-x-auto">
          {(["All", "Pending", "Approved", "Rejected"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                tab === t ? "bg-[#1D4ED8] text-white" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search transfer..." className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg" />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500">No transfer records in this view.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-600">
                <th className="py-3 px-4">Personnel</th>
                <th className="py-3 px-4">From</th>
                <th className="py-3 px-4">To</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((tr) => (
                <tr key={tr.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-900">{tr.personnelName}</p>
                    <p className="font-mono text-[11px] text-[#1D4ED8]">{tr.policeId}</p>
                  </td>
                  <td className="py-3 px-4 text-slate-600">{tr.previousPosting} ({tr.previousDepartment})</td>
                  <td className="py-3 px-4 font-semibold text-slate-800">{tr.newPosting} ({tr.newDepartment})</td>
                  <td className="py-3 px-4 text-slate-600">{tr.transferDate}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        tr.status === "Approved"
                          ? "bg-emerald-50 text-[#059669]"
                          : tr.status === "Pending"
                          ? "bg-amber-50 text-[#D97706]"
                          : "bg-red-50 text-[#DC2626]"
                      }`}
                    >
                      {tr.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap space-x-1">
                    <button onClick={() => setDetailModal(tr)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600" title="Details">
                      <Eye className="w-4 h-4 inline" />
                    </button>
                    {tr.status === "Pending" && (
                      <>
                        <button
                          onClick={() => {
                            updateTransferStatus(tr.id, "Approved", "Command Authority");
                            toast.success("Transfer approved");
                          }}
                          className="p-1.5 rounded-lg hover:bg-emerald-50 text-[#059669]"
                          title="Approve"
                        >
                          <Check className="w-4 h-4 inline" />
                        </button>
                        <button
                          onClick={() => {
                            updateTransferStatus(tr.id, "Rejected", "Command Authority");
                            toast.info("Transfer rejected");
                          }}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-[#DC2626]"
                          title="Reject"
                        >
                          <X className="w-4 h-4 inline" />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Create Transfer Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <form onSubmit={handleCreate} className="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-6 space-y-3 max-h-[90vh] overflow-y-auto">
            <h2 className="text-base font-bold text-slate-900">Create Transfer Order</h2>
            {personnel.length > 0 && (
              <div>
                <label className="block text-xs font-semibold mb-1">Select Existing Personnel (Optional)</label>
                <select value={selectedPersonId} onChange={(e) => onSelectPerson(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                  <option value="">-- Choose from saved personnel --</option>
                  {personnel.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.fullName} ({p.policeId})
                    </option>
                  ))}
                </select>
              </div>
            )}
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
                <label className="block text-xs font-semibold mb-1">Previous Department</label>
                <input value={previousDepartment} onChange={(e) => setPreviousDepartment(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Previous Posting</label>
                <input value={previousPosting} onChange={(e) => setPreviousPosting(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">New Department</label>
                <input value={newDepartment} onChange={(e) => setNewDepartment(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">New Posting *</label>
                <input value={newPosting} onChange={(e) => setNewPosting(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Transfer Date</label>
              <input type="date" value={transferDate} onChange={(e) => setTransferDate(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Reason</label>
              <textarea rows={2} value={reason} onChange={(e) => setReason(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold">Submit Transfer</button>
            </div>
          </form>
        </div>
      )}

      {/* Transfer Details Modal */}
      {detailModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <div className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 space-y-3 text-xs">
            <h2 className="text-base font-bold text-slate-900">Transfer Order Details</h2>
            <p><strong>Personnel:</strong> {detailModal.personnelName} ({detailModal.policeId})</p>
            <p><strong>Previous Posting:</strong> {detailModal.previousPosting} — {detailModal.previousDepartment}</p>
            <p><strong>New Posting:</strong> {detailModal.newPosting} — {detailModal.newDepartment}</p>
            <p><strong>Transfer Date:</strong> {detailModal.transferDate}</p>
            <p><strong>Status:</strong> {detailModal.status} ({detailModal.approvedBy})</p>
            <p><strong>Reason:</strong> {detailModal.reason}</p>
            <div className="flex justify-end pt-3">
              <button onClick={() => setDetailModal(null)} className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white font-semibold">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}