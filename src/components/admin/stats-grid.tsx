"use client";

import { Card, CardContent } from "@/components/ui/card";
import { 
  User, 
  Building2, 
  Users, 
  Calendar, 
  Link2, 
  FileText, 
  Plane, 
  Hotel, 
  Lightbulb, 
  PlaySquare, 
  HeadphonesIcon
} from "lucide-react";
import TakaIcon from "@/components/icons/TakaIcon";
import { cn } from "@/lib/utils";
import { useGetStatsQuery } from "@/redux/features/dashboard/dashboardApi";

export default function StatsGrid() {
  const { data: statsResponse, isLoading } = useGetStatsQuery();
  const data = statsResponse?.data;

  // Helper formatters
  const formatNumber = (num?: number | null) => {
    return (num ?? 0).toLocaleString();
  };

  const formatCurrency = (amount?: number | null) => {
    return `৳${(amount ?? 0).toLocaleString()}`;
  };

  const stats = [
    {
      title: "Total Doctors",
      value: formatNumber(data?.doctors?.total ?? data?.totalDoctors),
      description: `${formatNumber(data?.doctors?.published ?? data?.publishedDoctors)} published`,
      icon: User,
      iconColor: "text-blue-500",
      iconBg: "bg-blue-50",
    },
    {
      title: "Total Hospitals",
      value: formatNumber(data?.hospitals?.total ?? data?.totalHospitals),
      description: `${formatNumber(data?.hospitals?.published ?? data?.publishedHospitals)} published`,
      icon: Building2,
      iconColor: "text-teal-500",
      iconBg: "bg-teal-50",
    },
    {
      title: "Total Patients",
      value: formatNumber(data?.patients?.total ?? data?.totalPatients),
      description: `${formatNumber(data?.patients?.active ?? data?.activePatients)} active`,
      icon: Users,
      iconColor: "text-emerald-500",
      iconBg: "bg-emerald-50",
    },
    {
      title: "Appointments",
      value: formatNumber(data?.appointments?.total ?? data?.totalAppointments),
      description: `${formatNumber(data?.appointments?.upcoming ?? data?.upcomingAppointments)} upcoming`,
      icon: Calendar,
      iconColor: "text-purple-500",
      iconBg: "bg-purple-50",
    },
    {
      title: "Medicine Requests",
      value: formatNumber(data?.medicineRequests?.total ?? data?.totalMedicineRequests),
      description: `${formatNumber(data?.medicineRequests?.pending ?? data?.pendingMedicineRequests)} pending review`,
      icon: Link2,
      iconColor: "text-orange-500",
      iconBg: "bg-orange-50",
    },
    {
      title: "Medical Reports",
      value: formatNumber(data?.medicalReports?.total ?? data?.totalMedicalReports ?? data?.totalReports),
      description: `${formatNumber(data?.medicalReports?.pending ?? data?.pendingReports)} pending verification`,
      icon: FileText,
      iconColor: "text-red-500",
      iconBg: "bg-red-50",
    },
    {
      title: "Travel Requests",
      value: formatNumber(data?.travelRequests?.total ?? data?.totalTravelRequests ?? 0),
      description: `${formatNumber(data?.travelRequests?.active ?? data?.activeTravelRequests ?? 0)} active requests`,
      icon: Plane,
      iconColor: "text-sky-500",
      iconBg: "bg-sky-50",
    },
    {
      title: "Hotels",
      value: formatNumber(data?.hotels?.total ?? data?.totalHotels ?? 0),
      description: `${formatNumber(data?.hotels?.published ?? data?.publishedHotels ?? 0)} published`,
      icon: Hotel,
      iconColor: "text-indigo-500",
      iconBg: "bg-indigo-50",
    },
    {
      title: "Health Tips",
      value: formatNumber(data?.healthTips?.total ?? data?.totalHealthTips),
      description: `${formatNumber(data?.healthTips?.published ?? data?.publishedHealthTips)} published`,
      icon: Lightbulb,
      iconColor: "text-green-500",
      iconBg: "bg-green-50",
    },
    {
      title: "Tutorials",
      value: formatNumber(data?.tutorials?.total ?? data?.totalTutorials ?? 0),
      description: `${formatNumber(data?.tutorials?.published ?? data?.publishedTutorials ?? 0)} published`,
      icon: PlaySquare,
      iconColor: "text-violet-500",
      iconBg: "bg-violet-50",
    },
    {
      title: "Support Tickets",
      value: formatNumber(data?.supportTickets?.total ?? data?.totalSupportTickets),
      description: `${formatNumber(data?.supportTickets?.open ?? data?.openSupportTickets)} Open tickets`,
      icon: HeadphonesIcon,
      iconColor: "text-rose-500",
      iconBg: "bg-rose-50",
    },
    {
      title: "Revenue",
      value: formatCurrency(data?.revenue?.total ?? data?.totalRevenue),
      description: data?.revenue?.thisMonth !== undefined && data?.revenue?.thisMonth > 0
        ? `This month: ${formatCurrency(data.revenue.thisMonth)}`
        : "This month",
      icon: TakaIcon,
      iconColor: "text-emerald-600",
      iconBg: "bg-emerald-50",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <Card key={i} className="rounded-2xl border-none shadow-sm animate-pulse">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-slate-100 shrink-0" />
              <div className="flex flex-col gap-1.5 flex-1">
                <div className="h-6 w-20 bg-slate-200 rounded-md" />
                <div className="h-3.5 w-24 bg-slate-100 rounded-md" />
                <div className="h-3 w-16 bg-slate-100 rounded-md" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <Card key={i} className="rounded-2xl border-none shadow-sm hover:shadow-md transition-shadow bg-white">
            <CardContent className="p-5 flex items-center gap-4">
              <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl", stat.iconBg, stat.iconColor)}>
                <Icon className="h-6 w-6" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[22px] font-bold text-slate-900 leading-none tracking-tight">{stat.value}</span>
                <span className="text-[13px] font-semibold text-slate-700">{stat.title}</span>
                <span className="text-xs text-slate-500 mt-0.5">{stat.description}</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
