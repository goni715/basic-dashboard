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
import { Loader2, Save, GitCompare } from "lucide-react";
import { ErrorToast } from "@/helpers/ValidationHelper";
import { useUpdateComparisonMutation } from "@/redux/features/comparison/comparisonApi";
import { IComparisonItem } from "@/types/comparison.type";

interface EditComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparison: IComparisonItem | null;
}

export default function EditComparisonModal({
  isOpen,
  onClose,
  comparison,
}: EditComparisonModalProps) {
  const [treatmentName, setTreatmentName] = useState("");
  const [category, setCategory] = useState("Heart");
  const [isPopular, setIsPopular] = useState(true);
  const [status, setStatus] = useState<"published" | "draft">("published");

  // Country 1
  const [c1Name, setC1Name] = useState("India");
  const [c1Code, setC1Code] = useState("IN");
  const [c1RangeUSD, setC1RangeUSD] = useState("$5,000 – $7,000");
  const [c1RangeBDT, setC1RangeBDT] = useState("৳6.1 lakh – ৳8.54 lakh");
  const [c1SuccessRate, setC1SuccessRate] = useState("92%–97%");
  const [c1Hospitals, setC1Hospitals] = useState("40+");
  const [c1HospitalStay, setC1HospitalStay] = useState("2–5 days");
  const [c1FitToFly, setC1FitToFly] = useState("5–7 days");

  // Country 2
  const [c2Name, setC2Name] = useState("Singapore");
  const [c2Code, setC2Code] = useState("SG");
  const [c2RangeUSD, setC2RangeUSD] = useState("$30,000 – $60,000");
  const [c2RangeBDT, setC2RangeBDT] = useState("৳36.6 lakh – ৳73.2 lakh");
  const [c2SuccessRate, setC2SuccessRate] = useState("94%–98%");
  const [c2Hospitals, setC2Hospitals] = useState("20+");
  const [c2HospitalStay, setC2HospitalStay] = useState("5–7 days");
  const [c2FitToFly, setC2FitToFly] = useState("10–14 days");

  const [savingText, setSavingText] = useState("");
  const [savingsPercentage, setSavingsPercentage] = useState<number | "">(87);

  const [updateComparison, { isLoading }] = useUpdateComparisonMutation();

  useEffect(() => {
    if (comparison) {
      setTreatmentName(comparison.treatmentName || "");
      setCategory(comparison.category || "Heart");
      setIsPopular(!!comparison.isPopular);
      setStatus(comparison.status || "published");
      setSavingText(comparison.savingText || "");
      setSavingsPercentage(comparison.savingsPercentage ?? 87);

      if (comparison.firstCountry) {
        setC1Name(comparison.firstCountry.country || "India");
        setC1Code(comparison.firstCountry.countryCode || "IN");
        setC1RangeUSD(comparison.firstCountry.priceRangeUSD || "");
        setC1RangeBDT(comparison.firstCountry.priceRangeBDT || "");
        setC1SuccessRate(comparison.firstCountry.successRate || "");
        setC1Hospitals(comparison.firstCountry.accreditedHospitals || "");
        setC1HospitalStay(comparison.firstCountry.hospitalStay || "");
        setC1FitToFly(comparison.firstCountry.fitToFly || "");
      }

      if (comparison.secondCountry) {
        setC2Name(comparison.secondCountry.country || "Singapore");
        setC2Code(comparison.secondCountry.countryCode || "SG");
        setC2RangeUSD(comparison.secondCountry.priceRangeUSD || "");
        setC2RangeBDT(comparison.secondCountry.priceRangeBDT || "");
        setC2SuccessRate(comparison.secondCountry.successRate || "");
        setC2Hospitals(comparison.secondCountry.accreditedHospitals || "");
        setC2HospitalStay(comparison.secondCountry.hospitalStay || "");
        setC2FitToFly(comparison.secondCountry.fitToFly || "");
      }
    }
  }, [comparison]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comparison?._id) return;

    if (!treatmentName.trim()) {
      ErrorToast("Please enter a treatment name");
      return;
    }

    try {
      const res = await updateComparison({
        id: comparison._id,
        data: {
          treatmentName: treatmentName.trim(),
          category: category.trim(),
          savingText: savingText.trim(),
          savingsPercentage: Number(savingsPercentage) || 0,
          isPopular,
          status,
          firstCountry: {
            country: c1Name.trim(),
            countryCode: c1Code.trim().toUpperCase(),
            priceRangeUSD: c1RangeUSD.trim(),
            priceRangeBDT: c1RangeBDT.trim(),
            successRate: c1SuccessRate.trim(),
            accreditedHospitals: c1Hospitals.trim(),
            hospitalStay: c1HospitalStay.trim(),
            fitToFly: c1FitToFly.trim(),
          },
          secondCountry: {
            country: c2Name.trim(),
            countryCode: c2Code.trim().toUpperCase(),
            priceRangeUSD: c2RangeUSD.trim(),
            priceRangeBDT: c2RangeBDT.trim(),
            successRate: c2SuccessRate.trim(),
            accreditedHospitals: c2Hospitals.trim(),
            hospitalStay: c2HospitalStay.trim(),
            fitToFly: c2FitToFly.trim(),
          },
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
      <DialogContent className="max-w-3xl bg-white p-6 rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-1 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2 text-teal-600">
            <GitCompare className="w-5 h-5" />
            <DialogTitle className="text-xl font-bold text-slate-800">
              Edit Cost Comparison
            </DialogTitle>
          </div>
          <p className="text-xs text-slate-500">
            Update pricing ranges, savings percentage, and clinical factors.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="bg-slate-50 p-4 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              1. Treatment & Category
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">
                  Treatment / Procedure Name
                </Label>
                <Input
                  value={treatmentName}
                  onChange={(e) => setTreatmentName(e.target.value)}
                  required
                  className="rounded-xl border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">
                  Category
                </Label>
                <Input
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">
                  Savings (%)
                </Label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={savingsPercentage}
                  onChange={(e) => setSavingsPercentage(Number(e.target.value))}
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">
                  Status
                </Label>
                <Select
                  value={status}
                  onValueChange={(val) => {
                    if (val === "published" || val === "draft") setStatus(val);
                  }}
                >
                  <SelectTrigger className="h-10 rounded-xl border-slate-200 text-xs">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">
                  Popular Badge
                </Label>
                <Select
                  value={isPopular ? "yes" : "no"}
                  onValueChange={(val) => setIsPopular(val === "yes")}
                >
                  <SelectTrigger className="h-10 rounded-xl border-slate-200 text-xs">
                    <SelectValue placeholder="Popular" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes (Show in Popular)</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold text-slate-700">
                Savings Summary Highlight
              </Label>
              <Input
                value={savingText}
                onChange={(e) => setSavingText(e.target.value)}
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>
          </div>

          {/* Country 1 */}
          <div className="border border-blue-200 bg-blue-50/40 p-4 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider">
              2. Country A Details
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Country</Label>
                <Input
                  value={c1Name}
                  onChange={(e) => setC1Name(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Code</Label>
                <Input
                  value={c1Code}
                  onChange={(e) => setC1Code(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Price (USD)</Label>
                <Input
                  value={c1RangeUSD}
                  onChange={(e) => setC1RangeUSD(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Price (BDT)</Label>
                <Input
                  value={c1RangeBDT}
                  onChange={(e) => setC1RangeBDT(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
            </div>
          </div>

          {/* Country 2 */}
          <div className="border border-purple-200 bg-purple-50/40 p-4 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-purple-900 uppercase tracking-wider">
              3. Country B Details
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Country</Label>
                <Input
                  value={c2Name}
                  onChange={(e) => setC2Name(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Code</Label>
                <Input
                  value={c2Code}
                  onChange={(e) => setC2Code(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Price (USD)</Label>
                <Input
                  value={c2RangeUSD}
                  onChange={(e) => setC2RangeUSD(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Price (BDT)</Label>
                <Input
                  value={c2RangeBDT}
                  onChange={(e) => setC2RangeBDT(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
            </div>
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
