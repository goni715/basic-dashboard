"use client";

import React from "react";
import { Search, Plus, Filter, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface PackageCategoryFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  onReset: () => void;
  onOpenCreate: () => void;
}

export default function PackageCategoryFilters({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  onReset,
  onOpenCreate,
}: PackageCategoryFiltersProps) {
  const isFiltered = Boolean(searchTerm || (statusFilter && statusFilter !== "all"));

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
      <div className="flex flex-1 flex-col sm:flex-row items-center gap-3 w-full">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search package category..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 h-10 text-xs sm:text-sm bg-slate-50/50 border-slate-200 rounded-xl focus-visible:ring-teal-500"
          />
        </div>

        {/* Status Dropdown */}
        <div className="w-full sm:w-44">
          <Select
            value={statusFilter}
            onValueChange={(val) => {
              if (val) onStatusChange(val);
            }}
          >
            <SelectTrigger className="h-10 text-xs sm:text-sm bg-slate-50/50 border-slate-200 rounded-xl">
              <div className="flex items-center gap-2 text-slate-600">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <SelectValue placeholder="All Status" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isFiltered && (
          <Button
            variant="ghost"
            onClick={onReset}
            className="text-xs text-slate-500 hover:text-slate-700 h-10 px-3 rounded-xl gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </Button>
        )}
      </div>

      <Button
        onClick={onOpenCreate}
        className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white rounded-xl h-10 px-4 text-xs sm:text-sm font-semibold gap-2 shadow-sm"
      >
        <Plus className="w-4 h-4" />
        New Category
      </Button>
    </div>
  );
}
