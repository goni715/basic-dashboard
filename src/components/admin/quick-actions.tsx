"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import AddHotelModal from "@/components/modal/hotel/AddHotelModal";
import AddHealthTipModal from "@/components/modal/health-tip/AddHealthTipModal";
import AddTutorialModal from "@/components/modal/tutorial/AddTutorialModal";

type QuickActionModal = "hotel" | "healthTip" | "tutorial";

const buttons: {
  label: string;
  bg: string;
  modal?: QuickActionModal;
}[] = [
  { label: "Add Medicine", bg: "bg-blue-500 hover:bg-blue-600" },
  { label: "Add Hotel", bg: "bg-teal-500 hover:bg-teal-600", modal: "hotel" },
  {
    label: "Add Health Tip",
    bg: "bg-emerald-500 hover:bg-emerald-600",
    modal: "healthTip",
  },
  {
    label: "Add Tutorial",
    bg: "bg-purple-500 hover:bg-purple-600",
    modal: "tutorial",
  },
];

export default function QuickActions() {
  const [activeModal, setActiveModal] = useState<QuickActionModal | null>(null);

  return (
    <>
      <Card className="rounded-2xl border-none shadow-sm mt-6">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-bold text-slate-900">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          {buttons.map((btn) => {
            const modal = btn.modal;
            return (
              <Button
                key={btn.label}
                type="button"
                onClick={modal ? () => setActiveModal(modal) : undefined}
                className={`rounded-xl text-white shadow-sm gap-2 px-5 py-5 ${btn.bg}`}
              >
                <PlusCircle className="h-4 w-4" />
                {btn.label}
              </Button>
            );
          })}
        </CardContent>
      </Card>

      {activeModal === "hotel" && (
        <AddHotelModal
          open
          showTrigger={false}
          onOpenChange={(open) => setActiveModal(open ? "hotel" : null)}
        />
      )}
      {activeModal === "healthTip" && (
        <AddHealthTipModal
          open
          showTrigger={false}
          onOpenChange={(open) => setActiveModal(open ? "healthTip" : null)}
        />
      )}
      {activeModal === "tutorial" && (
        <AddTutorialModal
          open
          showTrigger={false}
          onOpenChange={(open) => setActiveModal(open ? "tutorial" : null)}
        />
      )}
    </>
  );
}
