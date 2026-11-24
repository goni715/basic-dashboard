"use client";

import React, { useState } from "react";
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
import { useUpdateHealthTipMutation } from "@/redux/features/health-tip/healthTipApi";
import { IHealthTip, THealthTipStatus } from "@/types/health-tip.type";

interface ChangeHealthTipStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  tip: IHealthTip | null;
}

export default function ChangeHealthTipStatusModal({
  isOpen,
  onClose,
  tip,
}: ChangeHealthTipStatusModalProps) {
  const [status, setStatus] = useState<THealthTipStatus>(
    tip?.status?.toLowerCase() || "published"
  );
  const [updateHealthTip, { isLoading }] = useUpdateHealthTipMutation();

  React.useEffect(() => {
    if (tip) {
      setStatus(tip.status?.toLowerCase() || "published");
    }
  }, [tip]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = tip?._id || tip?.id;
    if (!id) return;

    try {
      const formData = new FormData();
      formData.append("status", status);

      const res = await updateHealthTip({
        id,
        data: formData,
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
                {tip?.title}
              </p>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Select
              value={status}
              onValueChange={(val) => {
                if (val) setStatus(val as THealthTipStatus);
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
