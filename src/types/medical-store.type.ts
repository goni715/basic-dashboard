export interface IStoreProduct {
  _id: string;
  name: string;
  slug: string;
  category: string;
  brand?: string;
  company?: string;
  genericName?: string;
  desc?: string;
  price: number;
  discountPrice?: number;
  image?: string;
  bgColor?: string;
  stock?: string;
  inStock: boolean;
  status: "Published" | "Draft" | "Archive" | string;
  rating?: number;
  featured?: boolean;
  salesCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface IStoreOrderItem {
  productId?: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  company?: string;
  subtotal: number;
}

export interface IStoreOrder {
  _id: string;
  orderNumber: string;
  fullName: string;
  phone: string;
  address?: string;
  note?: string;
  items: IStoreOrderItem[];
  totalAmount: number;
  status: "Pending" | "Confirmed" | "Shipped" | "Delivered" | "Cancelled" | string;
  paymentStatus: string;
  paymentMethod: string;
  createdAt: string;
  updatedAt?: string;
}

export interface IStoreStats {
  totalProducts: number;
  publishedProducts: number;
  availableProducts: number;
  outOfStockProducts: number;
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  totalRevenue: number;
}

export interface IGetStoreProductsResponse {
  statusCode: number;
  success: boolean;
  message: string;
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  data: IStoreProduct[];
}

export interface IGetStoreOrdersResponse {
  statusCode: number;
  success: boolean;
  message: string;
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  data: IStoreOrder[];
}
