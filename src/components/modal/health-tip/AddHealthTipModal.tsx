"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import RichTextEditor from "@/components/common/RichTextEditor";
import { ErrorToast } from "@/helpers/ValidationHelper";
import { useCreateHealthTipMutation } from "@/redux/features/health-tip/healthTipApi";
import { useGetCategoryDropdownQuery } from "@/redux/features/tip-category/tipCategoryApi";

interface AddHealthTipModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  showTrigger?: boolean;
}

const AddHealthTipModal = ({
  open: controlledOpen,
  onOpenChange,
  showTrigger = true,
}: AddHealthTipModalProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const handleOpenChange = (nextOpen: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [createHealthTip, { isLoading }] = useCreateHealthTipMutation();
  const {
    data: categoryResponse,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useGetCategoryDropdownQuery();
  const categories = categoryResponse?.data ?? [];

  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [isFeatured, setIsFeatured] = useState(false);

  const resetForm = () => {
    setTitle("");
    setCategoryId("");
    setAuthorName("");
    setSummary("");
    setContent("");
    setImage(null);
    setIsFeatured(false);
    if (imageInputRef.current) imageInputRef.current.value = "";
  };

  const handleSubmit = async (status: "draft" | "published") => {
    if (!title.trim()) {
      ErrorToast("Please enter a health tip title");
      return;
    }
    if (!categoryId) {
      ErrorToast("Please select a health tip category");
      return;
    }
    if (!authorName.trim()) {
      ErrorToast("Please enter an author name");
      return;
    }
    if (!summary.trim()) {
      ErrorToast("Please enter a short summary");
      return;
    }
    if (!content.trim() || content === "<p></p>") {
      ErrorToast("Please enter health tip content");
      return;
    }
    if (!image) {
      ErrorToast("Please select a featured image");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("categoryId", categoryId);
    formData.append("authorName", authorName.trim());
    formData.append("summary", summary.trim());
    formData.append("content", content);
    formData.append("image", image);
    formData.append("isFeatured", String(isFeatured));
    formData.append("status", status);

    try {
      const response = await createHealthTip(formData).unwrap();
      if (response.success) {
        resetForm();
        handleOpenChange(false);
      }
    } catch (error: unknown) {
      console.error("Failed to create health tip from dashboard:", error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {showTrigger && (
        <DialogTrigger
          render={
            <Button className="w-full sm:w-auto h-11 px-6 rounded-xl bg-[#00A3C4] hover:bg-[#008ba8] text-white font-semibold shadow-md gap-2">
              <Plus className="h-4 w-4" />
              Add Health Tip
            </Button>
          }
        />
      )}
      <DialogContent className="flex max-h-[90vh] w-[95vw] max-w-3xl flex-col overflow-hidden rounded-2xl border-0 bg-white p-0 shadow-xl">
        <DialogHeader className="shrink-0 border-b border-slate-100 px-6 py-4">
          <DialogTitle className="text-lg font-bold text-slate-900">
            Add Health Tip
          </DialogTitle>
          <p className="text-sm text-slate-500">
            Create and publish a health tip for patients.
          </p>
        </DialogHeader>

        <div className="flex-1 space-y-5 overflow-y-auto p-4 md:p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="quick-tip-title" className="text-xs font-bold text-slate-700">
                Title <span className="text-rose-500">*</span>
              </Label>
              <Input
                id="quick-tip-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. Simple habits for better heart health"
                className="h-11 bg-slate-50"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="quick-tip-category" className="text-xs font-bold text-slate-700">
                Category <span className="text-rose-500">*</span>
              </Label>
              <Select
                value={categoryId}
                onValueChange={(value) => value && setCategoryId(value)}
                disabled={isCategoriesLoading || categories.length === 0}
              >
                <SelectTrigger id="quick-tip-category" className="h-11 bg-slate-50">
                  <SelectValue
                    placeholder={
                      isCategoriesLoading ? "Loading categories..." : "Select category"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category._id} value={category._id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {isCategoriesError && (
                <p role="alert" className="text-xs text-rose-600">
                  Categories could not be loaded. Please try again.
                </p>
              )}
              {!isCategoriesLoading && !isCategoriesError && categories.length === 0 && (
                <p className="text-xs text-amber-700">
                  Create a health tip category before adding a tip.
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="quick-tip-author" className="text-xs font-bold text-slate-700">
                Author Name <span className="text-rose-500">*</span>
              </Label>
              <Input
                id="quick-tip-author"
                value={authorName}
                onChange={(event) => setAuthorName(event.target.value)}
                placeholder="e.g. Dr. Nabila"
                className="h-11 bg-slate-50"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="quick-tip-image" className="text-xs font-bold text-slate-700">
                Featured Image <span className="text-rose-500">*</span>
              </Label>
              <Input
                ref={imageInputRef}
                id="quick-tip-image"
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const selectedImage = event.target.files?.[0] ?? null;
                  if (selectedImage && selectedImage.size > 5 * 1024 * 1024) {
                    ErrorToast("Image size must be less than 5MB");
                    event.target.value = "";
                    setImage(null);
                    return;
                  }
                  setImage(selectedImage);
                }}
                className="h-11 bg-slate-50 file:mr-3 file:rounded-md file:border-0 file:bg-teal-50 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-teal-700"
              />
              <p className="text-[11px] text-slate-400">Image must be 5 MB or smaller.</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="quick-tip-summary" className="text-xs font-bold text-slate-700">
              Short Summary <span className="text-rose-500">*</span>
            </Label>
            <Textarea
              id="quick-tip-summary"
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
              placeholder="A short overview for the health tip card..."
              className="min-h-20 resize-y bg-slate-50"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-bold text-slate-700">
              Article Content <span className="text-rose-500">*</span>
            </Label>
            <RichTextEditor
              value={content}
              onChange={setContent}
              placeholder="Write the health tip content..."
              minHeight="180px"
            />
          </div>

          <div className="flex items-center gap-3">
            <Switch
              id="quick-tip-featured"
              checked={isFeatured}
              onCheckedChange={setIsFeatured}
            />
            <Label htmlFor="quick-tip-featured" className="text-sm text-slate-700">
              Feature this health tip
            </Label>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isLoading}
            className="h-10 rounded-xl px-5"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleSubmit("draft")}
            disabled={isLoading || isCategoriesLoading || categories.length === 0}
            className="h-10 rounded-xl px-5"
          >
            Save Draft
          </Button>
          <Button
            type="button"
            onClick={() => handleSubmit("published")}
            disabled={isLoading || isCategoriesLoading || categories.length === 0}
            className="h-10 gap-2 rounded-xl bg-teal-600 px-5 text-white hover:bg-teal-700"
          >
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            Save & Publish
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddHealthTipModal;
