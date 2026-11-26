"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Activity,
  AlertTriangle,
  Check,
  ChevronDown,
  Loader2,
  Lock,
} from "lucide-react";
import { IAgentPatient } from "@/types/agent-patient.type";
import { useUpdatePatientStatusByAdminMutation } from "@/redux/features/agent-patient/agentPatientApi";
import { ErrorToast } from "@/helpers/ValidationHelper";

interface ManagePatientStatusModalProps {
  patientCase: IAgentPatient;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const STATUS_OPTIONS = [
  { value: "submitted", label: "Submitted" },
  { value: "under_review", label: "Under Review" },
  { value: "confirmed", label: "Confirmed" },
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed (Finalized)" },
  { value: "cancelled", label: "Cancelled (Finalized)" },
];

export default function ManagePatientStatusModal({
  patientCase,
  trigger,
  open: controlledOpen,
  onOpenChange: setControlledOpen,
}: ManagePatientStatusModalProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = isControlled ? setControlledOpen! : setInternalOpen;

  const [confirmModal, setConfirmModal] = useState<{
    targetStatus: string;
  } | null>(null);

  const [updatePatientStatusByAdmin, { isLoading: isUpdatingStatus }] =
    useUpdatePatientStatusByAdminMutation();

  const currentStatus = (patientCase.status || "submitted").toLowerCase();
  const isFinalized =
    currentStatus === "completed" || currentStatus === "cancelled";

  const formatStepDate = (dateVal?: string | null) => {
    if (!dateVal) return null;
    try {
      const d = new Date(dateVal);
      if (isNaN(d.getTime())) return null;
      return d.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch {
      return null;
    }
  };

  const getProgressSteps = () => {
    const rawStatus = currentStatus;
    const isCancelled = rawStatus === "cancelled";

    const statusWeights: Record<string, number> = {
      submitted: 0,
      under_review: 1,
      confirmed: 2,
      ongoing: 3,
      completed: 4,
    };

    const currentWeight = statusWeights[rawStatus] ?? 0;

    let submittedDate: string | null = null;
    let underReviewDate: string | null = null;
    let confirmedDate: string | null = null;
    let ongoingDate: string | null = null;
    let completedDate: string | null = null;
    let cancelledDate: string | null = null;

    if (
      patientCase.timeline &&
      typeof patientCase.timeline === "object" &&
      !Array.isArray(patientCase.timeline)
    ) {
      submittedDate = formatStepDate(
        patientCase.timeline.submittedAt || patientCase.createdAt
      );
      underReviewDate = formatStepDate(patientCase.timeline.underReviewAt);
      confirmedDate = formatStepDate(patientCase.timeline.confirmedAt);
      ongoingDate = formatStepDate(patientCase.timeline.ongoingAt);
      completedDate = formatStepDate(patientCase.timeline.completedAt);
      cancelledDate = formatStepDate(patientCase.timeline.cancelledAt);
    } else if (Array.isArray(patientCase.timeline)) {
      for (const item of patientCase.timeline) {
        const title = (item.title || "").toLowerCase();
        if (title.includes("submit")) submittedDate = item.date;
        else if (title.includes("review")) underReviewDate = item.date;
        else if (title.includes("confirm")) confirmedDate = item.date;
        else if (title.includes("ongoing")) ongoingDate = item.date;
        else if (title.includes("complete")) completedDate = item.date;
        else if (title.includes("cancel")) cancelledDate = item.date;
      }
    }

    if (!submittedDate) {
      submittedDate = formatStepDate(patientCase.createdAt) || "Submitted";
    }

    const standardSteps = [
      {
        key: "submitted",
        label: "Submitted",
        date: submittedDate,
        status:
          currentWeight > 0 || rawStatus === "completed"
            ? "completed"
            : currentWeight === 0 && !isCancelled
            ? "current"
            : isCancelled
            ? "completed"
            : "pending",
      },
      {
        key: "under_review",
        label: "Under review",
        date:
          underReviewDate ||
          (currentWeight >= 1 ? submittedDate : "Pending review"),
        status:
          currentWeight > 1 || rawStatus === "completed"
            ? "completed"
            : currentWeight === 1 && !isCancelled
            ? "current"
            : "pending",
      },
      {
        key: "confirmed",
        label: "Confirmed",
        date:
          confirmedDate ||
          (currentWeight >= 2
            ? underReviewDate || submittedDate
            : "Pending confirmation"),
        status:
          currentWeight > 2 || rawStatus === "completed"
            ? "completed"
            : currentWeight === 2 && !isCancelled
            ? "current"
            : "pending",
      },
      {
        key: "ongoing",
        label: "Ongoing",
        date:
          ongoingDate ||
          (currentWeight >= 3
            ? confirmedDate || submittedDate
            : "Pending start"),
        status:
          currentWeight > 3 || rawStatus === "completed"
            ? "completed"
            : currentWeight === 3 && !isCancelled
            ? "current"
            : "pending",
      },
      {
        key: "completed",
        label: "Completed",
        date:
          completedDate ||
          (rawStatus === "completed"
            ? ongoingDate || "Completed"
            : "Pending completion"),
        status: rawStatus === "completed" ? "completed" : "pending",
      },
    ];

    if (isCancelled) {
      standardSteps.push({
        key: "cancelled",
        label: "Cancelled",
        date: cancelledDate || "Cancelled",
        status: "cancelled",
      });
    }

    return standardSteps;
  };

  const handleStatusSelectChange = (newStatus: string) => {
    if (!newStatus || newStatus === currentStatus) return;

    if (isFinalized) {
      ErrorToast(
        `This case is already ${currentStatus} and cannot be modified.`
      );
      return;
    }

    if (newStatus === "completed" || newStatus === "cancelled") {
      setConfirmModal({
        targetStatus: newStatus,
      });
      return;
    }

    executeStatusUpdate(newStatus);
  };

  const executeStatusUpdate = async (targetStatus: string) => {
    const patientId = patientCase._id || patientCase.id || patientCase.caseId;
    if (!patientId) {
      ErrorToast("Invalid patient case ID");
      return;
    }

    try {
      await updatePatientStatusByAdmin({
        patientId,
        status: targetStatus,
      }).unwrap();
      setConfirmModal(null);
      setOpen(false);
    } catch {
      // Toast message is handled by RTK query onQueryStarted
    }
  };

  const progressSteps = getProgressSteps();

  const getStatusBadgeStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case "submitted":
        return "bg-sky-50 text-sky-700 border-sky-200";
      case "under_review":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "confirmed":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "ongoing":
        return "bg-purple-50 text-purple-700 border-purple-200";
      case "completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "cancelled":
        return "bg-rose-50 text-rose-700 border-rose-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      setConfirmModal(null);
    }
    setOpen(isOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          trigger ? (
            (trigger as React.ReactElement)
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="h-8 px-2.5 text-xs font-semibold rounded-lg border-slate-200 text-slate-700 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
            >
              <Activity className="h-3.5 w-3.5 mr-1 text-blue-600" />
              Update Status
            </Button>
          )
        }
      />

      <DialogContent className="sm:max-w-[500px] p-0 rounded-2xl gap-0 overflow-hidden bg-white border border-slate-100 shadow-2xl">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-slate-100 bg-gradient-to-r from-slate-50/80 to-blue-50/30">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center shrink-0">
              <Activity className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <DialogTitle className="text-lg font-bold text-slate-900 tracking-tight">
                  Update Case Status
                </DialogTitle>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusBadgeStyle(
                    currentStatus
                  )}`}
                >
                  {currentStatus.replace("_", " ").toUpperCase()}
                </span>
              </div>
              <DialogDescription className="text-slate-500 text-xs mt-0.5 truncate">
                Case:{" "}
                <span className="font-mono font-semibold text-slate-800">
                  {patientCase.caseId}
                </span>{" "}
                &bull; {patientCase.fullName}
              </DialogDescription>
            </div>
          </div>
        </div>

        {/* View Switch: Confirmation Prompt vs Standard Stepper View */}
        {confirmModal ? (
          /* Confirmation View inside DialogContent (No stacking/portal bugs) */
          <div className="p-6 space-y-5 animate-in fade-in duration-150">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  confirmModal.targetStatus === "cancelled"
                    ? "bg-rose-100 text-rose-600"
                    : "bg-emerald-100 text-emerald-600"
                }`}
              >
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">
                  Confirm{" "}
                  {confirmModal.targetStatus === "completed"
                    ? "Case Completion"
                    : "Case Cancellation"}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  {patientCase.fullName} &bull;{" "}
                  <span className="font-mono font-semibold">
                    {patientCase.caseId}
                  </span>
                </p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 text-xs text-slate-600 border border-slate-200/80 leading-relaxed space-y-2">
              <p>
                Are you sure you want to change the status of this patient to{" "}
                <strong className="text-slate-900 uppercase font-bold">
                  {confirmModal.targetStatus}
                </strong>
                ?
              </p>
              <div className="text-amber-800 font-semibold flex items-center gap-1.5 pt-1">
                <Lock className="w-4 h-4 shrink-0 text-amber-600" />
                <span>
                  Once finalized, this case is locked and its status cannot be modified or reopened.
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
              <Button
                type="button"
                variant="outline"
                onClick={() => setConfirmModal(null)}
                disabled={isUpdatingStatus}
                className="rounded-xl border-slate-200 text-xs font-semibold px-4 py-2 cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={() => executeStatusUpdate(confirmModal.targetStatus)}
                disabled={isUpdatingStatus}
                className={`rounded-xl text-xs font-bold text-white px-4 py-2 flex items-center gap-1.5 cursor-pointer shadow-xs ${
                  confirmModal.targetStatus === "cancelled"
                    ? "bg-rose-600 hover:bg-rose-700"
                    : "bg-emerald-600 hover:bg-emerald-700"
                }`}
              >
                {isUpdatingStatus ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Updating...</span>
                  </>
                ) : (
                  <span>
                    Yes, mark as{" "}
                    {confirmModal.targetStatus === "completed"
                      ? "Completed"
                      : "Cancelled"}
                  </span>
                )}
              </Button>
            </div>
          </div>
        ) : (
          /* Standard Status & Progression View */
          <>
            <div className="p-6 space-y-6">
              {/* Finalized Warning Banner */}
              {isFinalized && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200/80 flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div className="text-xs text-amber-800">
                    <strong className="font-semibold block">Case Finalized & Locked</strong>
                    This case is already marked as{" "}
                    <strong className="uppercase">{currentStatus}</strong> and cannot be modified or reopened.
                  </div>
                </div>
              )}

              {/* Status Selector Section */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <span>Change Status:</span>
                    {isUpdatingStatus && (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
                    )}
                  </label>
                  {isFinalized && (
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Lock className="w-3 h-3 text-slate-400" />
                      Locked
                    </span>
                  )}
                </div>

                <div className="relative">
                  <select
                    value={currentStatus}
                    disabled={isFinalized || isUpdatingStatus}
                    onChange={(e) => handleStatusSelectChange(e.target.value)}
                    className={`w-full text-xs font-bold px-3 py-2.5 rounded-xl border transition-all appearance-none pr-8 cursor-pointer ${
                      isFinalized
                        ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-80"
                        : "bg-white text-slate-800 border-slate-300 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    }`}
                    title={
                      isFinalized
                        ? "This case is finalized and locked"
                        : "Select status to update"
                    }
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {!isFinalized && (
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  )}
                </div>
              </div>

              {/* Progress Stepper Timeline */}
              <div className="pt-2 border-t border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block mb-4">
                  CASE PROGRESSION
                </span>

                <div className="relative pl-7 space-y-4">
                  {progressSteps.map((step, idx) => {
                    const isCompleted = step.status === "completed";
                    const isCurrent = step.status === "current";
                    const isCancelledStep = step.status === "cancelled";
                    const isLast = idx === progressSteps.length - 1;

                    return (
                      <div
                        key={step.key}
                        className="relative flex items-start justify-between"
                      >
                        {/* Connecting Line */}
                        {!isLast && (
                          <div
                            className={`absolute left-[-17px] top-[14px] w-[2px] h-[calc(100%+10px)] ${
                              isCompleted ? "bg-[#059669]" : "bg-slate-200"
                            }`}
                          />
                        )}

                        {/* Icon / Indicator Circle */}
                        <div className="absolute left-[-24px] top-[2px] flex items-center justify-center">
                          {isCompleted ? (
                            <div className="w-4 h-4 rounded-full bg-[#059669] text-white flex items-center justify-center shadow-xs">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </div>
                          ) : isCurrent ? (
                            <div className="w-4 h-4 rounded-full border-2 border-[#0062c4] bg-white flex items-center justify-center">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#0062c4]" />
                            </div>
                          ) : isCancelledStep ? (
                            <div className="w-4 h-4 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px] font-bold">
                              ✕
                            </div>
                          ) : (
                            <div className="w-4 h-4 rounded-full border-2 border-slate-300 bg-white" />
                          )}
                        </div>

                        {/* Labels & Dates */}
                        <div>
                          <div
                            className={`text-xs font-bold leading-tight ${
                              isCompleted || isCurrent
                                ? "text-slate-900"
                                : isCancelledStep
                                ? "text-rose-600"
                                : "text-slate-400"
                            }`}
                          >
                            {step.label}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {step.date}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="rounded-xl border-slate-200 text-xs font-medium cursor-pointer"
              >
                Close
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
