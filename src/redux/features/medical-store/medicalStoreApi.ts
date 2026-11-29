import TagTypes from "@/constants/tagType.constant";
import { apiSlice } from "../api/apiSlice";
import {
  IGetStoreProductsResponse,
  IGetStoreOrdersResponse,
  IStoreProduct,
  IStoreOrder,
  IStoreStats,
} from "@/types/medical-store.type";

export const medicalStoreApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getStoreProducts: builder.query<
      IGetStoreProductsResponse,
      {
        page?: number;
        limit?: number;
        searchTerm?: string;
        status?: string;
        category?: string;
        stock?: string;
      }
    >({
      query: (params) => {
        const query = new URLSearchParams();
        if (params.page) query.append("page", params.page.toString());
        if (params.limit) query.append("limit", params.limit.toString());
        if (params.searchTerm) query.append("searchTerm", params.searchTerm);
        if (params.status && params.status !== "all") query.append("status", params.status);
        if (params.category && params.category !== "all") query.append("category", params.category);
        if (params.stock && params.stock !== "all") query.append("stock", params.stock);

        return {
          url: `/medical-store/products?${query.toString()}`,
          method: "GET",
        };
      },
      providesTags: [TagTypes.PRODUCTS],
    }),

    getStoreStats: builder.query<{ success: boolean; data: IStoreStats }, void>({
      query: () => ({
        url: "/medical-store/stats",
        method: "GET",
      }),
      providesTags: [TagTypes.PRODUCTS, TagTypes.STORE_ORDERS],
    }),

    createStoreProduct: builder.mutation<
      { success: boolean; message: string; data: IStoreProduct },
      FormData | Record<string, any>
    >({
      query: (data) => ({
        url: "/medical-store/create-product",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [TagTypes.PRODUCTS],
    }),

    updateStoreProduct: builder.mutation<
      { success: boolean; message: string; data: IStoreProduct },
      { id: string; data: FormData | Record<string, any> }
    >({
      query: ({ id, data }) => ({
        url: `/medical-store/update-product/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [TagTypes.PRODUCTS],
    }),

    changeProductStatus: builder.mutation<
      { success: boolean; message: string; data: IStoreProduct },
      { id: string; status: string }
    >({
      query: ({ id, status }) => ({
        url: `/medical-store/change-product-status/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: [TagTypes.PRODUCTS],
    }),

    deleteStoreProduct: builder.mutation<
      { success: boolean; message: string; data: { id: string } },
      string
    >({
      query: (id) => ({
        url: `/medical-store/delete-product/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [TagTypes.PRODUCTS],
    }),

    /* Order Management Endpoints */
    getStoreOrders: builder.query<
      IGetStoreOrdersResponse,
      {
        page?: number;
        limit?: number;
        searchTerm?: string;
        status?: string;
      }
    >({
      query: (params) => {
        const query = new URLSearchParams();
        if (params.page) query.append("page", params.page.toString());
        if (params.limit) query.append("limit", params.limit.toString());
        if (params.searchTerm) query.append("searchTerm", params.searchTerm);
        if (params.status && params.status !== "all") query.append("status", params.status);

        return {
          url: `/medical-store/orders?${query.toString()}`,
          method: "GET",
        };
      },
      providesTags: [TagTypes.STORE_ORDERS],
    }),

    getStoreOrderById: builder.query<{ success: boolean; data: IStoreOrder }, string>({
      query: (id) => ({
        url: `/medical-store/order/${id}`,
        method: "GET",
      }),
      providesTags: [TagTypes.STORE_ORDERS],
    }),

    updateOrderStatus: builder.mutation<
      { success: boolean; message: string; data: IStoreOrder },
      { id: string; status: string }
    >({
      query: ({ id, status }) => ({
        url: `/medical-store/update-order-status/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: [TagTypes.STORE_ORDERS, TagTypes.PRODUCTS],
    }),

    deleteStoreOrder: builder.mutation<
      { success: boolean; message: string; data: { id: string } },
      string
    >({
      query: (id) => ({
        url: `/medical-store/delete-order/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [TagTypes.STORE_ORDERS],
    }),
  }),
});

export const {
  useGetStoreProductsQuery,
  useGetStoreStatsQuery,
  useCreateStoreProductMutation,
  useUpdateStoreProductMutation,
  useChangeProductStatusMutation,
  useDeleteStoreProductMutation,
  useGetStoreOrdersQuery,
  useGetStoreOrderByIdQuery,
  useUpdateOrderStatusMutation,
  useDeleteStoreOrderMutation,
} = medicalStoreApi;
