"use client";

import { useState } from "react";
import AdminHotelStats from "@/components/admin/hotels/AdminHotelStats";
import AdminHotelFilters from "@/components/admin/hotels/AdminHotelFilters";
import AdminHotelTable from "@/components/admin/hotels/AdminHotelTable";
import { useGetHotelsQuery } from "@/redux/features/hotel/hotelApi";

export default function AdminHotelsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");

  const queryParams: Record<string, any> = {
    limit: 50,
  };
  if (searchTerm.trim()) {
    queryParams.searchTerm = searchTerm.trim();
  }
  if (statusFilter !== "all") {
    queryParams.status = statusFilter;
  }
  if (countryFilter !== "all") {
    queryParams.country = countryFilter;
  }

  const { data: hotelsRes, isLoading } = useGetHotelsQuery(queryParams);

  const hotels = hotelsRes?.data || [];

  const handleReset = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setCountryFilter("all");
  };

  return (
    <div className="space-y-8 max-w-full overflow-hidden p-2 md:p-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-900">Hotel Management</h1>
        <p className="text-slate-500 text-sm">
          Add and manage hotel information shown in the patient app.
        </p>
      </div>

      <AdminHotelStats />

      <AdminHotelFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        countryFilter={countryFilter}
        onCountryChange={setCountryFilter}
        onReset={handleReset}
      />

      <AdminHotelTable hotels={hotels} isLoading={isLoading} />
    </div>
  );
}
