"use client";

import React from "react";
import { Lightbulb, CheckCircle2, Sparkles, BookOpen } from "lucide-react";

interface HealthTipStatsProps {
  total: number;
  published: number;
  draft: number;
  totalViews: number;
}

export default function HealthTipStats({
  total,
  published,
  draft,
  totalViews,
}: HealthTipStatsProps) {
  const cards = [
    {
      title: "Total Health Tips",
      value: total,
      description: "All composed health articles",
      icon: BookOpen,
      iconColor: "text-teal-600",
      bgColor: "bg-teal-50",
    },
    {
      title: "Published Tips",
      value: published,
      description: "Visible in patient mobile app",
      icon: CheckCircle2,
      iconColor: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Draft / Review",
      value: draft,
      description: "Pending review or revision",
      icon: Sparkles,
      iconColor: "text-amber-600",
      bgColor: "bg-amber-50",
    },
    {
      title: "Total Readers / Views",
      value: totalViews,
      description: "Patient views & engagement",
      icon: Lightbulb,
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
            className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center justify-between"
          >
            <div>
              <p className="text-slate-500 text-xs font-medium">{card.title}</p>
              <h2 className="text-2xl font-bold text-slate-900 mt-1">
                {card.value}
              </h2>
              <p className="text-slate-400 text-[11px] mt-0.5">
                {card.description}
              </p>
            </div>
            <div
              className={`w-12 h-12 rounded-2xl ${card.bgColor} ${card.iconColor} flex items-center justify-center shrink-0`}
            >
              <Icon className="w-6 h-6" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
