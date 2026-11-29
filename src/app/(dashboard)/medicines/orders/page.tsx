"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  useGetStoreOrdersQuery,
  useGetStoreStatsQuery,
} from "@/redux/features/medical-store/medicalStoreApi";
import AdminOrdersTable from "@/components/admin/medicines/AdminOrdersTable";
import {
  ShoppingBag,
  Package,
  Search,
  Filter,
  Clock,
  CheckCircle2,
  Truck,
  RotateCcw,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";

export default function AdminOrderManagementPage() {
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [orderPage, setOrderPage] = useState(1);
  const orderLimit = 10;

  // Stats Query
  const { data: statsResponse } = useGetStoreStatsQuery();
  const stats = statsResponse?.data;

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

  const orders = ordersResponse?.data || [];
  const orderTotalPages = ordersResponse?.meta?.totalPages || 1;

  const handleResetFilters = () => {
    setOrderSearch("");
    setOrderStatusFilter("all");
    setOrderPage(1);
  };

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Order Management
            </h1>
          </div>
          <p className="text-slate-500 text-xs">
            Review customer website checkout orders, check delivery details, and process order status.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link href="/medicines/products">
            <Button
              variant="outline"
              className="rounded-xl border-slate-200 text-xs h-10 font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
            >
              <Package className="w-4 h-4 text-blue-600" />
              <span>Go to Products Catalog</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Order Specific KPI Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card className="p-4 rounded-2xl bg-white border-slate-100 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
              Total Orders
            </p>
            <p className="text-xl font-bold text-slate-900">
              {stats?.totalOrders ?? orders.length}
            </p>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl bg-white border-slate-100 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
              Pending Orders
            </p>
            <p className="text-xl font-bold text-amber-600">
              {stats?.pendingOrders ?? 0}
            </p>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl bg-white border-slate-100 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
              Store Revenue
            </p>
            <p className="text-xl font-bold text-purple-600">
              ৳ {stats?.totalRevenue ? Number(stats.totalRevenue).toLocaleString() : "0"}
            </p>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl bg-white border-slate-100 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
              Delivered
            </p>
            <p className="text-xl font-bold text-emerald-600">
              {stats?.deliveredOrders ?? 0}
            </p>
          </div>
        </Card>
      </div>

      {/* Orders Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            value={orderSearch}
            onChange={(e) => {
              setOrderSearch(e.target.value);
              setOrderPage(1);
            }}
            placeholder="Search by order#, buyer name, or phone number..."
            className="pl-10 rounded-xl border-slate-200 text-xs h-10 w-full"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Select
            value={orderStatusFilter}
            onValueChange={(val) => {
              setOrderStatusFilter(val || "all");
              setOrderPage(1);
            }}
          >
            <SelectTrigger className="w-[160px] rounded-xl border-slate-200 text-xs h-10">
              <Filter className="w-3.5 h-3.5 mr-1 text-slate-400" />
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Confirmed">Confirmed</SelectItem>
              <SelectItem value="Shipped">Shipped</SelectItem>
              <SelectItem value="Delivered">Delivered</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>

          {(orderSearch || orderStatusFilter !== "all") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleResetFilters}
              className="text-xs text-slate-500 hover:text-slate-700 h-10 rounded-xl cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1" />
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Orders Table */}
      <AdminOrdersTable
        orders={orders}
        isLoading={isOrdersLoading}
        page={orderPage}
        totalPages={orderTotalPages}
        onPageChange={setOrderPage}
      />
    </div>
  );
}
