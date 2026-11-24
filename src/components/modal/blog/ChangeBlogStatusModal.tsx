"use client";

import { useState, useEffect } from "react";
import {
  Globe,
  FileEdit,
  Archive,
  Loader2,
  FileText,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { IBlog, TBlogStatus } from "@/types/blog.type";
import { useUpdateBlogMutation } from "@/redux/features/blog/blogApi";

interface ChangeBlogStatusModalProps {
  blog: IBlog;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function ChangeBlogStatusModal({
  blog,
  trigger,
  open: controlledOpen,
  onOpenChange: setControlledOpen,
}: ChangeBlogStatusModalProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = isControlled ? setControlledOpen! : setInternalOpen;

  const currentStatus = (blog.status?.toLowerCase() || "draft") as "published" | "draft" | "archived";
  const [selectedStatus, setSelectedStatus] = useState<"published" | "draft" | "archived">(currentStatus);

  const [updateBlog, { isLoading }] = useUpdateBlogMutation();

  useEffect(() => {
    if (open) {
      setSelectedStatus((blog.status?.toLowerCase() || "draft") as "published" | "draft" | "archived");
    }
  }, [open, blog]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const blogId = blog._id || blog.id;
    if (!blogId) return;

    try {
      await updateBlog({
        id: blogId,
        data: {
          status: selectedStatus,
        },
      }).unwrap();
      setOpen(false);
    } catch {
      // Error handled via onQueryStarted in blogApi
    }
  };

  const statusOptions = [
    {
      value: "published" as const,
      title: "Published",
      desc: "Blog is active and publicly visible to readers and patients.",
      icon: Globe,
      activeColor: "border-emerald-500 bg-emerald-50/70 text-emerald-900 ring-2 ring-emerald-500/20",
      iconColor: "text-emerald-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      value: "draft" as const,
      title: "Draft",
      desc: "Blog is unlisted and undergoing edits or awaiting approval.",
      icon: FileEdit,
      activeColor: "border-amber-500 bg-amber-50/70 text-amber-900 ring-2 ring-amber-500/20",
      iconColor: "text-amber-600",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
    },
    {
      value: "archived" as const,
      title: "Archived",
      desc: "Blog is retired from active feed and stored for historical records.",
      icon: Archive,
      activeColor: "border-slate-500 bg-slate-100/70 text-slate-900 ring-2 ring-slate-500/20",
      iconColor: "text-slate-600",
      badgeColor: "bg-slate-100 text-slate-700 border-slate-200",
    },
  ];

  return (
    <>
      {trigger && (
        <span
          onClick={(e) => {
            e.stopPropagation();
            setOpen(true);
          }}
          className="inline-flex cursor-pointer"
        >
          {trigger}
        </span>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[480px] p-0 rounded-2xl gap-0 overflow-hidden bg-white border border-slate-100 shadow-2xl">
          {/* Header */}
          <DialogHeader className="p-6 pb-4 border-b border-slate-100 bg-gradient-to-r from-slate-50/70 to-blue-50/30">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-teal-500 text-white flex items-center justify-center shadow-sm shadow-blue-500/20">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold text-slate-900 tracking-tight">
                  Change Blog Status
                </DialogTitle>
                <DialogDescription className="text-slate-500 text-xs sm:text-sm mt-0.5">
                  Update publication status (Draft, Published, Archived).
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col">
            <div className="p-6 space-y-5">
              {/* Blog Title Preview */}
              <div className="bg-slate-50/80 border border-slate-100 rounded-xl p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-bold text-slate-900 truncate">
                    {blog.title}
                  </h4>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    By {blog.author || "Unknown"}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={`text-xs font-semibold capitalize shrink-0 ${
                    currentStatus === "published"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : currentStatus === "archived"
                      ? "bg-slate-100 text-slate-700 border-slate-200"
                      : "bg-amber-50 text-amber-700 border-amber-200"
                  }`}
                >
                  {currentStatus}
                </Badge>
              </div>

              {/* Status Radio Card Options */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Select New Publication Status
                </label>

                <div className="grid grid-cols-1 gap-2.5">
                  {statusOptions.map((opt) => {
                    const isSelected = selectedStatus === opt.value;
                    const Icon = opt.icon;

                    return (
                      <div
                        key={opt.value}
                        onClick={() => setSelectedStatus(opt.value)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                          isSelected
                            ? opt.activeColor
                            : "border-slate-200/80 bg-white hover:bg-slate-50/70 text-slate-700"
                        }`}
                      >
                        <div
                          className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected
                              ? "bg-white shadow-2xs"
                              : "bg-slate-100"
                          }`}
                        >
                          <Icon className={`h-4 w-4 ${opt.iconColor}`} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold tracking-tight">
                              {opt.title}
                            </span>
                            {isSelected && (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            )}
                          </div>
                          <p className="text-xs opacity-75 mt-0.5 leading-relaxed">
                            {opt.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer */}
            <DialogFooter className="m-0 p-4 border-t border-slate-100 bg-slate-50/60 flex flex-col sm:flex-row gap-2.5 sm:justify-between items-center w-full shrink-0">
              <Button
                type="button"
                variant="outline"
                disabled={isLoading}
                onClick={() => setOpen(false)}
                className="rounded-xl h-10 px-5 border-slate-200 hover:bg-white text-slate-700 w-full sm:w-auto font-medium cursor-pointer"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={isLoading || selectedStatus === currentStatus}
                className="rounded-xl h-10 px-6 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-500 hover:from-blue-700 hover:via-cyan-700 hover:to-teal-600 text-white font-semibold shadow-sm shadow-blue-500/20 cursor-pointer flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Updating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Update Status</span>
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
