"use client";

import React, { useState, useMemo } from "react";
import AdminTutorialStats from "@/components/admin/tutorials/AdminTutorialStats";
import AdminTutorialFilters from "@/components/admin/tutorials/AdminTutorialFilters";
import AdminTutorialTable from "@/components/admin/tutorials/AdminTutorialTable";
import {
  useGetTutorialsQuery,
  useGetTutorialStatsQuery,
} from "@/redux/features/tutorial/tutorialApi";

export default function AdminTutorialsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [page, setPage] = useState(1);
  const limit = 20;

  const { data: statsResponse, isLoading: isStatsLoading } = useGetTutorialStatsQuery();
  const stats = statsResponse?.data;

  const queryParams = useMemo(() => {
    const params: Record<string, any> = { page, limit };
    if (searchTerm.trim()) params.searchTerm = searchTerm.trim();
    if (categoryFilter !== "all") params.category = categoryFilter;
    return params;
  }, [searchTerm, categoryFilter, page, limit]);

  const { data: tutorialsResponse, isLoading, isError } = useGetTutorialsQuery(queryParams);

  const tutorials = tutorialsResponse?.data || [];

  return (
    <div className="space-y-8 max-w-full overflow-hidden p-2 md:p-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Tutorial Management</h1>
        <p className="text-slate-500 text-sm">
          Manage tutorial videos, step-by-step guides, categories, and featured resources shown in the patient app and website.
        </p>
      </div>

      <AdminTutorialStats stats={stats} isLoading={isStatsLoading} />

      <AdminTutorialFilters
        searchTerm={searchTerm}
        onSearchChange={(val) => {
          setSearchTerm(val);
          setPage(1);
        }}
        categoryFilter={categoryFilter}
        onCategoryChange={(val) => {
          setCategoryFilter(val);
          setPage(1);
        }}
      />

      <AdminTutorialTable
        tutorials={tutorials}
        isLoading={isLoading}
      />
    </div>
  );
}
