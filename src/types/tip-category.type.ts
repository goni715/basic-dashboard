export type TTipCategoryStatus = "published" | "draft" | "archived" | string;

export interface ITipCategory {
  _id: string;
  name: string;
  slug?: string;
  status: TTipCategoryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ITipCategoryPaginationMeta {
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface IGetTipCategoriesResponse {
  success: boolean;
  message: string;
  meta: ITipCategoryPaginationMeta;
  data: ITipCategory[];
}

export interface ICreateTipCategoryPayload {
  name: string;
}

export interface IUpdateTipCategoryPayload {
  categoryId: string;
  data: {
    name?: string;
    status?: TTipCategoryStatus;
  };
}

export interface ITipCategoryQueryParams {
  page?: number;
  limit?: number;
  searchTerm?: string;
  status?: string;
}

export interface ICategoryDropdownItem {
  _id: string;
  name: string;
}

export interface IGetCategoryDropdownResponse {
  success: boolean;
  message: string;
  data: ICategoryDropdownItem[];
}

