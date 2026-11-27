"use client";

import React, { useState } from "react";
import { Plus, Search, Users, Edit, GraduationCap } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TrainingProgram } from "@/types";
import { toast } from "sonner";

export default function TrainingPage() {
  const { trainings, addTraining, updateTraining, personnel } = useApp();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [assignModal, setAssignModal] = useState<TrainingProgram | null>(null);
  const [editing, setEditing] = useState<TrainingProgram | null>(null);

  const [name, setName] = useState("");
  const [category, setCategory] = useState<TrainingProgram["category"]>("Tactical & Operations");
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [institution, setInstitution] = useState("");
  const [status, setStatus] = useState<TrainingProgram["status"]>("Upcoming");

  const openCreate = () => {
    setEditing(null);
    setName("");
    setCategory("Tactical & Operations");
    setLocation("");
    setStartDate("");
    setEndDate("");
    setInstitution("");
    setStatus("Upcoming");
    setModalOpen(true);
  };

  const openEdit = (t: TrainingProgram) => {
    setEditing(t);
    setName(t.name);
    setCategory(t.category);
    setLocation(t.location);
    setStartDate(t.startDate);
    setEndDate(t.endDate);
    setInstitution(t.institution);
    setStatus(t.status);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !location.trim()) {
      toast.error("Training name and location are required.");
      return;
    }
    if (editing) {
      updateTraining(editing.id, { name, category, location, startDate, endDate, institution, status });
      toast.success("Training updated");
    } else {
      addTraining({ name, category, location, startDate, endDate, institution, status, participantIds: [] });
      toast.success("Training program added");
    }
    setModalOpen(false);
  };

  const toggleParticipant = (personId: string) => {
    if (!assignModal) return;
    const exists = assignModal.participantIds.includes(personId);
    const updatedIds = exists
      ? assignModal.participantIds.filter((id) => id !== personId)
      : [...assignModal.participantIds, personId];
    updateTraining(assignModal.id, { participantIds: updatedIds });
    setAssignModal({ ...assignModal, participantIds: updatedIds });
  };

  const filtered = trainings.filter(
    (t) =>
      (statusFilter === "All" || t.status === statusFilter) &&
      (t.name.toLowerCase().includes(search.toLowerCase()) || t.location.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Education & Training</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Manage police academy courses, specialist workshops & participant assignments</p>
        </div>
        <button onClick={openCreate} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-xs font-semibold text-white">
          <Plus className="w-4 h-4" /> Add Training
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search training name or location..." className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
          <option value="All">All Statuses</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Ongoing">Ongoing</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500">No training programs added yet.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-600">
                <th className="py-3 px-4">Training Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Location & Dates</th>
                <th className="py-3 px-4">Institution</th>
                <th className="py-3 px-4">Participants</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((tr) => (
                <tr key={tr.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900">{tr.name}</td>
                  <td className="py-3 px-4 text-slate-600">{tr.category}</td>
                  <td className="py-3 px-4 text-slate-600">
                    <p>{tr.location}</p>
                    <p className="text-[11px] text-slate-400">{tr.startDate} to {tr.endDate}</p>
                  </td>
                  <td className="py-3 px-4 text-slate-600">{tr.institution}</td>
                  <td className="py-3 px-4 font-semibold text-[#1D4ED8]">{tr.participantIds.length} assigned</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      tr.status === "Completed" ? "bg-emerald-50 text-[#059669]" : tr.status === "Ongoing" ? "bg-amber-50 text-[#D97706]" : "bg-blue-50 text-[#1D4ED8]"
                    }`}>
                      {tr.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap space-x-1">
                    <button onClick={() => setAssignModal(tr)} className="p-1.5 rounded-lg hover:bg-blue-50 text-[#1D4ED8]" title="Assign Personnel">
                      <Users className="w-4 h-4 inline" />
                    </button>
                    <button onClick={() => openEdit(tr)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600" title="Edit">
                      <Edit className="w-4 h-4 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Personnel Training History Summary */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
          <GraduationCap className="w-4 h-4 text-[#1D4ED8]" />
          Personnel Training Participation History
        </h2>
        {personnel.length === 0 ? (
          <p className="text-xs text-slate-500">Add personnel first to view and assign individual training histories.</p>
        ) : (
          <div className="divide-y divide-slate-100 text-xs">
            {personnel.map((p) => {
              const enrolled = trainings.filter((t) => t.participantIds.includes(p.id));
              return (
                <div key={p.id} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-slate-900">{p.fullName}</span>{" "}
                    <span className="font-mono text-[#1D4ED8]">({p.policeId})</span>
                  </div>
                  <div className="text-slate-600">
                    {enrolled.length === 0 ? "No courses assigned" : enrolled.map((e) => e.name).join(", ")}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add/Edit Training Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <form onSubmit={handleSave} className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900">{editing ? "Edit Training" : "Add Training Program"}</h2>
            <div>
              <label className="block text-xs font-semibold mb-1">Training Name *</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value as TrainingProgram["category"])} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                  <option value="Tactical & Operations">Tactical & Operations</option>
                  <option value="Leadership & Command">Leadership & Command</option>
                  <option value="Forensics & Cyber">Forensics & Cyber</option>
                  <option value="Community Policing">Community Policing</option>
                  <option value="Legal & Human Rights">Legal & Human Rights</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value as TrainingProgram["status"])} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                  <option value="Upcoming">Upcoming</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Location *</label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Trainer / Institution</label>
              <input value={institution} onChange={(e) => setInstitution(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Start Date</label>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">End Date</label>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}

      {/* Assign Personnel Modal */}
      {assignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <div className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">Assign Personnel: {assignModal.name}</h2>
            {personnel.length === 0 ? (
              <p className="text-xs text-slate-500">No personnel records available yet.</p>
            ) : (
              <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 border border-slate-200 rounded-lg">
                {personnel.map((p) => {
                  const checked = assignModal.participantIds.includes(p.id);
                  return (
                    <label key={p.id} className="flex items-center justify-between px-3.5 py-2.5 text-xs hover:bg-slate-50 cursor-pointer">
                      <span><strong>{p.fullName}</strong> ({p.policeId})</span>
                      <input type="checkbox" checked={checked} onChange={() => toggleParticipant(p.id)} className="rounded text-[#1D4ED8]" />
                    </label>
                  );
                })}
              </div>
            )}
            <div className="flex justify-end">
              <button onClick={() => { setAssignModal(null); toast.success("Participants updated"); }} className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold">Done</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}