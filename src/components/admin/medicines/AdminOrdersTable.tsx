"use client";

import React, { useState } from "react";
import { Eye, Trash2, ShoppingBag, Phone, User, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { IStoreOrder } from "@/types/medical-store.type";
import ViewOrderModal from "@/components/modal/medical-store/ViewOrderModal";
import { useDeleteStoreOrderMutation } from "@/redux/features/medical-store/medicalStoreApi";
import { ErrorToast, SuccessToast } from "@/helpers/ValidationHelper";

interface AdminOrdersTableProps {
  orders: IStoreOrder[];
  isLoading: boolean;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function AdminOrdersTable({
  orders = [],
  isLoading,
  page,
  totalPages,
  onPageChange,
}: AdminOrdersTableProps) {
  const [selectedOrder, setSelectedOrder] = useState<IStoreOrder | null>(null);
  const [deleteOrder, { isLoading: isDeleting }] = useDeleteStoreOrderMutation();

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this order?")) return;
    try {
      const res = await deleteOrder(id).unwrap();
      if (res?.success) {
        SuccessToast("Order deleted successfully");
      }
    } catch (err: any) {
      ErrorToast(err?.data?.message || "Failed to delete order");
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return <Badge className="bg-amber-50 text-amber-700 border-amber-200">Pending</Badge>;
      case "confirmed":
        return <Badge className="bg-blue-50 text-blue-700 border-blue-200">Confirmed</Badge>;
      case "shipped":
        return <Badge className="bg-purple-50 text-purple-700 border-purple-200">Shipped</Badge>;
      case "delivered":
        return <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">Delivered</Badge>;
      case "cancelled":
        return <Badge className="bg-rose-50 text-rose-700 border-rose-200">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center text-slate-500 font-medium text-sm">
        Loading customer orders...
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center text-slate-500 flex flex-col items-center gap-3">
        <ShoppingBag className="w-10 h-10 text-slate-300" />
        <p className="text-base font-semibold text-slate-700">No store orders found</p>
        <p className="text-xs text-slate-400">Customer checkout orders from website will appear here in real-time.</p>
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
                <th className="py-3.5 px-4">Order #</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Items</th>
                <th className="py-3.5 px-4">Total Amount</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-slate-50/60 transition-colors">
                  {/* Order Number */}
                  <td className="py-3.5 px-4">
                    <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                      {order.orderNumber}
                    </span>
                  </td>

                  {/* Customer */}
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900">{order.fullName}</div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3 text-slate-400" />
                      <span>{order.phone}</span>
                    </div>
                  </td>

                  {/* Items */}
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-slate-800">
                      {order.items?.length || 0} product(s)
                    </span>
                    <div className="text-[11px] text-slate-400 truncate max-w-xs">
                      {order.items?.map((it) => `${it.name} (×${it.quantity})`).join(", ")}
                    </div>
                  </td>

                  {/* Total */}
                  <td className="py-3.5 px-4">
                    <div className="font-black text-slate-900 text-sm">
                      ৳{order.totalAmount?.toFixed(2)}
                    </div>
                    <div className="text-[10px] text-emerald-600 font-medium">
                      Cash on Delivery
                    </div>
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4 text-center">
                    {getStatusBadge(order.status)}
                  </td>

                  {/* Date */}
                  <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                    {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "Recent"}
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSelectedOrder(order)}
                        className="w-8 h-8 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                        title="View details & update status"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(order._id)}
                        disabled={isDeleting}
                        className="w-8 h-8 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Delete order"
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

      {/* View Order Modal */}
      {selectedOrder && (
        <ViewOrderModal
          isOpen={!!selectedOrder}
          onClose={() => setSelectedOrder(null)}
          order={selectedOrder}
        />
      )}
    </>
  );
}
