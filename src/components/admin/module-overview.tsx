"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import Link from "next/link";
import { useGetModuleOverviewQuery } from "@/redux/features/dashboard/dashboardApi";

export default function ModuleOverview() {
  const { data: response, isLoading } = useGetModuleOverviewQuery();
  const overview = response?.data;

  const modules = [
    {
      name: "Doctors",
      total: overview?.doctors?.total ?? 0,
      pending: overview?.doctors?.pending ?? 0,
      href: "/doctors",
      icon: User,
      color: "text-blue-500",
      bg: "bg-blue-50",
    },
    {
      name: "Hospitals",
      total: overview?.hospitals?.total ?? 0,
      pending: overview?.hospitals?.pending ?? 0,
      href: "/hospitals",
      icon: Building2,
      color: "text-teal-500",
      bg: "bg-teal-50",
    },
    {
      name: "Patients",
      total: overview?.patients?.total ?? 0,
      pending: overview?.patients?.pending ?? 0,
      href: "/patients",
      icon: Users,
      color: "text-emerald-500",
      bg: "bg-emerald-50",
    },
    {
      name: "Appointments",
      total: overview?.appointments?.total ?? 0,
      pending: overview?.appointments?.pending ?? 0,
      href: "/appointments",
      icon: Calendar,
      color: "text-purple-500",
      bg: "bg-purple-50",
    },
    {
      name: "Medicines",
      total: overview?.medicines?.total ?? 0,
      pending: overview?.medicines?.pending ?? 0,
      href: "/medicines",
      icon: Link2,
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      name: "Reports",
      total: overview?.reports?.total ?? 0,
      pending: overview?.reports?.pending ?? 0,
      href: "/reports",
      icon: FileText,
      color: "text-red-500",
      bg: "bg-red-50",
    },
    {
      name: "Travel",
      total: overview?.travel?.total ?? 0,
      pending: overview?.travel?.pending ?? 0,
      href: "#",
      icon: Plane,
      color: "text-sky-500",
      bg: "bg-sky-50",
    },
    {
      name: "Hotels",
      total: overview?.hotels?.total ?? 0,
      pending: overview?.hotels?.pending ?? 0,
      href: "/hotels",
      icon: Hotel,
      color: "text-indigo-500",
      bg: "bg-indigo-50",
    },
    {
      name: "Health Tips",
      total: overview?.healthTips?.total ?? 0,
      pending: overview?.healthTips?.pending ?? 0,
      href: "/health-tips",
      icon: Lightbulb,
      color: "text-green-500",
      bg: "bg-green-50",
    },
    {
      name: "Tutorials",
      total: overview?.tutorials?.total ?? 0,
      pending: overview?.tutorials?.pending ?? 0,
      href: "/tutorials",
      icon: PlaySquare,
      color: "text-violet-500",
      bg: "bg-violet-50",
    },
    {
      name: "Support",
      total: overview?.support?.total ?? 0,
      pending: overview?.support?.pending ?? 0,
      href: "/supports",
      icon: HeadphonesIcon,
      color: "text-rose-500",
      bg: "bg-rose-50",
    },
    {
      name: "Payments",
      total: overview?.payments?.total ?? 0,
      pending: overview?.payments?.pending ?? 0,
      href: "/agent-patients",
      icon: TakaIcon,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  if (isLoading) {
    return (
      <Card className="rounded-2xl border-none shadow-sm bg-white">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-bold text-slate-900">Module Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 animate-pulse">
                <div className="h-8 w-8 rounded-lg bg-slate-100" />
                <div className="flex flex-col gap-1.5">
                  <div className="h-4 w-16 bg-slate-200 rounded" />
                  <div className="h-3 w-12 bg-slate-100 rounded" />
                  <div className="h-3 w-14 bg-slate-100 rounded" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-2xl border-none shadow-sm bg-white">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-bold text-slate-900">Module Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {modules.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <div key={i} className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 hover:shadow-sm transition-shadow">
                <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg", mod.bg, mod.color)}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-semibold text-sm text-slate-900">{mod.name}</span>
                  <span className="text-xs text-slate-500">Total: {mod.total}</span>
                  <span className="text-[11px] font-medium text-orange-500">Pending: {mod.pending}</span>
                </div>
                <Link href={mod.href} className={cn("text-xs font-semibold hover:underline mt-1 flex items-center gap-1", mod.color)}>
                  <span className="text-[10px]">👁</span> View
                </Link>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
