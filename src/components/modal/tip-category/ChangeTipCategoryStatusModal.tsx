"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, RefreshCw } from "lucide-react";
import { useUpdateTipCategoryMutation } from "@/redux/features/tip-category/tipCategoryApi";
import { ITipCategory, TTipCategoryStatus } from "@/types/tip-category.type";

interface ChangeTipCategoryStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: ITipCategory | null;
}

export default function ChangeTipCategoryStatusModal({
  isOpen,
  onClose,
  category,
}: ChangeTipCategoryStatusModalProps) {
  const [status, setStatus] = useState<TTipCategoryStatus>("published");
  const [updateTipCategory, { isLoading }] = useUpdateTipCategoryMutation();

  useEffect(() => {
    if (category) {
      setStatus(category.status?.toLowerCase() || "published");
    }
  }, [category]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!category?._id) return;

    try {
      const res = await updateTipCategory({
        categoryId: category._id,
        data: {
          status,
        },
      }).unwrap();

      if (res?.success) {
        onClose();
      }
    } catch {
      // Handled in RTK Query onQueryStarted
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm p-6 rounded-2xl bg-white shadow-xl">
        <DialogHeader className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-base font-bold text-slate-800">
                Change Status
              </DialogTitle>
              <p className="text-xs text-slate-500 truncate max-w-[220px]">
                {category?.name}
              </p>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Select
              value={status}
              onValueChange={(val) => {
                if (val) setStatus(val as TTipCategoryStatus);
              }}
              disabled={isLoading}
            >
              <SelectTrigger className="h-10 text-sm rounded-lg">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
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
              type="submit"
              disabled={isLoading}
              className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2 text-xs font-medium rounded-lg inline-flex items-center gap-1.5"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Updating...</span>
                </>
              ) : (
                <span>Update Status</span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
