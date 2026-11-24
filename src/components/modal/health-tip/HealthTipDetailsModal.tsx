"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  User,
  Tag,
  Eye,
  Share2,
  Clock,
  Sparkles,
  BookOpen,
  Image as ImageIcon,
} from "lucide-react";
import { IHealthTip } from "@/types/health-tip.type";

interface HealthTipDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  tip: IHealthTip | null;
}

export default function HealthTipDetailsModal({
  isOpen,
  onClose,
  tip,
}: HealthTipDetailsModalProps) {
  if (!tip) return null;

  const formatDate = (dateString?: string) => {
    if (!dateString) return "-";
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  const getStatusBadge = (status: string) => {
    const s = (status || "").toLowerCase();
    switch (s) {
      case "published":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Published
          </span>
        );
      case "draft":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            Draft
          </span>
        );
      case "archived":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
            Archived
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200 capitalize">
            {status}
          </span>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] max-w-3xl max-h-[90vh] p-0 overflow-hidden rounded-2xl bg-white shadow-2xl flex flex-col">
        {/* Header */}
        <DialogHeader className="px-6 py-4 border-b border-slate-100 flex flex-row items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <DialogTitle className="text-base font-bold text-slate-900">
                Health Tip Details
              </DialogTitle>
              <p className="text-[11px] text-slate-400">
                ID: {tip._id || tip.id}
              </p>
            </div>
          </div>
          <div className="mr-6">{getStatusBadge(tip.status)}</div>
        </DialogHeader>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-700">
          {/* Image */}
          {tip.image ? (
            <div className="w-full h-64 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
              <img
                src={tip.image}
                alt={tip.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-full h-36 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center text-slate-400 gap-1">
              <ImageIcon className="w-8 h-8" />
              <span className="text-xs">No image provided</span>
            </div>
          )}

          {/* Title & Metadata */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 leading-snug">
              {tip.title}
            </h2>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1 border-y border-slate-100 py-3">
              <span className="flex items-center gap-1 font-semibold text-slate-800">
                <User className="w-3.5 h-3.5 text-teal-600" />
                {tip.authorName || "Unknown Author"}
              </span>

              <span className="text-slate-300">•</span>

              <span className="flex items-center gap-1 font-medium text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                <Tag className="w-3 h-3 text-teal-600" />
                {tip.categoryName || tip.category?.name || "General"}
              </span>

              <span className="text-slate-300">•</span>

              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {formatDate(tip.createdAt)}
              </span>

              <span className="text-slate-300">•</span>

              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5 text-slate-400" />
                {tip.viewsCount ?? 0} views
              </span>

              <span className="text-slate-300">•</span>

              <span className="flex items-center gap-1">
                <Share2 className="w-3.5 h-3.5 text-slate-400" />
                {tip.sharesCount ?? 0} shares
              </span>
            </div>
          </div>

          {/* Summary */}
          {tip.summary && (
            <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Summary
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                "{tip.summary}"
              </p>
            </div>
          )}

          {/* HTML Article Content */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Full Article Content
            </h4>
            <div
              className="prose prose-sm max-w-none text-slate-700 bg-white border border-slate-100 rounded-xl p-4 shadow-2xs leading-relaxed"
              dangerouslySetInnerHTML={{ __html: tip.content || "<p>No content</p>" }}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
