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

interface DiagnosticTestFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  categoryFilter: string;
  onCategoryChange: (value: string) => void;
  onOpenCreate: () => void;
}

export default function DiagnosticTestFilters({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
  onOpenCreate,
}: DiagnosticTestFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center gap-2.5 flex-1">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search test name, lab, area..."
            className="pl-9 h-10 rounded-xl border-slate-200 text-sm focus:border-teal-500 focus:ring-teal-500"
          />
        </div>

        {/* Category Filter */}
        <div className="w-36">
          <Select
            value={categoryFilter}
            onValueChange={(val) => {
              if (val) onCategoryChange(val);
            }}
          >
            <SelectTrigger className="h-10 rounded-xl border-slate-200 text-xs">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Blood Test">Blood Test</SelectItem>
              <SelectItem value="Kidney Function">Kidney Function</SelectItem>
              <SelectItem value="General Health">General Health</SelectItem>
              <SelectItem value="Diabetes">Diabetes</SelectItem>
              <SelectItem value="Cardiac Care">Cardiac Care</SelectItem>
              <SelectItem value="Liver Care">Liver Care</SelectItem>
              <SelectItem value="Hormone">Hormone</SelectItem>
            </SelectContent>
          </Select>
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
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Add New Test Button */}
      <Button
        onClick={onOpenCreate}
        className="h-10 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-medium shadow-sm flex items-center gap-2 shrink-0 cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        New Diagnostic Test
      </Button>
    </div>
  );
}
