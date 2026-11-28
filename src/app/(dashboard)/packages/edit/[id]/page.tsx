"use client";

import React, { useRef, useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Upload,
  X,
  Sparkles,
  Loader2,
  Package,
  Layers,
  Globe,
  Plus,
  Trash2,
  TrendingDown,
  Clock,
  DollarSign,
  CheckCircle2,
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
import { ErrorToast } from "@/helpers/ValidationHelper";
import {
  useGetSinglePackageQuery,
  useUpdatePackageMutation,
} from "@/redux/features/package/packageApi";
import { useGetPackageCategoryDropdownQuery } from "@/redux/features/package-category/packageCategoryApi";

interface IPriceRow {
  country: string;
  price: string;
  isCheapest: boolean;
}

const DEFAULT_COUNTRIES = ["Bangladesh", "Thailand", "India", "Singapore", "Malaysia"];

export default function EditPackagePage() {
  const router = useRouter();
  const params = useParams();
  const packageId = params?.id as string;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: packageResponse, isLoading: isPackageLoading } =
    useGetSinglePackageQuery(packageId, { skip: !packageId });

  const pkg = packageResponse?.data;

  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [country, setCountry] = useState("India");
  const [tag, setTag] = useState("");
  const [savings, setSavings] = useState("");
  const [startingPrice, setStartingPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [description, setDescription] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [status, setStatus] = useState("published");

  // Features list
  const [features, setFeatures] = useState<string[]>([]);
  const [newFeature, setNewFeature] = useState("");

  // Country prices
  const [prices, setPrices] = useState<IPriceRow[]>([]);

  // Image upload
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const { data: dropdownResponse } = useGetPackageCategoryDropdownQuery();
  const categories = dropdownResponse?.data || [];

  const [updatePackage, { isLoading: isUpdating }] = useUpdatePackageMutation();

  useEffect(() => {
    if (pkg) {
      setTitle(pkg.title || "");
      const catId = typeof pkg.categoryId === "object" ? pkg.categoryId?._id : pkg.categoryId;
      setCategoryId(catId || "");
      setCountry(pkg.country || "India");
      setTag(pkg.tag || "");
      setSavings(pkg.savings || "");
      setStartingPrice(pkg.startingPrice || "");
      setDuration(pkg.duration || "");
      setDescription(pkg.description || "");
      setIsFeatured(Boolean(pkg.isFeatured));
      setStatus(pkg.status || "published");
      if (pkg.features && Array.isArray(pkg.features)) {
        setFeatures(pkg.features);
      }
      if (pkg.prices && Array.isArray(pkg.prices)) {
        setPrices(pkg.prices.map((p) => ({
          country: p.country,
          price: p.price,
          isCheapest: Boolean(p.isCheapest),
        })));
      }
      if (pkg.image) {
        setImagePreview(pkg.image);
      }
    }
  }, [pkg]);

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

  const handleAddFeature = () => {
    if (!newFeature.trim()) return;
    setFeatures([...features, newFeature.trim()]);
    setNewFeature("");
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const handlePriceChange = (
    index: number,
    field: "country" | "price" | "isCheapest",
    value: any
  ) => {
    setPrices((prev) => {
      const updated = [...prev];
      if (field === "isCheapest") {
        return updated.map((item, i) => ({
          ...item,
          isCheapest: i === index ? Boolean(value) : false,
        }));
      }
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleAddPriceRow = () => {
    setPrices([...prices, { country: "", price: "", isCheapest: false }]);
  };

  const handleRemovePriceRow = (index: number) => {
    setPrices(prices.filter((_, i) => i !== index));
  };

  const handleSubmit = async (targetStatus?: string) => {
    if (!title.trim()) {
      ErrorToast("Please enter package title");
      return;
    }
    if (!categoryId) {
      ErrorToast("Please select a package category");
      return;
    }
    if (!country.trim()) {
      ErrorToast("Please select or enter the package country");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("categoryId", categoryId);
    formData.append("country", country.trim());
    formData.append("tag", tag.trim());
    formData.append("savings", savings.trim());
    formData.append("startingPrice", startingPrice.trim());
    formData.append("duration", duration.trim());
    formData.append("description", description.trim());
    formData.append("status", targetStatus || status);
    formData.append("isFeatured", String(isFeatured));

    formData.append("features", JSON.stringify(features));

    const validPrices = prices.filter((p) => p.country.trim() && p.price.trim());
    formData.append("prices", JSON.stringify(validPrices));

    if (selectedImage) {
      formData.append("image", selectedImage);
    }

    try {
      const res = await updatePackage({
        packageId,
        data: formData,
      }).unwrap();

      if (res?.success) {
        router.push("/packages");
      }
    } catch {
      // Handled by RTK Query
    }
  };

  if (isPackageLoading) {
    return (
      <div className="bg-white rounded-2xl p-12 border border-slate-100 shadow-sm flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-2 border-teal-600 border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-xs sm:text-sm text-slate-500">Loading package details...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto p-2 md:p-4">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3">
          <Link href="/packages">
            <Button
              variant="ghost"
              size="sm"
              className="w-9 h-9 p-0 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Edit Medical Package</h1>
            <p className="text-xs text-slate-500">
              Update package information, category, country pricing, and features.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleSubmit("draft")}
            disabled={isUpdating}
            className="rounded-xl h-10 px-4 text-xs sm:text-sm font-semibold border-slate-200 text-slate-700"
          >
            Save Draft
          </Button>
          <Button
            type="button"
            onClick={() => handleSubmit("published")}
            disabled={isUpdating}
            className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl h-10 px-4 text-xs sm:text-sm font-semibold gap-1.5 shadow-sm"
          >
            {isUpdating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Update Package
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (Main Form: 2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Details Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Package className="w-4 h-4 text-teal-600" />
              Basic Information
            </h3>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                Package Title <span className="text-rose-500">*</span>
              </Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-10 text-xs sm:text-sm bg-slate-50 border-slate-200 rounded-xl focus-visible:ring-teal-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-700">
                  Category <span className="text-rose-500">*</span>
                </Label>
                <Select value={categoryId} onValueChange={(val) => val && setCategoryId(val)}>
                  <SelectTrigger className="h-10 text-xs sm:text-sm bg-slate-50 border-slate-200 rounded-xl">
                    <SelectValue placeholder="Select Category" />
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

              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-700">
                  Primary Country <span className="text-rose-500">*</span>
                </Label>
                <Select value={country} onValueChange={(val) => val && setCountry(val)}>
                  <SelectTrigger className="h-10 text-xs sm:text-sm bg-slate-50 border-slate-200 rounded-xl">
                    <SelectValue placeholder="Select Country" />
                  </SelectTrigger>
                  <SelectContent>
                    {DEFAULT_COUNTRIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-700">Tag / Badge</Label>
                <Input
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  className="h-10 text-xs sm:text-sm bg-slate-50 border-slate-200 rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-700">Savings Text</Label>
                <Input
                  value={savings}
                  onChange={(e) => setSavings(e.target.value)}
                  className="h-10 text-xs sm:text-sm bg-slate-50 border-slate-200 rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-700">Estimated Duration</Label>
                <Input
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="h-10 text-xs sm:text-sm bg-slate-50 border-slate-200 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">Starting Price</Label>
              <Input
                value={startingPrice}
                onChange={(e) => setStartingPrice(e.target.value)}
                className="h-10 text-xs sm:text-sm bg-slate-50 border-slate-200 rounded-xl"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">Description</Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="text-xs sm:text-sm bg-slate-50 border-slate-200 rounded-xl resize-none"
              />
            </div>
          </div>

          {/* Cross-Country Price Comparison Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-emerald-600" />
                  Cross-Country Price Comparison
                </h3>
                <p className="text-xs text-slate-400">
                  Compare medical package costs across different destination countries.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddPriceRow}
                className="rounded-xl text-xs h-8 gap-1 border-slate-200 text-teal-600 hover:bg-teal-50"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Country
              </Button>
            </div>

            <div className="space-y-2.5">
              {prices.map((p, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100"
                >
                  <div className="w-full sm:w-44">
                    <Input
                      placeholder="Country (e.g. India)"
                      value={p.country}
                      onChange={(e) => handlePriceChange(index, "country", e.target.value)}
                      className="h-9 text-xs bg-white rounded-lg border-slate-200"
                    />
                  </div>
                  <div className="w-full sm:w-36">
                    <Input
                      placeholder="Price (e.g. $8,000)"
                      value={p.price}
                      onChange={(e) => handlePriceChange(index, "price", e.target.value)}
                      className="h-9 text-xs bg-white rounded-lg border-slate-200 font-semibold"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={p.isCheapest}
                      onChange={(e) => handlePriceChange(index, "isCheapest", e.target.checked)}
                      className="rounded text-teal-600 focus:ring-teal-500 w-4 h-4"
                    />
                    <span className="font-medium text-[11px] text-emerald-700">Lowest/Cheapest</span>
                  </label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemovePriceRow(index)}
                    className="h-8 w-8 p-0 text-slate-400 hover:text-rose-600 ml-auto"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Features Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
              Package Features & Inclusions
            </h3>

            <div className="flex gap-2">
              <Input
                placeholder="e.g. High-resolution 3T scanner, Specialist review..."
                value={newFeature}
                onChange={(e) => setNewFeature(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddFeature();
                  }
                }}
                className="h-10 text-xs sm:text-sm bg-slate-50 border-slate-200 rounded-xl"
              />
              <Button
                type="button"
                onClick={handleAddFeature}
                className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl h-10 px-4 text-xs font-semibold gap-1 shrink-0"
              >
                <Plus className="w-4 h-4" />
                Add
              </Button>
            </div>

            <div className="space-y-2">
              {features.map((feat, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs text-slate-700"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>{feat}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(i)}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (Sidebar: 1 col) */}
        <div className="space-y-6">
          {/* Image Upload Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Upload className="w-4 h-4 text-teal-600" />
              Package Cover Image
            </h3>

            {imagePreview ? (
              <div className="relative w-full h-44 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-slate-900/70 text-white flex items-center justify-center hover:bg-rose-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-44 rounded-xl border-2 border-dashed border-slate-200 hover:border-teal-500 bg-slate-50/50 flex flex-col items-center justify-center p-4 cursor-pointer transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-2">
                  <Upload className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-slate-700">Click to upload image</p>
                <p className="text-[11px] text-slate-400 mt-0.5">PNG, JPG, WebP up to 5MB</p>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          {/* Options Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Publish Settings</h3>
            <label className="flex items-center gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="rounded text-teal-600 focus:ring-teal-500 w-4 h-4"
              />
              <div>
                <p className="text-xs font-semibold text-slate-800">Featured Package</p>
                <p className="text-[11px] text-slate-400">Showcase this package in top highlights</p>
              </div>
            </label>

            <div className="space-y-1.5 pt-2 border-t border-slate-100">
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
          </div>
        </div>
      </div>
    </div>
  );
}
