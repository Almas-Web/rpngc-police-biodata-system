"use client";

import React, { useState } from "react";
import { Plus, Search, Medal, Trash2, Edit } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AwardRecord } from "@/types";
import { toast } from "sonner";

export default function AwardsPage() {
  const { awards, addAward, updateAward, deleteAward, personnel } = useApp();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AwardRecord | null>(null);

  const [personnelName, setPersonnelName] = useState("");
  const [policeId, setPoliceId] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<AwardRecord["category"]>("Distinguished Service");
  const [awardDate, setAwardDate] = useState("");
  const [issuingAuthority, setIssuingAuthority] = useState("");
  const [description, setDescription] = useState("");

  const openCreate = () => {
    setEditing(null);
    setPersonnelName("");
    setPoliceId("");
    setTitle("");
    setCategory("Distinguished Service");
    setAwardDate("");
    setIssuingAuthority("");
    setDescription("");
    setModalOpen(true);
  };

  const openEdit = (a: AwardRecord) => {
    setEditing(a);
    setPersonnelName(a.personnelName);
    setPoliceId(a.policeId);
    setTitle(a.title);
    setCategory(a.category);
    setAwardDate(a.awardDate);
    setIssuingAuthority(a.issuingAuthority);
    setDescription(a.description);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personnelName.trim() || !title.trim()) {
      toast.error("Personnel name and award title are required.");
      return;
    }
    const payload = {
      personnelId: editing?.personnelId || personnel.find((p) => p.fullName === personnelName)?.id || `aw-p-${Date.now()}`,
      personnelName,
      policeId: policeId || "N/A",
      title,
      category,
      awardDate: awardDate || new Date().toISOString().slice(0, 10),
      issuingAuthority: issuingAuthority || "Office of the Commissioner",
      description,
    };
    if (editing) {
      updateAward(editing.id, payload);
      toast.success("Award updated");
    } else {
      addAward(payload);
      toast.success("Award recorded");
    }
    setModalOpen(false);
  };

  const filtered = awards.filter(
    (a) =>
      (categoryFilter === "All" || a.category === categoryFilter) &&
      (a.personnelName.toLowerCase().includes(search.toLowerCase()) ||
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.policeId.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Awards & Achievements</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Medals, commendations, gallantry citations & service honours</p>
        </div>
        <button onClick={openCreate} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-xs font-semibold text-white">
          <Plus className="w-4 h-4" /> Record Award
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search recipient, Police ID, or award title..." className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg" />
        </div>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
          <option value="All">All Categories</option>
          <option value="Gallantry & Bravery">Gallantry & Bravery</option>
          <option value="Distinguished Service">Distinguished Service</option>
          <option value="Long Service">Long Service</option>
          <option value="Community Excellence">Community Excellence</option>
          <option value="Special Commendation">Special Commendation</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white p-10 rounded-xl border border-slate-200 text-center text-xs text-slate-500">No awards recorded yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((aw) => (
            <div key={aw.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-amber-50 text-[#D97706]"><Medal className="w-4 h-4" /></div>
                  <span className="text-[11px] font-semibold text-slate-500">{aw.awardDate}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 mt-3">{aw.title}</h3>
                <p className="text-xs font-semibold text-[#1D4ED8] mt-1">{aw.personnelName} ({aw.policeId})</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{aw.category} • {aw.issuingAuthority}</p>
                <p className="text-xs text-slate-600 mt-2">{aw.description}</p>
              </div>
              <div className="flex justify-end gap-1 mt-4 pt-3 border-t border-slate-100">
                <button onClick={() => openEdit(aw)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600"><Edit className="w-3.5 h-3.5" /></button>
                <button onClick={() => { deleteAward(aw.id); toast.success("Award removed"); }} className="p-1.5 rounded-lg hover:bg-red-50 text-[#DC2626]"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <form onSubmit={handleSave} className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900">{editing ? "Edit Award" : "Record Award"}</h2>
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
            <div>
              <label className="block text-xs font-semibold mb-1">Award Title *</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value as AwardRecord["category"])} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                  <option value="Gallantry & Bravery">Gallantry & Bravery</option>
                  <option value="Distinguished Service">Distinguished Service</option>
                  <option value="Long Service">Long Service</option>
                  <option value="Community Excellence">Community Excellence</option>
                  <option value="Special Commendation">Special Commendation</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Award Date</label>
                <input type="date" value={awardDate} onChange={(e) => setAwardDate(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Issuing Authority</label>
              <input value={issuingAuthority} onChange={(e) => setIssuingAuthority(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Description</label>
              <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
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