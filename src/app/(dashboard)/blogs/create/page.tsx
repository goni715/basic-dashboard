"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Upload,
  X,
  FileText,
  User,
  Sparkles,
  Loader2,
  Save,
  CheckCircle2,
  Clock,
  Eye,
} from "lucide-react";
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
import RichTextEditor from "@/components/common/RichTextEditor";
import { ErrorToast } from "@/helpers/ValidationHelper";
import { useCreateBlogMutation } from "@/redux/features/blog/blogApi";

export default function CreateBlogPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState<"published" | "draft">("published");
  const [content, setContent] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Tab: edit vs live preview
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");

  const [createBlog, { isLoading }] = useCreateBlogMutation();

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

  const handleSubmit = async (submitStatus?: "published" | "draft") => {
    const finalStatus = submitStatus || status;

    if (!selectedImage) {
      ErrorToast("Please select a featured image for the blog");
      return;
    }
    if (!title.trim()) {
      ErrorToast("Please enter a blog title");
      return;
    }
    if (!author.trim()) {
      ErrorToast("Please enter the author's name");
      return;
    }
    if (!content.trim() || content === "<p><br></p>") {
      ErrorToast("Please enter blog content");
      return;
    }

    const formData = new FormData();
    formData.append("image", selectedImage);
    formData.append("title", title.trim());
    formData.append("author", author.trim());
    formData.append("content", content);
    formData.append("status", finalStatus);

    try {
      const res = await createBlog(formData).unwrap();
      if (res?.success) {
        router.push("/blogs");
      }
    } catch {
      // Error is handled via onQueryStarted toast in blogApi
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto p-2 md:p-4">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <Link href="/blogs">
            <Button
              variant="outline"
              size="icon"
              className="h-10 w-10 rounded-xl border-slate-200 hover:bg-slate-100 cursor-pointer"
              title="Back to Blogs"
            >
              <ArrowLeft className="h-5 w-5 text-slate-700" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Create New Blog
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Draft or publish a rich healthcare blog article for patients.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          {/* Tab preview switcher */}
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab("edit")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeTab === "edit"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Editor
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("preview")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeTab === "preview"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Preview
            </button>
          </div>

          <Button
            type="button"
            variant="outline"
            disabled={isLoading}
            onClick={() => handleSubmit("draft")}
            className="rounded-xl h-10 px-4 border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold cursor-pointer text-xs"
          >
            Save Draft
          </Button>

          <Button
            type="button"
            disabled={isLoading}
            onClick={() => handleSubmit("published")}
            className="rounded-xl h-10 px-5 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-500 hover:from-blue-700 hover:via-cyan-700 hover:to-teal-600 text-white font-semibold shadow-sm shadow-blue-500/20 cursor-pointer flex items-center gap-2 text-xs"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Publishing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Publish Blog</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {activeTab === "edit" ? (
        /* Form Inputs */
        <div className="space-y-6 bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-xs">
          {/* Featured Image Upload */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-slate-800 flex items-center justify-between">
              <span>Featured Cover Image <span className="text-rose-500">*</span></span>
              <span className="text-[11px] font-normal text-slate-400">
                Single image must upload (JPG, PNG, WEBP up to 5MB)
              </span>
            </Label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />

            {imagePreview ? (
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 group bg-slate-50 max-h-72">
                <img
                  src={imagePreview}
                  alt="Blog cover preview"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-xl text-xs font-semibold cursor-pointer bg-white text-slate-800 hover:bg-slate-100"
                  >
                    Change Image
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    onClick={handleRemoveImage}
                    className="rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="h-44 w-full rounded-2xl border-2 border-dashed border-slate-300 hover:border-blue-500 bg-slate-50/60 hover:bg-blue-50/30 transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group"
              >
                <div className="h-12 w-12 rounded-2xl bg-white border border-slate-200 group-hover:border-blue-300 text-slate-400 group-hover:text-blue-600 flex items-center justify-center shadow-2xs transition-colors">
                  <Upload className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors">
                    Click to upload featured image
                  </span>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Recommended dimension: 1200 x 630 pixels
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Title & Author Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Title */}
            <div className="md:col-span-2 space-y-1.5">
              <Label htmlFor="blog-title" className="text-sm font-semibold text-slate-800">
                Blog Title <span className="text-rose-500">*</span>
              </Label>
              <Input
                id="blog-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Essential Heart Health Tips for Older Adults"
                className="h-11 rounded-xl border-slate-200 text-sm focus-visible:ring-2 focus-visible:ring-blue-500/20"
              />
            </div>

            {/* Author */}
            <div className="space-y-1.5">
              <Label htmlFor="blog-author" className="text-sm font-semibold text-slate-800">
                Author Name <span className="text-rose-500">*</span>
              </Label>
              <Input
                id="blog-author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Dr. Nabila"
                className="h-11 rounded-xl border-slate-200 text-sm focus-visible:ring-2 focus-visible:ring-blue-500/20"
              />
            </div>
          </div>

          {/* Status Selection */}
          <div className="space-y-1.5 max-w-xs">
            <Label className="text-sm font-semibold text-slate-800">
              Publish Status
            </Label>
            <Select
              value={status}
              onValueChange={(val) => {
                if (val) setStatus(val as "published" | "draft");
              }}
            >
              <SelectTrigger className="w-full bg-white border-slate-200 rounded-xl h-11 text-sm shadow-2xs cursor-pointer">
                <SelectValue placeholder="Select Status" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-slate-100 shadow-xl bg-white">
                <SelectItem value="published" className="cursor-pointer text-sm">
                  Published (Visible to users)
                </SelectItem>
                <SelectItem value="draft" className="cursor-pointer text-sm">
                  Draft (Hidden)
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Rich Content Editor (Like privacy-policy page) */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-slate-800 flex items-center justify-between">
              <span>Blog Article Content <span className="text-rose-500">*</span></span>
              <span className="text-xs text-slate-400 font-normal">Rich HTML format</span>
            </Label>
            <RichTextEditor
              value={content}
              onChange={setContent}
              placeholder="Write informative, well-formatted blog content here..."
              minHeight="340px"
            />
          </div>
        </div>
      ) : (
        /* Live Preview Mode */
        <div className="bg-white p-6 md:p-10 rounded-2xl border border-slate-100 shadow-xs space-y-6">
          {imagePreview && (
            <div className="rounded-2xl overflow-hidden max-h-96 w-full border border-slate-200">
              <img
                src={imagePreview}
                alt={title || "Preview"}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-2 border-b border-slate-100 pb-4">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              {status.toUpperCase()}
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {title || "Untitled Blog Post"}
            </h1>
            <p className="text-sm text-slate-500">
              Written by <span className="font-semibold text-slate-800">{author || "Author"}</span>
            </p>
          </div>

          <div
            className="prose prose-sm md:prose-base max-w-none text-slate-800 leading-relaxed break-words"
            dangerouslySetInnerHTML={{
              __html: content || "<p className='text-slate-400 italic'>No content written yet.</p>",
            }}
          />
        </div>
      )}
    </div>
  );
}
