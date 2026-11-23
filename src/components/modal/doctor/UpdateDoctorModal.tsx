"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Edit,
  Stethoscope,
  User,
  Mail,
  Phone,
  ShieldCheck,
  Briefcase,
  GraduationCap,
  Banknote,
  MapPin,
  Clock,
  Sparkles,
  Loader2,
  Award,
  Upload,
  X,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import CustomIconInput from "@/components/common/CustomIconInput";
import CustomSelect from "@/components/common/CustomSelect";
import CustomTextArea from "@/components/common/CustomTextArea";
import { ErrorToast } from "@/helpers/ValidationHelper";
import {
  DOCTOR_TITLE_OPTIONS,
  DOCTOR_SPECIALIZATION_OPTIONS,
  DOCTOR_STATUS_OPTIONS,
  COUNTRY_OPTIONS,
} from "@/constants/doctor.constant";
import {
  updateDoctorSchema,
  type TUpdateDoctorFormValues,
} from "@/schemas/doctor.schema";
import { useUpdateDoctorMutation } from "@/redux/features/doctor/doctorApi";
import { IDoctor } from "@/types/doctor.type";

interface UpdateDoctorModalProps {
  doctor: IDoctor;
  trigger?: React.ReactNode;
}

const UpdateDoctorModal = ({ doctor, trigger }: UpdateDoctorModalProps) => {
  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [updateDoctor, { isLoading }] = useUpdateDoctorMutation();

  const doctorId = doctor._id || doctor.id || "";

  const {
    handleSubmit,
    control,
    reset,
  } = useForm<TUpdateDoctorFormValues>({
    resolver: zodResolver(updateDoctorSchema),
    defaultValues: {
      title: doctor.title || "Dr.",
      fullName: doctor.fullName || doctor.name || "",
      phone: doctor.phone || "",
      specialization: doctor.specialization || doctor.specialty || "",
      country: doctor.country || "",
      bmdcNumber: doctor.bmdcNumber || "",
      designation: doctor.designation || "",
      education: Array.isArray(doctor.education)
        ? doctor.education.join(", ")
        : doctor.education || "",
      consultationFee:
        doctor.consultationFee !== undefined && doctor.consultationFee !== null
          ? String(doctor.consultationFee)
          : "",
      address: doctor.address || "",
      experience: doctor.experience || "",
      about: doctor.about || "",
      qualifications: doctor.qualifications || "",
      status: (doctor.status as any) || "published",
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        title: doctor.title || "Dr.",
        fullName: doctor.fullName || doctor.name || "",
        phone: doctor.phone || "",
        specialization: doctor.specialization || doctor.specialty || "",
        country: doctor.country || "",
        bmdcNumber: doctor.bmdcNumber || "",
        designation: doctor.designation || "",
        education: Array.isArray(doctor.education)
          ? doctor.education.join(", ")
          : doctor.education || "",
        consultationFee:
          doctor.consultationFee !== undefined && doctor.consultationFee !== null
            ? String(doctor.consultationFee)
            : "",
        address: doctor.address || "",
        experience: doctor.experience || "",
        about: doctor.about || "",
        qualifications: doctor.qualifications || "",
        status: (doctor.status as any) || "published",
      });
      setImagePreview(doctor.profileImg || null);
      setSelectedImage(null);
    } else {
      if (imagePreview && imagePreview !== doctor.profileImg) {
        URL.revokeObjectURL(imagePreview);
      }
      setSelectedImage(null);
      setImagePreview(null);
    }
  }, [open, doctor, reset]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        ErrorToast("Image size must be less than 5MB");
        return;
      }
      if (imagePreview && imagePreview !== doctor.profileImg) {
        URL.revokeObjectURL(imagePreview);
      }
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    if (imagePreview && imagePreview !== doctor.profileImg) {
      URL.revokeObjectURL(imagePreview);
    }
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const onSubmit: SubmitHandler<TUpdateDoctorFormValues> = async (data) => {
    if (!doctorId) {
      ErrorToast("Doctor ID not found");
      return;
    }

    const payload: Record<string, unknown> = {
      title: data.title,
      fullName: data.fullName?.trim() || "",
      phone: data.phone?.trim() || "",
      specialization: data.specialization,
      country: data.country,
      bmdcNumber: data.bmdcNumber?.trim() || "",
      designation: data.designation?.trim() || "",
      education: data.education?.trim() || "",
      consultationFee: Number(data.consultationFee) || 0,
      address: data.address?.trim() || "",
      experience: data.experience?.trim() || "",
      about: data.about?.trim() || "",
      qualifications: data.qualifications?.trim() || "",
      status: data.status || doctor.status || "published",
    };

    if (selectedImage) {
      payload.image = selectedImage;
    }

    try {
      let body: any = payload;
      if (selectedImage instanceof File) {
        const formData = new FormData();
        Object.keys(payload).forEach((key) => {
          if (payload[key] !== undefined && payload[key] !== null) {
            formData.append(key, payload[key] as any);
          }
        });
        body = formData;
      }

      const res = await updateDoctor({ id: doctorId, data: body });
      if (res?.data?.success || (!res?.error && res?.data)) {
        setOpen(false);
      }
    } catch {
      // Handled via onQueryStarted in doctorApi
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          trigger ? (
            (trigger as React.ReactElement)
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="h-8 w-8 p-0 border-blue-200 text-blue-600 hover:bg-blue-50 hover:text-blue-700 rounded-lg shadow-xs transition-colors cursor-pointer"
              title="Edit Doctor"
            >
              <Edit className="h-3.5 w-3.5" />
            </Button>
          )
        }
      />

      <DialogContent className="sm:max-w-[760px] p-0 rounded-2xl gap-0 overflow-hidden max-h-[92dvh] flex flex-col bg-white border border-slate-100 shadow-2xl">
        {/* Modal Header */}
        <DialogHeader className="p-6 pb-4 border-b border-slate-100 shrink-0 bg-gradient-to-r from-slate-50/70 to-blue-50/30">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-teal-500 text-white flex items-center justify-center shadow-sm shadow-blue-500/20">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold text-slate-900 tracking-tight">
                Edit Doctor Profile
              </DialogTitle>
              <DialogDescription className="text-slate-500 text-xs sm:text-sm mt-0.5">
                Update doctor credentials, country, and professional details.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Modal Body / Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col flex-1 overflow-hidden"
        >
          <div className="px-6 py-5 overflow-y-auto flex-1 space-y-6 custom-scrollbar">
            {/* SECTION 1: Basic Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-1 border-b border-slate-100">
                <span className="h-5 w-5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <h3 className="text-xs font-bold tracking-wider uppercase text-blue-700">
                  Basic & Contact Information
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-1">
                  <CustomSelect
                    name="title"
                    label="Title"
                    control={control}
                    options={[...DOCTOR_TITLE_OPTIONS]}
                    placeholder="Select title"
                    icon={Award}
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <CustomIconInput
                    name="fullName"
                    label="Full Name"
                    control={control}
                    placeholder="e.g. Mixa Mial"
                    icon={User}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <Label className="text-xs sm:text-sm font-medium text-foreground/90">
                    Email Address
                  </Label>
                  <div className="h-10 px-3 bg-slate-100 rounded-lg border border-slate-200 flex items-center gap-2 text-xs text-slate-600 font-mono">
                    <Mail className="h-4 w-4 text-slate-400" />
                    <span className="truncate">{doctor.email}</span>
                  </div>
                </div>

                <CustomIconInput
                  name="phone"
                  label="Phone Number"
                  type="tel"
                  control={control}
                  placeholder="e.g. 013684644"
                  icon={Phone}
                  required
                />
              </div>

              {/* Photo Upload */}
              <div className="space-y-1.5 text-left">
                <div className="flex items-center justify-between">
                  <Label
                    htmlFor="doctor-edit-photo-input"
                    className="text-xs sm:text-sm font-medium text-foreground/90 cursor-pointer select-none"
                  >
                    Profile Photo
                  </Label>
                  <span className="text-[11px] text-muted-foreground">
                    JPG, PNG, WEBP (Max 5MB)
                  </span>
                </div>

                <input
                  ref={fileInputRef}
                  id="doctor-edit-photo-input"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />

                {imagePreview ? (
                  <div className="h-12 w-full rounded-lg border border-input bg-slate-50/70 px-3 flex items-center justify-between gap-2 transition-all">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={imagePreview}
                        alt="Doctor preview"
                        className="size-8 rounded-md object-cover border border-slate-200 shrink-0"
                      />
                      <span className="text-xs text-slate-700 truncate font-medium max-w-[180px] sm:max-w-[260px]">
                        {selectedImage?.name || "Current Doctor Photo"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-xs text-blue-600 hover:text-blue-700 font-semibold px-2 py-1 rounded hover:bg-blue-50 transition-colors cursor-pointer"
                      >
                        Change
                      </button>
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="p-1 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Remove photo"
                      >
                        <X className="size-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="h-10 w-full rounded-lg border border-dashed border-slate-300 hover:border-blue-500 bg-slate-50/50 hover:bg-blue-50/30 px-3 text-sm text-slate-600 transition-colors flex items-center justify-center gap-2 cursor-pointer group"
                  >
                    <Upload className="size-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                    <span className="text-xs font-medium text-slate-600 group-hover:text-blue-600 transition-colors">
                      Upload New Photo
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* SECTION 2: Clinical & Country */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-1 border-b border-slate-100">
                <span className="h-5 w-5 rounded-full bg-teal-100 text-teal-700 text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <h3 className="text-xs font-bold tracking-wider uppercase text-teal-700">
                  Clinical & Specialization Information
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CustomSelect
                  name="specialization"
                  label="Specialization"
                  control={control}
                  options={[...DOCTOR_SPECIALIZATION_OPTIONS]}
                  placeholder="Select doctor specialization"
                  icon={Stethoscope}
                  required
                />
                <CustomSelect
                  name="country"
                  label="Country"
                  control={control}
                  options={[...COUNTRY_OPTIONS]}
                  placeholder="Select country"
                  icon={Globe}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CustomIconInput
                  name="bmdcNumber"
                  label="BMDC Registration Number"
                  control={control}
                  placeholder="e.g. AE456"
                  icon={ShieldCheck}
                />
                <CustomIconInput
                  name="designation"
                  label="Designation / Role"
                  control={control}
                  placeholder="e.g. Assistant Professor / Consultant"
                  icon={Briefcase}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CustomIconInput
                  name="consultationFee"
                  label="Consultation Fee (৳ / $)"
                  type="number"
                  control={control}
                  placeholder="e.g. 400"
                  icon={Banknote}
                  required
                />
                <CustomIconInput
                  name="experience"
                  label="Experience"
                  control={control}
                  placeholder="e.g. 10 Years"
                  icon={Clock}
                />
              </div>

              <div className="grid grid-cols-1 gap-4">
                <CustomIconInput
                  name="address"
                  label="Chamber / Workplace Address"
                  control={control}
                  placeholder="e.g. Mohakhali, Dhaka"
                  icon={MapPin}
                />
              </div>
            </div>

            {/* SECTION 3: Education & Qualifications */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-1 border-b border-slate-100">
                <span className="h-5 w-5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center">
                  3
                </span>
                <h3 className="text-xs font-bold tracking-wider uppercase text-purple-700">
                  Qualifications & Biography
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CustomIconInput
                  name="education"
                  label="Education Degrees"
                  control={control}
                  placeholder="e.g. MBBS, FCPS (Medicine)"
                  icon={GraduationCap}
                />
                <CustomIconInput
                  name="qualifications"
                  label="Additional Qualifications"
                  control={control}
                  placeholder="e.g. Fellow in Cardiology"
                  icon={Award}
                />
              </div>

              <CustomTextArea
                name="about"
                label="About the Doctor"
                control={control}
                placeholder="Comprehensive doctor biography..."
                rows={3}
              />
            </div>
          </div>

          {/* Modal Footer */}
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
              disabled={isLoading}
              className="rounded-xl h-10 px-6 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-500 hover:from-blue-700 hover:via-cyan-700 hover:to-teal-600 text-white font-semibold shadow-sm shadow-blue-500/20 cursor-pointer flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Save Changes</span>
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateDoctorModal;
