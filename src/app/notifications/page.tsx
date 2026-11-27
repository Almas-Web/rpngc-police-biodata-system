"use client";

import React from "react";
import Link from "next/link";
import { Bell, CheckCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { toast } from "sonner";

export default function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Notifications Center</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">System alerts for personnel entries, transfers, promotions & documents</p>
        </div>
        <button
          onClick={() => {
            markAllNotificationsRead();
            toast.success("All notifications marked as read");
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold"
        >
          <CheckCheck className="w-4 h-4" /> Mark All as Read
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
        {notifications.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500 flex flex-col items-center">
            <Bell className="w-6 h-6 text-slate-400 mb-2" />
            No notifications right now. Alerts appear automatically when records are added or updated.
          </div>
        ) : (
          notifications.map((n) => (
            <div key={n.id} className={`p-4 flex items-center justify-between gap-4 ${!n.read ? "bg-blue-50/40" : ""}`}>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-bold uppercase text-slate-600">{n.category}</span>
                  <p className="text-xs font-bold text-slate-900">{n.title}</p>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-[#1D4ED8]" />}
                </div>
                <p className="text-xs text-slate-600 mt-1">{n.message}</p>
                <p className="text-[11px] text-slate-400 mt-1">{n.time}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {!n.read && (
                  <button onClick={() => markNotificationRead(n.id)} className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                    Mark Read
                  </button>
                )}
                <Link href={n.link} className="px-3 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold">
                  Open
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}