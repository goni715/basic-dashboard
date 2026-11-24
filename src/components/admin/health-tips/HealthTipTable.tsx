"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MoreVertical,
  Pencil,
  Trash2,
  RefreshCw,
  Eye,
  Calendar,
  User,
  Tag,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Image as ImageIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { IHealthTip } from "@/types/health-tip.type";
import HealthTipDetailsModal from "@/components/modal/health-tip/HealthTipDetailsModal";
import ChangeHealthTipStatusModal from "@/components/modal/health-tip/ChangeHealthTipStatusModal";
import DeleteHealthTipModal from "@/components/modal/health-tip/DeleteHealthTipModal";

interface HealthTipTableProps {
  tips: IHealthTip[];
  isLoading: boolean;
  total: number;
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
}

export default function HealthTipTable({
  tips,
  isLoading,
  total,
  page,
  totalPages,
  onPageChange,
}: HealthTipTableProps) {
  const [selectedTip, setSelectedTip] = useState<IHealthTip | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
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
              Health Tips List
            </h2>
            <p className="text-xs text-slate-500">
              Articles and wellness guidance visible to patients in mobile apps.
            </p>
          </div>
          <div className="text-xs text-slate-500 font-medium">
            Total Tips: <span className="text-slate-800 font-semibold">{total}</span>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-100 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-6">Health Tip</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Author</th>
                <th className="py-3 px-4">Views</th>
                <th className="py-3 px-4">Created Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Loader2 className="w-6 h-6 animate-spin text-teal-600" />
                      <span className="text-xs">Loading health tips...</span>
                    </div>
                  </td>
                </tr>
              ) : tips.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <BookOpen className="w-8 h-8 text-slate-300" />
                      <span className="text-sm font-medium text-slate-600">
                        No health tips found
                      </span>
                      <p className="text-xs text-slate-400 max-w-xs">
                        Create your first health tip or adjust filter parameters.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                tips.map((tip) => {
                  const id = tip._id || tip.id || "";
                  const categoryTitle =
                    tip.categoryName || tip.category?.name || "General";

                  return (
                    <tr
                      key={id}
                      className="hover:bg-slate-50/60 transition-colors group"
                    >
                      {/* Tip info: Image + Title + Summary */}
                      <td className="py-3.5 px-6">
                        <div className="flex items-center gap-3">
                          {tip.image ? (
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                              <img
                                src={tip.image}
                                alt={tip.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ) : (
                            <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 shrink-0">
                              <ImageIcon className="w-5 h-5" />
                            </div>
                          )}
                          <div className="flex flex-col min-w-0 max-w-xs md:max-w-md">
                            <span
                              onClick={() => {
                                setSelectedTip(tip);
                                setIsDetailsOpen(true);
                              }}
                              className="font-bold text-slate-900 text-sm truncate hover:text-teal-600 cursor-pointer transition-colors"
                              title={tip.title}
                            >
                              {tip.title}
                            </span>
                            {tip.summary && (
                              <span className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                {tip.summary}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
                          <Tag className="w-3 h-3 text-teal-600" />
                          {categoryTitle}
                        </span>
                      </td>

                      {/* Author */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-1.5 text-slate-800 font-medium">
                          <User className="w-3.5 h-3.5 text-slate-400" />
                          <span>{tip.authorName || "Unknown"}</span>
                        </div>
                      </td>

                      {/* Views */}
                      <td className="py-3.5 px-4 whitespace-nowrap text-slate-600 font-medium">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5 text-slate-400" />
                          {tip.viewsCount ?? 0}
                        </span>
                      </td>

                      {/* Created Date */}
                      <td className="py-3.5 px-4 whitespace-nowrap text-slate-500">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>{formatDate(tip.createdAt)}</span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTip(tip);
                            setIsStatusOpen(true);
                          }}
                          className="hover:opacity-80 transition-opacity focus:outline-none"
                          title="Click to change status"
                        >
                          {getStatusBadge(tip.status)}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-6 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1">
                          {/* Quick view button */}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setSelectedTip(tip);
                              setIsDetailsOpen(true);
                            }}
                            className="h-8 w-8 text-teal-600 hover:text-teal-700 hover:bg-teal-50 rounded-lg"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>

                          {/* 3-dot dropdown */}
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              render={
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-8 w-8 p-0 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg shadow-2xs transition-colors cursor-pointer"
                                  title="Actions"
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
                                  setSelectedTip(tip);
                                  setIsStatusOpen(true);
                                }}
                                className="flex items-center gap-2 text-xs py-2 px-2.5 cursor-pointer rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
                              >
                                <RefreshCw className="w-3.5 h-3.5 text-amber-500" />
                                <span>Change Status</span>
                              </DropdownMenuItem>

                              <Link href={`/health-tips/edit/${id}`}>
                                <DropdownMenuItem className="flex items-center gap-2 text-xs py-2 px-2.5 cursor-pointer rounded-lg text-slate-700 hover:bg-slate-50 font-medium">
                                  <Pencil className="w-3.5 h-3.5 text-blue-500" />
                                  <span>Edit Tip</span>
                                </DropdownMenuItem>
                              </Link>

                              <DropdownMenuItem
                                onClick={() => {
                                  setSelectedTip(tip);
                                  setIsDeleteOpen(true);
                                }}
                                className="flex items-center gap-2 text-xs py-2 px-2.5 cursor-pointer rounded-lg text-rose-600 hover:bg-rose-50 font-medium"
                              >
                                <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                                <span>Delete</span>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </td>
                    </tr>
                  );
                })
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

      {/* Details Modal */}
      <HealthTipDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setSelectedTip(null);
        }}
        tip={selectedTip}
      />

      {/* Status Modal */}
      <ChangeHealthTipStatusModal
        isOpen={isStatusOpen}
        onClose={() => {
          setIsStatusOpen(false);
          setSelectedTip(null);
        }}
        tip={selectedTip}
      />

      {/* Delete Modal */}
      <DeleteHealthTipModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setSelectedTip(null);
        }}
        tip={selectedTip}
      />
    </>
  );
}
