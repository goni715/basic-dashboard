/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import { SuccessToast, ErrorToast } from "@/helpers/ValidationHelper";
import { IParam } from "@/types/global.type";
import {
  IGetTipCategoriesResponse,
  ITipCategoryQueryParams,
  ICreateTipCategoryPayload,
  IUpdateTipCategoryPayload,
  IGetCategoryDropdownResponse,
} from "@/types/tip-category.type";

export const tipCategoryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCategoryDropdown: builder.query<IGetCategoryDropdownResponse, void>({
      query: () => ({
        url: "/tip-category/category-dropdown",
        method: "GET",
      }),
      providesTags: [TagTypes.TIP_CATEGORIES],
    }),

    getTipCategories: builder.query<
      IGetTipCategoriesResponse,
      ITipCategoryQueryParams | IParam[] | Record<string, any> | void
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
          url: "/tip-category/all-categories",
          method: "GET",
          params: params,
        };
      },
      providesTags: [TagTypes.TIP_CATEGORIES],
    }),

    createTipCategory: builder.mutation<
      { success: boolean; message: string; data: any },
      ICreateTipCategoryPayload
    >({
      query: (body) => ({
        url: "/tip-category/create-category",
        method: "POST",
        body,
      }),
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.TIP_CATEGORIES] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Tip category created successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to create tip category";
          ErrorToast(message);
        }
      },
    }),

    updateTipCategory: builder.mutation<
      { success: boolean; message: string; data: any },
      IUpdateTipCategoryPayload
    >({
      query: ({ categoryId, data }) => ({
        url: `/tip-category/update-category/${categoryId}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.TIP_CATEGORIES] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Tip category updated successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to update tip category";
          ErrorToast(message);
        }
      },
    }),

    deleteTipCategory: builder.mutation<
      { success: boolean; message: string; data: any },
      string
    >({
      query: (categoryId) => ({
        url: `/tip-category/delete-category/${categoryId}`,
        method: "DELETE",
      }),
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.TIP_CATEGORIES] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Tip category deleted successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to delete tip category";
          ErrorToast(message);
        }
      },
    }),
  }),
});

export const {
  useGetCategoryDropdownQuery,
  useGetTipCategoriesQuery,
  useCreateTipCategoryMutation,
  useUpdateTipCategoryMutation,
  useDeleteTipCategoryMutation,
} = tipCategoryApi;
