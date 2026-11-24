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
import { Loader2, Pencil, CheckCircle } from "lucide-react";
import { useUpdateTipCategoryMutation } from "@/redux/features/tip-category/tipCategoryApi";
import { ITipCategory, TTipCategoryStatus } from "@/types/tip-category.type";
import { ErrorToast } from "@/helpers/ValidationHelper";

interface EditTipCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: ITipCategory | null;
}

export default function EditTipCategoryModal({
  isOpen,
  onClose,
  category,
}: EditTipCategoryModalProps) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<TTipCategoryStatus>("published");
  const [updateTipCategory, { isLoading }] = useUpdateTipCategoryMutation();

  useEffect(() => {
    if (category) {
      setName(category.name || "");
      setStatus(category.status?.toLowerCase() || "published");
    }
  }, [category]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!category?._id) return;
    if (!name.trim()) {
      ErrorToast("Please enter category name");
      return;
    }

    try {
      const res = await updateTipCategory({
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
      // Handled in RTK Query onQueryStarted
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-6 rounded-2xl bg-white shadow-xl">
        <DialogHeader className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Pencil className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold text-slate-800">
                Edit Health Tip Category
              </DialogTitle>
              <p className="text-xs text-slate-500">
                Update category details and availability status.
              </p>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-3">
          <div className="space-y-2">
            <Label htmlFor="edit-category-name" className="text-xs font-semibold text-slate-700">
              Category Name <span className="text-rose-500">*</span>
            </Label>
            <Input
              id="edit-category-name"
              type="text"
              placeholder="e.g. Seasonal, Diet"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isLoading}
              className="h-10 text-sm focus-visible:ring-blue-500 rounded-lg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-category-status" className="text-xs font-semibold text-slate-700">
              Status
            </Label>
            <Select
              value={status}
              onValueChange={(val) => {
                if (val) setStatus(val as TTipCategoryStatus);
              }}
              disabled={isLoading}
            >
              <SelectTrigger id="edit-category-status" className="h-10 text-sm rounded-lg">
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
              disabled={isLoading || !name.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 text-xs font-medium rounded-lg inline-flex items-center gap-1.5"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Updating...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
