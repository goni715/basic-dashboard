"use client";

import React, { useState, useMemo } from "react";
import { Sparkles, Tag, CheckCircle2 } from "lucide-react";
import { IGetTipCategoriesResponse } from "@/types/tip-category.type";
import { useGetTipCategoriesQuery } from "@/redux/features/tip-category/tipCategoryApi";
import TipCategoryFilters from "@/components/admin/tip-categories/TipCategoryFilters";
import TipCategoryTable from "@/components/admin/tip-categories/TipCategoryTable";
import CreateTipCategoryModal from "@/components/modal/tip-category/CreateTipCategoryModal";

export default function TipCategoriesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const limit = 10;

  const [isCreateOpen, setIsCreateOpen] = useState(false);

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

  const { data: response, isLoading } = useGetTipCategoriesQuery(queryParams);

  const categories = useMemo(() => {
    let list = response?.data || [];
    // Client-side fallback filter if backend does not filter searchTerm or status
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      list = list.filter((item) => item.name?.toLowerCase().includes(term));
    }
    if (statusFilter && statusFilter !== "all") {
      list = list.filter(
        (item) => item.status?.toLowerCase() === statusFilter.toLowerCase()
      );
    }
    return list;
  }, [response?.data, searchTerm, statusFilter]);

  const total = response?.meta?.total ?? categories.length;
  const totalPages = response?.meta?.totalPages ?? (Math.ceil(total / limit) || 1);

  // Stats calculation
  const stats = useMemo(() => {
    const all = response?.data || [];
    const published = all.filter(
      (c) => c.status?.toLowerCase() === "published"
    ).length;
    const draft = all.filter((c) => c.status?.toLowerCase() === "draft").length;
    return {
      total: all.length,
      published,
      draft,
    };
  }, [response?.data]);

  const handleReset = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setPage(1);
  };

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Health Tips Categories
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Create, categorize, and organize health advice and tips for patients.
          </p>
        </div>
      </div>

      {/* Top Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
            <Tag className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Total Categories</p>
            <p className="text-lg font-bold text-slate-900">{stats.total}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Published</p>
            <p className="text-lg font-bold text-slate-900">{stats.published}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Draft / Review</p>
            <p className="text-lg font-bold text-slate-900">{stats.draft}</p>
          </div>
        </div>
      </div>

      {/* Filters and Add Trigger */}
      <TipCategoryFilters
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
        onReset={handleReset}
        onOpenCreate={() => setIsCreateOpen(true)}
      />

      {/* Table */}
      <TipCategoryTable
        categories={categories}
        isLoading={isLoading}
        total={total}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {/* Create Modal */}
      <CreateTipCategoryModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </div>
  );
}
