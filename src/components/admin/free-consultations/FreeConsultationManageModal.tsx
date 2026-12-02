"use client";

import { useState } from "react";
import {
  Eye,
  User,
  Phone,
  Mail,
  Stethoscope,
  Globe,
  Clock,
  History,
  Send,
  Loader2,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  IFreeConsultationItem,
  TFreeConsultationStatus,
} from "@/types/freeConsultation.type";
import {
  FREE_CONSULTATION_BADGE_CONFIG,
  FREE_CONSULTATION_STATUS_OPTIONS,
} from "@/constants/freeConsultation.constant";
import { useAddFreeConsultationFollowUpMutation } from "@/redux/features/free-consultation/freeConsultationApi";
import { ErrorToast } from "@/helpers/ValidationHelper";

interface FreeConsultationManageModalProps {
  item: IFreeConsultationItem;
  trigger?: React.ReactElement;
}

export default function FreeConsultationManageModal({
  item,
  trigger,
}: FreeConsultationManageModalProps) {
  const [open, setOpen] = useState(false);
  const [nextStatus, setNextStatus] = useState<TFreeConsultationStatus>(
    item.status || "pending"
  );
  const [note, setNote] = useState("");
  const [addFollowUp, { isLoading }] = useAddFreeConsultationFollowUpMutation();

  const statusConfig = FREE_CONSULTATION_BADGE_CONFIG[item.status] || {
    label: item.status || "Pending",
    bg: "bg-slate-100",
    text: "text-slate-700",
    border: "border-slate-200",
    dot: "bg-slate-400",
  };

  const formatDate = (dateStr?: string | null) => {
    if (!dateStr) return "N/A";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(d);
    } catch {
      return dateStr;
    }
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen) {
      setNextStatus(item.status || "pending");
      setNote("");
    }
  };

  const handleSaveFollowUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim() && nextStatus === item.status) {
      ErrorToast("Please enter a follow-up note or change the status.");
      return;
    }

    try {
      await addFollowUp({
        id: item._id,
        status: nextStatus,
        note: note.trim() || undefined,
      }).unwrap();
      setNote("");
    } catch {
      // Error toast handled in RTK mutation
    }
  };

  const historyList = [...(item.followUpHistory || [])].reverse();

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          trigger || (
            <Button
              size="sm"
              variant="outline"
              className="h-8 px-2.5 border-slate-200 text-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 rounded-lg shadow-xs transition-colors cursor-pointer text-xs font-semibold gap-1.5"
              title="Manage Follow-Up"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Follow Up</span>
            </Button>
          )
        }
      />
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-6">
        <DialogHeader className="border-b border-slate-100 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pr-6">
            <div>
              <DialogTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <span>Free Consultation Inquiry</span>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                  {item.referenceCode}
                </span>
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500 mt-1">
                Submitted on {formatDate(item.createdAt)}
              </DialogDescription>
            </div>
            <Badge
              variant="outline"
              className={`${statusConfig.bg} ${statusConfig.text} ${statusConfig.border} px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot}`} />
              <span>{statusConfig.label}</span>
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6 pt-3">
          {/* Patient Inquiry Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50/80 rounded-xl p-4 border border-slate-100 text-xs">
            <div className="flex items-start gap-2.5">
              <User className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">
                  Patient Name
                </span>
                <span className="font-semibold text-slate-800 text-sm">
                  {item.fullName}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">
                  Phone / WhatsApp
                </span>
                <span className="font-semibold text-slate-800 text-sm">
                  {item.phone}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">
                  Email Address
                </span>
                <span className="font-medium text-slate-700 break-all">
                  {item.email}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Stethoscope className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">
                  Treatment Interest
                </span>
                <span className="font-semibold text-slate-800">
                  {item.treatmentInterest || "Not specified"}
                </span>
              </div>
            </div>

            {item.preferredCountry && (
              <div className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">
                    Preferred Country
                  </span>
                  <span className="font-medium text-slate-800">
                    {item.preferredCountry}
                  </span>
                </div>
              </div>
            )}

            {item.message && (
              <div className="sm:col-span-2 flex items-start gap-2.5 pt-2 border-t border-slate-200/70">
                <MessageSquare className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">
                    Patient Notes / Query
                  </span>
                  <p className="text-slate-700 leading-relaxed mt-0.5 whitespace-pre-line">
                    {item.message}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Add Follow-Up Update Form */}
          <form
            onSubmit={handleSaveFollowUp}
            className="bg-blue-50/40 rounded-xl p-4 border border-blue-100 space-y-3"
          >
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Update Status &amp; Add Follow-Up Note
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                  Follow-Up Status
                </label>
                <Select
                  value={nextStatus}
                  onValueChange={(val) =>
                    setNextStatus((val as TFreeConsultationStatus) || item.status)
                  }
                >
                  <SelectTrigger className="w-full h-10 bg-white border-slate-200 rounded-xl text-xs font-semibold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {FREE_CONSULTATION_STATUS_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                Follow-Up Note / Activity Summary
              </label>
              <Textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., Called patient on WhatsApp, shared Bangkok Hospital estimate and doctor options..."
                className="bg-white border-slate-200 rounded-xl text-xs sm:text-sm"
              />
            </div>

            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={isLoading}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold px-4 h-9 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5 mr-1.5" />
                    Save Follow-Up Update
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* Follow-Up Activity History Timeline */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <History className="w-4 h-4 text-blue-600" />
                <span>Follow-Up Activity History ({historyList.length})</span>
              </h4>
              {item.lastFollowedUpAt && (
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Last updated: {formatDate(item.lastFollowedUpAt)}
                </span>
              )}
            </div>

            {historyList.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-4 text-center border border-dashed border-slate-200 rounded-xl">
                No follow-up activities recorded yet.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {historyList.map((act, idx) => {
                  const actConfig = FREE_CONSULTATION_BADGE_CONFIG[act.status] || {
                    label: act.status,
                    bg: "bg-slate-100",
                    text: "text-slate-700",
                    border: "border-slate-200",
                    dot: "bg-slate-400",
                  };

                  return (
                    <div
                      key={act._id || idx}
                      className="p-3.5 rounded-xl bg-white border border-slate-200/80 space-y-1.5 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={`${actConfig.bg} ${actConfig.text} ${actConfig.border} text-[10px] font-semibold px-2 py-0.5 rounded-full`}
                          >
                            {actConfig.label}
                          </Badge>
                          <span className="font-semibold text-slate-700">
                            {act.updatedByName || "Coordinator"}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {formatDate(act.createdAt)}
                        </span>
                      </div>
                      <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                        {act.note}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
