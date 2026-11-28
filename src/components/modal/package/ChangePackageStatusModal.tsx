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
import { RefreshCw, Loader2 } from "lucide-react";
import { IPackageItem } from "@/types/package.type";
import { useUpdatePackageStatusMutation } from "@/redux/features/package/packageApi";

interface ChangePackageStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  pkg: IPackageItem | null;
}

export default function ChangePackageStatusModal({
  isOpen,
  onClose,
  pkg,
}: ChangePackageStatusModalProps) {
  const [status, setStatus] = useState<string>(pkg?.status || "published");
  const [updateStatus, { isLoading }] = useUpdatePackageStatusMutation();

  React.useEffect(() => {
    if (pkg) {
      setStatus(pkg.status || "published");
    }
  }, [pkg]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pkg) return;

    try {
      const res = await updateStatus({
        packageId: pkg._id,
        status,
      }).unwrap();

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
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <RefreshCw className="w-4 h-4" />
            </div>
            <DialogTitle className="text-lg font-bold text-slate-900">
              Change Package Status
            </DialogTitle>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Updating status for &quot;{pkg?.title}&quot;
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Select value={status} onValueChange={(val) => val && setStatus(val)}>
              <SelectTrigger className="h-10 text-xs sm:text-sm bg-slate-50 border-slate-200 rounded-xl">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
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
              type="submit"
              disabled={isLoading}
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl h-10 text-xs sm:text-sm font-semibold gap-1.5"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Status"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
