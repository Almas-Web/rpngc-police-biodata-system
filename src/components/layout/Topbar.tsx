"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  Search,
  Bell,
  HelpCircle,
  ChevronRight,
  User,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { toast } from "sonner";

interface TopbarProps {
  onOpenMobile: () => void;
}

export function Topbar({ onOpenMobile }: TopbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { personnel, notifications, markNotificationRead, markAllNotificationsRead } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredPersonnel = searchQuery.trim()
    ? personnel.filter((p) => {
        const q = searchQuery.toLowerCase();
        return (
          p.fullName.toLowerCase().includes(q) ||
          p.policeId.toLowerCase().includes(q) ||
          p.rank.toLowerCase().includes(q) ||
          p.department.toLowerCase().includes(q)
        );
      })
    : [];

  const segments = pathname.split("/").filter(Boolean);

  return (
    <header className="no-print sticky top-0 z-20 h-16 bg-white border-b border-slate-200 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
      {/* Left: Mobile Trigger + Breadcrumb */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          onClick={onOpenMobile}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 shrink-0"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav className="flex items-center text-xs sm:text-sm text-slate-500 truncate min-w-0">
          <Link href="/dashboard" className="hover:text-[#1D4ED8] font-medium shrink-0">
            RPNGC
          </Link>
          {segments.map((seg, idx) => {
            const href = "/" + segments.slice(0, idx + 1).join("/");
            const isLast = idx === segments.length - 1;
            const label = seg.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
            return (
              <React.Fragment key={href}>
                <ChevronRight className="w-3.5 h-3.5 mx-1 text-slate-400 shrink-0" />
                {isLast ? (
                  <span className="font-semibold text-slate-900 truncate">{label}</span>
                ) : (
                  <Link href={href} className="hidden sm:inline hover:text-[#1D4ED8] truncate">
                    {label}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {/* Center: Desktop Global Search */}
      <div ref={searchRef} className="relative flex-1 max-w-md hidden md:block">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setSearchOpen(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchOpen(true);
            }}
            placeholder="Search by Name, Police ID, Rank, Department..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8] transition-all"
          />
        </div>

        {searchOpen && searchQuery.trim() !== "" && (
          <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden z-50">
            <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 text-[11px] font-semibold text-slate-500">
              Matching Personnel ({filteredPersonnel.length})
            </div>
            {filteredPersonnel.length === 0 ? (
              <div className="p-4 text-xs text-slate-500 text-center">No matching personnel found.</div>
            ) : (
              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {filteredPersonnel.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery("");
                      router.push(`/personnel/${p.id}`);
                    }}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-blue-50/60 transition-colors flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-xs font-semibold text-slate-900">{p.fullName}</p>
                      <p className="text-[11px] text-slate-500">
                        {p.rank} • {p.department}
                      </p>
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-[#1D4ED8] bg-blue-50 px-2 py-0.5 rounded">
                      {p.policeId}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right: Mobile Search Trigger, Help, Notifications, Profile */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        <button
          onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
          className="md:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100"
          title="Search Personnel"
        >
          <Search className="w-4 h-4" />
        </button>

        <button
          onClick={() => toast.info("RPNGC Police BioData Management System — Command & HR Registry")}
          className="hidden sm:inline-flex p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700"
          title="System Help"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Notifications Dropdown */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#DC2626] text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="fixed sm:absolute right-2 sm:right-0 left-2 sm:left-auto mt-2 sm:w-80 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden z-50">
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">Notifications</span>
                <button
                  onClick={markAllNotificationsRead}
                  className="text-[11px] font-semibold text-[#1D4ED8] hover:underline"
                >
                  Mark all as read
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <div className="p-5 text-xs text-slate-500 text-center">No notifications yet.</div>
                ) : (
                  notifications.slice(0, 5).map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        markNotificationRead(n.id);
                        setNotifOpen(false);
                        router.push(n.link);
                      }}
                      className={`px-4 py-3 cursor-pointer hover:bg-slate-50 transition-colors ${
                        !n.read ? "bg-blue-50/40" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-slate-900">{n.title}</p>
                        {!n.read && <span className="w-2 h-2 rounded-full bg-[#1D4ED8]" />}
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">{n.message}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                    </div>
                  ))
                )}
              </div>
              <Link
                href="/notifications"
                onClick={() => setNotifOpen(false)}
                className="block text-center py-2.5 text-xs font-semibold text-[#1D4ED8] bg-slate-50 border-t border-slate-200 hover:bg-slate-100"
              >
                View All Notifications
              </Link>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div ref={profileRef} className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 pl-1 pr-1 py-1 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-[#172554] text-white text-xs font-bold flex items-center justify-center shrink-0">
              AC
            </div>
            <div className="hidden sm:block text-left leading-tight">
              <p className="text-xs font-semibold text-slate-900">Admin User</p>
              <p className="text-[10px] text-slate-500">Super Admin</p>
            </div>
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50">
              <div className="px-3.5 py-2 border-b border-slate-100">
                <p className="text-xs font-semibold text-slate-900">Admin Commissioner</p>
                <p className="text-[11px] text-slate-500">admin@gmail.com</p>
              </div>
              <Link
                href="/settings"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50"
              >
                <User className="w-3.5 h-3.5 text-slate-500" />
                Admin Profile
              </Link>
              <Link
                href="/settings"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50"
              >
                <Settings className="w-3.5 h-3.5 text-slate-500" />
                System Settings
              </Link>
              <button
                onClick={() => {
                  setProfileOpen(false);
                  toast.success("Signed out");
                  router.push("/login");
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-[#DC2626] hover:bg-rose-50 border-t border-slate-100 mt-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Search Bar Drawer */}
      {mobileSearchOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bg-white border-b border-slate-200 p-3 shadow-md z-30">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, Police ID, rank, department..."
              className="w-full pl-9 pr-8 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg"
            />
            <button
              onClick={() => {
                setMobileSearchOpen(false);
                setSearchQuery("");
              }}
              className="p-1 text-slate-400 hover:text-slate-700 absolute right-2 top-1/2 -translate-y-1/2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {searchQuery.trim() !== "" && (
            <div className="mt-2 max-h-56 overflow-y-auto divide-y divide-slate-100 border border-slate-200 rounded-lg">
              {filteredPersonnel.length === 0 ? (
                <p className="p-3 text-xs text-slate-500 text-center">No matching personnel.</p>
              ) : (
                filteredPersonnel.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setMobileSearchOpen(false);
                      setSearchQuery("");
                      router.push(`/personnel/${p.id}`);
                    }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-blue-50 flex items-center justify-between"
                  >
                    <span className="font-semibold text-slate-900">{p.fullName}</span>
                    <span className="font-mono text-[#1D4ED8]">{p.policeId}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}