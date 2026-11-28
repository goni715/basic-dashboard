"use client";

import React, { useState, useMemo } from "react";
import PackageStats from "@/components/admin/packages/PackageStats";
import PackageFilters from "@/components/admin/packages/PackageFilters";
import PackageTable from "@/components/admin/packages/PackageTable";
import { useGetPackagesQuery } from "@/redux/features/package/packageApi";
import { useGetPackageCategoryDropdownQuery } from "@/redux/features/package-category/packageCategoryApi";

export default function AdminPackagesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryIdFilter, setCategoryIdFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data: dropdownResponse } = useGetPackageCategoryDropdownQuery();
  const categories = dropdownResponse?.data || [];

  const queryParams = useMemo(() => {
    const params: {
      page: number;
      limit: number;
      searchTerm?: string;
      status?: string;
      categoryId?: string;
      country?: string;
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
    if (countryFilter && countryFilter !== "all") {
      params.country = countryFilter;
    }
    return params;
  }, [page, limit, searchTerm, statusFilter, categoryIdFilter, countryFilter]);

  const { data: response, isLoading } = useGetPackagesQuery(queryParams);

  const packages = useMemo(() => {
    let list = response?.data || [];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.title?.toLowerCase().includes(term) ||
          p.tag?.toLowerCase().includes(term) ||
          p.country?.toLowerCase().includes(term) ||
          p.description?.toLowerCase().includes(term)
      );
    }

    if (statusFilter && statusFilter !== "all") {
      list = list.filter(
        (p) => p.status?.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    if (categoryIdFilter && categoryIdFilter !== "all") {
      list = list.filter((p) => {
        const catId = typeof p.categoryId === "object" ? p.categoryId?._id : p.categoryId;
        return catId === categoryIdFilter;
      });
    }

    if (countryFilter && countryFilter !== "all") {
      list = list.filter(
        (p) => p.country?.toLowerCase() === countryFilter.toLowerCase()
      );
    }

    return list;
  }, [response?.data, searchTerm, statusFilter, categoryIdFilter, countryFilter]);

  const total = response?.meta?.total ?? packages.length;
  const totalPages = response?.meta?.totalPages ?? (Math.ceil(total / limit) || 1);

  const stats = useMemo(() => {
    const all = response?.data || [];
    const published = all.filter((p) => p.status === "published").length;
    const draft = all.filter((p) => p.status === "draft").length;
    const featured = all.filter((p) => p.isFeatured).length;
    return {
      total: all.length,
      published,
      draft,
      featured,
    };
  }, [response?.data]);

  const handleReset = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setCategoryIdFilter("all");
    setCountryFilter("all");
    setPage(1);
  };

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Medical Packages
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Manage comprehensive diagnostic and treatment packages, prices across countries, and features.
          </p>
        </div>
      </div>

      {/* Top Stats Overview */}
      <PackageStats
        total={stats.total}
        published={stats.published}
        draft={stats.draft}
        featured={stats.featured}
      />

      {/* Filters and Actions */}
      <PackageFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        categoryIdFilter={categoryIdFilter}
        onCategoryChange={setCategoryIdFilter}
        countryFilter={countryFilter}
        onCountryChange={setCountryFilter}
        categories={categories}
        onReset={handleReset}
      />

      {/* Packages Table */}
      <PackageTable
        packages={packages}
        categories={categories}
        isLoading={isLoading}
        total={total}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
