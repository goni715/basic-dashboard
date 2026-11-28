"use client";

import React, { useState } from "react";
import { Edit2, Trash2, GitCompare, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { IComparisonItem } from "@/types/comparison.type";
import EditComparisonModal from "@/components/modal/comparison/EditComparisonModal";
import DeleteComparisonModal from "@/components/modal/comparison/DeleteComparisonModal";

interface ComparisonTableProps {
  comparisons: IComparisonItem[];
  isLoading: boolean;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function ComparisonTable({
  comparisons,
  isLoading,
  page,
  totalPages,
  onPageChange,
}: ComparisonTableProps) {
  const [selectedCompForEdit, setSelectedCompForEdit] = useState<IComparisonItem | null>(null);
  const [selectedCompForDelete, setSelectedCompForDelete] = useState<IComparisonItem | null>(null);

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center text-slate-500">
        Loading cost comparisons...
      </div>
    );
  }

  if (comparisons.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center text-slate-500 flex flex-col items-center gap-3">
        <GitCompare className="w-10 h-10 text-slate-300" />
        <p className="text-base font-semibold text-slate-700">No comparisons found</p>
        <p className="text-xs text-slate-400">Add a new treatment comparison or adjust your search filter.</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50/75 border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Treatment</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Country A (vs) Country B</th>
                <th className="py-3.5 px-4 text-center">Savings</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comparisons.map((item) => (
                <tr key={item._id} className="hover:bg-slate-50/60 transition-colors">
                  {/* Treatment Name */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                        <GitCompare className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                          <span>{item.treatmentName}</span>
                          {item.isPopular && (
                            <Badge className="bg-amber-50 text-amber-700 border-amber-200 text-[10px] px-1.5 py-0 rounded flex items-center gap-0.5">
                              <Sparkles className="w-2.5 h-2.5 fill-amber-500" />
                              Popular
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-slate-400 font-mono">{item.slug}</div>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="py-3.5 px-4 text-xs">
                    <Badge variant="outline" className="bg-slate-50 text-slate-700 border-slate-200 font-normal">
                      {item.category || "General"}
                    </Badge>
                  </td>

                  {/* Side-by-Side Countries */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2 text-xs">
                      <div className="bg-slate-50 border border-slate-200/80 px-2.5 py-1 rounded-lg">
                        <span className="font-bold text-slate-800">{item.firstCountry?.countryCode || "IN"}</span>{" "}
                        <span className="text-slate-600">{item.firstCountry?.country}</span>:{" "}
                        <span className="font-semibold text-teal-700">{item.firstCountry?.priceRangeUSD || `$${item.firstCountry?.costUSD?.toLocaleString()}`}</span>
                      </div>
                      <span className="text-slate-400 font-bold text-xs">vs</span>
                      <div className="bg-slate-50 border border-slate-200/80 px-2.5 py-1 rounded-lg">
                        <span className="font-bold text-slate-800">{item.secondCountry?.countryCode || "SG"}</span>{" "}
                        <span className="text-slate-600">{item.secondCountry?.country}</span>:{" "}
                        <span className="font-semibold text-slate-700">{item.secondCountry?.priceRangeUSD || `$${item.secondCountry?.costUSD?.toLocaleString()}`}</span>
                      </div>
                    </div>
                  </td>

                  {/* Savings */}
                  <td className="py-3.5 px-4 text-center">
                    <span className="inline-block bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full text-xs font-bold">
                      {item.savingsPercentage ? `${item.savingsPercentage}% Cheaper` : "Cost Comparison"}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4 text-center">
                    <Badge
                      variant="outline"
                      className={`text-xs px-2.5 py-0.5 rounded-full capitalize font-medium ${
                        item.status === "published"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                    >
                      {item.status}
                    </Badge>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setSelectedCompForEdit(item)}
                        className="h-8 w-8 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                        title="Edit Comparison"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setSelectedCompForDelete(item)}
                        className="h-8 w-8 rounded-lg hover:bg-rose-50 text-rose-500 cursor-pointer"
                        title="Delete Comparison"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 text-xs text-slate-500">
            <div>
              Page {page} of {totalPages}
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(page - 1)}
                disabled={page <= 1}
                className="h-7 text-xs rounded-lg"
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(page + 1)}
                disabled={page >= totalPages}
                className="h-7 text-xs rounded-lg"
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {selectedCompForEdit && (
        <EditComparisonModal
          isOpen={!!selectedCompForEdit}
          onClose={() => setSelectedCompForEdit(null)}
          comparison={selectedCompForEdit}
        />
      )}

      {/* Delete Modal */}
      {selectedCompForDelete && (
        <DeleteComparisonModal
          isOpen={!!selectedCompForDelete}
          onClose={() => setSelectedCompForDelete(null)}
          comparison={selectedCompForDelete}
        />
      )}
    </>
  );
}
