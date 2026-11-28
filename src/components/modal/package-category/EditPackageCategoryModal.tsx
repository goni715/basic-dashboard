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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Pencil } from "lucide-react";
import { ErrorToast } from "@/helpers/ValidationHelper";
import { IPackageCategory } from "@/types/package-category.type";
import { useUpdatePackageCategoryMutation } from "@/redux/features/package-category/packageCategoryApi";

interface EditPackageCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: IPackageCategory | null;
}

export default function EditPackageCategoryModal({
  isOpen,
  onClose,
  category,
}: EditPackageCategoryModalProps) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<string>("published");

  useEffect(() => {
    if (category) {
      setName(category.name || "");
      setStatus(category.status || "published");
    }
  }, [category]);

  const [updateCategory, { isLoading }] = useUpdatePackageCategoryMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!category) return;

    if (!name.trim()) {
      ErrorToast("Please enter a category name");
      return;
    }

    try {
      const res = await updateCategory({
        categoryId: category._id,
        data: {
          name: name.trim(),
          status,
        },
      }).unwrap();

      if (res?.success) {
        onClose();
      }
    } catch {
      // Error handled by RTK Query
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white rounded-2xl border-slate-100 p-6">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <Pencil className="w-4 h-4" />
            </div>
            <DialogTitle className="text-lg font-bold text-slate-900">
              Edit Package Category
            </DialogTitle>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-slate-700">
              Category Name <span className="text-rose-500">*</span>
            </Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 text-xs sm:text-sm bg-slate-50 border-slate-200 rounded-xl focus-visible:ring-teal-500"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-slate-700">Status</Label>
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
              className="rounded-xl h-10 text-xs sm:text-sm border-slate-200 text-slate-700 hover:bg-slate-50"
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
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
