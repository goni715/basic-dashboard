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

interface AdminMedicineFiltersProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  categoryFilter: string;
  onCategoryChange: (val: string) => void;
  stockFilter: string;
  onStockChange: (val: string) => void;
  statusFilter: string;
  onStatusChange: (val: string) => void;
  onOpenCreate: () => void;
}

export default function AdminMedicineFilters({
  searchTerm,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  stockFilter,
  onStockChange,
  statusFilter,
  onStatusChange,
  onOpenCreate,
}: AdminMedicineFiltersProps) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
      {/* Search Input */}
      <div className="relative w-full md:w-72">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
          <Search className="w-4 h-4" />
        </div>
        <Input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search products..."
          className="pl-9 bg-slate-50 border-slate-200 rounded-xl text-xs h-10 w-full"
        />
      </div>

      {/* Select Filters & Actions */}
      <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
        {/* Category Filter */}
        <Select value={categoryFilter} onValueChange={(val) => onCategoryChange(val || "all")}>
          <SelectTrigger className="h-10 w-36 rounded-xl border-slate-200 bg-slate-50 text-xs font-semibold">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Medicine">Medicine</SelectItem>
            <SelectItem value="Child and maternal care">Child & Maternal</SelectItem>
            <SelectItem value="Healthcare">Healthcare</SelectItem>
            <SelectItem value="Medical Equipment">Equipment</SelectItem>
            <SelectItem value="Herbal">Herbal</SelectItem>
            <SelectItem value="Beauty">Beauty</SelectItem>
            <SelectItem value="Food">Food</SelectItem>
            <SelectItem value="Homecare">Homecare</SelectItem>
          </SelectContent>
        </Select>

        {/* Stock Filter */}
        <Select value={stockFilter} onValueChange={(val) => onStockChange(val || "all")}>
          <SelectTrigger className="h-10 w-32 rounded-xl border-slate-200 bg-slate-50 text-xs font-semibold">
            <SelectValue placeholder="Stock" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stock</SelectItem>
            <SelectItem value="Available">Available</SelectItem>
            <SelectItem value="Out of Stock">Out of Stock</SelectItem>
          </SelectContent>
        </Select>

        {/* Status Filter */}
        <Select value={statusFilter} onValueChange={(val) => onStatusChange(val || "all")}>
          <SelectTrigger className="h-10 w-32 rounded-xl border-slate-200 bg-slate-50 text-xs font-semibold">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Published">Published</SelectItem>
            <SelectItem value="Draft">Draft</SelectItem>
          </SelectContent>
        </Select>

        {/* Add Product Button */}
        <Button
          onClick={onOpenCreate}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl h-10 px-4 shadow-sm flex items-center gap-1.5 cursor-pointer ml-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </Button>
      </div>
    </div>
  );
}
