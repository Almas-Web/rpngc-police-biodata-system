"use client";

import React, { useState } from "react";
import { Plus, Search, Shield } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { UserRole } from "@/types";
import { toast } from "sonner";

const ROLES: UserRole[] = ["Super Admin", "Administrator", "Data Entry Operator", "Officer", "Viewer"];

export default function UsersPage() {
  const { users, addUser, updateUser } = useApp();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState<UserRole>("Administrator");
  const [department, setDepartment] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !username.trim()) {
      toast.error("Name, email, and username are required.");
      return;
    }
    addUser({ name, email, username, role, department: department || "General", status: "Active" });
    setModalOpen(false);
    setName("");
    setEmail("");
    setUsername("");
    setDepartment("");
    toast.success("System user created");
  };

  const filtered = users.filter(
    (u) =>
      (roleFilter === "All" || u.role === roleFilter) &&
      (u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.username.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">User Management & Roles</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Manage portal operators, role permissions & account activation (Frontend RBAC Preview)</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-xs font-semibold text-white">
          <Plus className="w-4 h-4" /> Add User
        </button>
      </div>

      {/* Role Permissions Matrix Overview */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
        {ROLES.map((r) => (
          <div key={r} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
            <p className="font-bold text-slate-900 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#1D4ED8]" /> {r}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              {r === "Super Admin"
                ? "Full system configuration, user roles & audit access."
                : r === "Administrator"
                ? "Approve transfers, promotions & manage personnel."
                : r === "Data Entry Operator"
                ? "Create and update personnel bio-data & documents."
                : r === "Officer"
                ? "View unit rosters, training & personal profile."
                : "Read-only reporting and directory access."}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search user name, username, or email..." className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg" />
        </div>
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
          <option value="All">All Roles</option>
          {ROLES.map((r) => (<option key={r} value={r}>{r}</option>))}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500">No portal users added yet.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-600">
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Username</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Last Login</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-900">{u.name}</p>
                    <p className="text-slate-500">{u.email}</p>
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-700">{u.username}</td>
                  <td className="py-3 px-4">
                    <select
                      value={u.role}
                      onChange={(e) => {
                        updateUser(u.id, { role: e.target.value as UserRole });
                        toast.success("Role updated");
                      }}
                      className="px-2.5 py-1 border border-slate-300 rounded-lg bg-white text-xs font-semibold"
                    >
                      {ROLES.map((r) => (<option key={r} value={r}>{r}</option>))}
                    </select>
                  </td>
                  <td className="py-3 px-4 text-slate-600">{u.department}</td>
                  <td className="py-3 px-4 text-slate-500">{u.lastLogin}</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => {
                        const next = u.status === "Active" ? "Inactive" : "Active";
                        updateUser(u.id, { status: next });
                        toast.info(`User marked ${next}`);
                      }}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                        u.status === "Active" ? "bg-emerald-50 text-[#059669]" : "bg-red-50 text-[#DC2626]"
                      }`}
                    >
                      {u.status}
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
          <form onSubmit={handleCreate} className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900">Add System User</h2>
            <div>
              <label className="block text-xs font-semibold mb-1">Full Name *</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Email *</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Username *</label>
                <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Role</label>
                <select value={role} onChange={(e) => setRole(e.target.value as UserRole)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                  {ROLES.map((r) => (<option key={r} value={r}>{r}</option>))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Department</label>
                <input value={department} onChange={(e) => setDepartment(e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold">Create User</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}