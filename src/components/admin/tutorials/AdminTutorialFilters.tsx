"use client";

import React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import AddTutorialModal from "@/components/modal/tutorial/AddTutorialModal";

interface AdminTutorialFiltersProps {
  searchTerm?: string;
  onSearchChange?: (val: string) => void;
  categoryFilter?: string;
  onCategoryChange?: (val: string) => void;
}

export default function AdminTutorialFilters({
  searchTerm = "",
  onSearchChange,
  categoryFilter = "all",
  onCategoryChange,
}: AdminTutorialFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
      <div className="flex items-center gap-3 w-full sm:w-auto flex-1 max-w-xl">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            value={searchTerm}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search tutorial title or category..."
            className="pl-10 h-11 bg-white border-slate-200 focus-visible:ring-blue-500 rounded-xl text-xs w-full"
          />
        </div>

        {onCategoryChange && (
          <Select value={categoryFilter} onValueChange={(val) => onCategoryChange(val || "all")}>
            <SelectTrigger className="w-[160px] h-11 rounded-xl border-slate-200 text-xs bg-white">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Travel Tips">Travel Tips</SelectItem>
              <SelectItem value="Booking Guide">Booking Guide</SelectItem>
              <SelectItem value="Consultation Tips">Consultation Tips</SelectItem>
              <SelectItem value="Medicine Guide">Medicine Guide</SelectItem>
              <SelectItem value="Hospital Care">Hospital Care</SelectItem>
            </SelectContent>
          </Select>
        )}
      </div>

      <AddTutorialModal />
    </div>
  );
}
