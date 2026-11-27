"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Eye, EyeOff, Lock, Mail, Loader2, CheckCircle2, KeyRound } from "lucide-react";
import { toast } from "sonner";

const DEMO_EMAIL = "admin@gmail.com";
const DEMO_PASS = "123456";

export default function LoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASS);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAutoFill = () => {
    setIdentifier(DEMO_EMAIL);
    setPassword(DEMO_PASS);
    setError("");
    toast.info("Demo login credentials filled");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!identifier.trim() || !password.trim()) {
      setError("Please enter your email or username and password.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Welcome to RPNGC Police BioData Management System");
      router.push("/dashboard");
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      {/* Left Institutional Panel */}
      <div className="lg:w-1/2 bg-[#0F172A] text-white p-8 lg:p-14 flex flex-col justify-between">
        <div>
          <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-xl bg-[#172554] border border-blue-500/30 mb-8">
            <div className="w-9 h-9 rounded-lg bg-[#1D4ED8] flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider uppercase text-blue-200">RPNGC Enterprise Portal</p>
              <p className="text-[11px] text-slate-300 font-medium">Personnel & Command Registry</p>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight max-w-lg">
            Royal Papua New Guinea Constabulary
          </h1>
          <p className="text-lg sm:text-xl font-medium text-blue-300 mt-2">
            Police BioData Management System
          </p>
          <p className="text-sm text-slate-300 mt-4 max-w-md leading-relaxed">
            Centralized personnel registry, service records, command postings, rank progression, training compliance, and administrative governance.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          <div className="flex items-center gap-2.5 text-xs text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
            <span>Service Numbers, Rank Hierarchy, Departments & Units</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
            <span>Transfers, Promotions, Training, Awards & Audit Reporting</span>
          </div>
          <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400">
            Royal Papua New Guinea Constabulary • Official Personnel BioData Portal
          </div>
        </div>
      </div>

      {/* Right Login Card */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">Administrative Sign In</h2>
            <p className="text-xs text-slate-500 mt-1">
              Sign in to access personnel records and command modules.
            </p>
          </div>

          {/* Demo Login Credentials Box */}
          <div className="mb-5 p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-bold text-[#172554] flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-[#1D4ED8]" />
                Demo Login Credentials
              </span>
              <button
                type="button"
                onClick={handleAutoFill}
                className="text-[11px] font-semibold text-[#1D4ED8] hover:underline"
              >
                Use Demo Login
              </button>
            </div>
            <p className="text-slate-700">
              Email: <span className="font-mono font-semibold">{DEMO_EMAIL}</span>
            </p>
            <p className="text-slate-700 mt-0.5">
              Password: <span className="font-mono font-semibold">{DEMO_PASS}</span>
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-[#DC2626] font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email or Username
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="admin@gmail.com"
                  className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-9 pr-10 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                />
                Remember session
              </label>
              <button
                type="button"
                onClick={handleAutoFill}
                className="font-semibold text-[#1D4ED8] hover:underline"
              >
                Reset demo login
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-sm font-semibold shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In to Dashboard"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}