"use client";

import React, { useState, useMemo } from "react";
import { useGetDiagnosticTestsQuery } from "@/redux/features/diagnostic-test/diagnosticTestApi";
import DiagnosticTestStats from "@/components/admin/diagnostic-tests/DiagnosticTestStats";
import DiagnosticTestFilters from "@/components/admin/diagnostic-tests/DiagnosticTestFilters";
import DiagnosticTestTable from "@/components/admin/diagnostic-tests/DiagnosticTestTable";
import CreateDiagnosticTestModal from "@/components/modal/diagnostic-test/CreateDiagnosticTestModal";

export default function DiagnosticTestsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [page, setPage] = useState(1);
  const limit = 10;

  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const queryParams = useMemo(() => {
    const params: {
      page: number;
      limit: number;
      searchTerm?: string;
      status?: string;
      category?: string;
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
    if (categoryFilter && categoryFilter !== "all") {
      params.category = categoryFilter;
    }
    return params;
  }, [page, limit, searchTerm, statusFilter, categoryFilter]);

  const { data: response, isLoading } = useGetDiagnosticTestsQuery(queryParams);

  const tests = useMemo(() => {
    return response?.data || [];
  }, [response?.data]);

  const total = response?.meta?.total ?? tests.length;
  const totalPages = response?.meta?.totalPages ?? (Math.ceil(total / limit) || 1);

  const stats = useMemo(() => {
    const all = response?.data || [];
    const published = all.filter((t) => t.status === "published").length;
    const mostBooked = all.filter((t) => t.isMostBooked).length;
    return {
      total: response?.meta?.total ?? all.length,
      published,
      mostBooked,
    };
  }, [response]);

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Diagnostic Tests
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Manage clinical tests, pricing discounts, turnaround delivery times, and laboratory partner assignments.
        </p>
      </div>

      {/* Stats Cards */}
      <DiagnosticTestStats stats={stats} />

      {/* Filters & Actions */}
      <DiagnosticTestFilters
        searchTerm={searchTerm}
        onSearchChange={(val) => {
          setSearchTerm(val);
          setPage(1);
        }}
        statusFilter={statusFilter}
        onStatusChange={(val) => {
          setStatusFilter(val);
          setPage(1);
        }}
        categoryFilter={categoryFilter}
        onCategoryChange={(val) => {
          setCategoryFilter(val);
          setPage(1);
        }}
        onOpenCreate={() => setIsCreateOpen(true)}
      />

      {/* Tests Table */}
      <DiagnosticTestTable
        tests={tests}
        isLoading={isLoading}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {/* Create Modal */}
      <CreateDiagnosticTestModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </div>
  );
}
