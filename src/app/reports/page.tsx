"use client";

import React, { useState } from "react";
import { FileBarChart2, Printer, Download } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { useApp } from "@/context/AppContext";
import { exportToCSV } from "@/lib/utils";
import { toast } from "sonner";

const REPORT_TYPES = [
  "Total Personnel Report",
  "Department-wise Report",
  "Rank-wise Report",
  "Active / Inactive Personnel Report",
  "Recruitment Report",
  "Transfer Report",
  "Promotion Report",
  "Training Report",
] as const;

export default function ReportsPage() {
  const { personnel, departments, ranks, transfers, promotions, trainings, addLog } = useApp();
  const [reportType, setReportType] = useState<(typeof REPORT_TYPES)[number]>("Total Personnel Report");
  const [deptFilter, setDeptFilter] = useState("All");
  const [rankFilter, setRankFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const filteredPersonnel = personnel.filter((p) => {
    const matchDept = deptFilter === "All" || p.department === deptFilter;
    const matchRank = rankFilter === "All" || p.rank === rankFilter;
    const matchStatus = statusFilter === "All" || p.status === statusFilter;
    const matchFrom = !dateFrom || p.joiningDate >= dateFrom;
    const matchTo = !dateTo || p.joiningDate <= dateTo;
    return matchDept && matchRank && matchStatus && matchFrom && matchTo;
  });

  const handleGenerate = () => {
    addLog(`Generated ${reportType}`, "Reports & Analytics");
    toast.success(`${reportType} refreshed`);
  };

  const handleExportCSV = () => {
    exportToCSV(
      reportType.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      filteredPersonnel.map((p) => ({
        Police_ID: p.policeId,
        Full_Name: p.fullName,
        Rank: p.rank,
        Department: p.department,
        Posting: p.currentPosting,
        Joining_Date: p.joiningDate,
        Status: p.status,
      }))
    );
    toast.success("CSV report exported");
  };

  const summaryChartData = departments.map((d) => ({
    name: d.code,
    count: d.totalPersonnel,
  }));

  return (
    <div className="print-only-full space-y-6">
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Reports & Analytics</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Generate printable & exportable constabulary strength and movement reports</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={handleExportCSV} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700">
            <Download className="w-3.5 h-3.5" /> CSV Export
          </button>
          <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#172554] hover:bg-slate-900 text-xs font-semibold text-white">
            <Printer className="w-3.5 h-3.5" /> Print / PDF Report
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="no-print bg-white p-4 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <select value={reportType} onChange={(e) => setReportType(e.target.value as (typeof REPORT_TYPES)[number])} className="lg:col-span-2 px-3 py-2 text-xs font-semibold border border-slate-300 rounded-lg bg-white">
          {REPORT_TYPES.map((rt) => (<option key={rt} value={rt}>{rt}</option>))}
        </select>
        <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
          <option value="All">All Departments</option>
          {departments.map((d) => (<option key={d.id} value={d.name}>{d.name}</option>))}
        </select>
        <select value={rankFilter} onChange={(e) => setRankFilter(e.target.value)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
          <option value="All">All Ranks</option>
          {ranks.map((r) => (<option key={r.id} value={r.name}>{r.name}</option>))}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="On Leave">On Leave</option>
          <option value="Suspended">Suspended</option>
          <option value="Inactive">Inactive</option>
        </select>
        <button onClick={handleGenerate} className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold">
          <FileBarChart2 className="w-3.5 h-3.5" /> Generate Report
        </button>
        <div className="sm:col-span-2 lg:col-span-3 flex items-center gap-2 text-xs">
          <span className="text-slate-500">From:</span>
          <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="px-2.5 py-1.5 border border-slate-300 rounded-lg" />
          <span className="text-slate-500">To:</span>
          <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="px-2.5 py-1.5 border border-slate-300 rounded-lg" />
        </div>
      </div>

      {/* Report Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <p className="text-xs text-slate-500">Matched Personnel</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{filteredPersonnel.length}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <p className="text-xs text-slate-500">Total Transfers</p>
          <p className="text-2xl font-bold text-[#1D4ED8] mt-1">{transfers.length}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <p className="text-xs text-slate-500">Total Promotions</p>
          <p className="text-2xl font-bold text-[#059669] mt-1">{promotions.length}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <p className="text-xs text-slate-500">Training Programs</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{trainings.length}</p>
        </div>
      </div>

      {summaryChartData.length > 0 && (
        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <h2 className="text-sm font-bold text-slate-900 mb-3">Department Strength Visual</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summaryChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" name="Personnel" fill="#1D4ED8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Report Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">{reportType}</h2>
          <span className="text-xs text-slate-500">{filteredPersonnel.length} records</span>
        </div>
        {filteredPersonnel.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">No records match the selected report filters.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-600">
                <th className="py-3 px-4">Police ID</th>
                <th className="py-3 px-4">Full Name</th>
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Posting</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredPersonnel.map((p) => (
                <tr key={p.id}>
                  <td className="py-2.5 px-4 font-mono font-semibold text-[#1D4ED8]">{p.policeId}</td>
                  <td className="py-2.5 px-4 font-bold text-slate-900">{p.fullName}</td>
                  <td className="py-2.5 px-4">{p.rank}</td>
                  <td className="py-2.5 px-4">{p.department}</td>
                  <td className="py-2.5 px-4">{p.currentPosting}</td>
                  <td className="py-2.5 px-4">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}