export type TPackageStatus = "published" | "draft" | "archived" | string;

export interface IPackageCategoryInfo {
  _id: string;
  name: string;
  slug?: string;
  icon?: string;
}

export interface IPackagePriceItem {
  country: string;
  price: string;
  isCheapest?: boolean;
}

export interface IPackageItem {
  _id: string;
  id?: string;
  title: string;
  slug?: string;
  categoryId: string | IPackageCategoryInfo;
  category?: IPackageCategoryInfo;
  categoryName?: string;
  country: string;
  tag?: string;
  savings?: string;
  image?: string;
  description?: string;
  features?: string[];
  prices?: IPackagePriceItem[];
  startingPrice?: string;
  duration?: string;
  preparation?: string[];
  goodToKnow?: string[];
  qualityAssurance?: string[];
  status: TPackageStatus;
  isFeatured?: boolean;
  viewsCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface IPackagePaginationMeta {
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface IGetPackagesResponse {
  success: boolean;
  message: string;
  meta: IPackagePaginationMeta;
  data: IPackageItem[];
}

export interface IGetSinglePackageResponse {
  success: boolean;
  message: string;
  data: IPackageItem;
}

export interface ICreatePackagePayload {
  image?: File | string;
  title: string;
  categoryId: string;
  country: string;
  tag?: string;
  savings?: string;
  description?: string;
  features?: string[] | string;
  prices?: IPackagePriceItem[] | string;
  startingPrice?: string;
  duration?: string;
  preparation?: string[] | string;
  goodToKnow?: string[] | string;
  qualityAssurance?: string[] | string;
  status?: TPackageStatus;
  isFeatured?: boolean | string;
}

export interface IUpdatePackagePayload {
  packageId: string;
  data: FormData | Partial<ICreatePackagePayload>;
}

export interface IPackageQueryParams {
  page?: number;
  limit?: number;
  searchTerm?: string;
  categoryId?: string;
  categorySlug?: string;
  country?: string;
  status?: string;
  isFeatured?: boolean;
}
