"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MoreVertical,
  Pencil,
  Trash2,
  RefreshCw,
  Eye,
  Package,
  Globe,
  Clock,
  ChevronLeft,
  ChevronRight,
  TrendingDown,
  Layers,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { IPackageItem } from "@/types/package.type";
import { IPackageCategoryDropdownItem } from "@/types/package-category.type";
import PackageDetailsModal from "@/components/modal/package/PackageDetailsModal";
import ChangePackageStatusModal from "@/components/modal/package/ChangePackageStatusModal";
import DeletePackageModal from "@/components/modal/package/DeletePackageModal";

interface PackageTableProps {
  packages: IPackageItem[];
  categories?: IPackageCategoryDropdownItem[];
  isLoading: boolean;
  total: number;
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
}

export default function PackageTable({
  packages,
  categories = [],
  isLoading,
  total,
  page,
  totalPages,
  onPageChange,
}: PackageTableProps) {
  const [selectedPackage, setSelectedPackage] = useState<IPackageItem | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const categoryMap = React.useMemo(() => {
    const map: Record<string, string> = {};
    if (categories && Array.isArray(categories)) {
      categories.forEach((c) => {
        if (c._id) map[c._id] = c.name;
      });
    }
    return map;
  }, [categories]);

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

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl p-12 border border-slate-100 shadow-sm flex flex-col items-center justify-center min-h-[350px]">
        <div className="w-8 h-8 border-2 border-teal-600 border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-xs sm:text-sm text-slate-500">Loading medical packages...</p>
      </div>
    );
  }

  if (packages.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-12 border border-slate-100 shadow-sm flex flex-col items-center justify-center min-h-[350px] text-center">
        <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center mb-3">
          <Package className="w-6 h-6" />
        </div>
        <h3 className="text-sm sm:text-base font-bold text-slate-800">No packages found</h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-sm">
          No medical packages match your current search criteria or filters.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Package</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Country</th>
                <th className="py-3.5 px-4">Starting Price</th>
                <th className="py-3.5 px-4">Duration</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {packages.map((pkg) => {
                const rawCatId =
                  typeof pkg.categoryId === "string"
                    ? pkg.categoryId
                    : (pkg.categoryId as any)?._id;

                const categoryName =
                  pkg.category?.name ||
                  pkg.categoryName ||
                  (typeof pkg.categoryId === "object" && pkg.categoryId
                    ? (pkg.categoryId as any).name
                    : null) ||
                  (rawCatId && categoryMap[rawCatId]) ||
                  pkg.tag ||
                  "-";

                return (
                  <tr
                    key={pkg._id}
                    className="hover:bg-slate-50/50 transition-colors group"
                  >
                    {/* Package Info */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-100">
                          {pkg.image ? (
                            <Image
                              src={pkg.image}
                              alt={pkg.title}
                              fill
                              className="object-cover"
                              unoptimized
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400">
                              <Package className="w-5 h-5" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 max-w-xs">
                          <p className="font-semibold text-slate-900 line-clamp-1">
                            {pkg.title}
                          </p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            {pkg.tag && (
                              <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-1.5 py-0.2 rounded border border-blue-100">
                                {pkg.tag}
                              </span>
                            )}
                            {pkg.savings && (
                              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-100 flex items-center gap-0.5">
                                <TrendingDown className="w-2.5 h-2.5" />
                                Save {pkg.savings}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4 font-medium text-slate-700">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
                        <Layers className="w-3.5 h-3.5 text-teal-600" />
                        {categoryName}
                      </span>
                    </td>

                    {/* Country */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                        <Globe className="w-3.5 h-3.5 text-slate-400" />
                        <span>{pkg.country}</span>
                      </div>
                    </td>

                    {/* Starting Price */}
                    <td className="py-3.5 px-4 font-bold text-blue-600">
                      {pkg.startingPrice || "-"}
                    </td>

                    {/* Duration */}
                    <td className="py-3.5 px-4 text-slate-500">
                      <div className="flex items-center gap-1 text-xs">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{pkg.duration || "-"}</span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">{getStatusBadge(pkg.status)}</td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedPackage(pkg);
                            setIsDetailsOpen(true);
                          }}
                          className="h-8 w-8 p-0 text-teal-600 hover:text-teal-700 hover:bg-teal-50 rounded-lg"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>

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
                                setSelectedPackage(pkg);
                                setIsDetailsOpen(true);
                              }}
                              className="flex items-center gap-2 text-xs py-2 px-2.5 cursor-pointer rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
                            >
                              <Eye className="w-3.5 h-3.5 text-slate-400" />
                              <span>View Details</span>
                            </DropdownMenuItem>

                            <Link href={`/packages/edit/${pkg._id}`}>
                              <DropdownMenuItem className="flex items-center gap-2 text-xs py-2 px-2.5 cursor-pointer rounded-lg text-slate-700 hover:bg-slate-50 font-medium">
                                <Pencil className="w-3.5 h-3.5 text-blue-500" />
                                <span>Edit Package</span>
                              </DropdownMenuItem>
                            </Link>

                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedPackage(pkg);
                                setIsStatusOpen(true);
                              }}
                              className="flex items-center gap-2 text-xs py-2 px-2.5 cursor-pointer rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
                            >
                              <RefreshCw className="w-3.5 h-3.5 text-amber-500" />
                              <span>Change Status</span>
                            </DropdownMenuItem>

                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedPackage(pkg);
                                setIsDeleteOpen(true);
                              }}
                              className="flex items-center gap-2 text-xs py-2 px-2.5 cursor-pointer rounded-lg text-rose-600 hover:bg-rose-50 font-medium"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                              <span>Delete Package</span>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, total)} of {total} packages
          </div>
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(page - 1)}
                disabled={page <= 1}
                className="h-8 px-2 rounded-lg border-slate-200"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="px-2 text-xs font-semibold text-slate-700">
                {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(page + 1)}
                disabled={page >= totalPages}
                className="h-8 px-2 rounded-lg border-slate-200"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>

      <PackageDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        pkg={selectedPackage}
      />

      <ChangePackageStatusModal
        isOpen={isStatusOpen}
        onClose={() => setIsStatusOpen(false)}
        pkg={selectedPackage}
      />

      <DeletePackageModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        pkg={selectedPackage}
      />
    </>
  );
}
