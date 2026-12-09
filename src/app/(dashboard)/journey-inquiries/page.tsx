"use client";

import React, { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import {
  CheckCircle2,
  Clock,
  Eye,
  Loader2,
  Mail,
  Phone,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  IJourneyInquiryItem,
  TJourneyInquiryStatus,
  useDeleteJourneyInquiryMutation,
  useGetJourneyInquiriesQuery,
  useUpdateJourneyInquiryStatusMutation,
} from "@/redux/features/journey-inquiry/journeyInquiryApi";

export default function JourneyInquiriesPage() {
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [stageFilter, setStageFilter] = useState("all");
  const [page, setPage] = useState(1);

  const [selectedInquiry, setSelectedInquiry] =
    useState<IJourneyInquiryItem | null>(null);
  const [editStatus, setEditStatus] = useState<TJourneyInquiryStatus>("open");
  const [editNote, setEditNote] = useState("");

  const debouncedSearch = useDebouncedCallback((val: string) => {
    setSearchTerm(val.trim());
    setPage(1);
  }, 400);

  const { data, isLoading, isFetching } = useGetJourneyInquiriesQuery({
    searchTerm: searchTerm || undefined,
    status: statusFilter !== "all" ? statusFilter : undefined,
    journeyStage: stageFilter !== "all" ? stageFilter : undefined,
    page,
    limit: 10,
  });

  const [updateStatus, { isLoading: isUpdating }] =
    useUpdateJourneyInquiryStatusMutation();
  const [deleteInquiry, { isLoading: isDeleting }] =
    useDeleteJourneyInquiryMutation();

  const inquiries = data?.data || [];
  const meta = data?.meta || { page: 1, limit: 10, total: 0, totalPages: 1 };
  const stats = data?.stats || {
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
  };

  const openManageModal = (item: IJourneyInquiryItem) => {
    setSelectedInquiry(item);
    setEditStatus(item.status);
    setEditNote(item.adminNote || "");
  };

  const handleSaveUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInquiry) return;
    await updateStatus({
      id: selectedInquiry._id,
      status: editStatus,
      adminNote: editNote.trim(),
    });
    setSelectedInquiry(null);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this inquiry?")) {
      await deleteInquiry(id);
    }
  };

  const handleReset = () => {
    setSearchInput("");
    setSearchTerm("");
    setStatusFilter("all");
    setStageFilter("all");
    setPage(1);
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Journey Support Inquiries
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Manage patient inquiries submitted from Planning, Treatment, and
          Recovery Support pages.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <p className="text-xs font-semibold text-slate-500">Total Inquiries</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-amber-200 shadow-xs">
          <p className="text-xs font-semibold text-amber-600 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Open
          </p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.open}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-blue-200 shadow-xs">
          <p className="text-xs font-semibold text-blue-600">In Progress</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {stats.inProgress}
          </p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-emerald-200 shadow-xs">
          <p className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Resolved
          </p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {stats.resolved}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
        <div className="sm:col-span-2 lg:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              debouncedSearch(e.target.value);
            }}
            placeholder="Search patient, code, country, treatment..."
            className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={stageFilter}
          onChange={(e) => {
            setStageFilter(e.target.value);
            setPage(1);
          }}
          className="lg:col-span-3 h-10 px-3 rounded-xl border border-slate-200 text-sm bg-white outline-none"
        >
          <option value="all">All Journey Stages</option>
          <option value="planning">Planning Support</option>
          <option value="treatment">Treatment Support</option>
          <option value="recovery">Recovery Support</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="lg:col-span-2 h-10 px-3 rounded-xl border border-slate-200 text-sm bg-white outline-none"
        >
          <option value="all">All Status</option>
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>

        <button
          type="button"
          onClick={handleReset}
          className="lg:col-span-2 h-10 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Stage</th>
                <th className="px-4 py-3">Treatment / Topic</th>
                <th className="px-4 py-3">Country & Budget</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {isLoading || isFetching ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
                    Loading inquiries...
                  </td>
                </tr>
              ) : inquiries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No journey inquiries found.
                  </td>
                </tr>
              ) : (
                inquiries.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-mono text-xs font-bold text-teal-700">
                      {item.inquiryCode}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900 text-xs">
                        {item.fullName}
                      </p>
                      <p className="text-[11px] text-slate-500 flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {item.phone}
                      </p>
                      {item.email && (
                        <p className="text-[11px] text-slate-400 flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {item.email}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize bg-blue-50 text-blue-700 border border-blue-200">
                        {item.journeyStage}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700 font-medium max-w-[180px] truncate">
                      {item.treatmentInterest}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <p className="font-semibold text-slate-800">
                        {item.preferredCountry || "Not specified"}
                      </p>
                      <p className="text-[11px] text-emerald-700">
                        {item.budget || "No budget specified"}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize border ${
                          item.status === "resolved"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : item.status === "in-progress"
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : item.status === "closed"
                                ? "bg-slate-100 text-slate-600 border-slate-200"
                                : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openManageModal(item)}
                          className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                          title="View & Manage"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => void handleDelete(item._id)}
                          className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {meta.totalPages > 1 && (
          <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span>
              Page {meta.page} of {meta.totalPages} ({meta.total} total)
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 disabled:opacity-40"
              >
                Prev
              </button>
              <button
                type="button"
                disabled={page >= meta.totalPages}
                onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Manage Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-bold text-slate-900">
                  Inquiry {selectedInquiry.inquiryCode}
                </h3>
                <p className="text-xs text-slate-500 capitalize">
                  Stage: {selectedInquiry.journeyStage} Support
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <p>
                <strong>Patient:</strong> {selectedInquiry.fullName} (
                {selectedInquiry.phone})
              </p>
              <p>
                <strong>Treatment:</strong> {selectedInquiry.treatmentInterest}
              </p>
              <p>
                <strong>Country:</strong>{" "}
                {selectedInquiry.preferredCountry || "N/A"} •{" "}
                <strong>Budget:</strong> {selectedInquiry.budget || "N/A"}
              </p>
              <p className="pt-1 text-slate-700 whitespace-pre-wrap">
                <strong>Details:</strong> {selectedInquiry.inquiryDetails}
              </p>
            </div>

            <form onSubmit={handleSaveUpdate} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Status
                </label>
                <select
                  value={editStatus}
                  onChange={(e) =>
                    setEditStatus(e.target.value as TJourneyInquiryStatus)
                  }
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                >
                  <option value="open">Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Admin Follow-up Note
                </label>
                <textarea
                  rows={3}
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                  placeholder="Add coordinator note..."
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedInquiry(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
                >
                  {isUpdating ? "Saving..." : "Save Update"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
