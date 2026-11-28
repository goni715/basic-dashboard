"use client";

import React from "react";
import { Building2, CheckCircle2, XCircle } from "lucide-react";

interface LaboratoryStatsProps {
  stats: {
    total: number;
    active: number;
    inactive: number;
  };
}

export default function LaboratoryStats({ stats }: LaboratoryStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Total Laboratories */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
          <Building2 className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Total Laboratories</p>
          <h3 className="text-xl font-bold text-slate-800">{stats.total}</h3>
        </div>
      </div>

      {/* Active Labs */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Active Partners</p>
          <h3 className="text-xl font-bold text-slate-800">{stats.active}</h3>
        </div>
      </div>

      {/* Inactive Labs */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
          <XCircle className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Inactive</p>
          <h3 className="text-xl font-bold text-slate-800">{stats.inactive}</h3>
        </div>
      </div>
    </div>
  );
}
