"use client";

import React, { useState } from "react";
import {
  MoreVertical,
  Pencil,
  Trash2,
  RefreshCw,
  FolderTree,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ITipCategory } from "@/types/tip-category.type";
import EditTipCategoryModal from "@/components/modal/tip-category/EditTipCategoryModal";
import ChangeTipCategoryStatusModal from "@/components/modal/tip-category/ChangeTipCategoryStatusModal";
import DeleteTipCategoryModal from "@/components/modal/tip-category/DeleteTipCategoryModal";

interface TipCategoryTableProps {
  categories: ITipCategory[];
  isLoading: boolean;
  total: number;
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
}

export default function TipCategoryTable({
  categories,
  isLoading,
  total,
  page,
  totalPages,
  onPageChange,
}: TipCategoryTableProps) {
  const [selectedCategory, setSelectedCategory] = useState<ITipCategory | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const formatDate = (dateString?: string) => {
    if (!dateString) return "-";
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  const formatTime = (dateString?: string) => {
    if (!dateString) return "";
    try {
      const d = new Date(dateString);
      return d.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "";
    }
  };

  const getStatusBadge = (status: string) => {
    const s = (status || "").toLowerCase();
    switch (s) {
      case "published":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Published
          </span>
        );
      case "draft":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            Draft
          </span>
        );
      case "archived":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
            Archived
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200 capitalize">
            {status}
          </span>
        );
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {/* Table Header / Summary */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-800">
              Tip Categories
            </h2>
            <p className="text-xs text-slate-500">
              Manage categories used to group health tips in mobile and web apps.
            </p>
          </div>
          <div className="text-xs text-slate-500 font-medium">
            Total: <span className="text-slate-800 font-semibold">{total}</span>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-100 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-6">Category Name</th>
                <th className="py-3 px-6">Status</th>
                <th className="py-3 px-6">Created At</th>
                <th className="py-3 px-6">Updated At</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Loader2 className="w-6 h-6 animate-spin text-teal-600" />
                      <span className="text-xs">Loading categories...</span>
                    </div>
                  </td>
                </tr>
              ) : categories.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <FolderTree className="w-8 h-8 text-slate-300" />
                      <span className="text-sm font-medium text-slate-600">
                        No categories found
                      </span>
                      <p className="text-xs text-slate-400 max-w-xs">
                        No health tip categories match your search or filter.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                categories.map((cat) => (
                  <tr
                    key={cat._id}
                    className="hover:bg-slate-50/60 transition-colors group"
                  >
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xs uppercase flex-shrink-0">
                          {cat.name.slice(0, 2)}
                        </div>
                        <div className="font-semibold text-slate-800 text-sm">
                          {cat.name}
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-6">
                      {getStatusBadge(cat.status)}
                    </td>

                    <td className="py-3.5 px-6 text-slate-500">
                      {cat.createdAt ? (
                        <>
                          <div className="text-slate-700 font-medium">
                            {formatDate(cat.createdAt)}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {formatTime(cat.createdAt)}
                          </div>
                        </>
                      ) : (
                        "-"
                      )}
                    </td>

                    <td className="py-3.5 px-6 text-slate-500">
                      {cat.updatedAt ? (
                        <>
                          <div className="text-slate-700 font-medium">
                            {formatDate(cat.updatedAt)}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {formatTime(cat.updatedAt)}
                          </div>
                        </>
                      ) : (
                        "-"
                      )}
                    </td>

                    <td className="py-3.5 px-6 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg shadow-2xs transition-colors cursor-pointer"
                              title="Category Actions"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          }
                        />
                        <DropdownMenuContent
                          align="end"
                          className="w-44 p-1.5 rounded-xl shadow-lg border border-slate-100 bg-white space-y-0.5"
                        >
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedCategory(cat);
                              setIsStatusOpen(true);
                            }}
                            className="flex items-center gap-2 text-xs py-2 px-2.5 cursor-pointer rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
                          >
                            <RefreshCw className="w-3.5 h-3.5 text-amber-500" />
                            <span>Change Status</span>
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedCategory(cat);
                              setIsEditOpen(true);
                            }}
                            className="flex items-center gap-2 text-xs py-2 px-2.5 cursor-pointer rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
                          >
                            <Pencil className="w-3.5 h-3.5 text-blue-500" />
                            <span>Edit Category</span>
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedCategory(cat);
                              setIsDeleteOpen(true);
                            }}
                            className="flex items-center gap-2 text-xs py-2 px-2.5 cursor-pointer rounded-lg text-rose-600 hover:bg-rose-50 font-medium"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                            <span>Delete</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Page <span className="font-semibold text-slate-700">{page}</span> of{" "}
              <span className="font-semibold text-slate-700">{totalPages}</span>
            </span>

            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(page - 1)}
                disabled={page <= 1}
                className="h-8 px-2.5 text-xs rounded-lg"
              >
                <ChevronLeft className="w-3.5 h-3.5 mr-1" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(page + 1)}
                disabled={page >= totalPages}
                className="h-8 px-2.5 text-xs rounded-lg"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <EditTipCategoryModal
        isOpen={isEditOpen}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedCategory(null);
        }}
        category={selectedCategory}
      />

      {/* Status Modal */}
      <ChangeTipCategoryStatusModal
        isOpen={isStatusOpen}
        onClose={() => {
          setIsStatusOpen(false);
          setSelectedCategory(null);
        }}
        category={selectedCategory}
      />

      {/* Delete Modal */}
      <DeleteTipCategoryModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setSelectedCategory(null);
        }}
        category={selectedCategory}
      />
    </>
  );
}
