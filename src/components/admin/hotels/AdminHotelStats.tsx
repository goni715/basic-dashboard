"use client";

import { useGetHotelStatsQuery } from "@/redux/features/hotel/hotelApi";
import { IAdminHotelStat } from "@/types/admin-hotel.type";

interface AdminHotelStatsProps {
  stats?: IAdminHotelStat[];
}

export default function AdminHotelStats({ stats: propStats }: AdminHotelStatsProps) {
  const { data: statsRes, isLoading } = useGetHotelStatsQuery();

  const stats: IAdminHotelStat[] = propStats || [
    {
      title: "Total Hotels",
      value: isLoading ? "..." : String(statsRes?.data?.totalHotels ?? 0),
      description: "All hotel records",
    },
    {
      title: "Published Hotels",
      value: isLoading ? "..." : String(statsRes?.data?.publishedHotels ?? 0),
      description: "Visible in patient app",
    },
    {
      title: "Near Hospitals",
      value: isLoading ? "..." : String(statsRes?.data?.nearHospitals ?? 0),
      description: "Mapped to hospitals",
    },
    {
      title: "Draft Hotels",
      value: isLoading ? "..." : String(statsRes?.data?.draftHotels ?? 0),
      description: "Need review",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
          <h2 className="text-3xl font-black text-[#00A3C4] mb-1">{stat.value}</h2>
          <div>
            <p className="text-slate-900 text-sm font-bold">{stat.title}</p>
            <p className="text-slate-500 text-xs mt-1">{stat.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
