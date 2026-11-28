import { ILaboratoryItem } from "./laboratory.type";

export interface IDiagnosticTestItem {
  _id: string;
  name: string;
  slug: string;
  labId: string | ILaboratoryItem;
  labName: string;
  city: string;
  area: string;
  category: string;
  price: number;
  discountPrice?: number;
  discountPercentage?: number;
  reportDeliveryHours: number;
  parametersCount?: number;
  description?: string;
  prerequisites?: string;
  isMostBooked?: boolean;
  homeSampleAvailable?: boolean;
  bookedTimes?: number;
  status: "published" | "draft";
  laboratory?: ILaboratoryItem;
  createdAt?: string;
  updatedAt?: string;
}

export interface IGetDiagnosticTestsResponse {
  statusCode: number;
  success: boolean;
  message: string;
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  data: IDiagnosticTestItem[];
}

export interface ICreateDiagnosticTestPayload {
  name: string;
  labId: string;
  labName?: string;
  city?: string;
  area?: string;
  category?: string;
  price: number;
  discountPrice?: number;
  discountPercentage?: number;
  reportDeliveryHours?: number;
  parametersCount?: number;
  description?: string;
  prerequisites?: string;
  isMostBooked?: boolean;
  homeSampleAvailable?: boolean;
  status?: "published" | "draft";
}

export interface IUpdateDiagnosticTestPayload {
  name?: string;
  labId?: string;
  labName?: string;
  city?: string;
  area?: string;
  category?: string;
  price?: number;
  discountPrice?: number;
  discountPercentage?: number;
  reportDeliveryHours?: number;
  parametersCount?: number;
  description?: string;
  prerequisites?: string;
  isMostBooked?: boolean;
  homeSampleAvailable?: boolean;
  status?: "published" | "draft";
}
