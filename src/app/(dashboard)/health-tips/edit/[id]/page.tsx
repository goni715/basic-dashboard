"use client";

import React, { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Upload,
  X,
  User,
  Loader2,
  CheckCircle2,
  Tag,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import RichTextEditor from "@/components/common/RichTextEditor";
import { ErrorToast } from "@/helpers/ValidationHelper";
import {
  useGetSingleHealthTipQuery,
  useUpdateHealthTipMutation,
  useGetHealthTipsQuery,
} from "@/redux/features/health-tip/healthTipApi";
import { useGetCategoryDropdownQuery } from "@/redux/features/tip-category/tipCategoryApi";
import { THealthTipStatus } from "@/types/health-tip.type";

export default function EditHealthTipPage() {
  const params = useParams();
  const router = useRouter();
  const id = Array.isArray(params?.id) ? params.id[0] : (params?.id as string);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<THealthTipStatus>("published");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Category dropdown query
  const { data: dropdownResponse, isLoading: isCategoriesLoading } =
    useGetCategoryDropdownQuery();
  const categories = dropdownResponse?.data || [];

  const categoryItems = React.useMemo(() => {
    const map: Record<string, string> = {};
    categories.forEach((cat) => {
      map[cat._id] = cat.name;
    });
    return map;
  }, [categories]);

  // Single tip query & fallback to all tips query if single tip route is not available
  const { data: singleTipResponse, isLoading: isSingleLoading } =
    useGetSingleHealthTipQuery(id, { skip: !id });
  const { data: allTipsResponse } = useGetHealthTipsQuery(undefined, {
    skip: Boolean(singleTipResponse?.data),
  });

  const tipData =
    singleTipResponse?.data ||
    allTipsResponse?.data?.find((t) => (t._id || t.id) === id);

  useEffect(() => {
    if (tipData) {
      setTitle(tipData.title || "");
      setAuthorName(tipData.authorName || "");
      setCategoryId(
        tipData.categoryId ||
          tipData.category?._id ||
          ""
      );
      setSummary(tipData.summary || "");
      setContent(tipData.content || "");
      setStatus((tipData.status?.toLowerCase() as THealthTipStatus) || "published");
      if (tipData.image) {
        setImagePreview(tipData.image);
      }
    }
  }, [tipData]);

  const [updateHealthTip, { isLoading: isUpdating }] =
    useUpdateHealthTipMutation();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        ErrorToast("Image size must be less than 5MB");
        return;
      }
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    if (!title.trim()) {
      ErrorToast("Please enter health tip title");
      return;
    }
    if (!authorName.trim()) {
      ErrorToast("Please enter author name");
      return;
    }
    if (!categoryId) {
      ErrorToast("Please select a category");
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

    try {
      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("authorName", authorName.trim());
      formData.append("categoryId", categoryId);
      formData.append("summary", summary.trim());
      formData.append("content", content);
      formData.append("status", status);

      if (selectedImage) {
        formData.append("image", selectedImage);
      }

      const res = await updateHealthTip({
        id,
        data: formData,
      }).unwrap();

      if (res?.success) {
        router.push("/health-tips");
      }
    } catch {
      // Handled in RTK Query onQueryStarted
    }
  };

  if (isSingleLoading && !tipData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-2">
        <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
        <span className="text-xs text-slate-500">Loading health tip details...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-2xs">
        <div className="flex items-center gap-3">
          <Link href="/health-tips">
            <Button
              variant="outline"
              size="icon"
              className="h-9 w-9 rounded-xl border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Edit Health Tip
            </h1>
            <p className="text-xs text-slate-500">
              Update health tip details, category, and publication content.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/health-tips")}
            className="rounded-xl border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold h-10 px-4 cursor-pointer"
          >
            Cancel
          </Button>

          <Button
            type="button"
            disabled={isUpdating}
            onClick={handleSubmit}
            className="bg-[#089bab] hover:bg-[#078593] text-white rounded-xl text-xs font-semibold h-10 px-5 shadow-xs cursor-pointer flex items-center gap-1.5"
          >
            {isUpdating ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" />
            )}
            Save Changes
          </Button>
        </div>
      </div>

      {/* Main Form */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-6">
        {/* Featured Image Upload Area */}
        <div className="space-y-2">
          <Label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <span>Cover / Featured Image</span>
          </Label>

          {imagePreview ? (
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 max-h-72 flex items-center justify-center group">
              <img
                src={imagePreview}
                alt="Health Tip preview"
                className="w-full h-72 object-cover"
              />
              <div className="absolute top-3 right-3 flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-white/90 hover:bg-white text-slate-800 text-xs font-medium rounded-xl h-8 px-3 shadow"
                >
                  Replace
                </Button>
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="h-8 w-8 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white flex items-center justify-center transition-all shadow cursor-pointer"
                  title="Remove image"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-teal-300/80 hover:border-teal-500 rounded-2xl p-8 flex flex-col items-center justify-center gap-2 cursor-pointer bg-teal-50/20 hover:bg-teal-50/40 transition-all text-center"
            >
              <div className="h-12 w-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center shadow-2xs">
                <Upload className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-800">
                  Click to upload featured image
                </p>
                <p className="text-xs text-slate-400">
                  Recommended dimension: 1200 x 630 pixels (Max: 5MB)
                </p>
              </div>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
        </div>

        {/* Title, Category, Author, Status */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="edit-tip-title" className="text-xs font-bold text-slate-700">
              Health Tip Title <span className="text-rose-500">*</span>
            </Label>
            <Input
              id="edit-tip-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-11 bg-slate-50/50 border-slate-200 rounded-xl text-sm focus-visible:ring-teal-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-tip-category" className="text-xs font-bold text-slate-700">
              Category <span className="text-rose-500">*</span>
            </Label>
            <Select
              items={categoryItems}
              value={categoryId}
              onValueChange={(val) => {
                if (val) setCategoryId(val);
              }}
              disabled={isCategoriesLoading}
            >
              <SelectTrigger id="edit-tip-category" className="h-11 bg-slate-50/50 border-slate-200 rounded-xl text-sm">
                <div className="flex items-center gap-2 text-slate-700 truncate">
                  <Tag className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <SelectValue placeholder="Select Category">
                    {(val: any) =>
                      categoryItems[val] ||
                      categories.find((c) => c._id === val)?.name ||
                      (categoryId ? categories.find((c) => c._id === categoryId)?.name : null) ||
                      "Select Category"
                    }
                  </SelectValue>
                </div>
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat._id} value={cat._id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-tip-author" className="text-xs font-bold text-slate-700">
              Author Name <span className="text-rose-500">*</span>
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                id="edit-tip-author"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="pl-9 h-11 bg-slate-50/50 border-slate-200 rounded-xl text-sm focus-visible:ring-teal-500"
              />
            </div>
          </div>
        </div>

        {/* Status Dropdown */}
        <div className="w-full sm:w-64 space-y-2">
          <Label htmlFor="edit-tip-status" className="text-xs font-bold text-slate-700">
            Publication Status
          </Label>
          <Select
            value={status}
            onValueChange={(val) => {
              if (val) setStatus(val as THealthTipStatus);
            }}
          >
            <SelectTrigger id="edit-tip-status" className="h-11 bg-slate-50/50 border-slate-200 rounded-xl text-sm">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Short Summary */}
        <div className="space-y-2">
          <Label htmlFor="edit-tip-summary" className="text-xs font-bold text-slate-700">
            Short Summary <span className="text-rose-500">*</span>
          </Label>
          <Textarea
            id="edit-tip-summary"
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="bg-slate-50/50 border-slate-200 rounded-xl text-sm resize-none focus-visible:ring-teal-500"
          />
        </div>

        {/* Full Rich Article Content */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-bold text-slate-700">
              Health Tip Article Content <span className="text-rose-500">*</span>
            </Label>
            <span className="text-[11px] text-slate-400">
              Rich HTML format supported
            </span>
          </div>
          <RichTextEditor
            value={content}
            onChange={setContent}
            placeholder="Write informative, well-formatted health advice here..."
          />
        </div>
      </div>
    </div>
  );
}
