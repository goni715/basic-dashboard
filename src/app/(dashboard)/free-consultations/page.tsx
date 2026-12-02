"use client";

import { Suspense, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import {
  MessageSquareHeart,
  Clock,
  PhoneCall,
  CheckCircle2,
  ClipboardList,
} from "lucide-react";
import FreeConsultationFilters from "@/components/admin/free-consultations/FreeConsultationFilters";
import FreeConsultationTable from "@/components/admin/free-consultations/FreeConsultationTable";
import { useGetFreeConsultationsQuery } from "@/redux/features/free-consultation/freeConsultationApi";

function FreeConsultationsPageContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchTerm = searchParams.get("searchTerm") || "";
  const status = searchParams.get("status") || "all";
  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || 10;

  const updateQuery = useCallback(
    (updates: Record<string, string | number | null | undefined>) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (
          value === null ||
          value === undefined ||
          value === "" ||
          value === "all" ||
          (key === "page" && Number(value) <= 1) ||
          (key === "limit" && Number(value) === 10)
        ) {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      });

      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams]
  );

  const handleSearchChange = useDebouncedCallback((val: string) => {
    updateQuery({ searchTerm: val.trim() || null, page: null });
  }, 400);

  const handleStatusChange = (val: string) => {
    updateQuery({ status: val, page: null });
  };

  const handlePageChange = (newPage: number) => {
    updateQuery({ page: newPage });
  };

  const handleLimitChange = (newLimit: number) => {
    updateQuery({ limit: newLimit, page: null });
  };

  const handleResetFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  const queryArgs: Record<string, string | number> = {
    page,
    limit,
  };
  if (searchTerm) queryArgs.searchTerm = searchTerm;
  if (status && status !== "all") queryArgs.status = status;

  const { data, isLoading, isFetching } = useGetFreeConsultationsQuery(queryArgs);

  const items = data?.data || [];
  const meta = data?.meta;
  const summary = data?.summary || {
    total: 0,
    pending: 0,
    contacted: 0,
    in_progress: 0,
    completed: 0,
    cancelled: 0,
  };

  const statCards = [
    {
      label: "Total Inquiries",
      value: summary.total,
      icon: ClipboardList,
      bg: "bg-blue-50",
      text: "text-blue-600",
    },
    {
      label: "Pending Review",
      value: summary.pending,
      icon: Clock,
      bg: "bg-amber-50",
      text: "text-amber-600",
    },
    {
      label: "Follow-Up Active",
      value: summary.contacted + summary.in_progress,
      icon: PhoneCall,
      bg: "bg-sky-50",
      text: "text-sky-600",
    },
    {
      label: "Completed",
      value: summary.completed,
      icon: CheckCircle2,
      bg: "bg-emerald-50",
      text: "text-emerald-600",
    },
  ];

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-600 to-teal-500 text-white flex items-center justify-center shadow-sm shadow-blue-500/20">
              <MessageSquareHeart className="h-5 w-5" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Free Consultations &amp; Follow-Ups
            </h1>
          </div>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            View patient-submitted free consultation queries, manage follow-up status, add coordinator notes, and track activity history.
          </p>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3.5"
            >
              <div
                className={`w-10 h-10 rounded-xl ${card.bg} ${card.text} flex items-center justify-center shrink-0`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">{card.label}</p>
                <p className="text-xl font-bold text-slate-900 mt-0.5">
                  {card.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter and Search Bar */}
      <FreeConsultationFilters
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        status={status}
        onStatusChange={handleStatusChange}
        onReset={handleResetFilters}
      />

      {/* Inquiries Data Table */}
      <FreeConsultationTable
        items={items}
        meta={meta}
        isLoading={isLoading}
        isFetching={isFetching}
        page={page}
        onPageChange={handlePageChange}
        limit={limit}
        onLimitChange={handleLimitChange}
      />
    </div>
  );
}

export default function FreeConsultationsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-slate-500 text-sm">
          Loading free consultation inquiries...
        </div>
      }
    >
      <FreeConsultationsPageContent />
    </Suspense>
  );
}
