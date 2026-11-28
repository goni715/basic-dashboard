"use client";

import React, { useState } from "react";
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
import { Loader2, Plus, GitCompare } from "lucide-react";
import { ErrorToast } from "@/helpers/ValidationHelper";
import { useCreateComparisonMutation } from "@/redux/features/comparison/comparisonApi";

interface CreateComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateComparisonModal({
  isOpen,
  onClose,
}: CreateComparisonModalProps) {
  const [treatmentName, setTreatmentName] = useState("");
  const [category, setCategory] = useState("Heart");
  const [isPopular, setIsPopular] = useState(true);
  const [status, setStatus] = useState<"published" | "draft">("published");

  // Country 1 (Default: India)
  const [c1Name, setC1Name] = useState("India");
  const [c1Code, setC1Code] = useState("IN");
  const [c1CostUSD, setC1CostUSD] = useState<number | "">(6000);
  const [c1CostBDT, setC1CostBDT] = useState<number | "">(732000);
  const [c1RangeUSD, setC1RangeUSD] = useState("$5,000 – $7,000");
  const [c1RangeBDT, setC1RangeBDT] = useState("৳6.1 lakh – ৳8.54 lakh");
  const [c1SuccessRate, setC1SuccessRate] = useState("92%–97%");
  const [c1Hospitals, setC1Hospitals] = useState("40+");
  const [c1HospitalStay, setC1HospitalStay] = useState("2–5 days");
  const [c1FitToFly, setC1FitToFly] = useState("5–7 days");
  const [c1FullRecovery, setC1FullRecovery] = useState("6–8 weeks");
  const [c1VisaProcessing, setC1VisaProcessing] = useState("About 5–7 working days");
  const [c1Cities, setC1Cities] = useState("Delhi, Chennai, Mumbai");
  const [c1BudgetRoomMeals, setC1BudgetRoomMeals] = useState("$300 – $910");
  const [c1BudgetDuration, setC1BudgetDuration] = useState("5–7 days");
  const [c1BudgetTotalUSD, setC1BudgetTotalUSD] = useState("$5,300 – $7,910");
  const [c1BudgetTotalBDT, setC1BudgetTotalBDT] = useState("৳6.47 lakh – ৳9.65 lakh");
  const [c1VisaType, setC1VisaType] = useState("Medical visa (MED) and Medical Attendant visa");
  const [c1FlightDuration, setC1FlightDuration] = useState("2–7 hours");
  const [c1Airports, setC1Airports] = useState("Delhi, Mumbai, Chennai, Bangalore");
  const [c1HotelCosts, setC1HotelCosts] = useState("20–50 USD/night, mid-range 50–100 USD/night");
  const [c1DailyLiving, setC1DailyLiving] = useState("20–40 USD/day");

  // Country 2 (Default: Singapore)
  const [c2Name, setC2Name] = useState("Singapore");
  const [c2Code, setC2Code] = useState("SG");
  const [c2CostUSD, setC2CostUSD] = useState<number | "">(45000);
  const [c2CostBDT, setC2CostBDT] = useState<number | "">(5490000);
  const [c2RangeUSD, setC2RangeUSD] = useState("$30,000 – $60,000");
  const [c2RangeBDT, setC2RangeBDT] = useState("৳36.6 lakh – ৳73.2 lakh");
  const [c2SuccessRate, setC2SuccessRate] = useState("94%–98%");
  const [c2Hospitals, setC2Hospitals] = useState("20+");
  const [c2HospitalStay, setC2HospitalStay] = useState("5–7 days");
  const [c2FitToFly, setC2FitToFly] = useState("10–14 days");
  const [c2FullRecovery, setC2FullRecovery] = useState("6–8 weeks");
  const [c2VisaProcessing, setC2VisaProcessing] = useState("About 5–15 working days");
  const [c2Cities, setC2Cities] = useState("Singapore");
  const [c2BudgetRoomMeals, setC2BudgetRoomMeals] = useState("$1,400 – $3,640");
  const [c2BudgetDuration, setC2BudgetDuration] = useState("10–14 days");
  const [c2BudgetTotalUSD, setC2BudgetTotalUSD] = useState("$31,400 – $63,640");
  const [c2BudgetTotalBDT, setC2BudgetTotalBDT] = useState("৳38.3 lakh – ৳77.6 lakh");
  const [c2VisaType, setC2VisaType] = useState("Entry visa (medical treatment)");
  const [c2FlightDuration, setC2FlightDuration] = useState("2–7 hours");
  const [c2Airports, setC2Airports] = useState("Singapore Changi Airport");
  const [c2HotelCosts, setC2HotelCosts] = useState("70–120 USD/night, mid-range 120–220 USD/night");
  const [c2DailyLiving, setC2DailyLiving] = useState("35–70 USD/day");

  const [savingText, setSavingText] = useState(
    "India is about 87% cheaper on average — a saving of around $39,000 (৳47.6 lakh)."
  );
  const [savingsPercentage, setSavingsPercentage] = useState<number | "">(87);

  const [createComparison, { isLoading }] = useCreateComparisonMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!treatmentName.trim()) {
      ErrorToast("Please enter a treatment name");
      return;
    }
    if (!c1Name.trim() || !c2Name.trim()) {
      ErrorToast("Please specify both countries");
      return;
    }
    if (c1Name.trim().toLowerCase() === c2Name.trim().toLowerCase()) {
      ErrorToast("Countries must be different");
      return;
    }

    try {
      const res = await createComparison({
        treatmentName: treatmentName.trim(),
        category: category.trim(),
        savingText: savingText.trim(),
        savingsPercentage: Number(savingsPercentage) || 0,
        isPopular,
        status,
        firstCountry: {
          country: c1Name.trim(),
          countryCode: c1Code.trim().toUpperCase(),
          costUSD: Number(c1CostUSD) || 0,
          costBDT: Number(c1CostBDT) || 0,
          priceRangeUSD: c1RangeUSD.trim(),
          priceRangeBDT: c1RangeBDT.trim(),
          isLowerCost: true,
          successRate: c1SuccessRate.trim(),
          accreditedHospitals: c1Hospitals.trim(),
          hospitalStay: c1HospitalStay.trim(),
          fitToFly: c1FitToFly.trim(),
          fullRecovery: c1FullRecovery.trim(),
          medicalVisaProcessing: c1VisaProcessing.trim(),
          mainCities: c1Cities.trim(),
          budgetTreatmentPackage: c1RangeUSD.trim(),
          budgetRoomMeals: c1BudgetRoomMeals.trim(),
          budgetRoomMealsDuration: c1BudgetDuration.trim(),
          budgetFlightsVisa: "Not included",
          budgetTotalUSD: c1BudgetTotalUSD.trim(),
          budgetTotalBDT: c1BudgetTotalBDT.trim(),
          timelineHospitalStay: c1HospitalStay.trim(),
          timelinePostDischargeStay: "7–10 days",
          timelineFlyHome: c1FitToFly.trim(),
          timelineFullRecovery: c1FullRecovery.trim(),
          visaType: c1VisaType.trim(),
          visaProcessing: c1VisaProcessing.trim(),
          flightDuration: c1FlightDuration.trim(),
          airports: c1Airports.trim(),
          hotelCosts: c1HotelCosts.trim(),
          dailyLiving: c1DailyLiving.trim(),
          visaDocumentsUrl: "/visa-assistance",
        },
        secondCountry: {
          country: c2Name.trim(),
          countryCode: c2Code.trim().toUpperCase(),
          costUSD: Number(c2CostUSD) || 0,
          costBDT: Number(c2CostBDT) || 0,
          priceRangeUSD: c2RangeUSD.trim(),
          priceRangeBDT: c2RangeBDT.trim(),
          isLowerCost: false,
          successRate: c2SuccessRate.trim(),
          accreditedHospitals: c2Hospitals.trim(),
          hospitalStay: c2HospitalStay.trim(),
          fitToFly: c2FitToFly.trim(),
          fullRecovery: c2FullRecovery.trim(),
          medicalVisaProcessing: c2VisaProcessing.trim(),
          mainCities: c2Cities.trim(),
          budgetTreatmentPackage: c2RangeUSD.trim(),
          budgetRoomMeals: c2BudgetRoomMeals.trim(),
          budgetRoomMealsDuration: c2BudgetDuration.trim(),
          budgetFlightsVisa: "Not included",
          budgetTotalUSD: c2BudgetTotalUSD.trim(),
          budgetTotalBDT: c2BudgetTotalBDT.trim(),
          timelineHospitalStay: c2HospitalStay.trim(),
          timelinePostDischargeStay: "7–10 days",
          timelineFlyHome: c2FitToFly.trim(),
          timelineFullRecovery: c2FullRecovery.trim(),
          visaType: c2VisaType.trim(),
          visaProcessing: c2VisaProcessing.trim(),
          flightDuration: c2FlightDuration.trim(),
          airports: c2Airports.trim(),
          hotelCosts: c2HotelCosts.trim(),
          dailyLiving: c2DailyLiving.trim(),
          visaDocumentsUrl: "/visa-assistance",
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
              New Cost Comparison
            </DialogTitle>
          </div>
          <p className="text-xs text-slate-500">
            Create a side-by-side medical cost comparison between two destination countries.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          {/* Section 1: General Info */}
          <div className="bg-slate-50 p-4 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              1. Treatment & Category
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">
                  Treatment / Procedure Name <span className="text-rose-500">*</span>
                </Label>
                <Input
                  value={treatmentName}
                  onChange={(e) => setTreatmentName(e.target.value)}
                  placeholder="e.g. Cardiac Valve Replacement"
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
                  placeholder="e.g. Heart, Orthopedics, Brain & nerves"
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
                  placeholder="87"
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
                placeholder="India is about 87% cheaper on average..."
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>
          </div>

          {/* Section 2: Country 1 Details */}
          <div className="border border-blue-200 bg-blue-50/40 p-4 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider">
              2. Country A Details (e.g. India)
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

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Success Rate</Label>
                <Input
                  value={c1SuccessRate}
                  onChange={(e) => setC1SuccessRate(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Hospitals</Label>
                <Input
                  value={c1Hospitals}
                  onChange={(e) => setC1Hospitals(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Hospital Stay</Label>
                <Input
                  value={c1HospitalStay}
                  onChange={(e) => setC1HospitalStay(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Fit To Fly</Label>
                <Input
                  value={c1FitToFly}
                  onChange={(e) => setC1FitToFly(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Country 2 Details */}
          <div className="border border-purple-200 bg-purple-50/40 p-4 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-purple-900 uppercase tracking-wider">
              3. Country B Details (e.g. Singapore)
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

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Success Rate</Label>
                <Input
                  value={c2SuccessRate}
                  onChange={(e) => setC2SuccessRate(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Hospitals</Label>
                <Input
                  value={c2Hospitals}
                  onChange={(e) => setC2Hospitals(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Hospital Stay</Label>
                <Input
                  value={c2HospitalStay}
                  onChange={(e) => setC2HospitalStay(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-slate-700">Fit To Fly</Label>
                <Input
                  value={c2FitToFly}
                  onChange={(e) => setC2FitToFly(e.target.value)}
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
                  Creating...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Create Comparison
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
