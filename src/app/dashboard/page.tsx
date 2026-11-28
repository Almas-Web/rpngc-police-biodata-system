"use client";

import React from "react";
import Link from "next/link";
import {
  Users,
  UserCheck,
  UserX,
  Building2,
  Shield,
  ArrowLeftRight,
  UserPlus,
  TrendingUp,
  FileBarChart2,
  Clock,
  GraduationCap,
  CheckCircle2,
  Inbox,
  Sparkles,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  AreaChart,
  Area,
  Legend,
} from "recharts";
import { useApp } from "@/context/AppContext";
import { chartGrowthData, chartRecruitmentData } from "@/data/mockData";

const CHART_COLORS = ["#1D4ED8", "#059669", "#D97706", "#172554", "#6366F1", "#0EA5E9", "#64748B"];

export default function DashboardPage() {
  const { personnel, departments, ranks, transfers, promotions, trainings, logs } = useApp();

  const totalCount = personnel.length;
  const activeCount = personnel.filter((p) => p.status === "Active").length;
  const inactiveCount = personnel.filter((p) => p.status !== "Active").length;
  const officerCount = ranks.reduce((sum, r) => sum + (r.totalPersonnel || 0), 0);
  const pendingTransfers = transfers.filter((t) => t.status === "Pending").length;
  const pendingPromotions = promotions.filter((p) => p.status === "Pending").length;

  const statCards = [
    {
      title: "Total Police Personnel",
      value: totalCount.toString(),
      sub: "Saved records in registry",
      icon: Users,
      color: "text-[#1D4ED8]",
      bg: "bg-blue-50",
    },
    {
      title: "Active Personnel",
      value: activeCount.toString(),
      sub: "Currently on active duty",
      icon: UserCheck,
      color: "text-[#059669]",
      bg: "bg-emerald-50",
    },
    {
      title: "Inactive Personnel",
      value: inactiveCount.toString(),
      sub: "Leave / Suspended / Other",
      icon: UserX,
      color: "text-[#DC2626]",
      bg: "bg-red-50",
    },
    {
      title: "Total Departments",
      value: departments.length.toString(),
      sub: "Configured divisions",
      icon: Building2,
      color: "text-[#172554]",
      bg: "bg-slate-100",
    },
    {
      title: "Total Officers (By Rank)",
      value: officerCount.toString(),
      sub: `${ranks.length} rank levels configured`,
      icon: Shield,
      color: "text-indigo-700",
      bg: "bg-indigo-50",
    },
    {
      title: "Pending Transfers",
      value: pendingTransfers.toString(),
      sub: `${pendingPromotions} pending promotions`,
      icon: ArrowLeftRight,
      color: "text-[#D97706]",
      bg: "bg-amber-50",
    },
  ];

  const rankDistributionData = ranks.map((r) => ({
    name: r.code || r.name,
    value: r.totalPersonnel || 0,
  }));

  const departmentChartData = departments.map((d) => ({
    name: d.code || d.name,
    personnel: d.totalPersonnel || 0,
  }));

  const statusPieData = [
    { name: "Active", value: activeCount, color: "#059669" },
    { name: "On Leave", value: personnel.filter((p) => p.status === "On Leave").length, color: "#D97706" },
    { name: "Suspended", value: personnel.filter((p) => p.status === "Suspended").length, color: "#DC2626" },
    {
      name: "Inactive / Retired",
      value: personnel.filter((p) => p.status === "Inactive" || p.status === "Retired").length,
      color: "#1D4ED8",
    },
  ].filter((item) => item.value > 0);

  return (
    <div className="space-y-5 sm:space-y-6 min-w-0">
      {/* Header Banner + Floating Official Crest + Premium Typography & Floating Action Buttons */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#071126] via-[#0F172A] to-[#172554] text-white p-5 sm:p-7 rounded-2xl border border-blue-400/20 shadow-[0_20px_50px_rgba(15,23,42,0.22)] flex flex-col gap-5 transition-all duration-300">
        {/* Ambient Glow Accents */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-10 w-80 h-80 rounded-full bg-amber-400/15 blur-3xl" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-7 min-w-0">
            {/* Larger Floating Crest */}
            <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-white p-2 border-2 border-amber-300/80 shadow-[0_18px_38px_rgba(0,0,0,0.45)] ring-4 ring-blue-400/20 shrink-0 flex items-center justify-center transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.03] hover:shadow-[0_26px_48px_rgba(251,191,36,0.25)]">
              <img
                src="/images/rpngc-crest.jpg"
                alt="Royal Papua New Guinea Constabulary Crest"
                className="w-full h-full object-contain rounded-full"
              />
            </div>

            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-gradient-to-r from-amber-300/20 via-amber-400/15 to-sky-400/15 text-amber-200 border border-amber-300/35 px-3 py-1 rounded-full shadow-[0_6px_16px_rgba(0,0,0,0.25)] mb-2 transition-all duration-300 hover:-translate-y-0.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>RPNGC Command Registry</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-white via-blue-100 to-amber-200 bg-clip-text text-transparent drop-shadow-xs">
                Command Overview Dashboard
              </h1>

              <p className="text-xs sm:text-base font-medium mt-1.5 leading-relaxed">
                <span className="font-semibold text-amber-300">Royal Papua New Guinea Constabulary</span>
                <span className="text-slate-400 mx-2">—</span>
                <span className="bg-gradient-to-r from-sky-300 via-blue-200 to-indigo-200 bg-clip-text text-transparent font-semibold">
                  Personnel & Command Workspace
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Floating Quick Actions Row */}
        <div className="relative z-10 pt-4 border-t border-white/10 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
          <Link
            href="/personnel/add"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-indigo-600 hover:from-blue-500 hover:via-blue-600 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_10px_22px_rgba(37,99,235,0.4)] hover:shadow-[0_16px_30px_rgba(37,99,235,0.55)] transition-all duration-300 ease-out hover:-translate-y-1 active:translate-y-0 active:scale-[0.98]"
          >
            <UserPlus className="w-3.5 h-3.5 shrink-0" />
            <span>Add Personnel</span>
          </Link>

          <Link
            href="/departments"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-slate-800/95 to-slate-700/90 hover:from-slate-700 hover:to-slate-600 text-white border border-sky-300/25 text-xs font-semibold shadow-[0_10px_22px_rgba(0,0,0,0.35)] hover:shadow-[0_16px_28px_rgba(56,189,248,0.2)] transition-all duration-300 ease-out hover:-translate-y-1 active:translate-y-0 active:scale-[0.98]"
          >
            <Building2 className="w-3.5 h-3.5 text-sky-300 shrink-0" />
            <span>Add Department</span>
          </Link>

          <Link
            href="/transfers"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-950/90 to-blue-950/90 hover:from-indigo-900 hover:to-blue-900 text-indigo-100 border border-indigo-300/25 text-xs font-semibold shadow-[0_10px_22px_rgba(0,0,0,0.35)] hover:shadow-[0_16px_28px_rgba(129,140,248,0.22)] transition-all duration-300 ease-out hover:-translate-y-1 active:translate-y-0 active:scale-[0.98]"
          >
            <ArrowLeftRight className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
            <span>Create Transfer</span>
          </Link>

          <Link
            href="/promotions"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-950/90 to-teal-950/90 hover:from-emerald-900 hover:to-teal-900 text-emerald-100 border border-emerald-300/25 text-xs font-semibold shadow-[0_10px_22px_rgba(0,0,0,0.35)] hover:shadow-[0_16px_28px_rgba(52,211,153,0.22)] transition-all duration-300 ease-out hover:-translate-y-1 active:translate-y-0 active:scale-[0.98]"
          >
            <TrendingUp className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span>Record Promotion</span>
          </Link>

          <Link
            href="/reports"
            className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:via-amber-400 hover:to-orange-400 text-slate-950 text-xs font-bold shadow-[0_10px_24px_rgba(245,158,11,0.38)] hover:shadow-[0_16px_32px_rgba(245,158,11,0.52)] transition-all duration-300 ease-out hover:-translate-y-1 active:translate-y-0 active:scale-[0.98]"
          >
            <FileBarChart2 className="w-3.5 h-3.5 shrink-0" />
            <span>Generate Report</span>
          </Link>
        </div>
      </div>

      {/* 6 Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between min-w-0"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs font-medium text-slate-500 truncate">{card.title}</p>
                  <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">{card.value}</p>
                </div>
                <div className={`p-2 rounded-lg shrink-0 ${card.bg}`}>
                  <Icon className={`w-4 h-4 ${card.color}`} />
                </div>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 mt-2.5 truncate">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 min-w-0">
          <h2 className="text-sm font-bold text-slate-900">1. Personnel Growth Overview</h2>
          <p className="text-xs text-slate-500 mb-4">Annual personnel progression chart</p>
          <div className="h-56 sm:h-64 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#64748B" }} />
                <YAxis tick={{ fontSize: 11, fill: "#64748B" }} width={36} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="total" name="Total" stroke="#1D4ED8" strokeWidth={2} />
                <Line type="monotone" dataKey="active" name="Active" stroke="#059669" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 min-w-0">
          <h2 className="text-sm font-bold text-slate-900">2. Department-wise Personnel</h2>
          <p className="text-xs text-slate-500 mb-4">Headcount across added departments</p>
          {departmentChartData.length === 0 ? (
            <div className="h-56 sm:h-64 flex flex-col items-center justify-center text-center border border-dashed border-slate-200 rounded-lg px-4">
              <Inbox className="w-7 h-7 text-slate-400 mb-2" />
              <p className="text-xs font-medium text-slate-600">No departments added yet</p>
              <Link href="/departments" className="text-xs font-semibold text-[#1D4ED8] hover:underline mt-1">
                Add Department
              </Link>
            </div>
          ) : (
            <div className="h-56 sm:h-64 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={departmentChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#64748B" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#64748B" }} width={36} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Bar dataKey="personnel" name="Personnel" fill="#1D4ED8" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 min-w-0">
          <h2 className="text-sm font-bold text-slate-900">3. Rank Distribution</h2>
          <p className="text-xs text-slate-500 mb-3">Personnel count by configured rank</p>
          {rankDistributionData.length === 0 ? (
            <div className="h-56 flex flex-col items-center justify-center text-center border border-dashed border-slate-200 rounded-lg px-4">
              <p className="text-xs text-slate-500">No ranks added yet</p>
              <Link href="/ranks" className="text-xs font-semibold text-[#1D4ED8] hover:underline mt-1">
                Configure Ranks
              </Link>
            </div>
          ) : (
            <div className="h-56 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={rankDistributionData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={42}
                    outerRadius={70}
                  >
                    {rankDistributionData.map((_, idx) => (
                      <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 min-w-0">
          <h2 className="text-sm font-bold text-slate-900">4. Personnel Status</h2>
          <p className="text-xs text-slate-500 mb-3">Status distribution of saved personnel</p>
          {statusPieData.length === 0 ? (
            <div className="h-56 flex flex-col items-center justify-center text-center border border-dashed border-slate-200 rounded-lg px-4">
              <p className="text-xs text-slate-500">No personnel records yet</p>
              <Link href="/personnel/add" className="text-xs font-semibold text-[#1D4ED8] hover:underline mt-1">
                Add Personnel
              </Link>
            </div>
          ) : (
            <div className="h-56 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70}>
                    {statusPieData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 min-w-0">
          <h2 className="text-sm font-bold text-slate-900">5. Monthly Recruitment</h2>
          <p className="text-xs text-slate-500 mb-3">Monthly recruitment intake trend</p>
          <div className="h-56 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartRecruitmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748B" }} />
                <YAxis tick={{ fontSize: 10, fill: "#64748B" }} width={32} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Area
                  type="monotone"
                  dataKey="recruits"
                  name="Recruits"
                  stroke="#1D4ED8"
                  fill="#DBEAFE"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden min-w-0">
          <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Recent Personnel</h3>
            <Link href="/personnel" className="text-xs font-semibold text-[#1D4ED8] hover:underline">
              View All
            </Link>
          </div>
          {personnel.length === 0 ? (
            <div className="p-7 text-center text-xs text-slate-500">
              No personnel saved yet. Click{" "}
              <Link href="/personnel/add" className="text-[#1D4ED8] font-semibold hover:underline">
                Add Personnel
              </Link>{" "}
              to create the first record.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {personnel.slice(0, 5).map((p) => (
                <div key={p.id} className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      href={`/personnel/${p.id}`}
                      className="text-xs font-bold text-slate-900 hover:text-[#1D4ED8] truncate block"
                    >
                      {p.fullName}
                    </Link>
                    <p className="text-[11px] text-slate-500 truncate">
                      {p.rank} • {p.department}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-slate-700 shrink-0">{p.policeId}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden min-w-0">
          <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Pending Approvals</h3>
            <Link href="/transfers" className="text-xs font-semibold text-[#1D4ED8] hover:underline">
              Manage
            </Link>
          </div>
          {pendingTransfers + pendingPromotions === 0 ? (
            <div className="p-7 text-center text-xs text-slate-500">
              No pending transfer or promotion approvals.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {transfers
                .filter((t) => t.status === "Pending")
                .map((t) => (
                  <div key={t.id} className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">Transfer: {t.personnelName}</p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {t.previousPosting} → {t.newPosting}
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-[#D97706] shrink-0">
                      Pending
                    </span>
                  </div>
                ))}
              {promotions
                .filter((p) => p.status === "Pending")
                .map((pr) => (
                  <div key={pr.id} className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">Promotion: {pr.personnelName}</p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {pr.previousRank} → {pr.newRank}
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1D4ED8] shrink-0">
                      Pending
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden min-w-0">
          <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#1D4ED8]" />
              Upcoming Training
            </h3>
            <Link href="/training" className="text-xs font-semibold text-[#1D4ED8] hover:underline">
              All Training
            </Link>
          </div>
          {trainings.length === 0 ? (
            <div className="p-7 text-center text-xs text-slate-500">No training programs recorded yet.</div>
          ) : (
            <div className="divide-y divide-slate-100">
              {trainings.slice(0, 4).map((tr) => (
                <div key={tr.id} className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{tr.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{tr.location}</p>
                  </div>
                  <span className="text-[11px] font-semibold text-[#1D4ED8] shrink-0">{tr.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden min-w-0">
          <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-500" />
              Recent Activities
            </h3>
            <Link href="/activity-logs" className="text-xs font-semibold text-[#1D4ED8] hover:underline">
              Logs
            </Link>
          </div>
          {logs.length === 0 ? (
            <div className="p-7 text-center text-xs text-slate-500">
              Actions performed in the system will appear here automatically.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {logs.slice(0, 4).map((log) => (
                <div key={log.id} className="px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                    <span className="text-xs text-slate-800 truncate">{log.action}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 shrink-0">{log.timestamp.slice(11, 16)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}