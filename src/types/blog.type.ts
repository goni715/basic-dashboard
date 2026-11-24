export type TBlogStatus = "draft" | "published" | "archived" | string;

export interface IBlog {
  _id?: string;
  id?: string;
  title: string;
  author: string;
  image?: string;
  status: TBlogStatus;
  views?: number;
  content: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: any;
}

export interface IBlogPaginationMeta {
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface IGetBlogsResponse {
  success: boolean;
  message: string;
  meta?: IBlogPaginationMeta;
  data: IBlog[];
}

export interface IBlogQueryParams {
  searchTerm?: string;
  status?: string;
  page?: number;
  limit?: number;
  [key: string]: any;
}

export interface ICreateBlogPayload {
  title: string;
  author: string;
  content: string;
  status?: "draft" | "published" | "archived";
  image?: File | null | string;
}

export interface IUpdateBlogPayload {
  id: string;
  data: Partial<ICreateBlogPayload> | FormData;
}
