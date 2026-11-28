"use client";

import { useState } from "react";
import { Building2, Eye, Trash2, Star, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import EditHotelModal from "@/components/modal/hotel/EditHotelModal";
import { IAdminHotel } from "@/types/admin-hotel.type";
import {
  useChangeHotelStatusMutation,
  useDeleteHotelMutation,
} from "@/redux/features/hotel/hotelApi";

interface AdminHotelTableProps {
  hotels: IAdminHotel[];
  isLoading?: boolean;
}

export default function AdminHotelTable({ hotels, isLoading = false }: AdminHotelTableProps) {
  const [changeStatus, { isLoading: isStatusChanging }] = useChangeHotelStatusMutation();
  const [deleteHotel, { isLoading: isDeleting }] = useDeleteHotelMutation();

  const [hotelToDelete, setHotelToDelete] = useState<IAdminHotel | null>(null);

  const handleToggleStatus = async (hotel: IAdminHotel) => {
    const id = hotel._id || hotel.id;
    const isPublished = hotel.status?.toLowerCase() === "published";
    const nextStatus = isPublished ? "Draft" : "Published";
    try {
      await changeStatus({ id, status: nextStatus }).unwrap();
    } catch {}
  };

  const handleConfirmDelete = async () => {
    if (!hotelToDelete) return;
    const id = hotelToDelete._id || hotelToDelete.id;
    try {
      await deleteHotel(id).unwrap();
      setHotelToDelete(null);
    } catch {}
  };

  const formatPrice = (hotel: IAdminHotel) => {
    if (typeof hotel.price === "number") {
      return `${hotel.currency || "₹"}${hotel.price.toLocaleString()}`;
    }
    if (typeof hotel.price === "string") {
      if (hotel.price.startsWith("₹") || hotel.price.startsWith("৳") || hotel.price.startsWith("$")) {
        return hotel.price;
      }
      return `${hotel.currency || "₹"}${hotel.price}`;
    }
    return `${hotel.currency || "₹"}0`;
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Hotel List</h2>
          <p className="text-sm text-slate-500">
            These hotels appear in the user app hotel list and hotel details page.
          </p>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="border-slate-100 hover:bg-transparent">
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap py-3 px-6 text-[10px] uppercase tracking-widest">
                  Hotel
                </TableHead>
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                  City / Country
                </TableHead>
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                  Nearby Hospital
                </TableHead>
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                  Distance
                </TableHead>
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                  Price / Night
                </TableHead>
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                  Rating
                </TableHead>
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                  Amenities
                </TableHead>
                <TableHead className="font-semibold text-slate-500 whitespace-nowrap text-[10px] uppercase tracking-widest">
                  Status
                </TableHead>
                <TableHead className="font-semibold text-slate-500 text-right whitespace-nowrap px-6 text-[10px] uppercase tracking-widest">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-12 text-slate-400">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-[#00A3C4]" />
                    Loading hotels...
                  </TableCell>
                </TableRow>
              ) : hotels.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-12 text-slate-400">
                    No hotels found matching criteria.
                  </TableCell>
                </TableRow>
              ) : (
                hotels.map((hotel) => {
                  const hotelKey = hotel._id || hotel.id;
                  const isPublished = hotel.status?.toLowerCase() === "published";
                  const displayAmenities =
                    hotel.amenityNames && hotel.amenityNames.length > 0
                      ? hotel.amenityNames
                      : hotel.amenities || [];

                  return (
                    <TableRow key={hotelKey} className="border-slate-100 hover:bg-slate-50/50">
                      <TableCell className="py-4 px-6">
                        <div className="flex items-start gap-3">
                          <div className="h-8 w-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0 mt-1">
                            <Building2 className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 text-sm max-w-[150px] leading-tight block">
                              {hotel.name}
                            </span>
                            <span className="text-[10px] text-slate-400 font-medium block mt-1">
                              {hotel.type || "Premium"}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-slate-500 text-sm">
                        <div className="font-medium text-slate-900">{hotel.city},</div>
                        <div>{hotel.country}</div>
                      </TableCell>
                      <TableCell className="text-slate-500 text-sm">
                        <div className="max-w-[120px] leading-tight">{hotel.nearbyHospital}</div>
                      </TableCell>
                      <TableCell className="text-slate-500 text-sm font-medium">
                        {hotel.distance}
                      </TableCell>
                      <TableCell className="text-slate-900 font-bold text-sm">
                        {formatPrice(hotel)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span className="font-bold text-slate-900 text-sm">{hotel.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1 max-w-[120px]">
                          {displayAmenities.slice(0, 3).map((amenity, i) => (
                            <Badge
                              key={i}
                              variant="secondary"
                              className="bg-slate-100 text-slate-600 font-medium shadow-none w-fit text-[10px] whitespace-nowrap capitalize"
                            >
                              {amenity}
                            </Badge>
                          ))}
                          {displayAmenities.length > 3 && (
                            <span className="text-[10px] text-slate-400 font-medium">
                              +{displayAmenities.length - 3} more
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            isPublished
                              ? "bg-emerald-50 text-emerald-600 border-emerald-200 shadow-none px-3 rounded-full font-semibold"
                              : "bg-amber-50 text-amber-600 border-amber-200 shadow-none px-3 rounded-full font-semibold"
                          }
                        >
                          {hotel.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right px-6">
                        <div className="flex items-center justify-end gap-1">
                          <a
                            href={`http://localhost:3000/hotels/${hotel.slug || hotelKey}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg"
                              title="View on Website"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </a>
                          <EditHotelModal hotel={hotel} />
                          <Button
                            variant="ghost"
                            onClick={() => handleToggleStatus(hotel)}
                            disabled={isStatusChanging}
                            className={
                              isPublished
                                ? "h-8 px-2 text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg text-xs font-bold"
                                : "h-8 px-2 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg text-xs font-bold"
                            }
                          >
                            {isPublished ? "Unpublish" : "Publish"}
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => setHotelToDelete(hotel)}
                            className="h-8 w-8 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                            title="Delete Hotel"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!hotelToDelete} onOpenChange={(open) => !open && setHotelToDelete(null)}>
        <DialogContent className="max-w-md bg-white rounded-2xl p-6">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-slate-900">
              Delete Hotel
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-500 pt-2">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-800">{hotelToDelete?.name}</span>?
              This action cannot be undone and will remove it from the patient website.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-6 flex items-center justify-end gap-3">
            <Button
              variant="outline"
              className="rounded-xl border-slate-200"
              onClick={() => setHotelToDelete(null)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              className="rounded-xl bg-rose-600 hover:bg-rose-700 text-white flex items-center gap-2"
              onClick={handleConfirmDelete}
              disabled={isDeleting}
            >
              {isDeleting && <Loader2 className="h-4 w-4 animate-spin" />}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
