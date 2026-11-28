/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import { SuccessToast, ErrorToast } from "@/helpers/ValidationHelper";
import { IParam } from "@/types/global.type";
import {
  IGetHotelsResponse,
  IGetHotelStatsResponse,
  IAdminHotel,
} from "@/types/admin-hotel.type";

export const hotelApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getHotels: builder.query<
      IGetHotelsResponse,
      IParam[] | Record<string, any> | void
    >({
      query: (args) => {
        const params = new URLSearchParams();
        if (args !== undefined && Array.isArray(args) && args.length > 0) {
          args.forEach((item: IParam) => {
            if (
              item.value !== undefined &&
              item.value !== null &&
              item.value !== "" &&
              item.value !== "all"
            ) {
              params.append(item.name, String(item.value));
            }
          });
        } else if (args && typeof args === "object") {
          Object.entries(args).forEach(([key, val]) => {
            if (
              val !== undefined &&
              val !== null &&
              val !== "" &&
              val !== "all"
            ) {
              params.append(key, String(val));
            }
          });
        }
        return {
          url: "/hotel/all-hotels",
          method: "GET",
          params: params,
        };
      },
      providesTags: [TagTypes.HOTELS],
    }),

    getHotelStats: builder.query<IGetHotelStatsResponse, void>({
      query: () => ({
        url: "/hotel/stats",
        method: "GET",
      }),
      providesTags: [TagTypes.HOTELS],
    }),

    getSingleHotel: builder.query<{ success: boolean; data: IAdminHotel }, string>({
      query: (idOrSlug) => ({
        url: `/hotel/single-hotel/${idOrSlug}`,
        method: "GET",
      }),
      providesTags: [TagTypes.HOTELS],
    }),

    createHotel: builder.mutation<
      { success: boolean; message: string; data: any },
      FormData | Record<string, any>
    >({
      query: (body) => ({
        url: "/hotel/create-hotel",
        method: "POST",
        body,
      }),
      invalidatesTags: (result) => (result?.success ? [TagTypes.HOTELS] : []),
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Hotel created successfully");
        } catch (err: any) {
          ErrorToast(err?.error?.data?.message || err?.message || "Failed to create hotel");
        }
      },
    }),

    updateHotel: builder.mutation<
      { success: boolean; message: string; data: any },
      { id: string; data: FormData | Record<string, any> }
    >({
      query: ({ id, data }) => ({
        url: `/hotel/update-hotel/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result) => (result?.success ? [TagTypes.HOTELS] : []),
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Hotel updated successfully");
        } catch (err: any) {
          ErrorToast(err?.error?.data?.message || err?.message || "Failed to update hotel");
        }
      },
    }),

    changeHotelStatus: builder.mutation<
      { success: boolean; message: string; data: any },
      { id: string; status?: string }
    >({
      query: ({ id, status }) => ({
        url: `/hotel/change-status/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: (result) => (result?.success ? [TagTypes.HOTELS] : []),
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Hotel status updated");
        } catch (err: any) {
          ErrorToast(err?.error?.data?.message || err?.message || "Failed to update hotel status");
        }
      },
    }),

    deleteHotel: builder.mutation<
      { success: boolean; message: string; data: any },
      string
    >({
      query: (id) => ({
        url: `/hotel/delete-hotel/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result) => (result?.success ? [TagTypes.HOTELS] : []),
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Hotel deleted successfully");
        } catch (err: any) {
          ErrorToast(err?.error?.data?.message || err?.message || "Failed to delete hotel");
        }
      },
    }),
  }),
});

export const {
  useGetHotelsQuery,
  useGetHotelStatsQuery,
  useGetSingleHotelQuery,
  useCreateHotelMutation,
  useUpdateHotelMutation,
  useChangeHotelStatusMutation,
  useDeleteHotelMutation,
} = hotelApi;
