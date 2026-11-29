import React from "react";
import { ITutorialStats } from "@/types/admin-tutorial.type";
import { Loader2 } from "lucide-react";

interface AdminTutorialStatsProps {
  stats?: ITutorialStats;
  isLoading?: boolean;
}

export default function AdminTutorialStats({ stats, isLoading }: AdminTutorialStatsProps) {
  const cards = [
    {
      title: "Total Tutorials",
      value: stats ? String(stats.total) : "0",
      description: "All tutorials",
    },
    {
      title: "Published Tutorials",
      value: stats ? String(stats.published) : "0",
      description: "Visible in patient app",
    },
    {
      title: "Featured Tutorials",
      value: stats ? String(stats.featured) : "0",
      description: "Highlighted",
    },
    {
      title: "Draft Tutorials",
      value: stats ? String(stats.draft) : "0",
      description: "Need review",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <div
          key={i}
          className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between transition-all hover:shadow-md min-h-[110px]"
        >
          {isLoading ? (
            <div className="flex items-center gap-2 text-slate-300 py-1">
              <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
            </div>
          ) : (
            <h2 className="text-3xl font-black text-blue-600 mb-1">{card.value}</h2>
          )}
          <div>
            <p className="text-slate-900 text-sm font-bold">{card.title}</p>
            <p className="text-slate-500 text-xs mt-1">{card.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
