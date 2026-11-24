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
import { Loader2, Trash2, AlertTriangle } from "lucide-react";
import { useDeleteHealthTipMutation } from "@/redux/features/health-tip/healthTipApi";
import { IHealthTip } from "@/types/health-tip.type";

interface DeleteHealthTipModalProps {
  isOpen: boolean;
  onClose: () => void;
  tip: IHealthTip | null;
}

export default function DeleteHealthTipModal({
  isOpen,
  onClose,
  tip,
}: DeleteHealthTipModalProps) {
  const [deleteHealthTip, { isLoading }] = useDeleteHealthTipMutation();

  const handleDelete = async () => {
    const id = tip?._id || tip?.id;
    if (!id) return;
    try {
      const res = await deleteHealthTip(id).unwrap();
      if (res?.success) {
        onClose();
      }
    } catch {
      // Handled in RTK Query onQueryStarted
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-6 rounded-2xl bg-white shadow-xl">
        <DialogHeader className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 flex-shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-base font-bold text-slate-800">
                Delete Health Tip
              </DialogTitle>
              <p className="text-xs text-slate-500">
                Are you sure you want to permanently delete this health tip?
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 my-2 text-xs text-slate-700">
          <p className="font-semibold text-slate-900 line-clamp-2">{tip?.title}</p>
          <p className="text-slate-500 mt-1">
            Category: <span className="font-medium text-slate-700">{tip?.categoryName || tip?.category?.name || "Uncategorized"}</span>
          </p>
        </div>

        <DialogFooter className="pt-2 flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2 text-xs font-medium rounded-lg"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleDelete}
            disabled={isLoading}
            className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2 text-xs font-medium rounded-lg inline-flex items-center gap-1.5"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
