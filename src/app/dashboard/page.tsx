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
    { name: "Inactive / Retired", value: personnel.filter((p) => p.status === "Inactive" || p.status === "Retired").length, color: "#1D4ED8" },
  ].filter((item) => item.value > 0);

  return (
    <div className="space-y-5 sm:space-y-6 min-w-0">
      {/* Header + Quick Actions */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-xl border border-slate-200">
        <div className="min-w-0">
          <h1 className="text-lg sm:text-2xl font-bold text-slate-900">Command Overview Dashboard</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Royal Papua New Guinea Constabulary — Personnel & Command Workspace
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
          <Link
            href="/personnel/add"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs font-semibold transition-colors"
          >
            <UserPlus className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Add Personnel</span>
          </Link>
          <Link
            href="/departments"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
          >
            <Building2 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Add Department</span>
          </Link>
          <Link
            href="/transfers"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
          >
            <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Create Transfer</span>
          </Link>
          <Link
            href="/promotions"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
          >
            <TrendingUp className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Record Promotion</span>
          </Link>
          <Link
            href="/reports"
            className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#172554] hover:bg-slate-900 text-white text-xs font-semibold transition-colors"
          >
            <FileBarChart2 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Generate Report</span>
          </Link>
        </div>
      </div>

      {/* 6 Stat Cards (2-col on mobile for compact, clean look) */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 flex flex-col justify-between min-w-0">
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
                  <Pie data={rankDistributionData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={42} outerRadius={70}>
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
                <Area type="monotone" dataKey="recruits" name="Recruits" stroke="#1D4ED8" fill="#DBEAFE" strokeWidth={2} />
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
                    <Link href={`/personnel/${p.id}`} className="text-xs font-bold text-slate-900 hover:text-[#1D4ED8] truncate block">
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
            <div className="p-7 text-center text-xs text-slate-500">No pending transfer or promotion approvals.</div>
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