"use client";

import { useState } from "react";
import { Search, X, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FREE_CONSULTATION_STATUS_OPTIONS } from "@/constants/freeConsultation.constant";

interface FreeConsultationFiltersProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  status: string;
  onStatusChange: (val: string) => void;
  onReset: () => void;
}

export default function FreeConsultationFilters({
  searchTerm,
  onSearchChange,
  status,
  onStatusChange,
  onReset,
}: FreeConsultationFiltersProps) {
  const [inputVal, setInputVal] = useState(searchTerm);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputVal(val);
    onSearchChange(val);
  };

  const handleClear = () => {
    setInputVal("");
    onSearchChange("");
  };

  const hasFilters = Boolean(inputVal || (status && status !== "all"));

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
      {/* Search Input */}
      <div className="relative flex-1 max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <Input
          value={inputVal}
          onChange={handleInputChange}
          placeholder="Search by Ref ID, patient name, phone, email, or treatment..."
          className="pl-10 pr-9 h-10 bg-slate-50 border-slate-200 rounded-xl text-xs sm:text-sm"
        />
        {inputVal && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Status Filter & Reset */}
      <div className="flex flex-wrap items-center gap-2.5">
        <Select
          value={status || "all"}
          onValueChange={(val) => onStatusChange(val || "all")}
        >
          <SelectTrigger className="w-full sm:w-[190px] h-10 bg-slate-50 border-slate-200 rounded-xl text-xs sm:text-sm">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="all">All Statuses</SelectItem>
            {FREE_CONSULTATION_STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasFilters && (
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setInputVal("");
              onReset();
            }}
            className="h-10 px-4 rounded-xl border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
            Reset
          </Button>
        )}
      </div>
    </div>
  );
}
