"use client";

import { useState } from "react";
import {
  Stethoscope,
  Plus,
  Trash2,
  Loader2,
  User,
  ShieldAlert,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { IHospital, IHospitalDoctor } from "@/types/hospital.type";
import {
  useAddHospitalDoctorMutation,
  useDeleteHospitalDoctorMutation,
  useGetHospitalByIdQuery,
} from "@/redux/features/hospital/hospitalApi";
import { ErrorToast } from "@/helpers/ValidationHelper";

interface ManageHospitalDoctorsModalProps {
  hospital: IHospital;
  trigger?: React.ReactNode;
}

export default function ManageHospitalDoctorsModal({
  hospital,
  trigger,
}: ManageHospitalDoctorsModalProps) {
  const [open, setOpen] = useState(false);
  const hospitalId = hospital._id || hospital.id || "";

  const [addDoctor, { isLoading: isAdding }] = useAddHospitalDoctorMutation();
  const [deleteDoctor, { isLoading: isDeleting }] =
    useDeleteHospitalDoctorMutation();
  const { data: hospitalDetailsResponse, isFetching: isFetchingDoctors } =
    useGetHospitalByIdQuery(hospitalId, {
      skip: !open || !hospitalId,
    });

  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    specialty: "",
    experience: "",
    qualification: "",
    designation: "",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop",
  });

  const hospitalDetailsPayload = hospitalDetailsResponse?.data;
  const hospitalDetails = (
    Array.isArray(hospitalDetailsPayload)
      ? hospitalDetailsPayload[0]
      : hospitalDetailsPayload?.hospital || hospitalDetailsPayload
  ) as IHospital | undefined;
  const doctors = hospitalDetails?.doctors || hospital.doctors || [];
  const doctorsCount =
    hospitalDetails?.doctorsCount ?? hospital.doctorsCount ?? doctors.length;

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      ErrorToast("Doctor name is required");
      return;
    }
    if (!formData.specialty.trim()) {
      ErrorToast("Specialty is required");
      return;
    }

    try {
      const res = await addDoctor({
        hospitalId,
        data: {
          ...formData,
          isBookable: false, // Display only!
          isFeatured: true,
        },
      }).unwrap();

      if (res?.success) {
        setFormData({
          name: "",
          specialty: "",
          experience: "",
          qualification: "",
          designation: "",
          image:
            "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop",
        });
        setShowAddForm(false);
      }
    } catch {}
  };

  const handleDeleteDoctor = async (doctorId: string) => {
    try {
      await deleteDoctor({ hospitalId, doctorId }).unwrap();
    } catch {}
  };

  const defaultTrigger = (
    <Button
      size="sm"
      variant="outline"
      className="h-8 gap-1.5 text-xs font-semibold border-teal-200 text-teal-700 hover:bg-teal-50 rounded-lg cursor-pointer"
    >
      <Stethoscope className="h-3.5 w-3.5" />
      Doctors ({doctorsCount})
    </Button>
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={(trigger as React.ReactElement) || defaultTrigger}
      />

      <DialogContent className="w-[95vw] max-w-2xl p-0 overflow-hidden border-0 bg-white rounded-2xl shadow-xl flex flex-col max-h-[90vh]">
        <DialogHeader className="px-6 py-4 border-b border-slate-100 shrink-0">
          <div className="flex items-center justify-between gap-3 pr-6">
            <div>
              <DialogTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Stethoscope className="h-5 w-5 text-teal-600" />
                Hospital Doctors: {hospital.name}
              </DialogTitle>
              <p className="text-xs text-slate-500 mt-1">
                Country:{" "}
                <span className="font-semibold text-slate-700">
                  {hospital.country || "International"}
                </span>
              </p>
            </div>
            <Badge
              variant="outline"
              className="bg-amber-50 text-amber-700 border-amber-200 font-semibold text-[11px] px-2.5 py-0.5 rounded-full flex items-center gap-1 shrink-0"
            >
              <ShieldAlert className="h-3 w-3" />
              Display Only (Non-bookable)
            </Badge>
          </div>
        </DialogHeader>

        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Header Action / Add Toggle */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Assigned Doctors ({doctorsCount})
            </span>
            <Button
              size="sm"
              onClick={() => setShowAddForm(!showAddForm)}
              className="h-8 px-3 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              {showAddForm ? "Cancel" : "Add Doctor"}
            </Button>
          </div>

          {/* Add Doctor Form */}
          {showAddForm && (
            <form
              onSubmit={handleAddSubmit}
              className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4 animate-in fade-in-50"
            >
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Add Doctor (Showcase)
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    Doctor Name <span className="text-rose-500">*</span>
                  </label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g. Dr. Sompong Rattanakorn"
                    className="h-9 bg-white text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    Specialty / Department{" "}
                    <span className="text-rose-500">*</span>
                  </label>
                  <Input
                    required
                    value={formData.specialty}
                    onChange={(e) =>
                      setFormData({ ...formData, specialty: e.target.value })
                    }
                    placeholder="e.g. Cardiology"
                    className="h-9 bg-white text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    Experience
                  </label>
                  <Input
                    value={formData.experience}
                    onChange={(e) =>
                      setFormData({ ...formData, experience: e.target.value })
                    }
                    placeholder="e.g. 15 years experience"
                    className="h-9 bg-white text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    Qualification
                  </label>
                  <Input
                    value={formData.qualification}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        qualification: e.target.value,
                      })
                    }
                    placeholder="e.g. MD, FACC (USA)"
                    className="h-9 bg-white text-xs"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-bold text-slate-700">
                    Designation / Title
                  </label>
                  <Input
                    value={formData.designation}
                    onChange={(e) =>
                      setFormData({ ...formData, designation: e.target.value })
                    }
                    placeholder="e.g. Senior Consultant Cardiologist"
                    className="h-9 bg-white text-xs"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-bold text-slate-700">
                    Photo URL
                  </label>
                  <Input
                    value={formData.image}
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.value })
                    }
                    placeholder="https://..."
                    className="h-9 bg-white text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAddForm(false)}
                  className="h-8 text-xs"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  disabled={isAdding}
                  className="h-8 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold gap-1.5"
                >
                  {isAdding && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Save Doctor
                </Button>
              </div>
            </form>
          )}

          {/* Doctors List */}
          {isFetchingDoctors ? (
            <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-xl p-4">
              <Loader2 className="h-7 w-7 text-teal-600 animate-spin mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-600">
                Loading doctors...
              </p>
            </div>
          ) : doctors.length === 0 ? (
            <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-xl p-4">
              <User className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-700">
                No doctors added yet
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                Add prominent doctors under this hospital to display on the
                medical tourism website.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {doctors.map((doc: IHospitalDoctor, i: number) => {
                const docId = doc._id || doc.id || String(i);
                return (
                  <div
                    key={docId}
                    className="flex items-center justify-between gap-3 p-3.5 bg-white border border-slate-200 rounded-xl hover:shadow-xs transition"
                  >
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          doc.image ||
                          "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop"
                        }
                        alt={doc.name}
                        className="w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-slate-900">
                            {doc.name}
                          </h4>
                          <Badge
                            variant="secondary"
                            className="bg-blue-50 text-blue-700 text-[10px] px-1.5 py-0 font-medium"
                          >
                            {doc.specialty}
                          </Badge>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-2">
                          {doc.designation && <span>{doc.designation}</span>}
                          {doc.experience && (
                            <span className="flex items-center gap-1 text-slate-400">
                              <Award className="h-3 w-3" />
                              {doc.experience}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDeleteDoctor(docId)}
                        disabled={isDeleting}
                        className="h-8 w-8 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                        title="Delete Doctor"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
