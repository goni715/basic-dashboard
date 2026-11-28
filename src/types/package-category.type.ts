export type TPackageCategoryStatus = "published" | "draft" | "archived" | string;

export interface IPackageCategory {
  _id: string;
  name: string;
  slug?: string;
  icon?: string;
  description?: string;
  status: TPackageCategoryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface IPackageCategoryPaginationMeta {
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface IGetPackageCategoriesResponse {
  success: boolean;
  message: string;
  meta: IPackageCategoryPaginationMeta;
  data: IPackageCategory[];
}

export interface ICreatePackageCategoryPayload {
  name: string;
  icon?: string;
  description?: string;
  status?: TPackageCategoryStatus;
}

export interface IUpdatePackageCategoryPayload {
  categoryId: string;
  data: {
    name?: string;
    icon?: string;
    description?: string;
    status?: TPackageCategoryStatus;
  };
}

export interface IPackageCategoryQueryParams {
  page?: number;
  limit?: number;
  searchTerm?: string;
  status?: string;
}

export interface IPackageCategoryDropdownItem {
  _id: string;
  name: string;
  slug?: string;
  icon?: string;
}

export interface IGetPackageCategoryDropdownResponse {
  success: boolean;
  message: string;
  data: IPackageCategoryDropdownItem[];
}
