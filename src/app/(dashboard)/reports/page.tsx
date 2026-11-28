"use client";

import React, { useState, useMemo } from "react";
import AdminReportTable from "@/components/admin/reports/AdminReportTable";
import { useGetAllTestReportsQuery } from "@/redux/features/test-report/testReportApi";
import { DUMMY_ADMIN_REPORTS } from "@/data/admin-report.data";
import { ITestReportItem } from "@/types/test-report.type";

export default function AdminReportsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const limit = 10;

  const queryParams = useMemo(() => {
    const params: {
      page: number;
      limit: number;
      searchTerm?: string;
      status?: string;
    } = {
      page,
      limit,
    };
    if (searchTerm.trim()) {
      params.searchTerm = searchTerm.trim();
    }
    if (statusFilter && statusFilter !== "all") {
      params.status = statusFilter;
    }
    return params;
  }, [page, limit, searchTerm, statusFilter]);

  const { data: response, isLoading } = useGetAllTestReportsQuery(queryParams);

  // Normalize API data or fallback
  const reports: ITestReportItem[] = useMemo(() => {
    if (response?.data && response.data.length > 0) {
      return response.data;
    }
    // Fallback only if no server reports exist yet
    if (!isLoading && (!response?.data || response.data.length === 0)) {
      return (DUMMY_ADMIN_REPORTS as unknown as ITestReportItem[]);
    }
    return [];
  }, [response?.data, isLoading]);

  const total = response?.meta?.total ?? reports.length;
  const totalPages = response?.meta?.totalPages ?? (Math.ceil(total / limit) || 1);

  const handleReset = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setPage(1);
  };

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Medical Reports Management
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm">
          Review uploaded medical reports, verify test parameters, and manage patient diagnostics.
        </p>
      </div>

      {/* Note: The 4 stats cards were removed as per user request */}

      <AdminReportTable
        reports={reports}
        isLoading={isLoading}
        total={total}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        onReset={handleReset}
      />
    </div>
  );
}
