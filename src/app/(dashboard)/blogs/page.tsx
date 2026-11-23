"use client";

import { Suspense, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { BookOpen, FileText, CheckCircle2, Eye } from "lucide-react";
import BlogFilters from "@/components/admin/blogs/BlogFilters";
import BlogTable from "@/components/admin/blogs/BlogTable";
import { useGetBlogsQuery } from "@/redux/features/blog/blogApi";

function BlogsPageContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read URL search params
  const searchTerm = searchParams.get("searchTerm") || "";
  const status = searchParams.get("status") || "all";
  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || 10;

  // Helper to update query params
  const updateQuery = useCallback(
    (updates: Record<string, string | number | null | undefined>) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (
          value === null ||
          value === undefined ||
          value === "" ||
          value === "all" ||
          (key === "page" && Number(value) <= 1) ||
          (key === "limit" && Number(value) === 10)
        ) {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      });

      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams]
  );

  const handleSearchChange = useDebouncedCallback((val: string) => {
    updateQuery({ searchTerm: val.trim() || null, page: null });
  }, 400);

  const handleStatusChange = (val: string) => {
    updateQuery({ status: val, page: null });
  };

  const handlePageChange = (newPage: number) => {
    updateQuery({ page: newPage });
  };

  const handleLimitChange = (newLimit: number) => {
    updateQuery({ limit: newLimit, page: null });
  };

  const handleResetFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  // Construct query args for RTK Query
  const queryArgs: Record<string, unknown> = {
    page,
    limit,
  };

  if (searchTerm) {
    queryArgs.searchTerm = searchTerm;
  }
  if (status && status !== "all") {
    queryArgs.status = status;
  }

  // Fetch blogs with RTK Query
  const { data, isLoading, isFetching } = useGetBlogsQuery(queryArgs);

  const blogs = data?.data || [];
  const meta = data?.meta;

  const totalCount = meta?.total ?? blogs.length;
  const publishedCount = blogs.filter(
    (b) => (b.status || "").toLowerCase() === "published"
  ).length;
  const draftCount = blogs.filter(
    (b) => (b.status || "").toLowerCase() === "draft"
  ).length;

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4">
      {/* Page Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Blogs & Articles
        </h1>
        <p className="text-slate-500 text-sm">
          Publish, organize, and manage healthcare articles and informative blogs.
        </p>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs flex flex-col justify-between">
          <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-2">
            <BookOpen className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">{totalCount}</h2>
          <p className="text-slate-500 text-sm font-medium">Total Articles</p>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs flex flex-col justify-between">
          <div className="h-10 w-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-2">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">{publishedCount}</h2>
          <p className="text-slate-500 text-sm font-medium">Published Articles</p>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs flex flex-col justify-between col-span-2 md:col-span-1">
          <div className="h-10 w-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-2">
            <FileText className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">{draftCount}</h2>
          <p className="text-slate-500 text-sm font-medium">Draft Articles</p>
        </div>
      </div>

      {/* Filters (Search & Status) */}
      <BlogFilters
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        status={status}
        onStatusChange={handleStatusChange}
        onReset={handleResetFilters}
      />

      {/* Blogs Data Table */}
      <BlogTable
        blogs={blogs}
        meta={meta}
        isLoading={isLoading}
        isFetching={isFetching}
        page={page}
        onPageChange={handlePageChange}
        limit={limit}
        onLimitChange={handleLimitChange}
      />
    </div>
  );
}

export default function BlogsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-slate-500 text-sm flex items-center justify-center">
          Loading blogs...
        </div>
      }
    >
      <BlogsPageContent />
    </Suspense>
  );
}
