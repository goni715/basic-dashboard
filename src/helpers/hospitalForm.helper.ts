import type { IHospitalFacility } from "@/types/hospital.type";

export const parseHospitalList = (value?: string) =>
  (value || "")
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter(Boolean);

export const formatHospitalList = (values?: string[]) =>
  (values || []).join("\n");

export const parseHospitalFacilities = (value?: string): IHospitalFacility[] =>
  (value || "")
    .split("\n")
    .map((line) => {
      const [title, ...subtitle] = line.split("|");
      return {
        title: title.trim(),
        subtitle: subtitle.join("|").trim(),
        icon: "activity",
      };
    })
    .filter((facility) => facility.title.length > 0);

export const formatHospitalFacilities = (facilities?: IHospitalFacility[]) =>
  (facilities || [])
    .map((facility) =>
      [facility.title, facility.subtitle || facility.description]
        .filter(Boolean)
        .join(" | ")
    )
    .join("\n");
