"use client";

import React from "react";
import Link from "next/link";
import { Search, Plus, Filter, RotateCcw, Layers, Globe } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IPackageCategoryDropdownItem } from "@/types/package-category.type";

interface PackageFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  categoryIdFilter: string;
  onCategoryChange: (value: string) => void;
  countryFilter: string;
  onCountryChange: (value: string) => void;
  categories: IPackageCategoryDropdownItem[];
  onReset: () => void;
}

export default function PackageFilters({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  categoryIdFilter,
  onCategoryChange,
  countryFilter,
  onCountryChange,
  categories,
  onReset,
}: PackageFiltersProps) {
  const isFiltered = Boolean(
    searchTerm ||
      (statusFilter && statusFilter !== "all") ||
      (categoryIdFilter && categoryIdFilter !== "all") ||
      (countryFilter && countryFilter !== "all")
  );

  const countries = ["India", "Thailand", "Singapore", "Malaysia", "Bangladesh"];

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
      <div className="flex flex-1 flex-wrap items-center gap-3 w-full">
        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search package title, tag..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 h-10 text-xs sm:text-sm bg-slate-50/50 border-slate-200 rounded-xl focus-visible:ring-teal-500"
          />
        </div>

        {/* Category Dropdown */}
        <div className="w-full sm:w-44">
          <Select
            value={categoryIdFilter}
            onValueChange={(val) => {
              if (val) onCategoryChange(val);
            }}
          >
            <SelectTrigger className="h-10 text-xs sm:text-sm bg-slate-50/50 border-slate-200 rounded-xl">
              <div className="flex items-center gap-2 text-slate-600">
                <Layers className="w-3.5 h-3.5 text-slate-400" />
                <SelectValue placeholder="All Categories" />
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

        {/* Country Dropdown */}
        <div className="w-full sm:w-40">
          <Select
            value={countryFilter}
            onValueChange={(val) => {
              if (val) onCountryChange(val);
            }}
          >
            <SelectTrigger className="h-10 text-xs sm:text-sm bg-slate-50/50 border-slate-200 rounded-xl">
              <div className="flex items-center gap-2 text-slate-600">
                <Globe className="w-3.5 h-3.5 text-slate-400" />
                <SelectValue placeholder="All Countries" />
              </div>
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

        {/* Status Dropdown */}
        <div className="w-full sm:w-36">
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

      <Link href="/packages/create">
        <Button className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white rounded-xl h-10 px-4 text-xs sm:text-sm font-semibold gap-2 shadow-sm shrink-0">
          <Plus className="w-4 h-4" />
          Create Package
        </Button>
      </Link>
    </div>
  );
}
