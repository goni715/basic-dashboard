"use client";

import { Controller } from "react-hook-form";
import type {
  Control,
  FieldPathByValue,
  FieldValues,
} from "react-hook-form";
import { DOCTOR_SPECIALIZATIONS } from "@/constants/doctor.constant";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type HospitalSpecialitiesFieldProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: FieldPathByValue<TFieldValues, string[] | undefined>;
};

const HospitalSpecialitiesField = <TFieldValues extends FieldValues,>({
  control,
  name,
}: HospitalSpecialitiesFieldProps<TFieldValues>) => (
  <Controller
    control={control}
    name={name}
    render={({ field, fieldState: { error } }) => {
      const selectedValues: string[] = Array.isArray(field.value)
        ? field.value.filter((value: unknown): value is string => typeof value === "string")
        : [];
      const knownSpecialities = new Set<string>(DOCTOR_SPECIALIZATIONS);
      const options = [
        ...DOCTOR_SPECIALIZATIONS,
        ...selectedValues.filter(
          (value) => !knownSpecialities.has(value)
        ),
      ];

      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs sm:text-sm font-medium text-foreground/90">
              Specialties
            </Label>
            <span className="text-[11px] text-muted-foreground">
              Select all that apply
            </span>
          </div>
          <div
            className="grid max-h-52 grid-cols-1 gap-2 overflow-y-auto rounded-lg border border-input p-3 sm:grid-cols-2"
            aria-invalid={!!error}
          >
            {options.map((speciality) => {
              const checked = selectedValues.includes(speciality);
              const id = `hospital-speciality-${speciality}`;

              return (
                <div key={speciality} className="flex items-center gap-2">
                  <Checkbox
                    id={id}
                    checked={checked}
                    onCheckedChange={(isChecked) => {
                      field.onChange(
                        isChecked === true
                          ? [...selectedValues, speciality]
                          : selectedValues.filter((value) => value !== speciality)
                      );
                    }}
                  />
                  <Label htmlFor={id} className="cursor-pointer text-xs">
                    {speciality}
                  </Label>
                </div>
              );
            })}
          </div>
          {error && (
            <p className="text-destructive text-xs font-medium">{error.message}</p>
          )}
        </div>
      );
    }}
  />
);

export default HospitalSpecialitiesField;
