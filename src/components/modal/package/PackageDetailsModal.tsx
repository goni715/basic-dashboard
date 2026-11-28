"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Package,
  Globe,
  Clock,
  Layers,
  CheckCircle2,
  Tag,
  DollarSign,
  TrendingDown,
} from "lucide-react";
import Image from "next/image";
import { IPackageItem } from "@/types/package.type";

interface PackageDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  pkg: IPackageItem | null;
}

export default function PackageDetailsModal({
  isOpen,
  onClose,
  pkg,
}: PackageDetailsModalProps) {
  if (!pkg) return null;

  const rawCatId =
    typeof pkg.categoryId === "string"
      ? pkg.categoryId
      : (pkg.categoryId as any)?._id;

  const categoryName =
    pkg.category?.name ||
    pkg.categoryName ||
    (typeof pkg.categoryId === "object" && pkg.categoryId
      ? (pkg.categoryId as any).name
      : null) ||
    pkg.tag ||
    "Medical Package";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-white rounded-2xl border-slate-100 p-6 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <DialogTitle className="text-lg font-bold text-slate-900">
                  {pkg.title}
                </DialogTitle>
                <Badge
                  className={`text-[11px] capitalize ${
                    pkg.status === "published"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-amber-50 text-amber-700 border-amber-200"
                  }`}
                  variant="outline"
                >
                  {pkg.status}
                </Badge>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Category: <span className="font-semibold text-slate-700">{categoryName}</span>
                {" • "}
                Origin Country: <span className="font-semibold text-slate-700">{pkg.country}</span>
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Image */}
          {pkg.image && (
            <div className="relative w-full h-48 rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
              <Image
                src={pkg.image}
                alt={pkg.title}
                fill
                className="object-cover"
                unoptimized
              />
              {pkg.tag && (
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-bold bg-white/95 text-blue-700 shadow-sm">
                  {pkg.tag}
                </span>
              )}
              {pkg.savings && (
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-500 text-white shadow-sm flex items-center gap-1">
                  <TrendingDown className="w-3.5 h-3.5" />
                  Save {pkg.savings}
                </span>
              )}
            </div>
          )}

          {/* Key Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-slate-50 p-3 rounded-xl">
              <p className="text-[11px] text-slate-400 font-medium">Starting Price</p>
              <p className="text-sm font-bold text-blue-600 mt-0.5">
                {pkg.startingPrice || "N/A"}
              </p>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl">
              <p className="text-[11px] text-slate-400 font-medium">Estimated Duration</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">
                {pkg.duration || "N/A"}
              </p>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl">
              <p className="text-[11px] text-slate-400 font-medium">Primary Country</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">
                {pkg.country}
              </p>
            </div>
          </div>

          {/* Description */}
          {pkg.description && (
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                Description
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                {pkg.description}
              </p>
            </div>
          )}

          {/* Features */}
          {pkg.features && pkg.features.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Features & Inclusions
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {pkg.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 px-3 py-2 rounded-lg"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Country Price Comparison */}
          {pkg.prices && pkg.prices.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Cross-Country Price Comparison
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {pkg.prices.map((pr, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-xl border text-center ${
                      pr.isCheapest
                        ? "bg-emerald-50/60 border-emerald-300 ring-1 ring-emerald-300"
                        : "bg-slate-50 border-slate-100"
                    }`}
                  >
                    <p className="text-[11px] text-slate-500 font-medium">{pr.country}</p>
                    <p
                      className={`text-sm font-bold mt-0.5 ${
                        pr.isCheapest ? "text-emerald-700" : "text-slate-800"
                      }`}
                    >
                      {pr.price}
                    </p>
                    {pr.isCheapest && (
                      <span className="inline-block mt-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded uppercase tracking-wider">
                        Cheapest
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-slate-100 flex justify-end">
          <Button
            variant="outline"
            onClick={onClose}
            className="rounded-xl h-10 px-4 text-xs sm:text-sm border-slate-200"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
