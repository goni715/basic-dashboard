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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, PlusCircle, Tag } from "lucide-react";
import { useCreateTipCategoryMutation } from "@/redux/features/tip-category/tipCategoryApi";
import { ErrorToast } from "@/helpers/ValidationHelper";

interface CreateTipCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateTipCategoryModal({
  isOpen,
  onClose,
}: CreateTipCategoryModalProps) {
  const [name, setName] = useState("");
  const [createTipCategory, { isLoading }] = useCreateTipCategoryMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      ErrorToast("Please enter category name");
      return;
    }

    try {
      const res = await createTipCategory({ name: name.trim() }).unwrap();
      if (res?.success) {
        setName("");
        onClose();
      }
    } catch {
      // Handled in RTK Query onQueryStarted
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      setName("");
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md p-6 rounded-2xl bg-white shadow-xl">
        <DialogHeader className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold text-slate-800">
                Add Health Tip Category
              </DialogTitle>
              <p className="text-xs text-slate-500">
                Create a new category for organizing health tips.
              </p>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-3">
          <div className="space-y-2">
            <Label htmlFor="category-name" className="text-xs font-semibold text-slate-700">
              Category Name <span className="text-rose-500">*</span>
            </Label>
            <Input
              id="category-name"
              type="text"
              placeholder="e.g. Seasonal, Diet, Mental Health"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isLoading}
              className="h-10 text-sm focus-visible:ring-teal-500 rounded-lg"
              autoFocus
            />
          </div>

          <DialogFooter className="pt-2 flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isLoading}
              className="px-4 py-2 text-xs font-medium rounded-lg"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !name.trim()}
              className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2 text-xs font-medium rounded-lg inline-flex items-center gap-1.5"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Create Category</span>
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
