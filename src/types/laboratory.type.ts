export interface ILaboratoryItem {
  _id: string;
  name: string;
  slug: string;
  logo?: string;
  banner?: string;
  city: string;
  area: string;
  address: string;
  phone?: string;
  email?: string;
  rating?: number;
  totalTests?: number;
  status: "active" | "inactive";
  isFeatured?: boolean;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IGetLaboratoriesResponse {
  statusCode: number;
  success: boolean;
  message: string;
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  data: ILaboratoryItem[];
}

export interface IGetLaboratoryDropdownResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: Array<{
    _id: string;
    name: string;
    slug: string;
    logo?: string;
    city: string;
    area: string;
    rating?: number;
  }>;
}

export interface ICreateLaboratoryPayload {
  name: string;
  logo?: string;
  city: string;
  area: string;
  address: string;
  phone?: string;
  email?: string;
  rating?: number;
  status?: "active" | "inactive";
  isFeatured?: boolean;
  description?: string;
}

export interface IUpdateLaboratoryPayload {
  name?: string;
  logo?: string;
  city?: string;
  area?: string;
  address?: string;
  phone?: string;
  email?: string;
  rating?: number;
  status?: "active" | "inactive";
  isFeatured?: boolean;
  description?: string;
}
