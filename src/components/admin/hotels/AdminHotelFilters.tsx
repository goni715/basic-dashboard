"use client";

import React from "react";
import { Search, Filter, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import AddHotelModal from "@/components/modal/hotel/AddHotelModal";

interface AdminHotelFiltersProps {
  searchTerm?: string;
  onSearchChange?: (value: string) => void;
  statusFilter?: string;
  onStatusChange?: (value: string) => void;
  countryFilter?: string;
  onCountryChange?: (value: string) => void;
  onReset?: () => void;
}

export default function AdminHotelFilters({
  searchTerm = "",
  onSearchChange,
  statusFilter = "all",
  onStatusChange,
  countryFilter = "all",
  onCountryChange,
  onReset,
}: AdminHotelFiltersProps) {
  const isFiltered = Boolean(
    searchTerm ||
      (statusFilter && statusFilter !== "all") ||
      (countryFilter && countryFilter !== "all")
  );

  const countries = ["India", "Bangladesh", "Thailand", "Singapore", "Malaysia"];

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between">
      <div className="flex flex-col sm:flex-row gap-3 items-center w-full md:w-auto flex-1 flex-wrap">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
          <Input
            value={searchTerm}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search hotel, city, hospital..."
            className="pl-10 h-10 bg-slate-50 border-slate-200 focus-visible:ring-blue-500 rounded-xl text-sm"
          />
        </div>

        {/* Status Filter */}
        {onStatusChange && (
          <div className="w-full sm:w-40">
            <Select value={statusFilter} onValueChange={(val) => onStatusChange(val || "all")}>
              <SelectTrigger className="h-10 bg-slate-50 border-slate-200 rounded-xl text-xs font-semibold">
                <div className="flex items-center gap-1.5 text-slate-700">
                  <Filter className="h-3.5 w-3.5 text-slate-400" />
                  <SelectValue placeholder="Status" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Published">Published</SelectItem>
                <SelectItem value="Draft">Draft</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Country Filter */}
        {onCountryChange && (
          <div className="w-full sm:w-40">
            <Select value={countryFilter} onValueChange={(val) => onCountryChange(val || "all")}>
              <SelectTrigger className="h-10 bg-slate-50 border-slate-200 rounded-xl text-xs font-semibold">
                <SelectValue placeholder="Country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Countries</SelectItem>
                {countries.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Reset */}
        {isFiltered && onReset && (
          <Button
            variant="ghost"
            onClick={onReset}
            className="h-10 px-3 text-slate-500 hover:text-slate-800 text-xs font-semibold gap-1.5 rounded-xl"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        )}
      </div>

      <div className="w-full sm:w-auto shrink-0">
        <AddHotelModal />
      </div>
    </div>
  );
}
