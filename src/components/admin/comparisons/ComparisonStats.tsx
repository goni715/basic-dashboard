"use client";

import React from "react";
import { GitCompare, Activity, Globe2, Percent } from "lucide-react";

interface ComparisonStatsProps {
  stats: {
    total: number;
    published: number;
    treatments: number;
    maxSaving: string;
  };
}

export default function ComparisonStats({ stats }: ComparisonStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Comparisons */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
          <GitCompare className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Total Comparisons</p>
          <h3 className="text-xl font-bold text-slate-800">{stats.total}</h3>
        </div>
      </div>

      {/* Published Comparisons */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
          <Globe2 className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Published Active</p>
          <h3 className="text-xl font-bold text-slate-800">{stats.published}</h3>
        </div>
      </div>

      {/* Treatments Count */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
          <Activity className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Treatments Covered</p>
          <h3 className="text-xl font-bold text-slate-800">{stats.treatments}</h3>
        </div>
      </div>

      {/* Max Savings */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
          <Percent className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Max Possible Savings</p>
          <h3 className="text-xl font-bold text-slate-800">{stats.maxSaving || "87%"}</h3>
        </div>
      </div>
    </div>
  );
}
