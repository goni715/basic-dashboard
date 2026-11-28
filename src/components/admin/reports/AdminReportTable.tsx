"use client";

import React, { useState } from "react";
import {
  FileText,
  CheckCircle,
  Trash2,
  Search,
  Filter,
  RotateCcw,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Clock,
  User,
  Hospital,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import AdminReportDetailsModal from "@/components/modal/report/AdminReportDetailsModal";
import { ITestReportItem } from "@/types/test-report.type";
import {
  useUpdateTestReportMutation,
  useDeleteTestReportMutation,
} from "@/redux/features/test-report/testReportApi";

interface AdminReportTableProps {
  reports: ITestReportItem[];
  isLoading: boolean;
  total: number;
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  onReset: () => void;
}

export default function AdminReportTable({
  reports,
  isLoading,
  total,
  page,
  totalPages,
  onPageChange,
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  onReset,
}: AdminReportTableProps) {
  const [updateReport, { isLoading: isUpdating }] = useUpdateTestReportMutation();
  const [deleteReport, { isLoading: isDeleting }] = useDeleteTestReportMutation();

  const handleVerify = async (reportId: string) => {
    try {
      await updateReport({
        testReportId: reportId,
        data: { status: "verified" },
      }).unwrap();
    } catch {
      // Handled by RTK Query toast
    }
  };

  const handleDelete = async (reportId: string) => {
    if (confirm("Are you sure you want to delete this test report?")) {
      try {
        await deleteReport(reportId).unwrap();
      } catch {
        // Handled by RTK Query toast
      }
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const getStatusBadge = (status: string) => {
    const s = (status || "").toLowerCase();
    switch (s) {
      case "verified":
        return (
          <Badge
            variant="outline"
            className="bg-emerald-50 text-emerald-700 border-emerald-200 shadow-none px-3 py-0.5 rounded-full text-xs font-semibold"
          >
            Verified
          </Badge>
        );
      case "pending":
        return (
          <Badge
            variant="outline"
            className="bg-amber-50 text-amber-700 border-amber-200 shadow-none px-3 py-0.5 rounded-full text-xs font-semibold"
          >
            Pending
          </Badge>
        );
      case "review_needed":
        return (
          <Badge
            variant="outline"
            className="bg-blue-50 text-blue-700 border-blue-200 shadow-none px-3 py-0.5 rounded-full text-xs font-semibold"
          >
            Review Needed
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="capitalize">
            {status}
          </Badge>
        );
    }
  };

  return (
    <div className="space-y-4">
      {/* Search and Filters Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap items-center gap-3 w-full">
          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search patient, report, or doctor..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9 h-10 text-xs sm:text-sm bg-slate-50/50 border-slate-200 rounded-xl focus-visible:ring-teal-500"
            />
          </div>

          {/* Status Dropdown */}
          <div className="w-full sm:w-44">
            <Select
              value={statusFilter}
              onValueChange={(val) => {
                if (val) onStatusChange(val);
              }}
            >
              <SelectTrigger className="h-10 text-xs sm:text-sm bg-slate-50/50 border-slate-200 rounded-xl">
                <div className="flex items-center gap-2 text-slate-600">
                  <Filter className="w-3.5 h-3.5 text-slate-400" />
                  <SelectValue placeholder="All Status" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="review_needed">Review Needed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {(searchTerm || (statusFilter && statusFilter !== "all")) && (
            <Button
              variant="ghost"
              onClick={onReset}
              className="text-xs text-slate-500 hover:text-slate-700 h-10 px-3 rounded-xl gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Uploaded Medical Reports</h2>
          <p className="text-sm text-slate-500">
            Reports uploaded by patients or admins for doctor review.
          </p>
        </div>

        {isLoading ? (
          <div className="p-12 flex flex-col items-center justify-center min-h-[300px]">
            <Loader2 className="w-8 h-8 text-teal-600 animate-spin mb-3" />
            <p className="text-xs sm:text-sm text-slate-500">Loading medical reports...</p>
          </div>
        ) : reports.length === 0 ? (
          <div className="p-12 flex flex-col items-center justify-center min-h-[300px] text-center">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center mb-3">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-sm sm:text-base font-bold text-slate-800">No reports found</h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-sm">
              No medical reports match your current search or status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow className="border-slate-100 hover:bg-transparent">
                  <TableHead className="font-semibold text-slate-500 whitespace-nowrap py-3 px-6 text-[10px] uppercase tracking-widest">
                    Report
                  </TableHead>
                  <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                    Patient
                  </TableHead>
                  <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                    Hospital
                  </TableHead>
                  <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                    Doctor
                  </TableHead>
                  <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                    Report Type
                  </TableHead>
                  <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                    Upload Date
                  </TableHead>
                  <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                    Status
                  </TableHead>
                  <TableHead className="font-semibold text-slate-500 text-right whitespace-nowrap px-6 text-[10px] uppercase tracking-widest">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reports.map((report) => {
                  const targetId = String(report._id || report.id || "");
                  const patientName = report.patientName || report.patient || "N/A";
                  const hospitalName = report.hospitalName || report.hospital || "N/A";
                  const doctorName =
                    report.doctorName ||
                    report.doctor?.fullName ||
                    (typeof report.doctor === "string" ? report.doctor : null) ||
                    "Not Assigned";
                  const reportType =
                    report.reportType || (report.testId ? `ID: ${report.testId}` : "Diagnostic");
                  const dateStr = formatDate(report.reportDate || report.uploadDate || report.createdAt);

                  return (
                    <TableRow
                      key={targetId}
                      className="border-slate-100 hover:bg-slate-50/50 transition-colors"
                    >
                      {/* Report Name & Code */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-start gap-3">
                          <div className="h-8 w-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0 mt-1">
                            <FileText className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 text-sm leading-tight block">
                              {report.reportName}
                            </span>
                            {report.testId && (
                              <span className="text-[11px] font-mono text-slate-400">
                                #{report.testId}
                              </span>
                            )}
                          </div>
                        </div>
                      </TableCell>

                      {/* Patient */}
                      <TableCell className="text-slate-800 text-sm font-medium">
                        <div>
                          <p>{patientName}</p>
                          {report.patientPhoneNumber && (
                            <p className="text-[11px] text-slate-400 font-normal">
                              {report.patientPhoneNumber}
                            </p>
                          )}
                        </div>
                      </TableCell>

                      {/* Hospital */}
                      <TableCell className="text-slate-600 text-sm max-w-[150px]">
                        <div className="truncate" title={hospitalName}>
                          {hospitalName}
                        </div>
                      </TableCell>

                      {/* Doctor */}
                      <TableCell className="text-slate-600 text-sm font-medium">
                        <div className="max-w-[130px] leading-tight truncate" title={doctorName}>
                          {doctorName}
                        </div>
                      </TableCell>

                      {/* Report Type */}
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className="bg-slate-100 text-slate-600 hover:bg-slate-100 shadow-none font-medium rounded-xl whitespace-nowrap text-xs"
                        >
                          {reportType}
                        </Badge>
                      </TableCell>

                      {/* Upload Date */}
                      <TableCell className="text-slate-500 text-sm font-medium whitespace-nowrap">
                        {dateStr}
                      </TableCell>

                      {/* Status */}
                      <TableCell>{getStatusBadge(report.status)}</TableCell>

                      {/* Actions */}
                      <TableCell className="text-right px-6">
                        <div className="flex items-center justify-end gap-1">
                          <AdminReportDetailsModal report={report} />

                          {report.status?.toLowerCase() !== "verified" && (
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => handleVerify(targetId)}
                              disabled={isUpdating}
                              className="h-8 w-8 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg"
                              title="Verify Report"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                          )}

                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => handleDelete(targetId)}
                            disabled={isDeleting}
                            className="h-8 w-8 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                            title="Delete Report"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div>
              Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, total)} of {total} reports
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(page - 1)}
                disabled={page <= 1}
                className="h-8 px-2 rounded-lg border-slate-200"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="px-2 text-xs font-semibold text-slate-700">
                {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(page + 1)}
                disabled={page >= totalPages}
                className="h-8 px-2 rounded-lg border-slate-200"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
