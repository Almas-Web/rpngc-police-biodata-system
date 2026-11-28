"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Building2,
  Award,
  ArrowLeftRight,
  TrendingUp,
  GraduationCap,
  Medal,
  ShieldAlert,
  FileText,
  BarChart3,
  UserCog,
  History,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Personnel Management", href: "/personnel", icon: Users },
  { label: "Add New Personnel", href: "/personnel/add", icon: UserPlus },
  { label: "Departments & Units", href: "/departments", icon: Building2 },
  { label: "Ranks Management", href: "/ranks", icon: Award },
  { label: "Transfers & Postings", href: "/transfers", icon: ArrowLeftRight },
  { label: "Promotions", href: "/promotions", icon: TrendingUp },
  { label: "Education & Training", href: "/training", icon: GraduationCap },
  { label: "Awards & Achievements", href: "/awards", icon: Medal },
  { label: "Disciplinary Records", href: "/disciplinary-records", icon: ShieldAlert },
  { label: "Documents Management", href: "/documents", icon: FileText },
  { label: "Reports & Analytics", href: "/reports", icon: BarChart3 },
  { label: "User Management", href: "/users", icon: UserCog },
  { label: "Activity Logs", href: "/activity-logs", icon: History },
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Settings", href: "/settings", icon: Settings },
];

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}

export function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    toast.success("Signed out of RPNGC BioData Portal");
    router.push("/login");
  };

  const renderNavContent = (isMobile = false) => (
    <div className="flex flex-col h-full bg-[#0F172A] text-slate-200 select-none">
      {/* Brand Logo Header */}
      <div className="flex items-center justify-between h-16 px-3.5 border-b border-slate-800 shrink-0">
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 overflow-hidden min-w-0"
          onClick={() => isMobile && setMobileOpen(false)}
        >
          <img
            src="/images/rpngc-crest.jpg"
            alt="RPNGC Crest"
            className="w-9 h-9 rounded-full object-cover border border-blue-400/40 shrink-0 bg-white"
          />
          {(!collapsed || isMobile) && (
            <div className="leading-tight truncate">
              <div className="text-sm font-bold text-white tracking-wide truncate">RPNGC BIODATA</div>
              <div className="text-[10px] font-medium text-blue-300 uppercase tracking-wider truncate">
                Command Registry
              </div>
            </div>
          )}
        </Link>
        {isMobile ? (
          <button
            onClick={() => setMobileOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/personnel"
              ? pathname === "/personnel" || (pathname.startsWith("/personnel/") && pathname !== "/personnel/add")
              : pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => isMobile && setMobileOpen(false)}
              title={collapsed && !isMobile ? item.label : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all",
                isActive
                  ? "bg-[#1D4ED8] text-white shadow-sm"
                  : "text-slate-300 hover:bg-slate-800/80 hover:text-white",
                collapsed && !isMobile && "justify-center px-2"
              )}
            >
              <Icon className={cn("w-4 h-4 shrink-0", isActive ? "text-white" : "text-slate-400")} />
              {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}

        <button
          onClick={handleLogout}
          title={collapsed && !isMobile ? "Logout" : undefined}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium text-rose-400 hover:bg-rose-950/50 hover:text-rose-300 transition-all mt-2",
            collapsed && !isMobile && "justify-center px-2"
          )}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {(!collapsed || isMobile) && <span>Logout</span>}
        </button>
      </nav>

      {/* Bottom User Profile */}
      <div className="p-3 border-t border-slate-800 shrink-0 bg-slate-900/60">
        <div className={cn("flex items-center gap-3", collapsed && !isMobile && "justify-center")}>
          <div className="w-9 h-9 rounded-full bg-[#172554] border border-blue-500/40 flex items-center justify-center text-xs font-bold text-blue-200 shrink-0">
            AC
          </div>
          {(!collapsed || isMobile) && (
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">Admin Commissioner</p>
              <p className="text-[11px] text-slate-400 truncate">Super Admin • HQ Registry</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "no-print hidden lg:block fixed inset-y-0 left-0 z-30 border-r border-slate-800 transition-all duration-200",
          collapsed ? "w-[72px]" : "w-64"
        )}
      >
        {renderNavContent(false)}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs" onClick={() => setMobileOpen(false)} />
          <div className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">{renderNavContent(true)}</div>
        </div>
      )}
    </>
  );
}