"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Loader2, Trash2 } from "lucide-react";
import { useDeleteLaboratoryMutation } from "@/redux/features/laboratory/laboratoryApi";
import { ILaboratoryItem } from "@/types/laboratory.type";

interface DeleteLaboratoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  laboratory: ILaboratoryItem | null;
}

export default function DeleteLaboratoryModal({
  isOpen,
  onClose,
  laboratory,
}: DeleteLaboratoryModalProps) {
  const [deleteLaboratory, { isLoading }] = useDeleteLaboratoryMutation();

  const handleDelete = async () => {
    if (!laboratory?._id) return;
    try {
      const res = await deleteLaboratory(laboratory._id).unwrap();
      if (res?.success) {
        onClose();
      }
    } catch {
      // Handled by RTK Query toast
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-white p-6 rounded-2xl shadow-xl">
        <DialogHeader className="flex flex-col items-center text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center text-rose-600">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <DialogTitle className="text-xl font-bold text-slate-800">
            Delete Laboratory Partner
          </DialogTitle>
          <p className="text-sm text-slate-500">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-slate-900">
              {laboratory?.name}
            </span>
            ? This action cannot be undone.
          </p>
        </DialogHeader>

        <DialogFooter className="pt-4 border-t border-slate-100 flex items-center justify-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="rounded-xl border-slate-200 cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleDelete}
            disabled={isLoading}
            className="bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-medium shadow-sm flex items-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4" />
                Delete Laboratory
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
