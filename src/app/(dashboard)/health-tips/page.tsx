"use client";

import React, { useState, useMemo } from "react";
import HealthTipStats from "@/components/admin/health-tips/HealthTipStats";
import HealthTipFilters from "@/components/admin/health-tips/HealthTipFilters";
import HealthTipTable from "@/components/admin/health-tips/HealthTipTable";
import { useGetHealthTipsQuery } from "@/redux/features/health-tip/healthTipApi";
import { useGetCategoryDropdownQuery } from "@/redux/features/tip-category/tipCategoryApi";

export default function AdminHealthTipsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryIdFilter, setCategoryIdFilter] = useState("all");
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data: dropdownResponse } = useGetCategoryDropdownQuery();
  const categories = dropdownResponse?.data || [];

  const queryParams = useMemo(() => {
    const params: {
      page: number;
      limit: number;
      searchTerm?: string;
      status?: string;
      categoryId?: string;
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
    if (categoryIdFilter && categoryIdFilter !== "all") {
      params.categoryId = categoryIdFilter;
    }
    return params;
  }, [page, limit, searchTerm, statusFilter, categoryIdFilter]);

  const { data: response, isLoading } = useGetHealthTipsQuery(queryParams);

  // Client-side fallback filter if backend does not filter searchTerm or category
  const tips = useMemo(() => {
    let list = response?.data || [];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      list = list.filter(
        (t) =>
          t.title?.toLowerCase().includes(term) ||
          t.authorName?.toLowerCase().includes(term) ||
          t.summary?.toLowerCase().includes(term)
      );
    }

    if (statusFilter && statusFilter !== "all") {
      list = list.filter(
        (t) => t.status?.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    if (categoryIdFilter && categoryIdFilter !== "all") {
      list = list.filter(
        (t) =>
          t.categoryId === categoryIdFilter ||
          t.category?._id === categoryIdFilter
      );
    }

    return list;
  }, [response?.data, searchTerm, statusFilter, categoryIdFilter]);

  const total = response?.meta?.total ?? tips.length;
  const totalPages =
    response?.meta?.totalPages ?? (Math.ceil(total / limit) || 1);

  // Stats calculation
  const stats = useMemo(() => {
    const all = response?.data || [];
    const published = all.filter(
      (t) => t.status?.toLowerCase() === "published"
    ).length;
    const draft = all.filter(
      (t) => t.status?.toLowerCase() === "draft"
    ).length;
    const totalViews = all.reduce((sum, t) => sum + (t.viewsCount || 0), 0);

    return {
      total: response?.meta?.total ?? all.length,
      published,
      draft,
      totalViews,
    };
  }, [response?.data, response?.meta?.total]);

  const handleReset = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setCategoryIdFilter("all");
    setPage(1);
  };

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Health Tips Management
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm">
          Create, edit, and organize wellness tips and preventive advice shown to patients.
        </p>
      </div>

      {/* Stats Cards */}
      <HealthTipStats
        total={stats.total}
        published={stats.published}
        draft={stats.draft}
        totalViews={stats.totalViews}
      />

      {/* Filters & Actions */}
      <HealthTipFilters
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
        categoryIdFilter={categoryIdFilter}
        onCategoryChange={(val) => {
          setCategoryIdFilter(val);
          setPage(1);
        }}
        categories={categories}
        onReset={handleReset}
      />

      {/* Health Tips Table */}
      <HealthTipTable
        tips={tips}
        isLoading={isLoading}
        total={total}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
