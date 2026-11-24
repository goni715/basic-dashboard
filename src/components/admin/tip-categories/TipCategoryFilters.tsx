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

interface TipCategoryFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  onReset: () => void;
  onOpenCreate: () => void;
}

export default function TipCategoryFilters({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  onReset,
  onOpenCreate,
}: TipCategoryFiltersProps) {
  const isFiltered = Boolean(searchTerm || (statusFilter && statusFilter !== "all"));

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
      <div className="flex flex-1 flex-col sm:flex-row items-center gap-3 w-full">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search category name..."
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

        {/* Reset button */}
        {isFiltered && (
          <Button
            variant="ghost"
            onClick={onReset}
            className="h-10 text-xs text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl px-3 flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </Button>
        )}
      </div>

      {/* Add Category Button */}
      <Button
        onClick={onOpenCreate}
        className="w-full md:w-auto bg-[#089bab] hover:bg-[#078593] text-white rounded-xl h-10 px-4 text-xs sm:text-sm font-medium shadow-sm flex items-center justify-center gap-2"
      >
        <Plus className="w-4 h-4" />
        <span>Add Category</span>
      </Button>
    </div>
  );
}
