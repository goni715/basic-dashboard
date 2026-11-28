"use client";

import React, { useState } from "react";
import { Edit2, Trash2, Clock, Microscope, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { IDiagnosticTestItem } from "@/types/diagnostic-test.type";
import EditDiagnosticTestModal from "@/components/modal/diagnostic-test/EditDiagnosticTestModal";
import DeleteDiagnosticTestModal from "@/components/modal/diagnostic-test/DeleteDiagnosticTestModal";

interface DiagnosticTestTableProps {
  tests: IDiagnosticTestItem[];
  isLoading: boolean;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function DiagnosticTestTable({
  tests,
  isLoading,
  page,
  totalPages,
  onPageChange,
}: DiagnosticTestTableProps) {
  const [selectedTestForEdit, setSelectedTestForEdit] = useState<IDiagnosticTestItem | null>(null);
  const [selectedTestForDelete, setSelectedTestForDelete] = useState<IDiagnosticTestItem | null>(null);

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center text-slate-500">
        Loading diagnostic tests...
      </div>
    );
  }

  if (tests.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center text-slate-500 flex flex-col items-center gap-3">
        <Microscope className="w-10 h-10 text-slate-300" />
        <p className="text-base font-semibold text-slate-700">No diagnostic tests found</p>
        <p className="text-xs text-slate-400">Add a new test or adjust your filter.</p>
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
                <th className="py-3.5 px-4">Test Name</th>
                <th className="py-3.5 px-4">Laboratory & Location</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4 text-center">Delivery</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tests.map((test) => {
                const effectivePrice = test.discountPrice && test.discountPrice > 0 ? test.discountPrice : test.price;
                const hasDiscount = test.discountPrice && test.discountPrice > 0 && test.discountPrice < test.price;

                return (
                  <tr key={test._id} className="hover:bg-slate-50/60 transition-colors">
                    {/* Test Name */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-start gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Microscope className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                            <span>{test.name}</span>
                            {test.isMostBooked && (
                              <Badge className="bg-amber-50 text-amber-700 border-amber-200 text-[10px] px-1.5 py-0 rounded flex items-center gap-0.5">
                                <Sparkles className="w-2.5 h-2.5 fill-amber-500" />
                                Most Booked
                              </Badge>
                            )}
                          </div>
                          {test.parametersCount ? (
                            <div className="text-xs text-slate-400">
                              {test.parametersCount} {test.parametersCount === 1 ? "Parameter" : "Parameters"} included
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </td>

                    {/* Laboratory */}
                    <td className="py-3.5 px-4 text-xs">
                      <div className="font-semibold text-slate-800">
                        {test.labName || (typeof test.labId === "object" ? test.labId?.name : "-")}
                      </div>
                      <div className="text-slate-400">
                        {test.area ? `${test.area}, ` : ""}{test.city || "Dhaka"}
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4 text-xs">
                      <Badge variant="outline" className="bg-slate-50 text-slate-700 border-slate-200 font-normal">
                        {test.category || "General Health"}
                      </Badge>
                    </td>

                    {/* Price */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-bold text-teal-700 text-sm">৳{effectivePrice}</span>
                        {hasDiscount && (
                          <span className="text-xs text-slate-400 line-through">৳{test.price}</span>
                        )}
                      </div>
                      {hasDiscount && (
                        <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1 py-0.2 rounded">
                          {test.discountPercentage || Math.round(((test.price - test.discountPrice!) / test.price) * 100)}% off
                        </span>
                      )}
                    </td>

                    {/* Report Delivery */}
                    <td className="py-3.5 px-4 text-center">
                      <div className="inline-flex items-center gap-1 text-xs text-slate-600 bg-slate-100/70 px-2 py-0.5 rounded-md">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{test.reportDeliveryHours ?? 24}h</span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4 text-center">
                      <Badge
                        variant="outline"
                        className={`text-xs px-2.5 py-0.5 rounded-full capitalize font-medium ${
                          test.status === "published"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-slate-100 text-slate-600 border-slate-200"
                        }`}
                      >
                        {test.status}
                      </Badge>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => setSelectedTestForEdit(test)}
                          className="h-8 w-8 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                          title="Edit Test"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => setSelectedTestForDelete(test)}
                          className="h-8 w-8 rounded-lg hover:bg-rose-50 text-rose-500 cursor-pointer"
                          title="Delete Test"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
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
      {selectedTestForEdit && (
        <EditDiagnosticTestModal
          isOpen={!!selectedTestForEdit}
          onClose={() => setSelectedTestForEdit(null)}
          test={selectedTestForEdit}
        />
      )}

      {/* Delete Modal */}
      {selectedTestForDelete && (
        <DeleteDiagnosticTestModal
          isOpen={!!selectedTestForDelete}
          onClose={() => setSelectedTestForDelete(null)}
          test={selectedTestForDelete}
        />
      )}
    </>
  );
}
