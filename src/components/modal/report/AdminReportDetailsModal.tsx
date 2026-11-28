"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, FileText, Download, CheckCircle, Phone, User, Building2, Stethoscope, Calendar } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ITestReportItem } from "@/types/test-report.type";
import { IAdminReport } from "@/types/admin-report.type";

interface AdminReportDetailsModalProps {
  report: ITestReportItem | IAdminReport | any;
}

const AdminReportDetailsModal = ({ report }: AdminReportDetailsModalProps) => {
  const [open, setOpen] = useState(false);

  const patientName = report.patientName || report.patient || "N/A";
  const patientPhone = report.patientPhoneNumber || "N/A";
  const patientDob = report.patientInfo?.dob || "N/A";
  const patientAge =
    report.patientAge ? `${report.patientAge} years` : report.patientInfo?.age || "N/A";
  const patientGender =
    report.patientGender || report.patientInfo?.gender || "N/A";
  const hospitalName =
    report.hospitalName || report.hospital || "Bangkok Heart Hospital";
  const doctorName =
    report.doctorName ||
    report.doctor?.fullName ||
    (typeof report.doctor === "string" ? report.doctor : null) ||
    "Not Assigned";
  const reportName = report.reportName || "Medical Report";
  const testId = report.testId || report.reportCode || report.id || "N/A";
  const reportType = report.reportType || `Diagnostic (${testId})`;
  const status = report.status || "Pending";
  const summary = report.summary || "";
  const testResults = report.testResults || [];

  const uploadDate = report.uploadDate
    ? report.uploadDate
    : report.reportDate
    ? new Date(report.reportDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "N/A";

  const getStatusBadge = (s: string) => {
    const lower = (s || "").toLowerCase();
    if (lower === "verified") {
      return (
        <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 shadow-none px-3 rounded-full capitalize">
          Verified
        </Badge>
      );
    }
    if (lower === "pending") {
      return (
        <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 shadow-none px-3 rounded-full capitalize">
          Pending
        </Badge>
      );
    }
    return (
      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 shadow-none px-3 rounded-full capitalize">
        {s}
      </Badge>
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg"
          >
            <Eye className="h-4 w-4" />
          </Button>
        }
      />
      <DialogContent className="max-w-2xl p-0 overflow-hidden border-0 bg-slate-50 rounded-2xl shadow-xl">
        <DialogHeader className="px-6 py-4 border-b border-slate-100 bg-white">
          <DialogTitle className="text-lg font-bold text-slate-900">
            Report Details
          </DialogTitle>
          <p className="text-sm text-slate-500">
            Patient report information, test parameters, and verification status.
          </p>
        </DialogHeader>

        <div className="p-6 overflow-y-auto max-h-[80vh] space-y-6">
          <div className="bg-white rounded-xl p-4 border border-slate-100 flex justify-between items-start shadow-sm">
            <div className="flex gap-4">
              <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">{reportName}</h3>
                <p className="text-xs text-slate-500">
                  {reportType} · ID: {testId}
                </p>
                <div className="mt-2">{getStatusBadge(status)}</div>
              </div>
            </div>
            {report.fileUrl && (
              <a
                href={report.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 hover:bg-slate-50 text-slate-400 hover:text-slate-600 rounded-lg transition-colors"
                title="Download File"
              >
                <Download className="h-5 w-5" />
              </a>
            )}
          </div>

          {/* Patient Info */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Patient Information
            </h4>
            <div className="bg-white rounded-xl border border-slate-100 p-4 space-y-3 shadow-sm text-xs sm:text-sm">
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Name</span>
                <span className="col-span-2 font-bold text-slate-900">{patientName}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Phone Number</span>
                <span className="col-span-2 font-semibold text-slate-800">{patientPhone}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Age</span>
                <span className="col-span-2 font-semibold text-slate-800">{patientAge}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Gender</span>
                <span className="col-span-2 font-semibold text-slate-800 capitalize">{patientGender}</span>
              </div>
            </div>
          </div>

          {/* Report Info */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Report Information
            </h4>
            <div className="bg-white rounded-xl border border-slate-100 p-4 space-y-3 shadow-sm text-xs sm:text-sm">
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Hospital</span>
                <span className="col-span-2 font-bold text-slate-900">{hospitalName}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Doctor</span>
                <span className="col-span-2 font-bold text-slate-900">{doctorName}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Report Date</span>
                <span className="col-span-2 font-semibold text-slate-800">{uploadDate}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Status</span>
                <span className="col-span-2 font-bold text-slate-900 capitalize">{status}</span>
              </div>
              {summary && (
                <div className="grid grid-cols-3 pt-1 border-t border-slate-50">
                  <span className="text-slate-500">Summary</span>
                  <span className="col-span-2 text-slate-700 leading-relaxed">{summary}</span>
                </div>
              )}
            </div>
          </div>

          {/* Test Results Table */}
          {testResults.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Test Parameters & Values
              </h4>
              <div className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-semibold">
                    <tr>
                      <th className="py-2.5 px-3">Parameter</th>
                      <th className="py-2.5 px-3">Value</th>
                      <th className="py-2.5 px-3">Normal Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {testResults.map((tr: any, idx: number) => (
                      <tr key={idx} className="hover:bg-slate-50/50">
                        <td className="py-2 px-3 font-medium text-slate-800">{tr.parameterName}</td>
                        <td className="py-2 px-3 font-bold text-blue-600">
                          {tr.value} {tr.unit}
                        </td>
                        <td className="py-2 px-3 text-slate-500">{tr.normalRange || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-white border-t border-slate-100 flex items-center justify-end gap-3">
          <Button
            variant="outline"
            className="border-slate-200 text-slate-700 hover:bg-slate-50 h-10 px-6 rounded-xl font-medium"
            onClick={() => setOpen(false)}
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AdminReportDetailsModal;
