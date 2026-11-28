"use client";

import React from "react";
import { Package, CheckCircle2, Sparkles, Globe } from "lucide-react";

interface PackageStatsProps {
  total: number;
  published: number;
  draft: number;
  featured: number;
}

export default function PackageStats({
  total,
  published,
  draft,
  featured,
}: PackageStatsProps) {
  const cards = [
    {
      title: "Total Packages",
      value: total,
      description: "All medical & diagnostic packages",
      icon: Package,
      iconColor: "text-teal-600",
      bgColor: "bg-teal-50",
    },
    {
      title: "Published Packages",
      value: published,
      description: "Visible on website & app",
      icon: CheckCircle2,
      iconColor: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Draft / Pending",
      value: draft,
      description: "Unpublished or in draft",
      icon: Sparkles,
      iconColor: "text-amber-600",
      bgColor: "bg-amber-50",
    },
    {
      title: "Featured Packages",
      value: featured,
      description: "Highlighted on homepage",
      icon: Globe,
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div
            key={i}
            className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center justify-between"
          >
            <div>
              <p className="text-xs text-slate-500 font-medium">{card.title}</p>
              <h3 className="text-xl font-bold text-slate-900 mt-1">{card.value}</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">{card.description}</p>
            </div>
            <div
              className={`w-11 h-11 rounded-xl ${card.bgColor} ${card.iconColor} flex items-center justify-center`}
            >
              <Icon className="w-5 h-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
