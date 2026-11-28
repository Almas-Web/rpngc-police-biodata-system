"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, Loader2, KeyRound, Sparkles } from "lucide-react";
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
    <div className="min-h-screen bg-[#F3F6FA] flex flex-col lg:flex-row">
      {/* Left Institutional Panel */}
      <div className="lg:w-[52%] bg-gradient-to-br from-[#071126] via-[#0B1936] to-[#112A5A] text-white p-6 sm:p-9 lg:p-12 flex flex-col justify-center relative overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="pointer-events-none absolute -top-20 -left-20 w-80 h-80 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 w-80 h-80 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative z-10 max-w-xl w-full mx-auto lg:mx-0">
          {/* Full Uncropped Flag Image */}
          <div className="mb-6 rounded-2xl overflow-hidden border border-slate-400/30 bg-[#0A1326] shadow-[0_18px_40px_rgba(0,0,0,0.45)] p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(0,0,0,0.6)]">
            <img
              src="/images/rpngc-flag.jpg"
              alt="Royal Papua New Guinea Constabulary Flag"
              className="w-full max-h-64 sm:max-h-72 object-contain rounded-xl mx-auto block"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C273B]/90 border border-amber-300/25 text-amber-300 text-[11px] font-bold tracking-wider uppercase mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>RPNGC Enterprise Portal • Personnel & Command Registry</span>
          </div>

          <h1 className="text-3xl sm:text-[42px] font-extrabold tracking-tight leading-[1.12] text-white">
            Royal Papua New Guinea Constabulary
          </h1>

          <p className="text-lg sm:text-xl font-bold bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#FBBF24] bg-clip-text text-transparent mt-2">
            Police BioData Management System
          </p>

          <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
            Centralized personnel registry, service records, command postings, rank progression, training compliance, and administrative governance.
          </p>
        </div>
      </div>

      {/* Right Login Card */}
      <div className="flex-1 flex items-center justify-center p-5 sm:p-8 lg:p-10">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200/90 shadow-[0_14px_34px_rgba(15,23,42,0.08)] p-6 sm:p-8 transition-all duration-300">
          <div className="flex items-center gap-3.5 mb-5">
            <img
              src="/images/rpngc-crest.jpg"
              alt="RPNGC Crest"
              className="w-12 h-12 rounded-full object-contain bg-white border border-slate-200 shadow-sm shrink-0 p-0.5 transition-transform duration-300 hover:scale-105"
            />
            <div>
              <h2 className="text-xl font-bold text-slate-900">Administrative Sign In</h2>
              <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                Sign in to access personnel records and command modules.
              </p>
            </div>
          </div>

          {/* Demo Login Credentials Box */}
          <div className="mb-5 p-3.5 rounded-xl bg-gradient-to-r from-blue-50/90 via-indigo-50/70 to-sky-50/80 border border-blue-200/80 text-xs shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-bold text-[#0F172A] flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-[#1D4ED8]" />
                Demo Login Credentials
              </span>
              <button
                type="button"
                onClick={handleAutoFill}
                className="px-3 py-1 rounded-lg bg-gradient-to-r from-[#172554] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-blue-600 text-white text-[11px] font-semibold shadow-md hover:shadow-lg hover:shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 cursor-pointer"
              >
                Use Demo Login
              </button>
            </div>
            <p className="text-slate-700">
              Email: <span className="font-mono font-semibold text-slate-900">{DEMO_EMAIL}</span>
            </p>
            <p className="text-slate-700 mt-0.5">
              Password: <span className="font-mono font-semibold text-slate-900">{DEMO_PASS}</span>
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
                  className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#1D4ED8]"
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
                  className="w-full pl-9 pr-10 py-2.5 text-sm border border-slate-300 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#1D4ED8]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors duration-200 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-0.5">
              <label className="flex items-center gap-2 text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8] transition-all duration-150"
                />
                Remember session
              </label>
              <button
                type="button"
                onClick={handleAutoFill}
                className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300/80 text-amber-800 font-semibold shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 cursor-pointer"
              >
                Reset demo login
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#172554] via-[#1D4ED8] to-blue-600 hover:from-[#1D4ED8] hover:via-blue-600 hover:to-indigo-600 text-white text-sm font-semibold shadow-[0_8px_20px_rgba(29,78,216,0.32)] hover:shadow-[0_14px_28px_rgba(29,78,216,0.45)] transition-all duration-200 hover:-translate-y-1 active:translate-y-0 active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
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