"use client";

import React from "react";
import Link from "next/link";
import { Search, Plus, Filter, RotateCcw, Tag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ICategoryDropdownItem } from "@/types/tip-category.type";

interface HealthTipFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  categoryIdFilter: string;
  onCategoryChange: (value: string) => void;
  categories: ICategoryDropdownItem[];
  onReset: () => void;
}

export default function HealthTipFilters({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  categoryIdFilter,
  onCategoryChange,
  categories,
  onReset,
}: HealthTipFiltersProps) {
  const isFiltered = Boolean(
    searchTerm ||
      (statusFilter && statusFilter !== "all") ||
      (categoryIdFilter && categoryIdFilter !== "all")
  );

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
      <div className="flex flex-1 flex-wrap items-center gap-3 w-full">
        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search health tip title or author..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 h-10 text-xs sm:text-sm bg-slate-50/50 border-slate-200 rounded-xl focus-visible:ring-teal-500"
          />
        </div>

        {/* Category Dropdown */}
        <div className="w-full sm:w-48">
          <Select
            value={categoryIdFilter}
            onValueChange={(val) => {
              if (val) onCategoryChange(val);
            }}
          >
            <SelectTrigger className="h-10 text-xs sm:text-sm bg-slate-50/50 border-slate-200 rounded-xl">
              <div className="flex items-center gap-2 text-slate-600 truncate">
                <Tag className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <SelectValue placeholder="All Categories">
                  {(val: any) => {
                    if (val === "all" || !val) return "All Categories";
                    return categories.find((c) => c._id === val)?.name || val;
                  }}
                </SelectValue>
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat._id} value={cat._id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Status Dropdown */}
        <div className="w-full sm:w-40">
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

      {/* Action Buttons */}
      <div className="flex items-center gap-2 w-full md:w-auto">
        <Link href="/health-tips/categories" className="w-full sm:w-auto">
          <Button
            variant="outline"
            className="w-full sm:w-auto rounded-xl h-10 px-3.5 text-xs sm:text-sm font-medium border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            <Tag className="w-3.5 h-3.5 mr-1.5 text-teal-600" />
            <span>Manage Categories</span>
          </Button>
        </Link>

        <Link href="/health-tips/create" className="w-full sm:w-auto">
          <Button className="w-full sm:w-auto bg-[#089bab] hover:bg-[#078593] text-white rounded-xl h-10 px-4 text-xs sm:text-sm font-medium shadow-sm flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" />
            <span>Add Health Tip</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
