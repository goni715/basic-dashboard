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
import { AlertTriangle, Loader2 } from "lucide-react";
import { IPackageItem } from "@/types/package.type";
import { useDeletePackageMutation } from "@/redux/features/package/packageApi";

interface DeletePackageModalProps {
  isOpen: boolean;
  onClose: () => void;
  pkg: IPackageItem | null;
}

export default function DeletePackageModal({
  isOpen,
  onClose,
  pkg,
}: DeletePackageModalProps) {
  const [deletePackage, { isLoading }] = useDeletePackageMutation();

  const handleDelete = async () => {
    if (!pkg) return;
    try {
      const res = await deletePackage(pkg._id).unwrap();
      if (res?.success) {
        onClose();
      }
    } catch {
      // Handled by RTK Query
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white rounded-2xl border-slate-100 p-6">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <DialogTitle className="text-lg font-bold text-slate-900">
              Delete Package
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="py-2 text-xs sm:text-sm text-slate-600">
          Are you sure you want to delete package{" "}
          <span className="font-semibold text-slate-900">
            &quot;{pkg?.title}&quot;
          </span>
          ? This will permanently remove it from the website and patient portal.
        </div>

        <DialogFooter className="pt-3 gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="rounded-xl h-10 text-xs sm:text-sm border-slate-200"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleDelete}
            disabled={isLoading}
            className="bg-rose-600 hover:bg-rose-700 text-white rounded-xl h-10 text-xs sm:text-sm font-semibold gap-1.5"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Deleting...
              </>
            ) : (
              "Delete Package"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
