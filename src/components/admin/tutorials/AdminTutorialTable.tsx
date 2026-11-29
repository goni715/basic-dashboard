"use client";

import React, { useState } from "react";
import { PlayCircle, Eye, Trash2, Star, Video, ExternalLink } from "lucide-react";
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
import EditTutorialModal from "@/components/modal/tutorial/EditTutorialModal";
import { IAdminTutorial } from "@/types/admin-tutorial.type";
import { useDeleteTutorialMutation } from "@/redux/features/tutorial/tutorialApi";
import { ErrorToast, SuccessToast } from "@/helpers/ValidationHelper";

interface AdminTutorialTableProps {
  tutorials: IAdminTutorial[];
  isLoading?: boolean;
}

export default function AdminTutorialTable({ tutorials, isLoading }: AdminTutorialTableProps) {
  const [deleteTutorial, { isLoading: isDeleting }] = useDeleteTutorialMutation();
  const [activePreview, setActivePreview] = useState<IAdminTutorial | null>(null);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;
    try {
      const res = await deleteTutorial(id).unwrap();
      if (res?.success) {
        SuccessToast("Tutorial deleted successfully");
      }
    } catch (err: any) {
      ErrorToast(err?.data?.message || "Failed to delete tutorial");
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl p-12 text-center text-slate-500 font-medium text-sm border border-slate-100">
        Loading tutorials...
      </div>
    );
  }

  if (tutorials.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-12 text-center text-slate-500 border border-slate-100 flex flex-col items-center gap-3">
        <Video className="w-10 h-10 text-slate-300" />
        <p className="text-base font-semibold text-slate-700">No tutorials found</p>
        <p className="text-xs text-slate-400">Click &quot;+ Add Tutorial&quot; to publish your first video guide.</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Tutorial List</h2>
          <p className="text-sm text-slate-500">
            These tutorials appear in the user app tutorials section and tutorial detail page.
          </p>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="border-slate-100 hover:bg-transparent">
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap py-3 px-6 text-[10px] uppercase tracking-widest">
                  Tutorial
                </TableHead>
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                  Category
                </TableHead>
                {/* Duration field omitted per user requirement */}
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                  Views
                </TableHead>
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                  Featured
                </TableHead>
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                  Status
                </TableHead>
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                  Last Updated
                </TableHead>
                <TableHead className="font-semibold text-slate-500 text-right whitespace-nowrap px-6 text-[10px] uppercase tracking-widest">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tutorials.map((tutorial) => {
                const tutorialId = String(tutorial._id || tutorial.id);
                return (
                  <TableRow key={tutorialId} className="border-slate-100 hover:bg-slate-50/50">
                    <TableCell className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center shrink-0">
                          <PlayCircle className="h-4 w-4" />
                        </div>
                        <span className="font-bold text-slate-900 text-sm max-w-[280px] leading-tight block">
                          {tutorial.title}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className="bg-purple-50 text-purple-600 font-medium shadow-none w-fit text-[10px] whitespace-nowrap rounded-full"
                      >
                        {tutorial.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-700 text-sm font-semibold whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Eye className="w-3.5 h-3.5 text-slate-400" />
                        <span>{Number(tutorial.views || 0).toLocaleString()}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {tutorial.featured ? (
                        <div className="flex items-center gap-1 text-amber-500">
                          <Star className="h-3 w-3 fill-amber-500" />
                          <span className="font-bold text-sm">Yes</span>
                        </div>
                      ) : (
                        <span className="text-slate-400 font-medium text-sm">No</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          tutorial.status === "Published"
                            ? "bg-emerald-50 text-emerald-600 border-emerald-200 shadow-none px-3 rounded-full"
                            : "bg-amber-50 text-amber-600 border-amber-200 shadow-none px-3 rounded-full"
                        }
                      >
                        {tutorial.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-500 text-sm font-medium whitespace-nowrap">
                      {tutorial.updatedAt
                        ? new Date(tutorial.updatedAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })
                        : "Recent"}
                    </TableCell>
                    <TableCell className="text-right px-6">
                      <div className="flex items-center justify-end gap-1">
                        {tutorial.videoUrl && (
                          <a
                            href={tutorial.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-lg text-blue-600 hover:text-blue-700 hover:bg-blue-50 transition-colors"
                            title="Open video URL in new tab"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                        <EditTutorialModal tutorial={tutorial} />
                        <Button
                          size="icon"
                          variant="ghost"
                          disabled={isDeleting}
                          onClick={() => handleDelete(tutorialId, tutorial.title)}
                          className="h-8 w-8 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
                          title="Delete tutorial"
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
      </div>
    </>
  );
}
