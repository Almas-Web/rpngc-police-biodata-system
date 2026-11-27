"use client";

import React, { useState } from "react";
import { Save, Trash2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { toast } from "sonner";

export default function SettingsPage() {
  const { settings, updateSettings, clearAllClientData } = useApp();
  const [tab, setTab] = useState<"General" | "Profile" | "Appearance" | "System">("General");

  const [form, setForm] = useState(settings);
  const [adminName, setAdminName] = useState("Admin Commissioner");
  const [adminEmail, setAdminEmail] = useState("admin@rpngc.gov.pg");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    toast.success("Settings saved to browser storage");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">System Settings</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Configure application preferences, profile & local data storage</p>
        </div>
        <button
          type="button"
          onClick={() => {
            clearAllClientData();
            toast.success("All browser-saved records cleared");
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-xs font-semibold text-[#DC2626]"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Reset All Client Data
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white p-2 rounded-xl border border-slate-200 flex items-center gap-1 overflow-x-auto">
        {(["General", "Profile", "Appearance", "System"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold ${
              tab === t ? "bg-[#1D4ED8] text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {t} Settings
          </button>
        ))}
      </div>

      <form onSubmit={handleSave} className="bg-white p-6 rounded-xl border border-slate-200 space-y-4 max-w-3xl">
        {tab === "General" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Application Name</label>
              <input value={form.appName} onChange={(e) => setForm({ ...form, appName: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Organization Name</label>
              <input value={form.organizationName} onChange={(e) => setForm({ ...form, organizationName: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Contact Email</label>
              <input value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} placeholder="hr@rpngc.gov.pg" className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Contact Phone</label>
              <input value={form.contactPhone} onChange={(e) => setForm({ ...form, contactPhone: e.target.value })} placeholder="+675 ..." className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Time Zone</label>
              <input value={form.timeZone} onChange={(e) => setForm({ ...form, timeZone: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Date Format</label>
              <select value={form.dateFormat} onChange={(e) => setForm({ ...form, dateFormat: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white">
                <option value="DD MMM YYYY">DD MMM YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              </select>
            </div>
          </div>
        )}

        {tab === "Profile" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Admin Display Name</label>
              <input value={adminName} onChange={(e) => setAdminName(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Admin Email</label>
              <input value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block font-semibold mb-1">New Password</label>
              <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Confirm Password</label>
              <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
          </div>
        )}

        {tab === "Appearance" && (
          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3.5 rounded-lg border border-slate-200">
              <span className="font-semibold text-slate-800">Compact Table & Card Density</span>
              <input type="checkbox" checked={form.compactLayout} onChange={(e) => setForm({ ...form, compactLayout: e.target.checked })} />
            </label>
            <label className="flex items-center justify-between p-3.5 rounded-lg border border-slate-200">
              <span className="font-semibold text-slate-800">Default Collapsed Sidebar</span>
              <input type="checkbox" checked={form.sidebarCollapsedDefault} onChange={(e) => setForm({ ...form, sidebarCollapsedDefault: e.target.checked })} />
            </label>
          </div>
        )}

        {tab === "System" && (
          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3.5 rounded-lg border border-slate-200">
              <span className="font-semibold text-slate-800">Enable Approval Queue Notifications</span>
              <input type="checkbox" checked={form.approvalAlerts} onChange={(e) => setForm({ ...form, approvalAlerts: e.target.checked })} />
            </label>
            <div>
              <label className="block font-semibold mb-1">Language Preference</label>
              <select value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white">
                <option value="English (PNG / Commonwealth)">English (PNG / Commonwealth)</option>
                <option value="Tok Pisin (Administrative)">Tok Pisin (Administrative)</option>
              </select>
            </div>
          </div>
        )}

        <div className="pt-3 border-t border-slate-100 flex justify-end">
          <button type="submit" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs font-semibold">
            <Save className="w-3.5 h-3.5" /> Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}