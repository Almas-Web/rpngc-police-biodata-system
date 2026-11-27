"use client";

import React, { useState } from "react";
import { Building2, Plus, Search, Trash2, Edit, Layers } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Department } from "@/types";
import { toast } from "sonner";

export default function DepartmentsPage() {
  const { departments, addDepartment, updateDepartment, deleteDepartment } = useApp();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Department | null>(null);
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [head, setHead] = useState("");
  const [totalPersonnel, setTotalPersonnel] = useState(0);
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");

  // Sub-unit state
  const [unitName, setUnitName] = useState("");
  const [unitCode, setUnitCode] = useState("");
  const [unitHead, setUnitHead] = useState("");
  const [unitCount, setUnitCount] = useState(0);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setCode("");
    setHead("");
    setTotalPersonnel(0);
    setDescription("");
    setStatus("Active");
    setModalOpen(true);
  };

  const openEdit = (dept: Department) => {
    setEditing(dept);
    setName(dept.name);
    setCode(dept.code);
    setHead(dept.head);
    setTotalPersonnel(dept.totalPersonnel);
    setDescription(dept.description);
    setStatus(dept.status);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !code.trim()) {
      toast.error("Department name and code are required.");
      return;
    }
    if (editing) {
      updateDepartment(editing.id, {
        name,
        code,
        head,
        totalPersonnel: Number(totalPersonnel),
        description,
        status,
      });
      toast.success("Department updated");
    } else {
      addDepartment({
        name,
        code,
        head,
        totalPersonnel: Number(totalPersonnel),
        description,
        status,
      });
      toast.success("Department added");
    }
    setModalOpen(false);
  };

  const handleAddUnit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDept || !unitName.trim()) return;
    const updatedUnits = [
      ...selectedDept.units,
      {
        id: `u-${Date.now()}`,
        name: unitName,
        code: unitCode || "UNIT",
        head: unitHead || "TBD",
        personnelCount: Number(unitCount) || 0,
        status: "Active" as const,
      },
    ];
    updateDepartment(selectedDept.id, { units: updatedUnits });
    setSelectedDept({ ...selectedDept, units: updatedUnits });
    setUnitName("");
    setUnitCode("");
    setUnitHead("");
    setUnitCount(0);
    toast.success("Unit added to department");
  };

  const filtered = departments.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.code.toLowerCase().includes(search.toLowerCase()) ||
      d.head.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Departments & Units</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Manage constabulary divisions, command heads & operational units</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-xs font-semibold text-white"
        >
          <Plus className="w-4 h-4" />
          Add Department
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search department name, code, or head..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white p-10 rounded-xl border border-slate-200 text-center text-xs text-slate-500">
          No departments configured yet. Click “Add Department” to create one.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((dept) => (
            <div key={dept.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="p-2 rounded-lg bg-blue-50 text-[#1D4ED8]">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      dept.status === "Active" ? "bg-emerald-50 text-[#059669]" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {dept.status}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 mt-3">{dept.name}</h3>
                <p className="text-[11px] font-mono text-[#1D4ED8] mt-0.5">{dept.code}</p>
                <p className="text-xs text-slate-600 mt-2 line-clamp-2">{dept.description}</p>
                <div className="mt-4 pt-3 border-t border-slate-100 text-xs space-y-1 text-slate-600">
                  <p>Head: <strong className="text-slate-800">{dept.head || "Unassigned"}</strong></p>
                  <p>Total Personnel: <strong className="text-slate-800">{dept.totalPersonnel}</strong> • Units: <strong>{dept.units.length}</strong></p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-slate-100">
                <button
                  onClick={() => setSelectedDept(dept)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  <Layers className="w-3.5 h-3.5" />
                  Units & Details
                </button>
                <div className="flex items-center gap-1">
                  <button onClick={() => openEdit(dept)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600">
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      deleteDepartment(dept.id);
                      toast.success("Department deleted");
                    }}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-[#DC2626]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Department Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <form onSubmit={handleSave} className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">{editing ? "Edit Department" : "Add Department"}</h2>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Department Name *</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Code *</label>
                <input value={code} onChange={(e) => setCode(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Total Personnel</label>
                <input type="number" value={totalPersonnel} onChange={(e) => setTotalPersonnel(Number(e.target.value))} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Department Head</label>
                <input value={head} onChange={(e) => setHead(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value as "Active" | "Inactive")} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
              <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold">
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Department Details & Unit Management Modal */}
      {selectedDept && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <div className="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">{selectedDept.name}</h2>
                <p className="text-xs text-slate-500">{selectedDept.description}</p>
              </div>
              <button onClick={() => setSelectedDept(null)} className="text-xs font-semibold text-slate-500 hover:text-slate-900">
                Close
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-800">Units ({selectedDept.units.length})</h3>
              {selectedDept.units.length === 0 ? (
                <p className="text-xs text-slate-500">No units added under this department yet.</p>
              ) : (
                selectedDept.units.map((u) => (
                  <div key={u.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs flex items-center justify-between">
                    <div>
                      <p className="font-bold text-slate-900">{u.name} ({u.code})</p>
                      <p className="text-slate-500">Lead: {u.head}</p>
                    </div>
                    <span className="font-semibold text-[#1D4ED8]">{u.personnelCount} staff</span>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleAddUnit} className="pt-3 border-t border-slate-200 space-y-3">
              <p className="text-xs font-bold text-slate-800">Add Sub-Unit</p>
              <div className="grid grid-cols-2 gap-2">
                <input value={unitName} onChange={(e) => setUnitName(e.target.value)} placeholder="Unit name" className="px-3 py-2 text-xs border border-slate-300 rounded-lg" />
                <input value={unitCode} onChange={(e) => setUnitCode(e.target.value)} placeholder="Unit code" className="px-3 py-2 text-xs border border-slate-300 rounded-lg" />
                <input value={unitHead} onChange={(e) => setUnitHead(e.target.value)} placeholder="Unit head" className="px-3 py-2 text-xs border border-slate-300 rounded-lg" />
                <input type="number" value={unitCount} onChange={(e) => setUnitCount(Number(e.target.value))} placeholder="Staff count" className="px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold">
                Add Unit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}