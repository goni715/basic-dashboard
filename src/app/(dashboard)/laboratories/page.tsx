"use client";

import React, { useState, useMemo } from "react";
import { useGetLaboratoriesQuery } from "@/redux/features/laboratory/laboratoryApi";
import LaboratoryStats from "@/components/admin/laboratories/LaboratoryStats";
import LaboratoryFilters from "@/components/admin/laboratories/LaboratoryFilters";
import LaboratoryTable from "@/components/admin/laboratories/LaboratoryTable";
import CreateLaboratoryModal from "@/components/modal/laboratory/CreateLaboratoryModal";

export default function LaboratoriesPage() {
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

  const { data: response, isLoading } = useGetLaboratoriesQuery(queryParams);

  const laboratories = useMemo(() => {
    return response?.data || [];
  }, [response?.data]);

  const total = response?.meta?.total ?? laboratories.length;
  const totalPages = response?.meta?.totalPages ?? (Math.ceil(total / limit) || 1);

  const stats = useMemo(() => {
    const all = response?.data || [];
    const active = all.filter((l) => l.status === "active").length;
    const inactive = all.filter((l) => l.status === "inactive").length;
    return {
      total: response?.meta?.total ?? all.length,
      active,
      inactive,
    };
  }, [response]);

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Laboratory Partners
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Manage accredited diagnostic laboratories, sample collection points, and operating status.
        </p>
      </div>

      {/* Stats Cards */}
      <LaboratoryStats stats={stats} />

      {/* Filters & Actions */}
      <LaboratoryFilters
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
        onOpenCreate={() => setIsCreateOpen(true)}
      />

      {/* Laboratories Table */}
      <LaboratoryTable
        laboratories={laboratories}
        isLoading={isLoading}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {/* Create Modal */}
      <CreateLaboratoryModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </div>
  );
}
