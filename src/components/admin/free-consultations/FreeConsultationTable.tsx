"use client";

import { useState } from "react";
import {
  Inbox,
  Mail,
  Phone,
  Stethoscope,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  IFreeConsultationItem,
  IFreeConsultationMeta,
  TFreeConsultationStatus,
} from "@/types/freeConsultation.type";
import {
  FREE_CONSULTATION_BADGE_CONFIG,
  FREE_CONSULTATION_STATUS_OPTIONS,
} from "@/constants/freeConsultation.constant";
import {
  useAddFreeConsultationFollowUpMutation,
  useDeleteFreeConsultationMutation,
} from "@/redux/features/free-consultation/freeConsultationApi";
import FreeConsultationManageModal from "./FreeConsultationManageModal";

interface FreeConsultationTableProps {
  items: IFreeConsultationItem[];
  meta?: IFreeConsultationMeta;
  isLoading?: boolean;
  isFetching?: boolean;
  page: number;
  onPageChange: (page: number) => void;
  limit: number;
  onLimitChange: (limit: number) => void;
}

export default function FreeConsultationTable({
  items = [],
  meta,
  isLoading = false,
  isFetching = false,
  page = 1,
  onPageChange,
  limit = 10,
  onLimitChange,
}: FreeConsultationTableProps) {
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [addFollowUp] = useAddFreeConsultationFollowUpMutation();
  const [deleteConsultation] = useDeleteFreeConsultationMutation();

  const handleQuickStatusChange = async (
    id: string,
    newStatus: TFreeConsultationStatus
  ) => {
    setUpdatingId(id);
    try {
      await addFollowUp({ id, status: newStatus }).unwrap();
    } catch {
      // Handled by RTK mutation toast
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setUpdatingId(id);
    try {
      await deleteConsultation(id).unwrap();
    } catch {
      // Handled by RTK mutation toast
    } finally {
      setUpdatingId(null);
    }
  };

  const totalItems = meta?.total ?? items.length;
  const totalPages =
    meta?.totalPages || (totalItems > 0 ? Math.ceil(totalItems / limit) : 1);
  const startItem = totalItems === 0 ? 0 : (page - 1) * limit + 1;
  const endItem = Math.min(page * limit, totalItems);

  const formatDate = (dateStr?: string | null) => {
    if (!dateStr) return "N/A";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(d);
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
      <div className="overflow-x-auto relative">
        {(isLoading || isFetching) && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] z-10 flex items-center justify-center">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-md border border-slate-100 text-sm font-medium text-slate-700">
              <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
              <span>Updating inquiries...</span>
            </div>
          </div>
        )}

        <Table className="w-full min-w-[900px]">
          <TableHeader>
            <TableRow className="bg-slate-50/70 hover:bg-slate-50/70 border-slate-100">
              <TableHead className="py-4 px-5 text-xs font-bold text-slate-500 uppercase tracking-wider w-[120px]">
                Ref ID
              </TableHead>
              <TableHead className="py-4 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider min-w-[200px]">
                Patient &amp; Contact
              </TableHead>
              <TableHead className="py-4 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider min-w-[180px]">
                Treatment Interest
              </TableHead>
              <TableHead className="py-4 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider min-w-[220px]">
                Latest Follow-Up Note
              </TableHead>
              <TableHead className="py-4 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-[160px]">
                Status
              </TableHead>
              <TableHead className="py-4 px-5 text-xs font-bold text-slate-500 uppercase tracking-wider text-right w-[150px]">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-64 text-center">
                  <div className="flex flex-col items-center justify-center gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
                      <Inbox className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-bold text-slate-800 text-base">
                        No free consultation inquiries found
                      </p>
                      <p className="text-xs text-slate-500">
                        Submitted patient consultation requests will appear here.
                      </p>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              items.map((item) => {
                const statusKey = (item.status || "pending").toLowerCase();
                const config = FREE_CONSULTATION_BADGE_CONFIG[statusKey] || {
                  label: item.status,
                  bg: "bg-slate-100",
                  text: "text-slate-700",
                  border: "border-slate-200",
                  dot: "bg-slate-400",
                };
                const isUpdating = updatingId === item._id;

                return (
                  <TableRow
                    key={item._id}
                    className="border-slate-100 hover:bg-slate-50/60 transition-colors"
                  >
                    <TableCell className="py-4 px-5 whitespace-nowrap">
                      <div className="inline-flex items-center px-2.5 py-1 rounded-lg bg-blue-50/70 border border-blue-100 text-blue-700 font-mono font-bold text-xs">
                        {item.referenceCode || item._id.slice(-6)}
                      </div>
                      <span className="block text-[11px] text-slate-400 mt-1">
                        {formatDate(item.createdAt)}
                      </span>
                    </TableCell>

                    <TableCell className="py-4 px-4">
                      <div className="font-bold text-slate-800 text-sm">
                        {item.fullName}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-1">
                        <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                        <span>{item.phone}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                        <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate max-w-[180px]">{item.email}</span>
                      </div>
                    </TableCell>

                    <TableCell className="py-4 px-4">
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                        <Stethoscope className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span>{item.treatmentInterest || "General Inquiry"}</span>
                      </div>
                      {item.preferredCountry && (
                        <span className="block text-[11px] text-slate-500 mt-1">
                          Country: {item.preferredCountry}
                        </span>
                      )}
                    </TableCell>

                    <TableCell className="py-4 px-4">
                      <p className="text-xs text-slate-600 line-clamp-2 max-w-[230px]">
                        {item.latestFollowUpNote || "No follow-up notes yet."}
                      </p>
                      <span className="text-[11px] text-slate-400 block mt-1">
                        {item.followUpHistory?.length || 0}{" "}
                        {(item.followUpHistory?.length || 0) === 1
                          ? "activity"
                          : "activities"}
                      </span>
                    </TableCell>

                    <TableCell className="py-4 px-4">
                      <Select
                        value={item.status}
                        disabled={isUpdating}
                        onValueChange={(val) => {
                          if (val && val !== item.status) {
                            handleQuickStatusChange(
                              item._id,
                              val as TFreeConsultationStatus
                            );
                          }
                        }}
                      >
                        <SelectTrigger className="w-[145px] h-8 border-slate-200 rounded-xl text-xs bg-white">
                          <SelectValue>
                            <Badge
                              variant="outline"
                              className={`${config.bg} ${config.text} ${config.border} border-0 px-1.5 py-0 text-[11px] font-semibold flex items-center gap-1.5`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                              <span>{config.label}</span>
                            </Badge>
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          {FREE_CONSULTATION_STATUS_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>

                    <TableCell className="py-4 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5 justify-end">
                        <FreeConsultationManageModal item={item} />
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={isUpdating}
                          onClick={() => handleDelete(item._id)}
                          className="h-8 w-8 p-0 border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 rounded-lg cursor-pointer"
                          title="Delete inquiry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Footer */}
      {totalItems > 0 && (
        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <div>
            Showing <span className="font-semibold text-slate-800">{startItem}</span> to{" "}
            <span className="font-semibold text-slate-800">{endItem}</span> of{" "}
            <span className="font-semibold text-slate-800">{totalItems}</span> inquiries
          </div>

          <div className="flex items-center gap-3">
            <Select
              value={String(limit)}
              onValueChange={(val) => onLimitChange(Number(val) || 10)}
            >
              <SelectTrigger className="h-8 w-[85px] bg-white border-slate-200 rounded-lg text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10 / pg</SelectItem>
                <SelectItem value="20">20 / pg</SelectItem>
                <SelectItem value="50">50 / pg</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => onPageChange(page - 1)}
                className="h-8 w-8 p-0 rounded-lg"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="px-2 font-semibold text-slate-700">
                Page {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => onPageChange(page + 1)}
                className="h-8 w-8 p-0 rounded-lg"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
