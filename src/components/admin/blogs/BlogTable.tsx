"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Calendar,
  User,
  Eye,
  CheckCircle2,
  Clock,
  Sparkles,
  BookOpen,
  Edit,
  Trash2,
  Archive,
  Loader2,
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { IBlog, IBlogPaginationMeta } from "@/types/blog.type";
import BlogDetailsModal from "./BlogDetailsModal";
import ChangeBlogStatusModal from "@/components/modal/blog/ChangeBlogStatusModal";
import { useDeleteBlogMutation } from "@/redux/features/blog/blogApi";

interface BlogTableProps {
  blogs: IBlog[];
  meta?: IBlogPaginationMeta;
  isLoading?: boolean;
  isFetching?: boolean;
  page?: number;
  onPageChange?: (page: number) => void;
  limit?: number;
  onLimitChange?: (limit: number) => void;
}

export default function BlogTable({
  blogs = [],
  meta,
  isLoading,
  isFetching,
  page = 1,
  onPageChange,
  limit = 10,
  onLimitChange,
}: BlogTableProps) {
  const [blogToDelete, setBlogToDelete] = useState<IBlog | null>(null);
  const [deleteBlog, { isLoading: isDeleting }] = useDeleteBlogMutation();

  const handleDeleteConfirm = async () => {
    if (!blogToDelete) return;
    const id = blogToDelete._id || blogToDelete.id;
    if (!id) return;

    try {
      await deleteBlog(id).unwrap();
      setBlogToDelete(null);
    } catch {
      // Handled via onQueryStarted in blogApi
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "N/A";
    try {
      const date = new Date(dateStr);
      return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(date);
    } catch {
      return dateStr;
    }
  };

  const renderStatusBadge = (status?: string) => {
    const s = (status || "draft").toLowerCase();
    if (s === "published") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Published
        </span>
      );
    }
    if (s === "archived") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
          Archived
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
        Draft
      </span>
    );
  };

  const totalPages =
    meta?.totalPages || (meta?.total ? Math.ceil(meta.total / limit) : 1);
  const totalCount = meta?.total !== undefined ? meta.total : blogs.length;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      {/* Header Section */}
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between sm:items-center gap-3 bg-gradient-to-r from-white to-slate-50/50">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              All Blog Articles
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Manage educational, healthcare, and promotional blogs for patient portal.
          </p>
        </div>

        {meta?.total !== undefined && (
          <div className="text-xs font-semibold text-slate-500 bg-slate-100/70 px-3 py-1.5 rounded-lg w-fit">
            Total: <span className="text-slate-900 font-bold">{meta.total}</span>{" "}
            Blogs
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto min-h-[300px]">
        <Table>
          <TableHeader className="bg-slate-50/60">
            <TableRow className="border-slate-100 hover:bg-transparent">
              <TableHead className="font-semibold text-slate-500 whitespace-nowrap py-3.5 px-6 text-xs uppercase tracking-wider">
                Article
              </TableHead>
              <TableHead className="font-semibold text-slate-500 whitespace-nowrap py-3.5 px-4 text-xs uppercase tracking-wider">
                Author
              </TableHead>
              <TableHead className="font-semibold text-slate-500 whitespace-nowrap py-3.5 px-4 text-xs uppercase tracking-wider">
                Views
              </TableHead>
              <TableHead className="font-semibold text-slate-500 whitespace-nowrap py-3.5 px-4 text-xs uppercase tracking-wider">
                Created Date
              </TableHead>
              <TableHead className="font-semibold text-slate-500 whitespace-nowrap py-3.5 px-4 text-xs uppercase tracking-wider">
                Status
              </TableHead>
              <TableHead className="font-semibold text-slate-500 text-right whitespace-nowrap px-6 text-xs uppercase tracking-wider">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              // Loading Skeleton
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i} className="border-slate-100 animate-pulse">
                  <TableCell className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-14 rounded-lg bg-slate-200 shrink-0" />
                      <div className="space-y-1.5 flex-1">
                        <div className="h-4 w-48 bg-slate-200 rounded" />
                        <div className="h-3 w-28 bg-slate-100 rounded" />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-4">
                    <div className="h-4 w-24 bg-slate-200 rounded" />
                  </TableCell>
                  <TableCell className="px-4">
                    <div className="h-4 w-12 bg-slate-200 rounded" />
                  </TableCell>
                  <TableCell className="px-4">
                    <div className="h-4 w-20 bg-slate-200 rounded" />
                  </TableCell>
                  <TableCell className="px-4">
                    <div className="h-6 w-20 bg-slate-200 rounded-full" />
                  </TableCell>
                  <TableCell className="text-right px-6">
                    <div className="h-8 w-20 bg-slate-200 rounded-lg ml-auto" />
                  </TableCell>
                </TableRow>
              ))
            ) : blogs.length === 0 ? (
              // Empty State
              <TableRow>
                <TableCell colSpan={6} className="py-16 text-center">
                  <div className="flex flex-col items-center justify-center max-w-sm mx-auto space-y-3">
                    <div className="h-14 w-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-2xs">
                      <BookOpen className="h-7 w-7" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-800 text-base">
                        No blogs found
                      </h3>
                      <p className="text-xs text-slate-500">
                        Create your first blog or adjust search terms.
                      </p>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              // Rows
              blogs.map((blog) => {
                const id = blog._id || blog.id || "";
                return (
                  <TableRow
                    key={id}
                    className="border-slate-100 hover:bg-slate-50/70 transition-colors group"
                  >
                    {/* Article Info */}
                    <TableCell className="py-3.5 px-6">
                      <div className="flex items-center gap-3">
                        {blog.image ? (
                          <div className="h-12 w-16 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                            <img
                              src={blog.image}
                              alt={blog.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="h-12 w-16 rounded-lg border border-slate-200 shrink-0 bg-slate-100 flex items-center justify-center text-slate-400">
                            <FileText className="h-5 w-5" />
                          </div>
                        )}
                        <div className="flex flex-col min-w-0 max-w-xs md:max-w-sm">
                          <span
                            className="font-bold text-slate-900 text-sm truncate hover:text-blue-600 transition-colors"
                            title={blog.title}
                          >
                            {blog.title}
                          </span>
                          <span className="text-[11px] text-slate-400 truncate">
                            ID: {id}
                          </span>
                        </div>
                      </div>
                    </TableCell>

                    {/* Author */}
                    <TableCell className="px-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                        <User className="h-3.5 w-3.5 text-blue-600" />
                        <span>{blog.author || "Unknown"}</span>
                      </div>
                    </TableCell>

                    {/* Views */}
                    <TableCell className="px-4 whitespace-nowrap text-xs text-slate-600 font-medium">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3 text-slate-400" />
                        {blog.views ?? 0}
                      </span>
                    </TableCell>

                    {/* Created Date */}
                    <TableCell className="px-4 whitespace-nowrap text-xs text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3 w-3 text-slate-400" />
                        <span>{formatDate(blog.createdAt)}</span>
                      </div>
                    </TableCell>

                    {/* Status (Clickable status change modal) */}
                    <TableCell className="px-4 whitespace-nowrap">
                      <ChangeBlogStatusModal
                        blog={blog}
                        trigger={
                          <button
                            type="button"
                            className="group/status inline-flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-all focus:outline-none"
                            title="Click to change publication status (Published, Draft, Archived)"
                          >
                            {renderStatusBadge(blog.status)}
                          </button>
                        }
                      />
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="text-right px-6 whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* View Details */}
                        <BlogDetailsModal blog={blog} />

                        {/* Edit Blog (Redirects to /blogs/edit/:id) */}
                        <Link href={`/blogs/edit/${id}`}>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0 border-blue-200 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg shadow-2xs transition-colors cursor-pointer"
                            title="Edit Blog"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </Button>
                        </Link>

                        {/* Delete Blog */}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setBlogToDelete(blog)}
                          className="h-8 w-8 p-0 border-rose-200 text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg shadow-2xs transition-colors cursor-pointer"
                          title="Delete Blog"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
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

      {/* Pagination Bar */}
      {!isLoading && totalCount > 0 && (
        <div className="p-4 border-t border-slate-100 bg-slate-50/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            Showing{" "}
            <span className="font-bold text-slate-800">
              {Math.min((page - 1) * limit + 1, totalCount)}
            </span>{" "}
            to{" "}
            <span className="font-bold text-slate-800">
              {Math.min(page * limit, totalCount)}
            </span>{" "}
            of <span className="font-bold text-slate-800">{totalCount}</span>{" "}
            entries
          </div>

          <div className="flex items-center gap-2">
            {onLimitChange && (
              <select
                value={limit}
                onChange={(e) => onLimitChange(Number(e.target.value))}
                className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
              >
                <option value={5}>5 / page</option>
                <option value={10}>10 / page</option>
                <option value={20}>20 / page</option>
                <option value={50}>50 / page</option>
              </select>
            )}

            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => onPageChange && onPageChange(page - 1)}
                className="h-8 px-2.5 rounded-lg border-slate-200 text-xs cursor-pointer disabled:opacity-50"
              >
                Previous
              </Button>
              <div className="px-2 text-slate-700 font-semibold">
                {page} / {totalPages}
              </div>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => onPageChange && onPageChange(page + 1)}
                className="h-8 px-2.5 rounded-lg border-slate-200 text-xs cursor-pointer disabled:opacity-50"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Dialog
        open={Boolean(blogToDelete)}
        onOpenChange={(open) => !open && setBlogToDelete(null)}
      >
        <DialogContent className="sm:max-w-[420px] p-6 rounded-2xl bg-white border border-slate-100 shadow-2xl">
          <DialogHeader className="gap-2">
            <div className="h-10 w-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center mb-1">
              <Trash2 className="h-5 w-5" />
            </div>
            <DialogTitle className="text-lg font-bold text-slate-900">
              Delete Blog Article?
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-800">
                "{blogToDelete?.title}"
              </span>
              ? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="mt-4 flex flex-col sm:flex-row gap-2 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              disabled={isDeleting}
              onClick={() => setBlogToDelete(null)}
              className="rounded-xl border-slate-200 text-xs font-semibold cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={isDeleting}
              onClick={handleDeleteConfirm}
              className="rounded-xl text-xs font-semibold cursor-pointer bg-rose-600 hover:bg-rose-700"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" />
                  Deleting...
                </>
              ) : (
                "Delete Article"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
