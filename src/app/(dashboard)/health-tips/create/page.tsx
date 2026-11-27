"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Upload,
  X,
  User,
  Sparkles,
  Loader2,
  Save,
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
import { useCreateHealthTipMutation } from "@/redux/features/health-tip/healthTipApi";
import { useGetCategoryDropdownQuery } from "@/redux/features/tip-category/tipCategoryApi";

export default function CreateHealthTipPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Tab: edit vs live preview
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");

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

  const [createHealthTip, { isLoading }] = useCreateHealthTipMutation();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        ErrorToast("Image size must be less than 5MB");
        return;
      }
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (publishStatus: "published" | "draft") => {
    if (!title.trim()) {
      ErrorToast("Please enter health tip title");
      return;
    }
    if (!authorName.trim()) {
      ErrorToast("Please enter author name");
      return;
    }
    if (!categoryId) {
      ErrorToast("Please select a health tip category");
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
    if (!selectedImage) {
      ErrorToast("Please select a featured image");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("authorName", authorName.trim());
      formData.append("categoryId", categoryId);
      formData.append("summary", summary.trim());
      formData.append("content", content);
      formData.append("status", publishStatus);

      if (selectedImage) {
        formData.append("image", selectedImage);
      }

      const res = await createHealthTip(formData).unwrap();
      if (res?.success) {
        router.push("/health-tips");
      }
    } catch {
      // Handled in RTK Query onQueryStarted
    }
  };

  const selectedCategoryName =
    categories.find((c) => c._id === categoryId)?.name || "General";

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
              Create New Health Tip
            </h1>
            <p className="text-xs text-slate-500">
              Compose and publish wellness advice and preventive tips for patients.
            </p>
          </div>
        </div>

        {/* Action Buttons: Draft & Publish */}
        <div className="flex items-center gap-2">
          {/* Preview / Edit Toggle */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-xl mr-2">
            <button
              type="button"
              onClick={() => setActiveTab("edit")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === "edit"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Editor
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("preview")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === "preview"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Live Preview
            </button>
          </div>

          <Button
            type="button"
            variant="outline"
            disabled={isLoading}
            onClick={() => handleSubmit("draft")}
            className="rounded-xl border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold h-10 px-4 cursor-pointer"
          >
            {isLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />
            ) : (
              <Save className="h-3.5 w-3.5 mr-1.5 text-slate-500" />
            )}
            Save as Draft
          </Button>

          <Button
            type="button"
            disabled={isLoading}
            onClick={() => handleSubmit("published")}
            className="bg-[#089bab] hover:bg-[#078593] text-white rounded-xl text-xs font-semibold h-10 px-5 shadow-xs cursor-pointer flex items-center gap-1.5"
          >
            {isLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" />
            )}
            Publish Health Tip
          </Button>
        </div>
      </div>

      {activeTab === "edit" ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-6">
          {/* Featured Image Upload Area */}
          <div className="space-y-2">
            <Label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <span>Cover / Featured Image</span>
              <span className="text-rose-500">*</span>
            </Label>

            {imagePreview ? (
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 max-h-72 flex items-center justify-center group">
                <img
                  src={imagePreview}
                  alt="Health Tip preview"
                  className="w-full h-72 object-cover"
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-3 right-3 h-8 w-8 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white flex items-center justify-center transition-all shadow-md cursor-pointer"
                  title="Remove image"
                >
                  <X className="h-4 w-4" />
                </button>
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

          {/* Title, Category & Author */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2 md:col-span-1">
              <Label htmlFor="tip-title" className="text-xs font-bold text-slate-700">
                Health Tip Title <span className="text-rose-500">*</span>
              </Label>
              <Input
                id="tip-title"
                placeholder="e.g. 5 Daily Habits to Boost Heart Health"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-11 bg-slate-50/50 border-slate-200 rounded-xl text-sm focus-visible:ring-teal-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tip-category" className="text-xs font-bold text-slate-700">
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
                <SelectTrigger id="tip-category" className="h-11 bg-slate-50/50 border-slate-200 rounded-xl text-sm">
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
              <Label htmlFor="tip-author" className="text-xs font-bold text-slate-700">
                Author Name <span className="text-rose-500">*</span>
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  id="tip-author"
                  placeholder="e.g. Dr. Nabila"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="pl-9 h-11 bg-slate-50/50 border-slate-200 rounded-xl text-sm focus-visible:ring-teal-500"
                />
              </div>
            </div>
          </div>

          {/* Short Summary */}
          <div className="space-y-2">
            <Label htmlFor="tip-summary" className="text-xs font-bold text-slate-700">
              Short Summary <span className="text-rose-500">*</span>
            </Label>
            <Textarea
              id="tip-summary"
              rows={2}
              placeholder="Brief 1-2 sentence overview shown in app feeds and cards..."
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
      ) : (
        /* Live Preview Mode */
        <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm space-y-6 max-w-4xl mx-auto">
          {imagePreview ? (
            <div className="w-full h-80 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <img
                src={imagePreview}
                alt={title || "Preview"}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-full h-40 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400">
              No image uploaded yet
            </div>
          )}

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
                {selectedCategoryName}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              {title || "Untitled Health Tip"}
            </h1>
            <p className="text-xs text-slate-500 flex items-center gap-1.5">
              <span>By {authorName || "Author Name"}</span>
              <span>•</span>
              <span>Just now</span>
            </p>
          </div>

          {summary && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 italic text-slate-600 text-sm">
              "{summary}"
            </div>
          )}

          <div
            className="prose prose-slate max-w-none pt-4 border-t border-slate-100"
            dangerouslySetInnerHTML={{
              __html: content || "<p><em>No content written yet.</em></p>",
            }}
          />
        </div>
      )}
    </div>
  );
}
