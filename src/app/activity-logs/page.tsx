"use client";

import React, { useState } from "react";
import { Search, History } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function ActivityLogsPage() {
  const { logs } = useApp();
  const [search, setSearch] = useState("");
  const [moduleFilter, setModuleFilter] = useState("All");
  const [page, setPage] = useState(1);
  const perPage = 10;

  const modules = Array.from(new Set(logs.map((l) => l.module)));

  const filtered = logs.filter(
    (l) =>
      (moduleFilter === "All" || l.module === moduleFilter) &&
      (l.action.toLowerCase().includes(search.toLowerCase()) || l.userName.toLowerCase().includes(search.toLowerCase()))
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl border border-slate-200">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Activity Logs</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">Real-time audit trail of administrative actions across modules</p>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search action or user..." className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg" />
        </div>
        <select value={moduleFilter} onChange={(e) => { setModuleFilter(e.target.value); setPage(1); }} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
          <option value="All">All Modules</option>
          {modules.map((m) => (<option key={m} value={m}>{m}</option>))}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        {paginated.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500 flex flex-col items-center">
            <History className="w-6 h-6 text-slate-400 mb-2" />
            No activity logs recorded yet. Perform actions in any module to generate audit entries.
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-600">
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Module</th>
                <th className="py-3 px-4">Date & Time</th>
                <th className="py-3 px-4">IP Address</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {paginated.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-semibold text-slate-900">{log.userName}</td>
                  <td className="py-3 px-4 text-slate-700">{log.action}</td>
                  <td className="py-3 px-4 text-slate-600">{log.module}</td>
                  <td className="py-3 px-4 font-mono text-slate-500">{log.timestamp}</td>
                  <td className="py-3 px-4 font-mono text-slate-500">{log.ipAddress}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      log.status === "Success" ? "bg-emerald-50 text-[#059669]" : "bg-amber-50 text-[#D97706]"
                    }`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <span>Page {page} of {totalPages}</span>
          <div className="space-x-2">
            <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="px-3 py-1 rounded border border-slate-300 bg-white disabled:opacity-40">Previous</button>
            <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)} className="px-3 py-1 rounded border border-slate-300 bg-white disabled:opacity-40">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}