"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  ArrowLeft,
  ShieldAlert,
  Home,
  SlidersHorizontal,
  Lock,
  RotateCcw,
  Headphones,
} from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between relative overflow-hidden select-none">
      {/* High-tech Admin Glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Admin Navbar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-10 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <div>
            <span className="text-lg font-black tracking-tight text-white">
              3S MEDICARE
            </span>
            <span className="block text-[10px] font-bold text-blue-400 uppercase tracking-widest -mt-1">
              Admin Control Panel
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
            <Lock className="w-3 h-3 text-emerald-400" />
            <span>SECURE CONSOLE</span>
          </span>
        </div>
      </header>

      {/* Main Admin 404 Hero */}
      <main className="flex-1 flex items-center justify-center px-6 py-12 relative z-10">
        <div className="max-w-2xl w-full text-center space-y-8">
          {/* 404 Visual Badge */}
          <div className="relative inline-flex items-center justify-center">
            <span className="text-8xl sm:text-9xl md:text-[140px] font-black tracking-tighter text-slate-800/80 font-mono">
              404
            </span>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative p-4 sm:p-5 rounded-3xl bg-slate-800/90 shadow-2xl border border-slate-700/80 backdrop-blur-xl animate-pulse">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <ShieldAlert className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>
              </div>
            </div>
          </div>

          {/* Text Area */}
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
              [ 404: RESOURCE_NOT_FOUND ]
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              Administrative View Not Found
            </h1>

            <p className="text-sm sm:text-base text-slate-400 max-w-lg mx-auto leading-relaxed">
              The requested administration module, hospital record, or management view does
              not exist or you may not possess the required privilege level.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.history.back();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700/80 text-slate-200 text-xs sm:text-sm font-bold shadow-xs transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Go Back</span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Admin Dashboard</span>
            </Link>

            <button
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.location.reload();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700/80 text-slate-300 text-xs sm:text-sm font-bold transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reload Console</span>
            </button>
          </div>

          {/* Admin Terminal Hint */}
          <div className="pt-6">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-left max-w-md mx-auto font-mono text-xs text-slate-400 space-y-1">
              <div className="flex items-center gap-2 text-slate-500 border-b border-slate-800/80 pb-1.5 mb-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                <span className="text-[10px] ml-1">SYSTEM_EVENT_MONITOR</span>
              </div>
              <p className="text-slate-400">
                <span className="text-blue-400">$</span> route.verify --status: <span className="text-rose-400">404</span>
              </p>
              <p className="text-slate-500 text-[11px]">
                Endpoint was unreachable. Return to main dashboard.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-6 text-center text-xs text-slate-500 relative z-10 border-t border-slate-800">
        <p>© {new Date().getFullYear()} 3S Medicare Management Platform. Authorized Personnel Only.</p>
      </footer>
    </div>
  );
}
