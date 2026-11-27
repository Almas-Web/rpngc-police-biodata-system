"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  UserPlus,
  Search,
  Download,
  Eye,
  Edit,
  Trash2,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Users,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { exportToCSV } from "@/lib/utils";
import { toast } from "sonner";

export default function PersonnelListPage() {
  const { personnel, deletePersonnel, departments, ranks } = useApp();

  const [search, setSearch] = useState("");
  const [rankFilter, setRankFilter] = useState("All");
  const [deptFilter, setDeptFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [sortField, setSortField] = useState<"fullName" | "policeId" | "joiningDate" | "rank">("fullName");
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const uniqueRanks = useMemo(() => {
    const fromState = ranks.map((r) => r.name);
    const fromRecords = personnel.map((p) => p.rank).filter(Boolean);
    return Array.from(new Set([...fromState, ...fromRecords]));
  }, [ranks, personnel]);

  const uniqueDepts = useMemo(() => {
    const fromState = departments.map((d) => d.name);
    const fromRecords = personnel.map((p) => p.department).filter(Boolean);
    return Array.from(new Set([...fromState, ...fromRecords]));
  }, [departments, personnel]);

  const filtered = useMemo(() => {
    return personnel
      .filter((p) => {
        const q = search.trim().toLowerCase();
        const matchesSearch =
          !q ||
          p.fullName.toLowerCase().includes(q) ||
          p.policeId.toLowerCase().includes(q) ||
          p.unit.toLowerCase().includes(q);
        const matchesRank = rankFilter === "All" || p.rank === rankFilter;
        const matchesDept = deptFilter === "All" || p.department === deptFilter;
        const matchesStatus = statusFilter === "All" || p.status === statusFilter;
        const matchesDate = !dateFrom || p.joiningDate >= dateFrom;
        return matchesSearch && matchesRank && matchesDept && matchesStatus && matchesDate;
      })
      .sort((a, b) => {
        const valA = String(a[sortField] || "").toLowerCase();
        const valB = String(b[sortField] || "").toLowerCase();
        return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      });
  }, [personnel, search, rankFilter, deptFilter, statusFilter, dateFrom, sortField, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const paginated = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const toggleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const handleExport = () => {
    if (!filtered.length) {
      toast.error("No personnel records available to export.");
      return;
    }
    exportToCSV(
      "rpngc-personnel-records",
      filtered.map((p) => ({
        Police_ID: p.policeId,
        Full_Name: p.fullName,
        Rank: p.rank,
        Department: p.department,
        Unit: p.unit,
        Phone: p.phone,
        Joining_Date: p.joiningDate,
        Status: p.status,
      }))
    );
    toast.success("Exported CSV file");
  };

  const confirmDelete = () => {
    if (!deleteTargetId) return;
    deletePersonnel(deleteTargetId);
    setDeleteTargetId(null);
    toast.success("Personnel record removed");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Personnel Management</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Directory of police personnel records, service numbers, ranks & postings
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <Link
            href="/personnel/add"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-xs font-semibold text-white shadow-sm"
          >
            <UserPlus className="w-3.5 h-3.5" />
            Add New Personnel
          </Link>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="relative lg:col-span-2">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by Name, Police ID, or Unit..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
          />
        </div>

        <select
          value={rankFilter}
          onChange={(e) => {
            setRankFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
        >
          <option value="All">All Ranks</option>
          {uniqueRanks.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        <select
          value={deptFilter}
          onChange={(e) => {
            setDeptFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
        >
          <option value="All">All Departments</option>
          {uniqueDepts.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Suspended">Suspended</option>
            <option value="Inactive">Inactive</option>
            <option value="Retired">Retired</option>
          </select>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
              setPage(1);
            }}
            title="Joined on or after"
            className="px-2.5 py-2 text-xs border border-slate-300 rounded-lg bg-white"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
        {paginated.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3 text-slate-400">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">No Personnel Records Found</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              {personnel.length === 0
                ? "Start by adding personnel records using the Add New Personnel button."
                : "Try clearing or adjusting your search and filter criteria."}
            </p>
            {personnel.length === 0 && (
              <Link
                href="/personnel/add"
                className="inline-flex items-center gap-1.5 mt-4 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold"
              >
                <UserPlus className="w-3.5 h-3.5" />
                Add First Personnel
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  <th className="py-3 px-4">Photo & Name</th>
                  <th className="py-3 px-4">
                    <button onClick={() => toggleSort("policeId")} className="inline-flex items-center gap-1 hover:text-slate-900">
                      Police ID <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3 px-4">
                    <button onClick={() => toggleSort("rank")} className="inline-flex items-center gap-1 hover:text-slate-900">
                      Rank <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Unit</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">
                    <button onClick={() => toggleSort("joiningDate")} className="inline-flex items-center gap-1 hover:text-slate-900">
                      Joining Date <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {paginated.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        {p.photoUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.photoUrl} alt={p.fullName} className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0" />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-blue-100 text-[#1D4ED8] font-bold text-xs flex items-center justify-center shrink-0">
                            {p.fullName.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <span className="font-bold text-slate-900 whitespace-nowrap">{p.fullName}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono font-semibold text-[#1D4ED8] whitespace-nowrap">{p.policeId}</td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{p.rank}</td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{p.department}</td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">{p.unit}</td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">{p.phone}</td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">{p.joiningDate}</td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          p.status === "Active"
                            ? "bg-emerald-50 text-[#059669]"
                            : p.status === "On Leave"
                            ? "bg-amber-50 text-[#D97706]"
                            : "bg-red-50 text-[#DC2626]"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <Link
                          href={`/personnel/${p.id}`}
                          className="p-1.5 rounded-lg text-slate-600 hover:text-[#1D4ED8] hover:bg-blue-50"
                          title="View Profile"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/personnel/${p.id}/edit`}
                          className="p-1.5 rounded-lg text-slate-600 hover:text-amber-700 hover:bg-amber-50"
                          title="Edit Personnel"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => setDeleteTargetId(p.id)}
                          className="p-1.5 rounded-lg text-slate-600 hover:text-[#DC2626] hover:bg-red-50"
                          title="Delete Personnel"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span>Rows per page:</span>
            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(1);
              }}
              className="px-2 py-1 border border-slate-300 rounded bg-white text-xs"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <span className="ml-2">
              Showing {filtered.length === 0 ? 0 : (page - 1) * rowsPerPage + 1}–{Math.min(page * rowsPerPage, filtered.length)} of{" "}
              {filtered.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="p-1.5 rounded-lg border border-slate-300 bg-white disabled:opacity-40 hover:bg-slate-100"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-semibold text-slate-800">
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="p-1.5 rounded-lg border border-slate-300 bg-white disabled:opacity-40 hover:bg-slate-100"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <div className="bg-white rounded-xl border border-slate-200 max-w-sm w-full p-6 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">Confirm Record Deletion</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Are you sure you want to delete this personnel bio-data record? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2.5 mt-6">
              <button
                onClick={() => setDeleteTargetId(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-red-700 text-xs font-semibold text-white"
              >
                Delete Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}