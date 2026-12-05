/* eslint-disable @typescript-eslint/no-explicit-any */
export type THospitalStatus = "draft" | "published" | "archive";

export interface ICreateHospitalPayload {
  name: string;
  country?: string;
  address: string;
  contactNumber: string;
  email: string;
  website?: string;
  status: THospitalStatus;
  image?: File | null | string;
}

export interface IHospitalFacility {
  _id?: string;
  icon: string;
  title: string;
  subtitle: string;
  description?: string;
}

export interface IHospitalDoctor {
  _id?: string;
  id?: string;
  name: string;
  specialty: string;
  experience?: string;
  qualification?: string;
  designation?: string;
  image?: string;
  isFeatured?: boolean;
  isBookable?: boolean;
}

export interface IHospital {
  _id?: string;
  id?: string;
  name: string;
  country?: string;
  slug?: string;
  image?: string;
  address?: string;
  contactNumber?: string;
  email?: string;
  website?: string;
  specialities?: string[];
  languages?: string[];
  status?: THospitalStatus | string;
  ratings?: number;
  totalReviews?: number;
  description?: string;
  about?: string;
  accreditation?: string;
  hasBengaliSupport?: boolean;
  priceLevel?: string;
  doctorsCount?: number;
  bedsCount?: number;
  facilities?: IHospitalFacility[];
  doctors?: IHospitalDoctor[];
  createdAt?: string;
  updatedAt?: string;

  // Optional legacy compatibility fields
  location?: string;
  city?: string;
  specialties?: string[];
  moreSpecialties?: string;
  rating?: number;
  price?: string;
  bengali?: boolean;
}

export interface IHospitalPaginationMeta {
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface IGetHospitalsResponse {
  success: boolean;
  message: string;
  meta?: IHospitalPaginationMeta;
  data: IHospital[];
}

export interface IHospitalQueryParams {
  searchTerm?: string;
  status?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  [key: string]: any;
}
