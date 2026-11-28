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
import { Loader2, Save, Building2 } from "lucide-react";
import { ErrorToast } from "@/helpers/ValidationHelper";
import { useUpdateLaboratoryMutation } from "@/redux/features/laboratory/laboratoryApi";
import { ILaboratoryItem } from "@/types/laboratory.type";

interface EditLaboratoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  laboratory: ILaboratoryItem | null;
}

export default function EditLaboratoryModal({
  isOpen,
  onClose,
  laboratory,
}: EditLaboratoryModalProps) {
  const [name, setName] = useState("");
  const [city, setCity] = useState("Dhaka");
  const [area, setArea] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [rating, setRating] = useState<number>(4.8);
  const [status, setStatus] = useState<"active" | "inactive">("active");
  const [description, setDescription] = useState("");
  const [logo, setLogo] = useState("");

  const [updateLaboratory, { isLoading }] = useUpdateLaboratoryMutation();

  useEffect(() => {
    if (laboratory) {
      setName(laboratory.name || "");
      setCity(laboratory.city || "Dhaka");
      setArea(laboratory.area || "");
      setAddress(laboratory.address || "");
      setPhone(laboratory.phone || "");
      setRating(laboratory.rating ?? 4.8);
      setStatus(laboratory.status || "active");
      setDescription(laboratory.description || "");
      setLogo(laboratory.logo || "");
    }
  }, [laboratory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!laboratory?._id) return;

    if (!name.trim()) {
      ErrorToast("Please enter a laboratory name");
      return;
    }
    if (!city.trim()) {
      ErrorToast("Please enter city");
      return;
    }
    if (!area.trim()) {
      ErrorToast("Please enter area");
      return;
    }
    if (!address.trim()) {
      ErrorToast("Please enter address");
      return;
    }

    try {
      const res = await updateLaboratory({
        id: laboratory._id,
        data: {
          name: name.trim(),
          city: city.trim(),
          area: area.trim(),
          address: address.trim(),
          phone: phone.trim(),
          rating: Number(rating) || 4.8,
          status,
          description: description.trim(),
          logo: logo.trim(),
        },
      }).unwrap();

      if (res?.success) {
        onClose();
      }
    } catch {
      // Handled by onQueryStarted in RTK Query
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg bg-white p-6 rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-1 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2 text-teal-600">
            <Building2 className="w-5 h-5" />
            <DialogTitle className="text-xl font-bold text-slate-800">
              Edit Laboratory Partner
            </DialogTitle>
          </div>
          <p className="text-xs text-slate-500">
            Update laboratory details, contact, and operational status.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-slate-700">
              Laboratory Name <span className="text-rose-500">*</span>
            </Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Popular Diagnostic Centre"
              required
              className="rounded-xl border-slate-200"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                City <span className="text-rose-500">*</span>
              </Label>
              <Input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Dhaka"
                required
                className="rounded-xl border-slate-200"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                Area <span className="text-rose-500">*</span>
              </Label>
              <Input
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Dhanmondi"
                required
                className="rounded-xl border-slate-200"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-slate-700">
              Full Address <span className="text-rose-500">*</span>
            </Label>
            <Input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. House 16, Road 2, Dhanmondi, Dhaka"
              required
              className="rounded-xl border-slate-200"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                Contact Phone
              </Label>
              <Input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +880 9613 787801"
                className="rounded-xl border-slate-200"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">
                Rating (1 - 5)
              </Label>
              <Input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="rounded-xl border-slate-200"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-slate-700">
              Logo / Image URL
            </Label>
            <Input
              value={logo}
              onChange={(e) => setLogo(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="rounded-xl border-slate-200"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-slate-700">
              Status
            </Label>
            <Select
              value={status}
              onValueChange={(val) => {
                if (val === "active" || val === "inactive") setStatus(val);
              }}
            >
              <SelectTrigger className="w-full rounded-xl border-slate-200">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-slate-700">
              Description (Optional)
            </Label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description of the lab..."
              className="rounded-xl border-slate-200"
            />
          </div>

          <DialogFooter className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
              className="rounded-xl border-slate-200 hover:bg-slate-50 cursor-pointer"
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
