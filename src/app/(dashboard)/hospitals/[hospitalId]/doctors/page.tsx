"use client";

import { Suspense, useCallback, useState } from "react";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { ArrowLeft, Loader2, Plus, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import DoctorTable from "@/components/admin/doctors/DoctorTable";
import { useGetDoctorDropdownQuery } from "@/redux/features/doctor/doctorApi";
import {
  useAssignDoctorToHospitalMutation,
  useGetDoctorsByHospitalQuery,
  useRemoveDoctorFromHospitalMutation,
} from "@/redux/features/hospital/hospitalApi";

function HospitalDoctorsContent() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams<{ hospitalId: string }>();
  const searchParams = useSearchParams();

  const hospitalId = params.hospitalId;
  const hospitalName = searchParams.get("hospitalName") || "Hospital";
  const searchTerm = searchParams.get("searchTerm") || "";
  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || 10;
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [selectedDoctorUserId, setSelectedDoctorUserId] = useState("");
  const [removingDoctorUserId, setRemovingDoctorUserId] = useState<string | null>(null);
  const { data: doctorDropdown, isFetching: isLoadingDoctorDropdown } =
    useGetDoctorDropdownQuery(undefined, { skip: !assignDialogOpen });
  const [assignDoctor, { isLoading: isAssigning }] =
    useAssignDoctorToHospitalMutation();
  const [removeDoctorFromHospital] = useRemoveDoctorFromHospitalMutation();

  const updateQuery = useCallback(
    (updates: Record<string, string | number | null | undefined>) => {
      const nextParams = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (
          value === null ||
          value === undefined ||
          value === "" ||
          (key === "page" && Number(value) <= 1) ||
          (key === "limit" && Number(value) === 10)
        ) {
          nextParams.delete(key);
        } else {
          nextParams.set(key, String(value));
        }
      });

      const queryString = nextParams.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams]
  );

  const handleSearchChange = useDebouncedCallback((value: string) => {
    updateQuery({ searchTerm: value.trim() || null, page: null });
  }, 400);

  const { data, isLoading, isFetching, refetch } = useGetDoctorsByHospitalQuery({
    hospitalId,
    searchTerm,
    page,
    limit,
  });

  const handleAssignDoctor = async () => {
    if (!selectedDoctorUserId) return;
    try {
      await assignDoctor({
        hospitalId,
        doctorUserId: selectedDoctorUserId,
      }).unwrap();
      setAssignDialogOpen(false);
      setSelectedDoctorUserId("");
      await refetch();
    } catch {
      // Error is displayed by the API mutation.
    }
  };

  const handleRemoveDoctor = async (doctorUserId: string) => {
    setRemovingDoctorUserId(doctorUserId);
    try {
      await removeDoctorFromHospital({ hospitalId, doctorUserId }).unwrap();
      await refetch();
    } finally {
      setRemovingDoctorUserId(null);
    }
  };

  const availableDoctors = doctorDropdown?.data || [];
  const selectedDoctor = availableDoctors.find(
    (doctor) => doctor._id === selectedDoctorUserId
  );

  return (
    <div className="space-y-6 max-w-full overflow-hidden p-2 md:p-4">
      <div className="flex flex-col gap-4">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => router.push("/hospitals")}
          className="h-9 w-fit rounded-xl border-slate-200 text-xs font-semibold text-slate-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Hospitals
        </Button>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              {hospitalName} Doctors
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Doctors assigned to this hospital.
            </p>
          </div>
          <Button
            type="button"
            onClick={() => setAssignDialogOpen(true)}
            className="h-9 w-fit gap-2 rounded-lg bg-teal-700 text-xs font-semibold text-white hover:bg-teal-800"
          >
            <Plus className="h-4 w-4" />
            Assign Doctor
          </Button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            defaultValue={searchTerm}
            key={searchTerm}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Search doctors..."
            className="h-10 w-full rounded-xl border-slate-200 bg-white pl-9 pr-9 text-sm shadow-xs"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => updateQuery({ searchTerm: null, page: null })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              title="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <DoctorTable
        doctors={data?.data || []}
        meta={data?.meta}
        isLoading={isLoading}
        isFetching={isFetching}
        page={page}
        onPageChange={(newPage) => updateQuery({ page: newPage })}
        limit={limit}
        onLimitChange={(newLimit) => updateQuery({ limit: newLimit, page: null })}
        onRefresh={refetch}
        onRemoveFromHospital={handleRemoveDoctor}
        removingDoctorUserId={removingDoctorUserId}
      />

      <Dialog
        open={assignDialogOpen}
        onOpenChange={(open) => {
          setAssignDialogOpen(open);
          if (!open) setSelectedDoctorUserId("");
        }}
      >
        <DialogContent className="sm:max-w-md rounded-xl border-slate-200 bg-white p-6">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-slate-900">
              Assign a doctor
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-500">
              Choose a doctor to add to {hospitalName}.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2 py-2">
            <label className="text-xs font-semibold text-slate-700" htmlFor="hospital-doctor-select">
              Doctor
            </label>
            <Select
              value={selectedDoctorUserId}
              onValueChange={(value) => setSelectedDoctorUserId(value || "")}
              disabled={isLoadingDoctorDropdown || availableDoctors.length === 0}
            >
              <SelectTrigger id="hospital-doctor-select" className="w-full">
                <span className={selectedDoctor ? "truncate" : "text-muted-foreground"}>
                  {selectedDoctor?.fullName ||
                    (isLoadingDoctorDropdown ? "Loading doctors..." : "Select a doctor")}
                </span>
              </SelectTrigger>
              <SelectContent>
                {availableDoctors.map((doctor) => (
                  <SelectItem key={doctor._id} value={doctor._id}>
                    <span className="flex min-w-0 flex-col text-left">
                      <span className="truncate">{doctor.fullName}</span>
                      <span className="truncate text-xs text-slate-500">{doctor.email}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {!isLoadingDoctorDropdown && availableDoctors.length === 0 && (
              <p className="text-xs text-slate-500">
                No doctors are available to assign.
              </p>
            )}
          </div>

          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setAssignDialogOpen(false)}
              disabled={isAssigning}
              className="rounded-lg"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleAssignDoctor}
              disabled={!selectedDoctorUserId || isAssigning || isLoadingDoctorDropdown}
              className="gap-2 rounded-lg bg-teal-700 text-white hover:bg-teal-800"
            >
              {isAssigning && <Loader2 className="h-4 w-4 animate-spin" />}
              Assign Doctor
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function HospitalDoctorsPage() {
  return (
    <Suspense
      fallback={<div className="p-6 text-sm text-slate-500">Loading hospital doctors...</div>}
    >
      <HospitalDoctorsContent />
    </Suspense>
  );
}
