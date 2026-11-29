"use client";

import React, { useState, useMemo } from "react";
import {
  useGetStoreProductsQuery,
  useGetStoreOrdersQuery,
  useGetStoreStatsQuery,
} from "@/redux/features/medical-store/medicalStoreApi";
import AdminMedicineStats from "@/components/admin/medicines/AdminMedicineStats";
import AdminMedicineFilters from "@/components/admin/medicines/AdminMedicineFilters";
import AdminMedicineTable from "@/components/admin/medicines/AdminMedicineTable";
import AdminOrdersTable from "@/components/admin/medicines/AdminOrdersTable";
import CreateProductModal from "@/components/modal/medical-store/CreateProductModal";
import { Package, ShoppingBag, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AdminMedicinesPage() {
  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");

  // Products Tab State
  const [productSearch, setProductSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [productPage, setProductPage] = useState(1);
  const productLimit = 10;
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Orders Tab State
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [orderPage, setOrderPage] = useState(1);
  const orderLimit = 10;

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

  // Orders Query
  const orderQueryParams = useMemo(() => {
    const params: {
      page: number;
      limit: number;
      searchTerm?: string;
      status?: string;
    } = {
      page: orderPage,
      limit: orderLimit,
    };
    if (orderSearch.trim()) params.searchTerm = orderSearch.trim();
    if (orderStatusFilter !== "all") params.status = orderStatusFilter;
    return params;
  }, [orderPage, orderLimit, orderSearch, orderStatusFilter]);

  const { data: ordersResponse, isLoading: isOrdersLoading } =
    useGetStoreOrdersQuery(orderQueryParams);

  const products = productsResponse?.data || [];
  const productTotalPages = productsResponse?.meta?.totalPages || 1;

  const orders = ordersResponse?.data || [];
  const orderTotalPages = ordersResponse?.meta?.totalPages || 1;

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Medical Store & Orders
        </h1>
        <p className="text-slate-500 text-xs">
          Manage pharmacy medicines, equipment catalog, stock, and process customer checkout orders.
        </p>
      </div>

      {/* Stats Cards */}
      <AdminMedicineStats stats={stats} />

      {/* Tab Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab("products")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === "products"
              ? "bg-blue-600 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Products Catalog</span>
          <span
            className={`text-[10px] px-2 py-0.5 rounded-full ${
              activeTab === "products"
                ? "bg-white/20 text-white font-black"
                : "bg-slate-200 text-slate-700"
            }`}
          >
            {stats?.totalProducts ?? products.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("orders")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === "orders"
              ? "bg-blue-600 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Customer Orders</span>
          {stats?.pendingOrders ? (
            <span className="text-[10px] bg-amber-500 text-white font-black px-2 py-0.5 rounded-full">
              {stats.pendingOrders} pending
            </span>
          ) : (
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full ${
                activeTab === "orders"
                  ? "bg-white/20 text-white font-black"
                  : "bg-slate-200 text-slate-700"
              }`}
            >
              {stats?.totalOrders ?? orders.length}
            </span>
          )}
        </button>
      </div>

      {/* PRODUCTS TAB CONTENT */}
      {activeTab === "products" && (
        <div className="space-y-4">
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

          <AdminMedicineTable
            products={products}
            isLoading={isProductsLoading}
            page={productPage}
            totalPages={productTotalPages}
            onPageChange={setProductPage}
          />
        </div>
      )}

      {/* ORDERS TAB CONTENT */}
      {activeTab === "orders" && (
        <div className="space-y-4">
          {/* Order Filters */}
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <Input
                type="text"
                value={orderSearch}
                onChange={(e) => {
                  setOrderSearch(e.target.value);
                  setOrderPage(1);
                }}
                placeholder="Search by order #, name, phone..."
                className="pl-9 bg-slate-50 border-slate-200 rounded-xl text-xs h-10 w-full"
              />
            </div>

            <div className="flex items-center gap-2.5 w-full md:w-auto">
              <Select
                value={orderStatusFilter}
                onValueChange={(val) => {
                  setOrderStatusFilter(val || "all");
                  setOrderPage(1);
                }}
              >
                <SelectTrigger className="h-10 w-36 rounded-xl border-slate-200 bg-slate-50 text-xs font-semibold">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Orders</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Confirmed">Confirmed</SelectItem>
                  <SelectItem value="Shipped">Shipped</SelectItem>
                  <SelectItem value="Delivered">Delivered</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <AdminOrdersTable
            orders={orders}
            isLoading={isOrdersLoading}
            page={orderPage}
            totalPages={orderTotalPages}
            onPageChange={setOrderPage}
          />
        </div>
      )}

      {/* Create Product Modal */}
      <CreateProductModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </div>
  );
}
