"use client";

import React, { useState } from "react";
import { Plus, Search, Edit, Trash2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Rank } from "@/types";
import { toast } from "sonner";

export default function RanksPage() {
  const { ranks, addRank, updateRank, deleteRank } = useApp();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Rank | null>(null);

  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [level, setLevel] = useState(1);
  const [category, setCategory] = useState<Rank["category"]>("Constabulary");
  const [description, setDescription] = useState("");
  const [totalPersonnel, setTotalPersonnel] = useState(0);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setCode("");
    setLevel(ranks.length + 1);
    setCategory("Constabulary");
    setDescription("");
    setTotalPersonnel(0);
    setModalOpen(true);
  };

  const openEdit = (r: Rank) => {
    setEditing(r);
    setName(r.name);
    setCode(r.code);
    setLevel(r.level);
    setCategory(r.category);
    setDescription(r.description);
    setTotalPersonnel(r.totalPersonnel);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !code.trim()) {
      toast.error("Rank name and code are required.");
      return;
    }
    if (editing) {
      updateRank(editing.id, { name, code, level: Number(level), category, description, totalPersonnel: Number(totalPersonnel) });
      toast.success("Rank updated");
    } else {
      addRank({ name, code, level: Number(level), category, description, totalPersonnel: Number(totalPersonnel) });
      toast.success("Rank added");
    }
    setModalOpen(false);
  };

  const filtered = ranks.filter(
    (r) =>
      (categoryFilter === "All" || r.category === categoryFilter) &&
      (r.name.toLowerCase().includes(search.toLowerCase()) || r.code.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Ranks Management</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Configure rank hierarchy, codes, levels & personnel counts</p>
        </div>
        <button onClick={openCreate} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-xs font-semibold text-white">
          <Plus className="w-4 h-4" /> Add Rank
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search rank name or code..." className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg" />
        </div>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
          <option value="All">All Categories</option>
          <option value="Executive Command">Executive Command</option>
          <option value="Gazetted Officer">Gazetted Officer</option>
          <option value="Inspectorate">Inspectorate</option>
          <option value="Non-Commissioned Officer">Non-Commissioned Officer</option>
          <option value="Constabulary">Constabulary</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500">No ranks added yet. Click “Add Rank” to configure ranks.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-600">
                <th className="py-3 px-4">Level</th>
                <th className="py-3 px-4">Rank Name</th>
                <th className="py-3 px-4">Code</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Personnel</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-800">#{r.level}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{r.name}</td>
                  <td className="py-3 px-4 font-mono text-[#1D4ED8] font-semibold">{r.code}</td>
                  <td className="py-3 px-4 text-slate-600">{r.category}</td>
                  <td className="py-3 px-4 text-slate-500 max-w-xs truncate">{r.description}</td>
                  <td className="py-3 px-4 font-semibold text-slate-800">{r.totalPersonnel}</td>
                  <td className="py-3 px-4 text-right">
                    <button onClick={() => openEdit(r)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => { deleteRank(r.id); toast.success("Rank deleted"); }} className="p-1.5 rounded-lg hover:bg-red-50 text-[#DC2626]"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <form onSubmit={handleSave} className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">{editing ? "Edit Rank" : "Add Rank"}</h2>
            <div>
              <label className="block text-xs font-semibold mb-1">Rank Name *</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-semibold mb-1">Code *</label>
                <input value={code} onChange={(e) => setCode(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Level</label>
                <input type="number" value={level} onChange={(e) => setLevel(Number(e.target.value))} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Personnel</label>
                <input type="number" value={totalPersonnel} onChange={(e) => setTotalPersonnel(Number(e.target.value))} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value as Rank["category"])} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                <option value="Executive Command">Executive Command</option>
                <option value="Gazetted Officer">Gazetted Officer</option>
                <option value="Inspectorate">Inspectorate</option>
                <option value="Non-Commissioned Officer">Non-Commissioned Officer</option>
                <option value="Constabulary">Constabulary</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Description</label>
              <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}