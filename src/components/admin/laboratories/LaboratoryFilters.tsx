"use client";

import React from "react";
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface LaboratoryFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  onOpenCreate: () => void;
}

export default function LaboratoryFilters({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  onOpenCreate,
}: LaboratoryFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center gap-2.5 flex-1">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search laboratory name, city, area..."
            className="pl-9 h-10 rounded-xl border-slate-200 text-sm focus:border-teal-500 focus:ring-teal-500"
          />
        </div>

        {/* Status Filter */}
        <div className="w-32">
          <Select
            value={statusFilter}
            onValueChange={(val) => {
              if (val) onStatusChange(val);
            }}
          >
            <SelectTrigger className="h-10 rounded-xl border-slate-200 text-xs">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Add New Lab Button */}
      <Button
        onClick={onOpenCreate}
        className="h-10 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-medium shadow-sm flex items-center gap-2 shrink-0 cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        New Laboratory
      </Button>
    </div>
  );
}
