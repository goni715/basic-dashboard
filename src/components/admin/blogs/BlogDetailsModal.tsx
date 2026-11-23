"use client";

import { useState } from "react";
import {
  FileText,
  Calendar,
  User,
  Eye,
  CheckCircle2,
  Clock,
  ExternalLink,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IBlog } from "@/types/blog.type";

interface BlogDetailsModalProps {
  blog: IBlog;
  trigger?: React.ReactNode;
}

export default function BlogDetailsModal({
  blog,
  trigger,
}: BlogDetailsModalProps) {
  const [open, setOpen] = useState(false);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "N/A";
    try {
      const date = new Date(dateStr);
      return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date);
    } catch {
      return dateStr;
    }
  };

  const isPublished = (blog.status || "").toLowerCase() === "published";

  return (
    <>
      {trigger ? (
        <span
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer"
        >
          {trigger}
        </span>
      ) : (
        <Button
          size="sm"
          variant="outline"
          onClick={() => setOpen(true)}
          className="h-8 w-8 p-0 border-blue-200 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg shadow-2xs transition-colors cursor-pointer"
          title="View Blog Details"
        >
          <Eye className="h-4 w-4" />
        </Button>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[700px] p-0 rounded-2xl gap-0 overflow-hidden max-h-[90vh] flex flex-col bg-white border-slate-100 shadow-2xl">
          {/* Header */}
          <DialogHeader className="p-6 pb-4 border-b border-slate-100 bg-gradient-to-r from-slate-50/70 to-blue-50/30 shrink-0">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-teal-500 text-white flex items-center justify-center shadow-sm shadow-blue-500/20">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <DialogTitle className="text-xl font-bold text-slate-900 tracking-tight truncate">
                  {blog.title}
                </DialogTitle>
                <DialogDescription className="text-slate-500 text-xs mt-0.5">
                  Published by <span className="font-semibold text-slate-700">{blog.author || "Unknown"}</span>
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {/* Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-5 custom-scrollbar">
            {/* Featured Image */}
            {blog.image && (
              <div className="rounded-xl overflow-hidden border border-slate-200 shadow-xs max-h-64 w-full">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Metadata Bar */}
            <div className="flex flex-wrap items-center gap-3 p-3 bg-slate-50/80 rounded-xl border border-slate-100 text-xs text-slate-600">
              <div className="flex items-center gap-1.5 font-medium">
                <User className="h-3.5 w-3.5 text-blue-600" />
                <span>{blog.author}</span>
              </div>
              <span className="text-slate-300">•</span>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                <span>{formatDate(blog.createdAt)}</span>
              </div>
              <span className="text-slate-300">•</span>
              <div className="flex items-center gap-1.5">
                <Eye className="h-3.5 w-3.5 text-slate-400" />
                <span>{blog.views ?? 0} views</span>
              </div>
              <div className="ml-auto">
                <Badge
                  variant="outline"
                  className={`text-[11px] font-semibold capitalize ${
                    isPublished
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-amber-50 text-amber-700 border-amber-200"
                  }`}
                >
                  {blog.status}
                </Badge>
              </div>
            </div>

            {/* Rich Content View */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Article Content
              </h4>
              <div
                className="prose prose-sm max-w-none p-4 rounded-xl border border-slate-100 bg-white leading-relaxed text-slate-800 text-sm overflow-hidden break-words"
                dangerouslySetInnerHTML={{ __html: blog.content || "<p>No content provided</p>" }}
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
