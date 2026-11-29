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
import { Loader2, AlertTriangle } from "lucide-react";
import { ErrorToast, SuccessToast } from "@/helpers/ValidationHelper";
import { useDeleteStoreProductMutation } from "@/redux/features/medical-store/medicalStoreApi";
import { IStoreProduct } from "@/types/medical-store.type";

interface DeleteProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: IStoreProduct | null;
}

export default function DeleteProductModal({
  isOpen,
  onClose,
  product,
}: DeleteProductModalProps) {
  const [deleteProduct, { isLoading }] = useDeleteStoreProductMutation();

  const handleDelete = async () => {
    if (!product?._id) return;
    try {
      const res = await deleteProduct(product._id).unwrap();
      if (res?.success) {
        SuccessToast("Product deleted successfully");
        onClose();
      }
    } catch (err: any) {
      ErrorToast(err?.data?.message || "Failed to delete product");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-white p-6 rounded-2xl shadow-xl">
        <DialogHeader className="space-y-2 text-center items-center">
          <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <DialogTitle className="text-lg font-bold text-slate-800">
            Delete Product?
          </DialogTitle>
          <p className="text-xs text-slate-500 max-w-xs">
            Are you sure you want to delete <span className="font-semibold text-slate-700">&quot;{product?.name}&quot;</span>? This action cannot be undone.
          </p>
        </DialogHeader>

        <DialogFooter className="pt-4 flex items-center justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="rounded-xl border-slate-200 cursor-pointer text-xs"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleDelete}
            disabled={isLoading}
            className="bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-medium shadow-sm flex items-center gap-2 cursor-pointer text-xs"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Deleting...
              </>
            ) : (
              <span>Yes, Delete</span>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
