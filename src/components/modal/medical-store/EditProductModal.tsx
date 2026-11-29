"use client";

import React, { useState, useEffect, useRef } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Save, Package, Upload, X, ImageIcon } from "lucide-react";
import { ErrorToast, SuccessToast } from "@/helpers/ValidationHelper";
import { useUpdateStoreProductMutation } from "@/redux/features/medical-store/medicalStoreApi";
import { IStoreProduct } from "@/types/medical-store.type";

interface EditProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: IStoreProduct | null;
}

export default function EditProductModal({
  isOpen,
  onClose,
  product,
}: EditProductModalProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Medicine");
  const [brand, setBrand] = useState("");
  const [company, setCompany] = useState("");
  const [genericName, setGenericName] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [discountPrice, setDiscountPrice] = useState<number | "">("");
  const [desc, setDesc] = useState("");
  const [stock, setStock] = useState("Available");
  const [status, setStatus] = useState("Published");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [updateProduct, { isLoading }] = useUpdateStoreProductMutation();

  useEffect(() => {
    if (product && isOpen) {
      setName(product.name || "");
      setCategory(product.category || "Medicine");
      setBrand(product.brand || "");
      setCompany(product.company || "");
      setGenericName(product.genericName || "");
      setPrice(product.price ?? "");
      setDiscountPrice(product.discountPrice ?? "");
      setDesc(product.desc || "");
      setStock(product.stock || (product.inStock ? "Available" : "Out of Stock"));
      setStatus(product.status || "Published");
      setImageFile(null);
      setImagePreview(product.image || null);
    } else if (!isOpen) {
      if (imageFile && imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
      setImageFile(null);
      setImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [product, isOpen]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        ErrorToast("Image size must be less than 5MB");
        return;
      }
      if (imageFile && imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    if (imageFile && imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product?._id) return;

    if (!name.trim()) {
      ErrorToast("Product name is required");
      return;
    }
    if (price === "" || Number(price) < 0) {
      ErrorToast("Please enter a valid price");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("category", category.trim());
      if (brand.trim()) formData.append("brand", brand.trim());
      if (company.trim()) formData.append("company", company.trim());
      if (genericName.trim()) formData.append("genericName", genericName.trim());
      formData.append("price", String(price));
      if (discountPrice !== "") formData.append("discountPrice", String(discountPrice));
      if (desc.trim()) formData.append("desc", desc.trim());
      formData.append("stock", stock);
      formData.append("inStock", stock === "Available" ? "true" : "false");
      formData.append("status", status);
      if (imageFile) {
        formData.append("image", imageFile);
      }

      const res = await updateProduct({ id: product._id, data: formData }).unwrap();
      if (res?.success) {
        SuccessToast("Product updated successfully!");
        onClose();
      }
    } catch (err: any) {
      ErrorToast(err?.data?.message || "Failed to update product");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-white p-6 rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-1 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2 text-blue-600">
            <Package className="w-5 h-5" />
            <DialogTitle className="text-xl font-bold text-slate-800">
              Edit Product
            </DialogTitle>
          </div>
          <p className="text-xs text-slate-500">
            Update medicine or healthcare product information and pricing.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs font-semibold text-slate-700">
                Product Name <span className="text-rose-500">*</span>
              </Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold text-slate-700">
                Category <span className="text-rose-500">*</span>
              </Label>
              <Select value={category} onValueChange={(val) => val && setCategory(val)}>
                <SelectTrigger className="rounded-xl border-slate-200 text-xs h-10">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Medicine">Medicine</SelectItem>
                  <SelectItem value="Child and maternal care">Child and maternal care</SelectItem>
                  <SelectItem value="Healthcare">Healthcare</SelectItem>
                  <SelectItem value="Medical Equipment">Medical Equipment</SelectItem>
                  <SelectItem value="Herbal">Herbal</SelectItem>
                  <SelectItem value="Beauty">Beauty</SelectItem>
                  <SelectItem value="Food">Food</SelectItem>
                  <SelectItem value="Homecare">Homecare</SelectItem>
                  <SelectItem value="Homeopathy">Homeopathy</SelectItem>
                  <SelectItem value="Petcare">Petcare</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <Label className="text-xs font-semibold text-slate-700">Brand Name</Label>
              <Input
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold text-slate-700">Company Short</Label>
              <Input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold text-slate-700">Generic Name</Label>
              <Input
                value={genericName}
                onChange={(e) => setGenericName(e.target.value)}
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="space-y-1">
              <Label className="text-xs font-semibold text-slate-700">
                Price (৳) <span className="text-rose-500">*</span>
              </Label>
              <Input
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value === "" ? "" : Number(e.target.value))}
                required
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold text-slate-700">Discount Price (৳)</Label>
              <Input
                type="number"
                min="0"
                step="0.01"
                value={discountPrice}
                onChange={(e) => setDiscountPrice(e.target.value === "" ? "" : Number(e.target.value))}
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold text-slate-700">Stock Status</Label>
              <Select value={stock} onValueChange={(val) => val && setStock(val)}>
                <SelectTrigger className="rounded-xl border-slate-200 text-xs h-10">
                  <SelectValue placeholder="Stock" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Available">Available (In Stock)</SelectItem>
                  <SelectItem value="Out of Stock">Out of Stock</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold text-slate-700">Status</Label>
              <Select value={status} onValueChange={(val) => val && setStatus(val)}>
                <SelectTrigger className="rounded-xl border-slate-200 text-xs h-10">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Published">Published</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1">
            <Label className="text-xs font-semibold text-slate-700">Description / Dosage / Unit</Label>
            <Textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows={2}
              className="rounded-xl border-slate-200 text-xs"
            />
          </div>

          {/* Current / New Image */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5 text-blue-500" />
                <span>Product Image</span>
              </Label>
              <span className="text-[11px] text-slate-400">
                JPG, PNG, WEBP (Max 5MB)
              </span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />

            {imagePreview ? (
              <div className="h-18 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="size-12 rounded-lg object-contain bg-white border border-slate-200 shrink-0 p-0.5 shadow-2xs"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-800 truncate">
                      {imageFile ? imageFile.name : (product?.name ? `${product.name} (Current)` : "Current image")}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {imageFile ? `${(imageFile.size / (1024 * 1024)).toFixed(2)} MB` : "Uploaded on server"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-xs text-blue-600 hover:text-blue-700 font-medium px-2.5 py-1 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
                    title="Remove image"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="h-24 w-full rounded-xl border-2 border-dashed border-slate-200 hover:border-blue-400 bg-slate-50/50 hover:bg-blue-50/30 transition-all flex flex-col items-center justify-center gap-1 cursor-pointer group"
              >
                <div className="h-8 w-8 rounded-full bg-blue-50 text-blue-600 group-hover:scale-105 transition-transform flex items-center justify-center">
                  <ImageIcon className="w-4 h-4" />
                </div>
                <p className="text-xs font-medium text-slate-600">
                  Click to select a new product image
                </p>
                <p className="text-[10px] text-slate-400">
                  Recommended size: 500x500px or transparent PNG
                </p>
              </div>
            )}
          </div>

          <DialogFooter className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
              className="rounded-xl border-slate-200 cursor-pointer text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium shadow-sm flex items-center gap-2 cursor-pointer text-xs"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
