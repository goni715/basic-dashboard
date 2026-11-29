"use client";

import React from "react";
import { Package, CheckCircle2, ShoppingBag, Clock, DollarSign } from "lucide-react";
import { IStoreStats } from "@/types/medical-store.type";

interface AdminMedicineStatsProps {
  stats?: Partial<IStoreStats>;
}

export default function AdminMedicineStats({ stats }: AdminMedicineStatsProps) {
  const statCards = [
    {
      title: "Total Products",
      value: stats?.totalProducts ?? 0,
      description: "Listed in medical store",
      icon: Package,
      color: "text-blue-600 bg-blue-50 border-blue-100",
    },
    {
      title: "Available / In Stock",
      value: stats?.availableProducts ?? 0,
      description: `${stats?.outOfStockProducts ?? 0} out of stock`,
      icon: CheckCircle2,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
    {
      title: "Customer Orders",
      value: stats?.totalOrders ?? 0,
      description: "Total placed orders",
      icon: ShoppingBag,
      color: "text-purple-600 bg-purple-50 border-purple-100",
    },
    {
      title: "Pending Orders",
      value: stats?.pendingOrders ?? 0,
      description: "Awaiting confirmation/dispatch",
      icon: Clock,
      color: "text-amber-600 bg-amber-50 border-amber-100",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((card, idx) => (
        <div
          key={idx}
          className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs flex flex-col justify-between transition-all hover:shadow-md"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-2xl sm:text-3xl font-black text-slate-800">
              {card.value}
            </span>
            <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${card.color}`}>
              <card.icon className="w-5 h-5" />
            </div>
          </div>
          <div>
            <p className="text-slate-900 text-xs sm:text-sm font-bold">{card.title}</p>
            <p className="text-slate-400 text-[11px] mt-0.5">{card.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
