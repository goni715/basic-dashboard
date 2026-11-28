/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import { SuccessToast, ErrorToast } from "@/helpers/ValidationHelper";
import { IParam } from "@/types/global.type";
import {
  IGetComparisonsResponse,
  IComparisonStatsResponse,
  ICreateComparisonPayload,
  IUpdateComparisonPayload,
  IComparisonItem,
} from "@/types/comparison.type";

export const comparisonApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getComparisons: builder.query<
      IGetComparisonsResponse,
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
          url: "/comparison/comparisons",
          method: "GET",
          params: params,
        };
      },
      providesTags: [TagTypes.COMPARISONS],
    }),

    getComparisonById: builder.query<
      { success: boolean; data: IComparisonItem },
      string
    >({
      query: (id) => ({
        url: `/comparison/get-comparison/${id}`,
        method: "GET",
      }),
      providesTags: [TagTypes.COMPARISONS],
    }),

    getComparisonStats: builder.query<IComparisonStatsResponse, void>({
      query: () => ({
        url: "/comparison/stats",
        method: "GET",
      }),
      providesTags: [TagTypes.COMPARISONS],
    }),

    createComparison: builder.mutation<any, ICreateComparisonPayload>({
      query: (data) => ({
        url: "/comparison/create-comparison",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [TagTypes.COMPARISONS],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Cost comparison created successfully!");
        } catch (err: any) {
          const msg =
            err?.error?.data?.message ||
            err?.error?.data?.errorMessages?.[0]?.message ||
            "Failed to create comparison.";
          ErrorToast(msg);
        }
      },
    }),

    updateComparison: builder.mutation<
      any,
      { id: string; data: IUpdateComparisonPayload }
    >({
      query: ({ id, data }) => ({
        url: `/comparison/update-comparison/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [TagTypes.COMPARISONS],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Cost comparison updated successfully!");
        } catch (err: any) {
          const msg =
            err?.error?.data?.message ||
            err?.error?.data?.errorMessages?.[0]?.message ||
            "Failed to update comparison.";
          ErrorToast(msg);
        }
      },
    }),

    deleteComparison: builder.mutation<any, string>({
      query: (id) => ({
        url: `/comparison/delete-comparison/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [TagTypes.COMPARISONS],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Cost comparison deleted successfully!");
        } catch (err: any) {
          const msg =
            err?.error?.data?.message ||
            err?.error?.data?.errorMessages?.[0]?.message ||
            "Failed to delete comparison.";
          ErrorToast(msg);
        }
      },
    }),
  }),
});

export const {
  useGetComparisonsQuery,
  useGetComparisonByIdQuery,
  useGetComparisonStatsQuery,
  useCreateComparisonMutation,
  useUpdateComparisonMutation,
  useDeleteComparisonMutation,
} = comparisonApi;
