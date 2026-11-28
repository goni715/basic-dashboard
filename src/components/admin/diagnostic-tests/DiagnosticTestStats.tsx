"use client";

import React from "react";
import { Microscope, CheckCircle2, TrendingUp } from "lucide-react";

interface DiagnosticTestStatsProps {
  stats: {
    total: number;
    published: number;
    mostBooked: number;
  };
}

export default function DiagnosticTestStats({ stats }: DiagnosticTestStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Total Tests */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
          <Microscope className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Total Diagnostic Tests</p>
          <h3 className="text-xl font-bold text-slate-800">{stats.total}</h3>
        </div>
      </div>

      {/* Published */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Published Tests</p>
          <h3 className="text-xl font-bold text-slate-800">{stats.published}</h3>
        </div>
      </div>

      {/* Most Booked */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
          <TrendingUp className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Most Booked Featured</p>
          <h3 className="text-xl font-bold text-slate-800">{stats.mostBooked}</h3>
        </div>
      </div>
    </div>
  );
}
