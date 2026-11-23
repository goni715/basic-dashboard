"use client";

import { useEffect, useState } from "react";
import { Search, X, RotateCcw, Plus, BookOpen } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface BlogFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  onReset: () => void;
}

export default function BlogFilters({
  searchTerm,
  onSearchChange,
  status,
  onStatusChange,
  onReset,
}: BlogFiltersProps) {
  const [searchValue, setSearchValue] = useState(searchTerm);

  useEffect(() => {
    setSearchValue(searchTerm);
  }, [searchTerm]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchValue(val);
    onSearchChange(val);
  };

  const handleClearSearch = () => {
    setSearchValue("");
    onSearchChange("");
  };

  const isFiltered = Boolean(searchTerm) || (status && status !== "all");

  const statusOptions = [
    { label: "All Status", value: "all" },
    { label: "Published", value: "published" },
    { label: "Draft", value: "draft" },
  ];

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center w-full">
      <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto flex-1">
        {/* Search Input */}
        <div className="relative flex-1 sm:max-w-md min-w-[240px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
          <Input
            value={searchValue}
            onChange={handleInputChange}
            placeholder="Search by title, author, content..."
            className="pl-9 pr-9 bg-white border-slate-200 rounded-xl h-10 py-2 w-full text-sm shadow-2xs focus-visible:ring-2 focus-visible:ring-blue-500/20"
          />
          {searchValue && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Status Filter */}
        <div className="w-[150px]">
          <Select
            value={status}
            onValueChange={(val) => onStatusChange(val || "all")}
          >
            <SelectTrigger className="w-full bg-white border-slate-200 rounded-xl h-10 text-sm shadow-2xs cursor-pointer">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-slate-100 shadow-xl bg-white">
              {statusOptions.map((opt) => (
                <SelectItem
                  key={opt.value}
                  value={opt.value}
                  className="text-sm cursor-pointer"
                >
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Reset Filter Button */}
        {isFiltered && (
          <Button
            variant="ghost"
            onClick={onReset}
            size="sm"
            className="h-10 px-3 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl text-xs font-medium cursor-pointer transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
            Reset
          </Button>
        )}
      </div>

      {/* Create Blog Button -> Navigate to /blogs/create */}
      <Link href="/blogs/create" className="w-full sm:w-auto shrink-0">
        <Button className="w-full sm:w-auto bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-500 hover:from-blue-700 hover:via-cyan-700 hover:to-teal-600 text-white rounded-xl h-10 shadow-sm shadow-blue-500/20 px-5 font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2">
          <Plus className="h-4 w-4" />
          <span>Create Blog</span>
        </Button>
      </Link>
    </div>
  );
}
