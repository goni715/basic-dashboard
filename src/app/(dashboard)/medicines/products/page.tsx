"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  useGetStoreProductsQuery,
  useGetStoreStatsQuery,
} from "@/redux/features/medical-store/medicalStoreApi";
import AdminMedicineStats from "@/components/admin/medicines/AdminMedicineStats";
import AdminMedicineFilters from "@/components/admin/medicines/AdminMedicineFilters";
import AdminMedicineTable from "@/components/admin/medicines/AdminMedicineTable";
import CreateProductModal from "@/components/modal/medical-store/CreateProductModal";
import { Package, ShoppingBag, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminProductManagementPage() {
  const [productSearch, setProductSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [productPage, setProductPage] = useState(1);
  const productLimit = 10;
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Stats Query
  const { data: statsResponse } = useGetStoreStatsQuery();
  const stats = statsResponse?.data;

  // Products Query
  const productQueryParams = useMemo(() => {
    const params: {
      page: number;
      limit: number;
      searchTerm?: string;
      category?: string;
      stock?: string;
      status?: string;
    } = {
      page: productPage,
      limit: productLimit,
    };
    if (productSearch.trim()) params.searchTerm = productSearch.trim();
    if (categoryFilter !== "all") params.category = categoryFilter;
    if (stockFilter !== "all") params.stock = stockFilter;
    if (statusFilter !== "all") params.status = statusFilter;
    return params;
  }, [productPage, productLimit, productSearch, categoryFilter, stockFilter, statusFilter]);

  const { data: productsResponse, isLoading: isProductsLoading } =
    useGetStoreProductsQuery(productQueryParams);

  const products = productsResponse?.data || [];
  const productTotalPages = productsResponse?.meta?.totalPages || 1;

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Package className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Product Management
            </h1>
          </div>
          <p className="text-slate-500 text-xs">
            Manage pharmacy medicines, health equipment, pricing, stock levels, and product images.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link href="/medicines/orders">
            <Button
              variant="outline"
              className="rounded-xl border-slate-200 text-xs h-10 font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-blue-600" />
              <span>Go to Orders</span>
              {stats?.pendingOrders ? (
                <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-black">
                  {stats.pendingOrders}
                </span>
              ) : null}
            </Button>
          </Link>
          <Button
            onClick={() => setIsCreateOpen(true)}
            className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs h-10 font-semibold shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <AdminMedicineStats stats={stats} />

      {/* Filters Toolbar */}
      <AdminMedicineFilters
        searchTerm={productSearch}
        onSearchChange={(val) => {
          setProductSearch(val);
          setProductPage(1);
        }}
        categoryFilter={categoryFilter}
        onCategoryChange={(val) => {
          setCategoryFilter(val);
          setProductPage(1);
        }}
        stockFilter={stockFilter}
        onStockChange={(val) => {
          setStockFilter(val);
          setProductPage(1);
        }}
        statusFilter={statusFilter}
        onStatusChange={(val) => {
          setStatusFilter(val);
          setProductPage(1);
        }}
        onOpenCreate={() => setIsCreateOpen(true)}
      />

      {/* Products Table */}
      <AdminMedicineTable
        products={products}
        isLoading={isProductsLoading}
        page={productPage}
        totalPages={productTotalPages}
        onPageChange={setProductPage}
      />

      {/* Create Product Modal */}
      <CreateProductModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </div>
  );
}
