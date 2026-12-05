"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateHotelMutation } from "@/redux/features/hotel/hotelApi";
import { ErrorToast } from "@/helpers/ValidationHelper";

const ALL_AMENITIES = [
  { id: "wifi", label: "Free WiFi" },
  { id: "restaurant", label: "Restaurant" },
  { id: "shuttle", label: "Hospital Shuttle" },
  { id: "medical", label: "Doctor / Medical Support" },
  { id: "wheelchair", label: "Wheelchair Accessible" },
  { id: "ac", label: "Air Conditioning" },
  { id: "roomService", label: "Room Service" },
  { id: "tv", label: "Smart TV" },
];

interface AddHotelModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  showTrigger?: boolean;
}

const AddHotelModal = ({
  open: controlledOpen,
  onOpenChange,
  showTrigger = true,
}: AddHotelModalProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const handleOpenChange = (nextOpen: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };
  const [createHotel, { isLoading }] = useCreateHotelMutation();

  const [formData, setFormData] = useState({
    name: "",
    type: "Premium",
    country: "India",
    city: "",
    nearbyHospital: "",
    distance: "1.0 km",
    price: "",
    currency: "₹",
    rating: "4.8",
    status: "Published",
    description: "",
    fullAbout: "",
    locationNote: "",
    address: "",
    phone: "",
    email: "",
    checkIn: "12:00 PM",
    checkOut: "11:00 AM",
    image: "/hotels/grand-comfort-inn.jpg",
  });

  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([
    "wifi",
    "restaurant",
    "ac",
  ]);

  const handleChange = <K extends keyof typeof formData>(
    field: K,
    value: (typeof formData)[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleAmenity = (amenityId: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenityId)
        ? prev.filter((a) => a !== amenityId)
        : [...prev, amenityId]
    );
  };

  const handleSubmit = async (submitStatus?: string) => {
    if (!formData.name.trim()) {
      ErrorToast("Hotel name is required");
      return;
    }
    if (!formData.city.trim()) {
      ErrorToast("City is required");
      return;
    }
    if (!formData.nearbyHospital.trim()) {
      ErrorToast("Nearby hospital is required");
      return;
    }
    if (!formData.price) {
      ErrorToast("Price is required");
      return;
    }
    if (!formData.description.trim()) {
      ErrorToast("Description is required");
      return;
    }
    if (!formData.address.trim()) {
      ErrorToast("Address is required");
      return;
    }

    const payload = {
      ...formData,
      price: Number(formData.price),
      rating: Number(formData.rating) || 4.8,
      status: submitStatus || formData.status,
      amenities: selectedAmenities,
      amenityNames: selectedAmenities.map(
        (id) => ALL_AMENITIES.find((a) => a.id === id)?.label || id
      ),
      featured: true,
      bestValue: false,
      hospitalTransferAvailable: true,
      rooms: [
        {
          name: "Standard Deluxe",
          price: Number(formData.price),
          capacity: "2 Guests",
          bedType: "1 King Bed",
          features: ["Free WiFi", "AC", "Attached Bath"],
        },
      ],
    };

    try {
      const res = await createHotel(payload).unwrap();
      if (res.success) {
        handleOpenChange(false);
        setFormData({
          name: "",
          type: "Premium",
          country: "India",
          city: "",
          nearbyHospital: "",
          distance: "1.0 km",
          price: "",
          currency: "₹",
          rating: "4.8",
          status: "Published",
          description: "",
          fullAbout: "",
          locationNote: "",
          address: "",
          phone: "",
          email: "",
          checkIn: "12:00 PM",
          checkOut: "11:00 AM",
          image: "/hotels/grand-comfort-inn.jpg",
        });
        setSelectedAmenities(["wifi", "restaurant", "ac"]);
      }
    } catch {}
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {showTrigger && (
        <DialogTrigger render={<Button className="w-full sm:w-auto h-11 px-6 rounded-xl bg-[#00A3C4] hover:bg-[#008ba8] text-white font-semibold shadow-md gap-2" />}>
          <Plus className="h-4 w-4" />
          Add Hotel
        </DialogTrigger>
      )}
      <DialogContent className="w-[95vw] max-w-4xl xl:max-w-5xl p-0 overflow-hidden border-0 bg-white rounded-2xl shadow-xl flex flex-col max-h-[90vh]">
        <DialogHeader className="px-6 py-4 border-b border-slate-100 shrink-0">
          <DialogTitle className="text-lg font-bold text-slate-900">
            Add Hotel
          </DialogTitle>
          <p className="text-sm text-slate-500">
            Add hotel details for the patient app hotel list and hotel details page.
          </p>
        </DialogHeader>

        <div className="p-4 md:p-6 overflow-y-auto flex-1 space-y-6 md:space-y-8">
          {/* Basic Hotel Info */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
              Basic Hotel Info
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Hotel Name <span className="text-rose-500">*</span>
                </label>
                <Input
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="e.g. Pan Pacific Sonargaon"
                  className="h-11 bg-slate-50 border-slate-200"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Hotel Type</label>
                <Select
                  value={formData.type}
                  onValueChange={(val) => val && handleChange("type", val)}
                >
                  <SelectTrigger className="h-11 bg-slate-50 border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Luxury">Luxury</SelectItem>
                    <SelectItem value="Premium">Premium</SelectItem>
                    <SelectItem value="Mid Range">Mid Range</SelectItem>
                    <SelectItem value="Budget">Budget</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Country <span className="text-rose-500">*</span>
                </label>
                <Select
                  value={formData.country}
                  onValueChange={(val) => val && handleChange("country", val)}
                >
                  <SelectTrigger className="h-11 bg-slate-50 border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="India">India</SelectItem>
                    <SelectItem value="Bangladesh">Bangladesh</SelectItem>
                    <SelectItem value="Thailand">Thailand</SelectItem>
                    <SelectItem value="Singapore">Singapore</SelectItem>
                    <SelectItem value="Malaysia">Malaysia</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  City <span className="text-rose-500">*</span>
                </label>
                <Input
                  value={formData.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                  placeholder="e.g. New Delhi / Dhaka"
                  className="h-11 bg-slate-50 border-slate-200"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Nearby Hospital <span className="text-rose-500">*</span>
                </label>
                <Input
                  value={formData.nearbyHospital}
                  onChange={(e) => handleChange("nearbyHospital", e.target.value)}
                  placeholder="e.g. Apollo Hospitals"
                  className="h-11 bg-slate-50 border-slate-200"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Distance from Hospital <span className="text-rose-500">*</span>
                </label>
                <Input
                  value={formData.distance}
                  onChange={(e) => handleChange("distance", e.target.value)}
                  placeholder="e.g. 800m or 1.2 km"
                  className="h-11 bg-slate-50 border-slate-200"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Price Per Night <span className="text-rose-500">*</span>
                </label>
                <div className="flex gap-2">
                  <Select
                    value={formData.currency}
                    onValueChange={(val) => val && handleChange("currency", val)}
                  >
                    <SelectTrigger className="w-20 h-11 bg-slate-50 border-slate-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="₹">₹</SelectItem>
                      <SelectItem value="৳">৳</SelectItem>
                      <SelectItem value="$">$</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    type="number"
                    value={formData.price}
                    onChange={(e) => handleChange("price", e.target.value)}
                    placeholder="e.g. 4500"
                    className="h-11 bg-slate-50 border-slate-200 flex-1"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Rating</label>
                <Input
                  value={formData.rating}
                  onChange={(e) => handleChange("rating", e.target.value)}
                  placeholder="e.g. 4.8"
                  className="h-11 bg-slate-50 border-slate-200"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Status</label>
                <Select
                  value={formData.status}
                  onValueChange={(val) => val && handleChange("status", val)}
                >
                  <SelectTrigger className="h-11 bg-slate-50 border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Published">Published</SelectItem>
                    <SelectItem value="Draft">Draft</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Image URL</label>
                <Input
                  value={formData.image}
                  onChange={(e) => handleChange("image", e.target.value)}
                  placeholder="/hotels/grand-comfort-inn.jpg"
                  className="h-11 bg-slate-50 border-slate-200"
                />
              </div>
            </div>
          </div>

          {/* Amenities Selection */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
              Amenities & Services
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {ALL_AMENITIES.map((amenity) => {
                const isSelected = selectedAmenities.includes(amenity.id);
                return (
                  <button
                    type="button"
                    key={amenity.id}
                    onClick={() => toggleAmenity(amenity.id)}
                    className={`p-3 rounded-xl text-left border text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-[#00A3C4]/10 border-[#00A3C4] text-[#00A3C4]"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {amenity.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Patient App Display Info */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
              Display & Contact Details
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Short Description <span className="text-rose-500">*</span>
                </label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Brief description for patients..."
                  className="min-h-[70px] bg-slate-50 border-slate-200 resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Full About Hotel</label>
                <Textarea
                  value={formData.fullAbout}
                  onChange={(e) => handleChange("fullAbout", e.target.value)}
                  placeholder="Detailed hotel information..."
                  className="min-h-[90px] bg-slate-50 border-slate-200 resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Full Address <span className="text-rose-500">*</span>
                </label>
                <Input
                  value={formData.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  placeholder="e.g. Plot 14, Mathura Road, Opp. Apollo Hospitals Gate 2"
                  className="h-11 bg-slate-50 border-slate-200"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Contact Phone</label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="+91 11 4982 3000"
                    className="h-11 bg-slate-50 border-slate-200"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Contact Email</label>
                  <Input
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="reservations@hotel.com"
                    className="h-11 bg-slate-50 border-slate-200"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0">
          <Button
            variant="outline"
            className="border-slate-200 text-slate-700 hover:bg-slate-100 h-10 px-6 rounded-xl font-medium"
            onClick={() => handleOpenChange(false)}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            variant="outline"
            className="border-slate-200 text-slate-700 hover:bg-slate-100 h-10 px-6 rounded-xl font-medium"
            onClick={() => handleSubmit("Draft")}
            disabled={isLoading}
          >
            Save Draft
          </Button>
          <Button
            className="h-10 px-6 rounded-xl bg-[#00A3C4] hover:bg-[#008ba8] text-white font-semibold shadow-sm flex items-center gap-2"
            onClick={() => handleSubmit("Published")}
            disabled={isLoading}
          >
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            Save & Publish
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddHotelModal;
