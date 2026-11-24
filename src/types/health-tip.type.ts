export type THealthTipStatus = "published" | "draft" | "archived" | string;

export interface IHealthTipCategory {
  _id: string;
  name: string;
  slug?: string;
  status?: string;
}

export interface IHealthTip {
  _id: string;
  id?: string;
  title: string;
  slug?: string;
  summary: string;
  content: string;
  categoryId: string;
  authorName: string;
  image?: string;
  status: THealthTipStatus;
  isFeatured?: boolean;
  viewsCount?: number;
  sharesCount?: number;
  createdAt: string;
  updatedAt: string;
  category?: IHealthTipCategory;
  categoryName?: string;
}

export interface IHealthTipPaginationMeta {
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface IGetHealthTipsResponse {
  success: boolean;
  message: string;
  meta: IHealthTipPaginationMeta;
  data: IHealthTip[];
}

export interface IGetSingleHealthTipResponse {
  success: boolean;
  message: string;
  data: IHealthTip;
}

export interface ICreateHealthTipPayload {
  image?: File | string;
  title: string;
  summary: string;
  content: string;
  categoryId: string;
  authorName: string;
  status?: THealthTipStatus;
}

export interface IUpdateHealthTipPayload {
  id: string;
  data: FormData | Partial<ICreateHealthTipPayload>;
}

export interface IHealthTipQueryParams {
  page?: number;
  limit?: number;
  searchTerm?: string;
  status?: string;
  categoryId?: string;
}
