"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Save, Microscope } from "lucide-react";
import { ErrorToast } from "@/helpers/ValidationHelper";
import { useUpdateDiagnosticTestMutation } from "@/redux/features/diagnostic-test/diagnosticTestApi";
import { useGetLaboratoryDropdownQuery } from "@/redux/features/laboratory/laboratoryApi";
import { IDiagnosticTestItem } from "@/types/diagnostic-test.type";

interface EditDiagnosticTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  test: IDiagnosticTestItem | null;
}

export default function EditDiagnosticTestModal({
  isOpen,
  onClose,
  test,
}: EditDiagnosticTestModalProps) {
  const [name, setName] = useState("");
  const [labId, setLabId] = useState("");
  const [category, setCategory] = useState("Blood Test");
  const [price, setPrice] = useState<number | "">("");
  const [discountPrice, setDiscountPrice] = useState<number | "">("");
  const [discountPercentage, setDiscountPercentage] = useState<number | "">("");
  const [reportDeliveryHours, setReportDeliveryHours] = useState<number>(24);
  const [parametersCount, setParametersCount] = useState<number>(1);
  const [prerequisites, setPrerequisites] = useState("");
  const [description, setDescription] = useState("");
  const [isMostBooked, setIsMostBooked] = useState<boolean>(false);
  const [homeSampleAvailable, setHomeSampleAvailable] = useState<boolean>(true);
  const [status, setStatus] = useState<"published" | "draft">("published");

  const { data: labsData } = useGetLaboratoryDropdownQuery();
  const laboratories = labsData?.data || [];

  const [updateTest, { isLoading }] = useUpdateDiagnosticTestMutation();

  useEffect(() => {
    if (test) {
      setName(test.name || "");
      const rawLabId = typeof test.labId === "object" ? test.labId?._id : test.labId;
      setLabId(rawLabId || "");
      setCategory(test.category || "Blood Test");
      setPrice(test.price ?? "");
      setDiscountPrice(test.discountPrice ?? "");
      setDiscountPercentage(test.discountPercentage ?? "");
      setReportDeliveryHours(test.reportDeliveryHours ?? 24);
      setParametersCount(test.parametersCount ?? 1);
      setPrerequisites(test.prerequisites || "");
      setDescription(test.description || "");
      setIsMostBooked(!!test.isMostBooked);
      setHomeSampleAvailable(test.homeSampleAvailable !== false);
      setStatus(test.status || "published");
    }
  }, [test]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!test?._id) return;

    if (!name.trim()) {
      ErrorToast("Please enter test name");
      return;
    }
    if (!labId) {
      ErrorToast("Please select laboratory");
      return;
    }

    try {
      const selectedLab = laboratories.find((l) => l._id === labId);

      const res = await updateTest({
        id: test._id,
        data: {
          name: name.trim(),
          labId,
          labName: selectedLab?.name,
          city: selectedLab?.city,
          area: selectedLab?.area,
          category: category.trim(),
          price: Number(price),
          discountPrice: discountPrice !== "" ? Number(discountPrice) : undefined,
          discountPercentage: discountPercentage !== "" ? Number(discountPercentage) : undefined,
          reportDeliveryHours: Number(reportDeliveryHours) || 24,
          parametersCount: Number(parametersCount) || 1,
          prerequisites: prerequisites.trim(),
          description: description.trim(),
          isMostBooked,
          homeSampleAvailable,
          status,
        },
      }).unwrap();

      if (res?.success) {
        onClose();
      }
    } catch {
      // Handled by RTK Query
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-xl bg-white p-6 rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-1 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2 text-teal-600">
            <Microscope className="w-5 h-5" />
            <DialogTitle className="text-xl font-bold text-slate-800">
              Edit Diagnostic Test
            </DialogTitle>
          </div>
          <p className="text-xs text-slate-500">
            Update test pricing, laboratory partner, and report delivery turnaround.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-slate-700">
              Test Name <span className="text-rose-500">*</span>
            </Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. CBC (Complete Blood Count)"
              required
              className="rounded-xl border-slate-200"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                Laboratory Partner <span className="text-rose-500">*</span>
              </Label>
              <Select
                value={labId}
                onValueChange={(val) => {
                  if (val) setLabId(val);
                }}
              >
                <SelectTrigger className="w-full rounded-xl border-slate-200">
                  <SelectValue placeholder="Select Laboratory" />
                </SelectTrigger>
                <SelectContent>
                  {laboratories.map((lab) => (
                    <SelectItem key={lab._id} value={lab._id}>
                      {lab.name} ({lab.city})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                Category
              </Label>
              <Select
                value={category}
                onValueChange={(val) => {
                  if (val) setCategory(val);
                }}
              >
                <SelectTrigger className="w-full rounded-xl border-slate-200">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Blood Test">Blood Test</SelectItem>
                  <SelectItem value="Kidney Function">Kidney Function</SelectItem>
                  <SelectItem value="General Health">General Health</SelectItem>
                  <SelectItem value="Diabetes">Diabetes</SelectItem>
                  <SelectItem value="Cardiac Care">Cardiac Care</SelectItem>
                  <SelectItem value="Liver Care">Liver Care</SelectItem>
                  <SelectItem value="Hormone">Hormone</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                Price (৳) <span className="text-rose-500">*</span>
              </Label>
              <Input
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                placeholder="500"
                required
                className="rounded-xl border-slate-200"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                Discount (%)
              </Label>
              <Input
                type="number"
                min="0"
                max="100"
                value={discountPercentage}
                onChange={(e) => setDiscountPercentage(Number(e.target.value))}
                placeholder="15"
                className="rounded-xl border-slate-200"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                Final Price (৳)
              </Label>
              <Input
                type="number"
                min="0"
                value={discountPrice}
                onChange={(e) => setDiscountPrice(Number(e.target.value))}
                placeholder="425"
                className="rounded-xl border-slate-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                Report Delivery (Hours)
              </Label>
              <Input
                type="number"
                min="1"
                value={reportDeliveryHours}
                onChange={(e) => setReportDeliveryHours(Number(e.target.value))}
                placeholder="24"
                className="rounded-xl border-slate-200"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                Parameters Count
              </Label>
              <Input
                type="number"
                min="1"
                value={parametersCount}
                onChange={(e) => setParametersCount(Number(e.target.value))}
                placeholder="1"
                className="rounded-xl border-slate-200"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-slate-700">
              Prerequisites / Preparation
            </Label>
            <Input
              value={prerequisites}
              onChange={(e) => setPrerequisites(e.target.value)}
              placeholder="e.g. 10-12 hours overnight fasting mandatory"
              className="rounded-xl border-slate-200"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                Status
              </Label>
              <Select
                value={status}
                onValueChange={(val) => {
                  if (val === "published" || val === "draft") setStatus(val);
                }}
              >
                <SelectTrigger className="w-full rounded-xl border-slate-200">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                Feature in Most Booked?
              </Label>
              <Select
                value={isMostBooked ? "yes" : "no"}
                onValueChange={(val) => setIsMostBooked(val === "yes")}
              >
                <SelectTrigger className="w-full rounded-xl border-slate-200">
                  <SelectValue placeholder="Most Booked" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes (Show on Homepage)</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-slate-700">
              Description (Optional)
            </Label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short clinical summary of the test..."
              className="rounded-xl border-slate-200"
            />
          </div>

          <DialogFooter className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
              className="rounded-xl border-slate-200 cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-medium shadow-sm flex items-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
