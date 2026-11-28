"use client";

import { useState, useEffect } from "react";
import {
  CheckCircle2,
  Ban,
  Loader2,
  Users,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ISubAgent } from "@/types/sub-agent.type";
import { useChangeStatusMutation } from "@/redux/features/auth/authApi";
import { ErrorToast } from "@/helpers/ValidationHelper";

interface ChangeSubAgentUserStatusModalProps {
  subAgent: ISubAgent;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function ChangeSubAgentUserStatusModal({
  subAgent,
  trigger,
  open: controlledOpen,
  onOpenChange: setControlledOpen,
}: ChangeSubAgentUserStatusModalProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = isControlled ? setControlledOpen! : setInternalOpen;

  const currentStatus = ((subAgent.userStatus || "active").toLowerCase() === "blocked"
    ? "blocked"
    : "active") as "active" | "blocked";

  const [selectedStatus, setSelectedStatus] = useState<"active" | "blocked">(currentStatus);
  const [changeStatus, { isLoading }] = useChangeStatusMutation();

  useEffect(() => {
    if (open) {
      setSelectedStatus(
        (subAgent.userStatus || "active").toLowerCase() === "blocked"
          ? "blocked"
          : "active"
      );
    }
  }, [open, subAgent]);

  const getInitials = (name?: string, fallbackInitials?: string) => {
    if (fallbackInitials) return fallbackInitials;
    if (!name) return "RP";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const displayName = subAgent.fullName || subAgent.name || "Referral Partner";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const userId = subAgent.userId || subAgent._id || subAgent.id;
    if (!userId) {
      ErrorToast("User ID not found for this partner");
      return;
    }

    try {
      await changeStatus({
        id: userId,
        data: {
          status: selectedStatus,
        },
      }).unwrap();
      setOpen(false);
    } catch {
      // Error is handled via onQueryStarted in authApi
    }
  };

  const statusOptions = [
    {
      value: "active" as const,
      title: "Active",
      desc: "Referral partner account is active and can login and manage cases.",
      icon: CheckCircle2,
      activeColor: "border-emerald-500 bg-emerald-50/70 text-emerald-900 ring-2 ring-emerald-500/20",
      iconColor: "text-emerald-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      value: "blocked" as const,
      title: "Blocked",
      desc: "Referral partner account access is restricted and prohibited from logging into the platform.",
      icon: Ban,
      activeColor: "border-rose-500 bg-rose-50/70 text-rose-900 ring-2 ring-rose-500/20",
      iconColor: "text-rose-600",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    },
  ];

  return (
    <>
      {trigger && (
        <span
          onClick={(e) => {
            e.stopPropagation();
            setOpen(true);
          }}
          className="inline-flex cursor-pointer"
        >
          {trigger}
        </span>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[480px] p-0 rounded-2xl gap-0 overflow-hidden bg-white border border-slate-100 shadow-2xl">
          {/* Header */}
          <DialogHeader className="p-6 pb-4 border-b border-slate-100 bg-gradient-to-r from-slate-50/70 to-blue-50/30">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white flex items-center justify-center shadow-sm shadow-blue-500/20">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold text-slate-900 tracking-tight">
                  Change Account Status
                </DialogTitle>
                <DialogDescription className="text-slate-500 text-xs sm:text-sm mt-0.5">
                  Update referral partner user status (Active or Blocked).
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col">
            <div className="p-6 space-y-5">
              {/* Partner Quick Profile */}
              <div className="bg-slate-50/80 border border-slate-100 rounded-xl p-3.5 flex items-center gap-3">
                <Avatar className="h-11 w-11 rounded-xl border border-slate-200 shrink-0">
                  {subAgent.profileImg ? (
                    <AvatarImage
                      src={subAgent.profileImg}
                      alt={displayName}
                      className="object-cover"
                    />
                  ) : null}
                  <AvatarFallback className="bg-blue-600 text-white font-bold text-sm">
                    {getInitials(displayName, subAgent.initials)}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-900 truncate">
                      {displayName}
                    </h4>
                    {subAgent.refCode && (
                      <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-1.5 py-0.2 rounded">
                        {subAgent.refCode}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 truncate">
                    {subAgent.email}
                  </p>
                </div>

                <Badge
                  variant="outline"
                  className={`text-xs font-semibold capitalize shrink-0 ${
                    currentStatus === "active"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-rose-50 text-rose-700 border-rose-200"
                  }`}
                >
                  {currentStatus}
                </Badge>
              </div>

              {/* Status Radio Card Options */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Select New Account Status
                </label>

                <div className="grid grid-cols-1 gap-2.5">
                  {statusOptions.map((opt) => {
                    const isSelected = selectedStatus === opt.value;
                    const Icon = opt.icon;

                    return (
                      <div
                        key={opt.value}
                        onClick={() => setSelectedStatus(opt.value)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                          isSelected
                            ? opt.activeColor
                            : "border-slate-200/80 bg-white hover:bg-slate-50/70 text-slate-700"
                        }`}
                      >
                        <div
                          className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected
                              ? "bg-white shadow-xs"
                              : "bg-slate-100"
                          }`}
                        >
                          <Icon className={`h-4 w-4 ${opt.iconColor}`} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold tracking-tight">
                              {opt.title}
                            </span>
                            {isSelected && (
                              <span className="h-2 w-2 rounded-full bg-current" />
                            )}
                          </div>
                          <p className="text-xs opacity-75 mt-0.5 leading-relaxed">
                            {opt.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer */}
            <DialogFooter className="m-0 p-4 border-t border-slate-100 bg-slate-50/60 flex flex-col sm:flex-row gap-2.5 sm:justify-between items-center w-full shrink-0">
              <Button
                type="button"
                variant="outline"
                disabled={isLoading}
                onClick={() => setOpen(false)}
                className="rounded-xl h-10 px-5 border-slate-200 hover:bg-white text-slate-700 w-full sm:w-auto font-medium cursor-pointer"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={isLoading || selectedStatus === currentStatus}
                className="rounded-xl h-10 px-6 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-500 hover:from-blue-700 hover:via-cyan-700 hover:to-teal-600 text-white font-semibold shadow-sm shadow-blue-500/20 cursor-pointer flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Updating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Update Status</span>
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
