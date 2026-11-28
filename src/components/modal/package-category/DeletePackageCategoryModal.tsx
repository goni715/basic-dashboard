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
import { IPackageCategory } from "@/types/package-category.type";
import { useDeletePackageCategoryMutation } from "@/redux/features/package-category/packageCategoryApi";

interface DeletePackageCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: IPackageCategory | null;
}

export default function DeletePackageCategoryModal({
  isOpen,
  onClose,
  category,
}: DeletePackageCategoryModalProps) {
  const [deleteCategory, { isLoading }] = useDeletePackageCategoryMutation();

  const handleDelete = async () => {
    if (!category) return;
    try {
      const res = await deleteCategory(category._id).unwrap();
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
              Delete Package Category
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="py-2 text-xs sm:text-sm text-slate-600">
          Are you sure you want to delete the category{" "}
          <span className="font-semibold text-slate-900">
            &quot;{category?.name}&quot;
          </span>
          ? Medical packages linked to this category may lose their categorization.
        </div>

        <DialogFooter className="pt-3 gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="rounded-xl h-10 text-xs sm:text-sm border-slate-200 text-slate-700 hover:bg-slate-50"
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
              "Delete Category"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
