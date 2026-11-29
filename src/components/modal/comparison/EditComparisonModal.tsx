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
import { 
  Loader2, Save, GitCompare, TableProperties, 
  DollarSign, Clock, Plane 
} from "lucide-react";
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
  const [activeTab, setActiveTab] = useState<"quick" | "budget" | "timeline" | "visa">("quick");

  // General Info
  const [treatmentName, setTreatmentName] = useState("");
  const [category, setCategory] = useState("Heart");
  const [isPopular, setIsPopular] = useState(true);
  const [status, setStatus] = useState<"published" | "draft">("published");
  const [savingText, setSavingText] = useState("");
  const [savingsPercentage, setSavingsPercentage] = useState<number | "">(87);

  // Country 1 (Quick Factors)
  const [c1Name, setC1Name] = useState("India");
  const [c1Code, setC1Code] = useState("IN");
  const [c1RangeUSD, setC1RangeUSD] = useState("$5,000 – $7,000");
  const [c1RangeBDT, setC1RangeBDT] = useState("৳6.1 lakh – ৳8.54 lakh");
  const [c1SuccessRate, setC1SuccessRate] = useState("92%–97%");
  const [c1Hospitals, setC1Hospitals] = useState("40+");
  const [c1HospitalStay, setC1HospitalStay] = useState("2–5 days");
  const [c1FitToFly, setC1FitToFly] = useState("5–7 days");
  const [c1FullRecovery, setC1FullRecovery] = useState("6–8 weeks");
  const [c1VisaProcessing, setC1VisaProcessing] = useState("About 5–7 working days");
  const [c1Cities, setC1Cities] = useState("Delhi, Chennai, Mumbai");

  // Country 1 (Estimated Budget)
  const [c1BudgetTreatment, setC1BudgetTreatment] = useState("$5,000 – $7,000");
  const [c1BudgetRoomMeals, setC1BudgetRoomMeals] = useState("$300 – $910");
  const [c1BudgetDuration, setC1BudgetDuration] = useState("5–7 days");
  const [c1BudgetFlights, setC1BudgetFlights] = useState("Not included");
  const [c1BudgetTotalUSD, setC1BudgetTotalUSD] = useState("$5,300 – $7,910");
  const [c1BudgetTotalBDT, setC1BudgetTotalBDT] = useState("৳6.47 lakh – ৳9.65 lakh");

  // Country 1 (Recovery Timeline)
  const [c1TimelineStay, setC1TimelineStay] = useState("2–5 days");
  const [c1TimelinePostDischarge, setC1TimelinePostDischarge] = useState("7–10 days");
  const [c1TimelineFlyHome, setC1TimelineFlyHome] = useState("5–7 days");
  const [c1TimelineRecovery, setC1TimelineRecovery] = useState("6–8 weeks");

  // Country 1 (Visa & Travel)
  const [c1VisaType, setC1VisaType] = useState("Medical visa (MED) and Medical Attendant visa");
  const [c1FlightDuration, setC1FlightDuration] = useState("2–7 hours");
  const [c1Airports, setC1Airports] = useState("Delhi, Mumbai, Chennai, Bangalore");
  const [c1HotelCosts, setC1HotelCosts] = useState("20–50 USD/night, mid-range 50–100 USD/night");
  const [c1DailyLiving, setC1DailyLiving] = useState("20–40 USD/day");

  // Country 2 (Quick Factors)
  const [c2Name, setC2Name] = useState("Singapore");
  const [c2Code, setC2Code] = useState("SG");
  const [c2RangeUSD, setC2RangeUSD] = useState("$30,000 – $60,000");
  const [c2RangeBDT, setC2RangeBDT] = useState("৳36.6 lakh – ৳73.2 lakh");
  const [c2SuccessRate, setC2SuccessRate] = useState("94%–98%");
  const [c2Hospitals, setC2Hospitals] = useState("20+");
  const [c2HospitalStay, setC2HospitalStay] = useState("5–7 days");
  const [c2FitToFly, setC2FitToFly] = useState("10–14 days");
  const [c2FullRecovery, setC2FullRecovery] = useState("6–8 weeks");
  const [c2VisaProcessing, setC2VisaProcessing] = useState("About 5–15 working days");
  const [c2Cities, setC2Cities] = useState("Singapore");

  // Country 2 (Estimated Budget)
  const [c2BudgetTreatment, setC2BudgetTreatment] = useState("$30,000 – $60,000");
  const [c2BudgetRoomMeals, setC2BudgetRoomMeals] = useState("$1,400 – $3,640");
  const [c2BudgetDuration, setC2BudgetDuration] = useState("10–14 days");
  const [c2BudgetFlights, setC2BudgetFlights] = useState("Not included");
  const [c2BudgetTotalUSD, setC2BudgetTotalUSD] = useState("$31,400 – $63,640");
  const [c2BudgetTotalBDT, setC2BudgetTotalBDT] = useState("৳38.3 lakh – ৳77.6 lakh");

  // Country 2 (Recovery Timeline)
  const [c2TimelineStay, setC2TimelineStay] = useState("5–7 days");
  const [c2TimelinePostDischarge, setC2TimelinePostDischarge] = useState("7–10 days");
  const [c2TimelineFlyHome, setC2TimelineFlyHome] = useState("10–14 days");
  const [c2TimelineRecovery, setC2TimelineRecovery] = useState("6–8 weeks");

  // Country 2 (Visa & Travel)
  const [c2VisaType, setC2VisaType] = useState("Entry visa (medical treatment)");
  const [c2FlightDuration, setC2FlightDuration] = useState("2–7 hours");
  const [c2Airports, setC2Airports] = useState("Singapore Changi Airport");
  const [c2HotelCosts, setC2HotelCosts] = useState("70–120 USD/night, mid-range 120–220 USD/night");
  const [c2DailyLiving, setC2DailyLiving] = useState("35–70 USD/day");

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
        const c1 = comparison.firstCountry;
        setC1Name(c1.country || "India");
        setC1Code(c1.countryCode || "IN");
        setC1RangeUSD(c1.priceRangeUSD || "");
        setC1RangeBDT(c1.priceRangeBDT || "");
        setC1SuccessRate(c1.successRate || "92%–97%");
        setC1Hospitals(c1.accreditedHospitals || "40+");
        setC1HospitalStay(c1.hospitalStay || "2–5 days");
        setC1FitToFly(c1.fitToFly || "5–7 days");
        setC1FullRecovery(c1.fullRecovery || "6–8 weeks");
        setC1VisaProcessing(c1.medicalVisaProcessing || "About 5–7 working days");
        setC1Cities(c1.mainCities || "Delhi, Chennai, Mumbai");

        // Budget
        setC1BudgetTreatment(c1.budgetTreatmentPackage || c1.priceRangeUSD || "$5,000 – $7,000");
        setC1BudgetRoomMeals(c1.budgetRoomMeals || "$300 – $910");
        setC1BudgetDuration(c1.budgetRoomMealsDuration || "5–7 days");
        setC1BudgetFlights(c1.budgetFlightsVisa || "Not included");
        setC1BudgetTotalUSD(c1.budgetTotalUSD || "$5,300 – $7,910");
        setC1BudgetTotalBDT(c1.budgetTotalBDT || "৳6.47 lakh – ৳9.65 lakh");

        // Timeline
        setC1TimelineStay(c1.timelineHospitalStay || c1.hospitalStay || "2–5 days");
        setC1TimelinePostDischarge(c1.timelinePostDischargeStay || "7–10 days");
        setC1TimelineFlyHome(c1.timelineFlyHome || c1.fitToFly || "5–7 days");
        setC1TimelineRecovery(c1.timelineFullRecovery || c1.fullRecovery || "6–8 weeks");

        // Visa
        setC1VisaType(c1.visaType || "Medical visa (MED) and Medical Attendant visa");
        setC1FlightDuration(c1.flightDuration || "2–7 hours");
        setC1Airports(c1.airports || "Delhi, Mumbai, Chennai, Bangalore");
        setC1HotelCosts(c1.hotelCosts || "20–50 USD/night, mid-range 50–100 USD/night");
        setC1DailyLiving(c1.dailyLiving || "20–40 USD/day");
      }

      if (comparison.secondCountry) {
        const c2 = comparison.secondCountry;
        setC2Name(c2.country || "Singapore");
        setC2Code(c2.countryCode || "SG");
        setC2RangeUSD(c2.priceRangeUSD || "");
        setC2RangeBDT(c2.priceRangeBDT || "");
        setC2SuccessRate(c2.successRate || "94%–98%");
        setC2Hospitals(c2.accreditedHospitals || "20+");
        setC2HospitalStay(c2.hospitalStay || "5–7 days");
        setC2FitToFly(c2.fitToFly || "10–14 days");
        setC2FullRecovery(c2.fullRecovery || "6–8 weeks");
        setC2VisaProcessing(c2.medicalVisaProcessing || "About 5–15 working days");
        setC2Cities(c2.mainCities || "Singapore");

        // Budget
        setC2BudgetTreatment(c2.budgetTreatmentPackage || c2.priceRangeUSD || "$30,000 – $60,000");
        setC2BudgetRoomMeals(c2.budgetRoomMeals || "$1,400 – $3,640");
        setC2BudgetDuration(c2.budgetRoomMealsDuration || "10–14 days");
        setC2BudgetFlights(c2.budgetFlightsVisa || "Not included");
        setC2BudgetTotalUSD(c2.budgetTotalUSD || "$31,400 – $63,640");
        setC2BudgetTotalBDT(c2.budgetTotalBDT || "৳38.3 lakh – ৳77.6 lakh");

        // Timeline
        setC2TimelineStay(c2.timelineHospitalStay || c2.hospitalStay || "5–7 days");
        setC2TimelinePostDischarge(c2.timelinePostDischargeStay || "7–10 days");
        setC2TimelineFlyHome(c2.timelineFlyHome || c2.fitToFly || "10–14 days");
        setC2TimelineRecovery(c2.timelineFullRecovery || c2.fullRecovery || "6–8 weeks");

        // Visa
        setC2VisaType(c2.visaType || "Entry visa (medical treatment)");
        setC2FlightDuration(c2.flightDuration || "2–7 hours");
        setC2Airports(c2.airports || "Singapore Changi Airport");
        setC2HotelCosts(c2.hotelCosts || "70–120 USD/night, mid-range 120–220 USD/night");
        setC2DailyLiving(c2.dailyLiving || "35–70 USD/day");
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
    if (!c1Name.trim() || !c2Name.trim()) {
      ErrorToast("Please specify both countries");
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
            fullRecovery: c1FullRecovery.trim(),
            medicalVisaProcessing: c1VisaProcessing.trim(),
            mainCities: c1Cities.trim(),
            budgetTreatmentPackage: c1BudgetTreatment.trim(),
            budgetRoomMeals: c1BudgetRoomMeals.trim(),
            budgetRoomMealsDuration: c1BudgetDuration.trim(),
            budgetFlightsVisa: c1BudgetFlights.trim(),
            budgetTotalUSD: c1BudgetTotalUSD.trim(),
            budgetTotalBDT: c1BudgetTotalBDT.trim(),
            timelineHospitalStay: c1TimelineStay.trim(),
            timelinePostDischargeStay: c1TimelinePostDischarge.trim(),
            timelineFlyHome: c1TimelineFlyHome.trim(),
            timelineFullRecovery: c1TimelineRecovery.trim(),
            visaType: c1VisaType.trim(),
            visaProcessing: c1VisaProcessing.trim(),
            flightDuration: c1FlightDuration.trim(),
            airports: c1Airports.trim(),
            hotelCosts: c1HotelCosts.trim(),
            dailyLiving: c1DailyLiving.trim(),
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
            fullRecovery: c2FullRecovery.trim(),
            medicalVisaProcessing: c2VisaProcessing.trim(),
            mainCities: c2Cities.trim(),
            budgetTreatmentPackage: c2BudgetTreatment.trim(),
            budgetRoomMeals: c2BudgetRoomMeals.trim(),
            budgetRoomMealsDuration: c2BudgetDuration.trim(),
            budgetFlightsVisa: c2BudgetFlights.trim(),
            budgetTotalUSD: c2BudgetTotalUSD.trim(),
            budgetTotalBDT: c2BudgetTotalBDT.trim(),
            timelineHospitalStay: c2TimelineStay.trim(),
            timelinePostDischargeStay: c2TimelinePostDischarge.trim(),
            timelineFlyHome: c2TimelineFlyHome.trim(),
            timelineFullRecovery: c2TimelineRecovery.trim(),
            visaType: c2VisaType.trim(),
            visaProcessing: c2VisaProcessing.trim(),
            flightDuration: c2FlightDuration.trim(),
            airports: c2Airports.trim(),
            hotelCosts: c2HotelCosts.trim(),
            dailyLiving: c2DailyLiving.trim(),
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
      <DialogContent className="max-w-4xl bg-white p-6 rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-1 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2 text-teal-600">
            <GitCompare className="w-5 h-5" />
            <DialogTitle className="text-xl font-bold text-slate-800">
              Edit Cost Comparison
            </DialogTitle>
          </div>
          <p className="text-xs text-slate-500">
            Update pricing, clinical factors, estimated budget, recovery timeline, and travel details.
          </p>
        </DialogHeader>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl overflow-x-auto text-xs font-semibold text-slate-600 my-2">
          <button
            type="button"
            onClick={() => setActiveTab("quick")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all cursor-pointer shrink-0 ${
              activeTab === "quick"
                ? "bg-white text-teal-700 shadow-xs font-bold"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <TableProperties className="w-3.5 h-3.5" />
            Quick Comparison & General
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("budget")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all cursor-pointer shrink-0 ${
              activeTab === "budget"
                ? "bg-white text-teal-700 shadow-xs font-bold"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            Estimated Budget
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("timeline")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all cursor-pointer shrink-0 ${
              activeTab === "timeline"
                ? "bg-white text-teal-700 shadow-xs font-bold"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Recovery Timeline
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("visa")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all cursor-pointer shrink-0 ${
              activeTab === "visa"
                ? "bg-white text-teal-700 shadow-xs font-bold"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Plane className="w-3.5 h-3.5" />
            Visa, Travel & Stay
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 pt-2">
          {/* TAB 1: Quick Comparison & General */}
          {activeTab === "quick" && (
            <div className="space-y-4">
              {/* General Info Card */}
              <div className="bg-slate-50 p-4 rounded-xl space-y-3">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  General Info & Highlights
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs font-semibold text-slate-700">
                      Treatment / Procedure Name <span className="text-rose-500">*</span>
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
                    placeholder="India is about 87% cheaper on average..."
                    className="rounded-xl border-slate-200 text-xs"
                  />
                </div>
              </div>

              {/* Side-by-Side Quick Factors */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Country A */}
                <div className="border border-blue-200 bg-blue-50/40 p-4 rounded-xl space-y-3">
                  <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                    Country A (e.g. India)
                  </h4>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Country</Label>
                      <Input
                        value={c1Name}
                        onChange={(e) => setC1Name(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Code</Label>
                      <Input
                        value={c1Code}
                        onChange={(e) => setC1Code(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Price (USD)</Label>
                      <Input
                        value={c1RangeUSD}
                        onChange={(e) => setC1RangeUSD(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Price (BDT)</Label>
                      <Input
                        value={c1RangeBDT}
                        onChange={(e) => setC1RangeBDT(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Success Rate</Label>
                      <Input
                        value={c1SuccessRate}
                        onChange={(e) => setC1SuccessRate(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Accredited Hospitals</Label>
                      <Input
                        value={c1Hospitals}
                        onChange={(e) => setC1Hospitals(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Hospital Stay</Label>
                      <Input
                        value={c1HospitalStay}
                        onChange={(e) => setC1HospitalStay(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Fit To Fly</Label>
                      <Input
                        value={c1FitToFly}
                        onChange={(e) => setC1FitToFly(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Full Recovery</Label>
                      <Input
                        value={c1FullRecovery}
                        onChange={(e) => setC1FullRecovery(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Visa Processing</Label>
                      <Input
                        value={c1VisaProcessing}
                        onChange={(e) => setC1VisaProcessing(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[11px] font-semibold text-slate-700">Main Treatment Cities</Label>
                    <Input
                      value={c1Cities}
                      onChange={(e) => setC1Cities(e.target.value)}
                      placeholder="Delhi, Chennai, Mumbai"
                      className="rounded-xl border-slate-200 text-xs"
                    />
                  </div>
                </div>

                {/* Country B */}
                <div className="border border-purple-200 bg-purple-50/40 p-4 rounded-xl space-y-3">
                  <h4 className="text-xs font-bold text-purple-900 uppercase tracking-wider">
                    Country B (e.g. Singapore)
                  </h4>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Country</Label>
                      <Input
                        value={c2Name}
                        onChange={(e) => setC2Name(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Code</Label>
                      <Input
                        value={c2Code}
                        onChange={(e) => setC2Code(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Price (USD)</Label>
                      <Input
                        value={c2RangeUSD}
                        onChange={(e) => setC2RangeUSD(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Price (BDT)</Label>
                      <Input
                        value={c2RangeBDT}
                        onChange={(e) => setC2RangeBDT(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Success Rate</Label>
                      <Input
                        value={c2SuccessRate}
                        onChange={(e) => setC2SuccessRate(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Accredited Hospitals</Label>
                      <Input
                        value={c2Hospitals}
                        onChange={(e) => setC2Hospitals(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Hospital Stay</Label>
                      <Input
                        value={c2HospitalStay}
                        onChange={(e) => setC2HospitalStay(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Fit To Fly</Label>
                      <Input
                        value={c2FitToFly}
                        onChange={(e) => setC2FitToFly(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Full Recovery</Label>
                      <Input
                        value={c2FullRecovery}
                        onChange={(e) => setC2FullRecovery(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Visa Processing</Label>
                      <Input
                        value={c2VisaProcessing}
                        onChange={(e) => setC2VisaProcessing(e.target.value)}
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[11px] font-semibold text-slate-700">Main Treatment Cities</Label>
                    <Input
                      value={c2Cities}
                      onChange={(e) => setC2Cities(e.target.value)}
                      placeholder="Singapore"
                      className="rounded-xl border-slate-200 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Estimated Total Budget */}
          {activeTab === "budget" && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500">
                Configure side-by-side estimated costs including treatment package, hotel room, meals, and estimated total budget.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Country A Budget */}
                <div className="border border-blue-200 bg-blue-50/40 p-4 rounded-xl space-y-3">
                  <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                    {c1Name || "Country A"} Budget
                  </h4>
                  <div className="space-y-2.5">
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Treatment Package</Label>
                      <Input
                        value={c1BudgetTreatment}
                        onChange={(e) => setC1BudgetTreatment(e.target.value)}
                        placeholder="$5,000 – $7,000"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label className="text-[11px] font-semibold text-slate-700">Room & Meals</Label>
                        <Input
                          value={c1BudgetRoomMeals}
                          onChange={(e) => setC1BudgetRoomMeals(e.target.value)}
                          placeholder="$300 – $910"
                          className="rounded-xl border-slate-200 text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-[11px] font-semibold text-slate-700">Stay Duration</Label>
                        <Input
                          value={c1BudgetDuration}
                          onChange={(e) => setC1BudgetDuration(e.target.value)}
                          placeholder="5–7 days"
                          className="rounded-xl border-slate-200 text-xs"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Flights & Visa</Label>
                      <Input
                        value={c1BudgetFlights}
                        onChange={(e) => setC1BudgetFlights(e.target.value)}
                        placeholder="Not included"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label className="text-[11px] font-semibold text-slate-700">Estimated Total (USD)</Label>
                        <Input
                          value={c1BudgetTotalUSD}
                          onChange={(e) => setC1BudgetTotalUSD(e.target.value)}
                          placeholder="$5,300 – $7,910"
                          className="rounded-xl border-slate-200 text-xs font-semibold text-blue-700"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-[11px] font-semibold text-slate-700">Estimated Total (BDT)</Label>
                        <Input
                          value={c1BudgetTotalBDT}
                          onChange={(e) => setC1BudgetTotalBDT(e.target.value)}
                          placeholder="৳6.47 lakh – ৳9.65 lakh"
                          className="rounded-xl border-slate-200 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Country B Budget */}
                <div className="border border-purple-200 bg-purple-50/40 p-4 rounded-xl space-y-3">
                  <h4 className="text-xs font-bold text-purple-900 uppercase tracking-wider">
                    {c2Name || "Country B"} Budget
                  </h4>
                  <div className="space-y-2.5">
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Treatment Package</Label>
                      <Input
                        value={c2BudgetTreatment}
                        onChange={(e) => setC2BudgetTreatment(e.target.value)}
                        placeholder="$30,000 – $60,000"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label className="text-[11px] font-semibold text-slate-700">Room & Meals</Label>
                        <Input
                          value={c2BudgetRoomMeals}
                          onChange={(e) => setC2BudgetRoomMeals(e.target.value)}
                          placeholder="$1,400 – $3,640"
                          className="rounded-xl border-slate-200 text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-[11px] font-semibold text-slate-700">Stay Duration</Label>
                        <Input
                          value={c2BudgetDuration}
                          onChange={(e) => setC2BudgetDuration(e.target.value)}
                          placeholder="10–14 days"
                          className="rounded-xl border-slate-200 text-xs"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Flights & Visa</Label>
                      <Input
                        value={c2BudgetFlights}
                        onChange={(e) => setC2BudgetFlights(e.target.value)}
                        placeholder="Not included"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label className="text-[11px] font-semibold text-slate-700">Estimated Total (USD)</Label>
                        <Input
                          value={c2BudgetTotalUSD}
                          onChange={(e) => setC2BudgetTotalUSD(e.target.value)}
                          placeholder="$31,400 – $63,640"
                          className="rounded-xl border-slate-200 text-xs font-semibold text-purple-700"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-[11px] font-semibold text-slate-700">Estimated Total (BDT)</Label>
                        <Input
                          value={c2BudgetTotalBDT}
                          onChange={(e) => setC2BudgetTotalBDT(e.target.value)}
                          placeholder="৳38.3 lakh – ৳77.6 lakh"
                          className="rounded-xl border-slate-200 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Recovery Timeline */}
          {activeTab === "timeline" && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500">
                Define the estimated 4-stage patient recovery schedule for both countries.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Country A Timeline */}
                <div className="border border-blue-200 bg-blue-50/40 p-4 rounded-xl space-y-3">
                  <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                    {c1Name || "Country A"} Recovery Schedule
                  </h4>
                  <div className="space-y-2.5">
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">1. Hospital Stay</Label>
                      <Input
                        value={c1TimelineStay}
                        onChange={(e) => setC1TimelineStay(e.target.value)}
                        placeholder="2–5 days"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">2. Post-Discharge Stay (nearby hotel)</Label>
                      <Input
                        value={c1TimelinePostDischarge}
                        onChange={(e) => setC1TimelinePostDischarge(e.target.value)}
                        placeholder="7–10 days"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">3. Return Home (Fit to fly)</Label>
                      <Input
                        value={c1TimelineFlyHome}
                        onChange={(e) => setC1TimelineFlyHome(e.target.value)}
                        placeholder="5–7 days"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">4. Full Recovery</Label>
                      <Input
                        value={c1TimelineRecovery}
                        onChange={(e) => setC1TimelineRecovery(e.target.value)}
                        placeholder="6–8 weeks"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Country B Timeline */}
                <div className="border border-purple-200 bg-purple-50/40 p-4 rounded-xl space-y-3">
                  <h4 className="text-xs font-bold text-purple-900 uppercase tracking-wider">
                    {c2Name || "Country B"} Recovery Schedule
                  </h4>
                  <div className="space-y-2.5">
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">1. Hospital Stay</Label>
                      <Input
                        value={c2TimelineStay}
                        onChange={(e) => setC2TimelineStay(e.target.value)}
                        placeholder="5–7 days"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">2. Post-Discharge Stay (nearby hotel)</Label>
                      <Input
                        value={c2TimelinePostDischarge}
                        onChange={(e) => setC2TimelinePostDischarge(e.target.value)}
                        placeholder="7–10 days"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">3. Return Home (Fit to fly)</Label>
                      <Input
                        value={c2TimelineFlyHome}
                        onChange={(e) => setC2TimelineFlyHome(e.target.value)}
                        placeholder="10–14 days"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">4. Full Recovery</Label>
                      <Input
                        value={c2TimelineRecovery}
                        onChange={(e) => setC2TimelineRecovery(e.target.value)}
                        placeholder="6–8 weeks"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Visa, Travel & Stay */}
          {activeTab === "visa" && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500">
                Set travel requirements, visa details, flight times, airports, and accommodation expenses.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Country A Visa & Stay */}
                <div className="border border-blue-200 bg-blue-50/40 p-4 rounded-xl space-y-3">
                  <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                    Travelling to {c1Name || "Country A"}
                  </h4>
                  <div className="space-y-2.5">
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Visa Requirements</Label>
                      <Input
                        value={c1VisaType}
                        onChange={(e) => setC1VisaType(e.target.value)}
                        placeholder="Medical visa (MED)"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Visa Processing Time</Label>
                      <Input
                        value={c1VisaProcessing}
                        onChange={(e) => setC1VisaProcessing(e.target.value)}
                        placeholder="About 5–7 working days"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Flight Duration (from Asia)</Label>
                      <Input
                        value={c1FlightDuration}
                        onChange={(e) => setC1FlightDuration(e.target.value)}
                        placeholder="2–7 hours"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Airports</Label>
                      <Input
                        value={c1Airports}
                        onChange={(e) => setC1Airports(e.target.value)}
                        placeholder="Delhi, Mumbai, Chennai, Bangalore"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Hotel Costs (near hospital)</Label>
                      <Input
                        value={c1HotelCosts}
                        onChange={(e) => setC1HotelCosts(e.target.value)}
                        placeholder="20–50 USD/night, mid-range 50–100 USD/night"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Daily Living Costs</Label>
                      <Input
                        value={c1DailyLiving}
                        onChange={(e) => setC1DailyLiving(e.target.value)}
                        placeholder="20–40 USD/day"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Country B Visa & Stay */}
                <div className="border border-purple-200 bg-purple-50/40 p-4 rounded-xl space-y-3">
                  <h4 className="text-xs font-bold text-purple-900 uppercase tracking-wider">
                    Travelling to {c2Name || "Country B"}
                  </h4>
                  <div className="space-y-2.5">
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Visa Requirements</Label>
                      <Input
                        value={c2VisaType}
                        onChange={(e) => setC2VisaType(e.target.value)}
                        placeholder="Entry visa (medical treatment)"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Visa Processing Time</Label>
                      <Input
                        value={c2VisaProcessing}
                        onChange={(e) => setC2VisaProcessing(e.target.value)}
                        placeholder="About 5–15 working days"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Flight Duration (from Asia)</Label>
                      <Input
                        value={c2FlightDuration}
                        onChange={(e) => setC2FlightDuration(e.target.value)}
                        placeholder="2–7 hours"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Airports</Label>
                      <Input
                        value={c2Airports}
                        onChange={(e) => setC2Airports(e.target.value)}
                        placeholder="Singapore Changi Airport"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Hotel Costs (near hospital)</Label>
                      <Input
                        value={c2HotelCosts}
                        onChange={(e) => setC2HotelCosts(e.target.value)}
                        placeholder="70–120 USD/night, mid-range 120–220 USD/night"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold text-slate-700">Daily Living Costs</Label>
                      <Input
                        value={c2DailyLiving}
                        onChange={(e) => setC2DailyLiving(e.target.value)}
                        placeholder="35–70 USD/day"
                        className="rounded-xl border-slate-200 text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <span className="inline-block w-2 h-2 rounded-full bg-teal-500"></span>
              All 4 sections will be saved together
            </div>
            <div className="flex items-center gap-2">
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
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
