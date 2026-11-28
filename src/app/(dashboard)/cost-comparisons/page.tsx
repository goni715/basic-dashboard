"use client";

import React, { useState, useMemo } from "react";
import {
  useGetComparisonsQuery,
  useGetComparisonStatsQuery,
} from "@/redux/features/comparison/comparisonApi";
import ComparisonStats from "@/components/admin/comparisons/ComparisonStats";
import ComparisonFilters from "@/components/admin/comparisons/ComparisonFilters";
import ComparisonTable from "@/components/admin/comparisons/ComparisonTable";
import CreateComparisonModal from "@/components/modal/comparison/CreateComparisonModal";

export default function CostComparisonsPage() {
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

  const { data: response, isLoading } = useGetComparisonsQuery(queryParams);
  const { data: statsResponse } = useGetComparisonStatsQuery();

  const comparisons = useMemo(() => {
    return response?.data || [];
  }, [response?.data]);

  const total = response?.meta?.total ?? comparisons.length;
  const totalPages = response?.meta?.totalPages ?? (Math.ceil(total / limit) || 1);

  // Extract distinct categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    comparisons.forEach((c) => {
      if (c.category) set.add(c.category);
    });
    return Array.from(set).sort();
  }, [comparisons]);

  const stats = useMemo(() => {
    const all = comparisons;
    const published = all.filter((c) => c.status === "published").length;
    return {
      total: response?.meta?.total ?? all.length,
      published,
      treatments: statsResponse?.data?.totalTreatments || all.length,
      maxSaving: statsResponse?.data?.maxPossibleSaving || "87%",
    };
  }, [comparisons, response, statsResponse]);

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Cost Comparisons
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Manage side-by-side medical treatment costs, budget estimates, recovery timelines, and visa details.
        </p>
      </div>

      {/* Stats Cards */}
      <ComparisonStats stats={stats} />

      {/* Filters & Actions */}
      <ComparisonFilters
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
        categories={categories}
        onOpenCreate={() => setIsCreateOpen(true)}
      />

      {/* Comparisons Table */}
      <ComparisonTable
        comparisons={comparisons}
        isLoading={isLoading}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {/* Create Modal */}
      <CreateComparisonModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </div>
  );
}
