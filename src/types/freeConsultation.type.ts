export type TFreeConsultationStatus =
  | "pending"
  | "contacted"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface IFollowUpActivity {
  _id?: string;
  status: TFreeConsultationStatus;
  previousStatus?: TFreeConsultationStatus;
  note: string;
  updatedBy?: string | null;
  updatedByName?: string;
  updatedByEmail?: string;
  createdAt?: string;
}

export interface IFreeConsultationItem {
  _id: string;
  referenceCode: string;
  fullName: string;
  phone: string;
  email: string;
  treatmentInterest?: string;
  preferredCountry?: string;
  message?: string;
  status: TFreeConsultationStatus;
  latestFollowUpNote?: string;
  lastFollowedUpAt?: string | null;
  followUpHistory: IFollowUpActivity[];
  createdAt?: string;
  updatedAt?: string;
}

export interface IFreeConsultationSummary {
  total: number;
  pending: number;
  contacted: number;
  in_progress: number;
  completed: number;
  cancelled: number;
}

export interface IFreeConsultationMeta {
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface IFreeConsultationResponse {
  success: boolean;
  message?: string;
  meta?: IFreeConsultationMeta;
  summary?: IFreeConsultationSummary;
  data: IFreeConsultationItem[];
}
