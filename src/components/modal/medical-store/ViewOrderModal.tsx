"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, ShoppingBag, User, Phone, MapPin, Calendar, FileText, CheckCircle2 } from "lucide-react";
import { ErrorToast, SuccessToast } from "@/helpers/ValidationHelper";
import { useUpdateOrderStatusMutation } from "@/redux/features/medical-store/medicalStoreApi";
import { IStoreOrder } from "@/types/medical-store.type";

interface ViewOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: IStoreOrder | null;
}

export default function ViewOrderModal({
  isOpen,
  onClose,
  order,
}: ViewOrderModalProps) {
  const [status, setStatus] = useState<string>(order?.status || "Pending");
  const [updateOrderStatus, { isLoading }] = useUpdateOrderStatusMutation();

  React.useEffect(() => {
    if (order) {
      setStatus(order.status || "Pending");
    }
  }, [order]);

  if (!order) return null;

  const handleStatusChange = async (newStatus: string) => {
    if (!order._id) return;
    try {
      const res = await updateOrderStatus({ id: order._id, status: newStatus }).unwrap();
      if (res?.success) {
        setStatus(newStatus);
        SuccessToast(`Order status updated to ${newStatus}`);
      }
    } catch (err: any) {
      ErrorToast(err?.data?.message || "Failed to update status");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-white p-6 rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="pb-3 border-b border-slate-100 space-y-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-blue-600">
              <ShoppingBag className="w-5 h-5" />
              <DialogTitle className="text-xl font-bold text-slate-800">
                Order Details
              </DialogTitle>
            </div>
            <span className="font-mono text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md">
              {order.orderNumber}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Placed on {order.createdAt ? new Date(order.createdAt).toLocaleString() : "Recent"}
          </p>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          {/* Customer & Status Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-700">
                <User className="w-4 h-4 text-slate-400" />
                <span className="font-bold text-slate-800">{order.fullName}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="w-4 h-4 text-slate-400" />
                <a href={`tel:${order.phone}`} className="font-semibold text-blue-600 hover:underline">
                  {order.phone}
                </a>
              </div>
              {order.address && (
                <div className="flex items-start gap-2 text-slate-600">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <span>{order.address}</span>
                </div>
              )}
            </div>

            <div className="space-y-2 sm:border-l sm:border-slate-200/60 sm:pl-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Order Status:</span>
                <Select value={status} onValueChange={(val) => val && handleStatusChange(val)} disabled={isLoading}>
                  <SelectTrigger className="h-8 w-32 rounded-lg text-xs font-bold border-slate-200 bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Confirmed">Confirmed</SelectItem>
                    <SelectItem value="Shipped">Shipped</SelectItem>
                    <SelectItem value="Delivered">Delivered</SelectItem>
                    <SelectItem value="Cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment:</span>
                <span className="font-semibold text-emerald-600">{order.paymentMethod || "Cash on Delivery"}</span>
              </div>
              {order.note && (
                <div className="flex items-start gap-1.5 text-slate-500 pt-1">
                  <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <span className="italic text-[11px]">&quot;{order.note}&quot;</span>
                </div>
              )}
            </div>
          </div>

          {/* Ordered Products Table */}
          <div className="border border-slate-100 rounded-xl overflow-hidden">
            <div className="bg-slate-50/80 px-4 py-2.5 border-b border-slate-100 text-xs font-bold text-slate-700 uppercase tracking-wider">
              Items Ordered ({order.items?.length || 0})
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {order.items?.map((item, idx) => (
                <div key={idx} className="p-3.5 flex items-center justify-between hover:bg-slate-50/50">
                  <div>
                    <h5 className="font-bold text-slate-800 text-sm">{item.name}</h5>
                    {item.company && (
                      <p className="text-[11px] text-slate-400 uppercase tracking-wider">{item.company}</p>
                    )}
                    <span className="text-slate-500">
                      ৳{item.price.toFixed(2)} × {item.quantity}
                    </span>
                  </div>
                  <div className="text-right font-bold text-slate-900 text-sm">
                    ৳{item.subtotal?.toFixed(2) || (item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            {/* Total Row */}
            <div className="p-4 bg-blue-50/60 border-t border-blue-100 flex justify-between items-center text-sm">
              <span className="font-bold text-slate-800">Total Order Amount:</span>
              <span className="font-black text-blue-700 text-lg">৳{order.totalAmount?.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <DialogFooter className="pt-4 border-t border-slate-100 flex justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="rounded-xl border-slate-200 cursor-pointer text-xs"
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
