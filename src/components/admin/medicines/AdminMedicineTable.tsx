"use client";

import React, { useState } from "react";
import { Edit2, Trash2, Package, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { IStoreProduct } from "@/types/medical-store.type";
import EditProductModal from "@/components/modal/medical-store/EditProductModal";
import DeleteProductModal from "@/components/modal/medical-store/DeleteProductModal";

interface AdminMedicineTableProps {
  products: IStoreProduct[];
  isLoading: boolean;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function AdminMedicineTable({
  products = [],
  isLoading,
  page,
  totalPages,
  onPageChange,
}: AdminMedicineTableProps) {
  const [selectedProductForEdit, setSelectedProductForEdit] = useState<IStoreProduct | null>(null);
  const [selectedProductForDelete, setSelectedProductForDelete] = useState<IStoreProduct | null>(null);

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center text-slate-500 font-medium text-sm">
        Loading medical products...
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center text-slate-500 flex flex-col items-center gap-3">
        <Package className="w-10 h-10 text-slate-300" />
        <p className="text-base font-semibold text-slate-700">No products found</p>
        <p className="text-xs text-slate-400">Add new medicines/products or adjust your filter.</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50/75 border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4 text-center">Stock</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {products.map((item) => (
                <tr key={item._id} className="hover:bg-slate-50/60 transition-colors">
                  {/* Product Info */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 overflow-hidden font-bold text-xs text-blue-600">
                        <img
                          src={item.image && typeof item.image === "string" && item.image.trim() ? item.image : "/product-placeholder.png"}
                          alt={item.name}
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = "/product-placeholder.png";
                          }}
                          className="w-full h-full object-contain p-1"
                        />
                      </div>
                      <div className="min-w-0 max-w-xs">
                        <div className="font-bold text-slate-900 truncate">{item.name}</div>
                        {item.genericName && (
                          <div className="text-[11px] text-slate-400 truncate italic">
                            {item.genericName}
                          </div>
                        )}
                        {item.brand && (
                          <div className="text-[10px] text-blue-600 uppercase font-semibold truncate">
                            {item.brand}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="py-3.5 px-4">
                    <Badge variant="outline" className="bg-slate-50 text-slate-700 border-slate-200 font-normal">
                      {item.category || "Medicine"}
                    </Badge>
                  </td>

                  {/* Price */}
                  <td className="py-3.5 px-4">
                    <div className="font-black text-slate-900 text-sm">
                      ৳{item.price?.toFixed(2)}
                    </div>
                    {item.discountPrice ? (
                      <div className="text-[10px] text-slate-400 line-through">
                        ৳{item.discountPrice.toFixed(2)}
                      </div>
                    ) : null}
                  </td>

                  {/* Stock Status */}
                  <td className="py-3.5 px-4 text-center">
                    <Badge
                      className={
                        item.inStock !== false && item.stock !== "Out of Stock"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-rose-50 text-rose-700 border-rose-200"
                      }
                    >
                      {item.inStock !== false && item.stock !== "Out of Stock"
                        ? "Available"
                        : "Out of Stock"}
                    </Badge>
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4 text-center">
                    <Badge
                      variant="outline"
                      className={
                        String(item.status).toLowerCase() === "published"
                          ? "bg-blue-50 text-blue-700 border-blue-200"
                          : "bg-slate-100 text-slate-600 border-slate-200"
                      }
                    >
                      {item.status || "Published"}
                    </Badge>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSelectedProductForEdit(item)}
                        className="w-8 h-8 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                        title="Edit product"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSelectedProductForDelete(item)}
                        className="w-8 h-8 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Delete product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <div>
              Page <span className="font-bold text-slate-800">{page}</span> of{" "}
              <span className="font-bold text-slate-800">{totalPages}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(page - 1)}
                disabled={page <= 1}
                className="h-8 rounded-lg border-slate-200 cursor-pointer text-xs"
              >
                <ChevronLeft className="w-3.5 h-3.5 mr-1" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(page + 1)}
                disabled={page >= totalPages}
                className="h-8 rounded-lg border-slate-200 cursor-pointer text-xs"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Product Modal */}
      {selectedProductForEdit && (
        <EditProductModal
          isOpen={!!selectedProductForEdit}
          onClose={() => setSelectedProductForEdit(null)}
          product={selectedProductForEdit}
        />
      )}

      {/* Delete Product Modal */}
      {selectedProductForDelete && (
        <DeleteProductModal
          isOpen={!!selectedProductForDelete}
          onClose={() => setSelectedProductForDelete(null)}
          product={selectedProductForDelete}
        />
      )}
    </>
  );
}
