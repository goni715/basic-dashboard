"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Edit2, Trash2, MapPin, Phone, Star, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ILaboratoryItem } from "@/types/laboratory.type";
import EditLaboratoryModal from "@/components/modal/laboratory/EditLaboratoryModal";
import DeleteLaboratoryModal from "@/components/modal/laboratory/DeleteLaboratoryModal";

interface LaboratoryTableProps {
  laboratories: ILaboratoryItem[];
  isLoading: boolean;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function LaboratoryTable({
  laboratories,
  isLoading,
  page,
  totalPages,
  onPageChange,
}: LaboratoryTableProps) {
  const [selectedLabForEdit, setSelectedLabForEdit] = useState<ILaboratoryItem | null>(null);
  const [selectedLabForDelete, setSelectedLabForDelete] = useState<ILaboratoryItem | null>(null);

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center text-slate-500">
        Loading laboratories...
      </div>
    );
  }

  if (laboratories.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center text-slate-500 flex flex-col items-center gap-3">
        <Building2 className="w-10 h-10 text-slate-300" />
        <p className="text-base font-semibold text-slate-700">No laboratories found</p>
        <p className="text-xs text-slate-400">Add a new laboratory or adjust your search filter.</p>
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
                <th className="py-3.5 px-4">Laboratory</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4 text-center">Rating</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {laboratories.map((lab) => (
                <tr key={lab._id} className="hover:bg-slate-50/60 transition-colors">
                  {/* Name & Logo */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200 flex items-center justify-center">
                        {lab.logo ? (
                          <Image
                            src={lab.logo}
                            alt={lab.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <Building2 className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">{lab.name}</div>
                        <div className="text-xs text-slate-400 font-mono">{lab.slug}</div>
                      </div>
                    </div>
                  </td>

                  {/* Location */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      <span>{lab.area}, {lab.city}</span>
                    </div>
                    <div className="text-xs text-slate-400 truncate max-w-xs">{lab.address}</div>
                  </td>

                  {/* Contact */}
                  <td className="py-3.5 px-4 text-xs">
                    {lab.phone ? (
                      <div className="flex items-center gap-1 text-slate-700">
                        <Phone className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                        <span>{lab.phone}</span>
                      </div>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </td>

                  {/* Rating */}
                  <td className="py-3.5 px-4 text-center">
                    <div className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-0.5 rounded-lg text-xs font-semibold">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{lab.rating ?? 4.8}</span>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4 text-center">
                    <Badge
                      variant="outline"
                      className={`text-xs px-2.5 py-0.5 rounded-full capitalize font-medium ${
                        lab.status === "active"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                    >
                      {lab.status}
                    </Badge>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setSelectedLabForEdit(lab)}
                        className="h-8 w-8 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                        title="Edit Laboratory"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setSelectedLabForDelete(lab)}
                        className="h-8 w-8 rounded-lg hover:bg-rose-50 text-rose-500 cursor-pointer"
                        title="Delete Laboratory"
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
      {selectedLabForEdit && (
        <EditLaboratoryModal
          isOpen={!!selectedLabForEdit}
          onClose={() => setSelectedLabForEdit(null)}
          laboratory={selectedLabForEdit}
        />
      )}

      {/* Delete Modal */}
      {selectedLabForDelete && (
        <DeleteLaboratoryModal
          isOpen={!!selectedLabForDelete}
          onClose={() => setSelectedLabForDelete(null)}
          laboratory={selectedLabForDelete}
        />
      )}
    </>
  );
}
