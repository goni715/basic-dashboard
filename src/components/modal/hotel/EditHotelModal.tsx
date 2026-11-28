"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Edit, Loader2 } from "lucide-react";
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
import { IAdminHotel } from "@/types/admin-hotel.type";
import { useUpdateHotelMutation } from "@/redux/features/hotel/hotelApi";
import { ErrorToast } from "@/helpers/ValidationHelper";

interface EditHotelModalProps {
  hotel: IAdminHotel;
}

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

const EditHotelModal = ({ hotel }: EditHotelModalProps) => {
  const [open, setOpen] = useState(false);
  const [updateHotel, { isLoading }] = useUpdateHotelMutation();

  const [formData, setFormData] = useState({
    name: hotel.name || "",
    type: hotel.type || "Premium",
    country: hotel.country || "India",
    city: hotel.city || "",
    nearbyHospital: hotel.nearbyHospital || "",
    distance: hotel.distance || "1.0 km",
    price: String(hotel.price || "").replace(/[^\d.]/g, ""),
    currency: hotel.currency || "₹",
    rating: String(hotel.rating || 4.8),
    status: hotel.status || "Published",
    description: hotel.description || `${hotel.name} is a ${hotel.type || "Premium"} hotel located in ${hotel.city}.`,
    fullAbout: hotel.fullAbout || "",
    locationNote: hotel.locationNote || "",
    address: hotel.address || `${hotel.city}, ${hotel.country}`,
    phone: hotel.phone || "",
    email: hotel.email || "",
    checkIn: hotel.checkIn || "12:00 PM",
    checkOut: hotel.checkOut || "11:00 AM",
    image: hotel.image || "/hotels/grand-comfort-inn.jpg",
  });

  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(
    hotel.amenities && hotel.amenities.length > 0
      ? hotel.amenities.map((a) => a.toLowerCase().replace(/\s+/g, ""))
      : ["wifi", "restaurant", "ac"]
  );

  useEffect(() => {
    if (open) {
      setFormData({
        name: hotel.name || "",
        type: hotel.type || "Premium",
        country: hotel.country || "India",
        city: hotel.city || "",
        nearbyHospital: hotel.nearbyHospital || "",
        distance: hotel.distance || "1.0 km",
        price: String(hotel.price || "").replace(/[^\d.]/g, ""),
        currency: hotel.currency || "₹",
        rating: String(hotel.rating || 4.8),
        status: hotel.status || "Published",
        description: hotel.description || `${hotel.name} is a ${hotel.type || "Premium"} hotel located in ${hotel.city}.`,
        fullAbout: hotel.fullAbout || "",
        locationNote: hotel.locationNote || "",
        address: hotel.address || `${hotel.city}, ${hotel.country}`,
        phone: hotel.phone || "",
        email: hotel.email || "",
        checkIn: hotel.checkIn || "12:00 PM",
        checkOut: hotel.checkOut || "11:00 AM",
        image: hotel.image || "/hotels/grand-comfort-inn.jpg",
      });
      setSelectedAmenities(
        hotel.amenities && hotel.amenities.length > 0
          ? hotel.amenities.map((a) => {
              const lower = a.toLowerCase();
              if (lower.includes("wifi")) return "wifi";
              if (lower.includes("restaurant") || lower.includes("dining")) return "restaurant";
              if (lower.includes("shuttle") || lower.includes("transfer")) return "shuttle";
              if (lower.includes("medical") || lower.includes("doctor")) return "medical";
              if (lower.includes("wheelchair")) return "wheelchair";
              if (lower.includes("ac") || lower.includes("air")) return "ac";
              if (lower.includes("room") || lower.includes("service")) return "roomService";
              if (lower.includes("tv")) return "tv";
              return lower;
            })
          : ["wifi", "restaurant", "ac"]
      );
    }
  }, [open, hotel]);

  const handleChange = (field: string, value: any) => {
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

    const payload = {
      ...formData,
      price: Number(formData.price),
      rating: Number(formData.rating) || 4.8,
      status: submitStatus || formData.status,
      amenities: selectedAmenities,
      amenityNames: selectedAmenities.map(
        (id) => ALL_AMENITIES.find((a) => a.id === id)?.label || id
      ),
    };

    const targetId = hotel._id || hotel.id;

    try {
      const res = await updateHotel({ id: targetId, data: payload }).unwrap();
      if (res.success) {
        setOpen(false);
      }
    } catch {}
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="icon" variant="ghost" className="h-8 w-8 text-amber-600 hover:text-amber-700 hover:bg-amber-50 rounded-lg" />}>
        <Edit className="h-4 w-4" />
      </DialogTrigger>
      <DialogContent className="w-[95vw] max-w-4xl xl:max-w-5xl p-0 overflow-hidden border-0 bg-white rounded-2xl shadow-xl flex flex-col max-h-[90vh]">
        <DialogHeader className="px-6 py-4 border-b border-slate-100 shrink-0">
          <DialogTitle className="text-lg font-bold text-slate-900">
            Edit Hotel: {hotel.name}
          </DialogTitle>
          <p className="text-sm text-slate-500">
            Update hotel details for the patient app hotel list and hotel details page.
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
                  className="h-11 bg-slate-50 border-slate-200"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Hotel Type</label>
                <Select
                  value={formData.type}
                  onValueChange={(val) => handleChange("type", val)}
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
                <label className="text-xs font-bold text-slate-700">Country</label>
                <Select
                  value={formData.country}
                  onValueChange={(val) => handleChange("country", val)}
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
                    onValueChange={(val) => handleChange("currency", val)}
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
                    className="h-11 bg-slate-50 border-slate-200 flex-1"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Rating</label>
                <Input
                  value={formData.rating}
                  onChange={(e) => handleChange("rating", e.target.value)}
                  className="h-11 bg-slate-50 border-slate-200"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Status</label>
                <Select
                  value={formData.status}
                  onValueChange={(val) => handleChange("status", val)}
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
                  className="min-h-[70px] bg-slate-50 border-slate-200 resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Full About Hotel</label>
                <Textarea
                  value={formData.fullAbout}
                  onChange={(e) => handleChange("fullAbout", e.target.value)}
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
                  className="h-11 bg-slate-50 border-slate-200"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Contact Phone</label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="h-11 bg-slate-50 border-slate-200"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Contact Email</label>
                  <Input
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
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
            onClick={() => setOpen(false)}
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
            Set as Draft
          </Button>
          <Button
            className="h-10 px-6 rounded-xl bg-[#00A3C4] hover:bg-[#008ba8] text-white font-semibold shadow-sm flex items-center gap-2"
            onClick={() => handleSubmit("Published")}
            disabled={isLoading}
          >
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditHotelModal;
