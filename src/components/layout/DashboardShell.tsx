"use client";

import React, { Suspense, useState } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { cn } from "@/lib/utils";

function DashboardShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname === "/login") {
    return <div className="min-h-screen w-full overflow-x-hidden">{children}</div>;
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F8FAFC] flex">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <div
        className={cn(
          "flex-1 flex flex-col min-w-0 max-w-full transition-all duration-200",
          collapsed ? "lg:pl-[72px]" : "lg:pl-64"
        )}
      >
        <Topbar onOpenMobile={() => setMobileOpen(true)} />
        <main className="flex-1 px-3.5 py-4 sm:px-6 sm:py-6 max-w-[1600px] w-full mx-auto min-w-0">
          {children}
        </main>
        <footer className="no-print border-t border-slate-200 bg-white px-4 sm:px-6 py-3 text-[11px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <span>Royal Papua New Guinea Constabulary — Police BioData Management System</span>
          <span className="font-medium text-slate-600">Personnel & Command Registry</span>
        </footer>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8FAFC]" />}>
      <DashboardShellInner>{children}</DashboardShellInner>
    </Suspense>
  );
}