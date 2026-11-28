/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import { SuccessToast, ErrorToast } from "@/helpers/ValidationHelper";
import { IParam } from "@/types/global.type";
import {
  IGetPackageCategoriesResponse,
  IPackageCategoryQueryParams,
  ICreatePackageCategoryPayload,
  IUpdatePackageCategoryPayload,
  IGetPackageCategoryDropdownResponse,
} from "@/types/package-category.type";

export const packageCategoryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPackageCategoryDropdown: builder.query<IGetPackageCategoryDropdownResponse, void>({
      query: () => ({
        url: "/package-category/category-dropdown",
        method: "GET",
      }),
      providesTags: [TagTypes.PACKAGE_CATEGORIES],
    }),

    getPackageCategories: builder.query<
      IGetPackageCategoriesResponse,
      IPackageCategoryQueryParams | IParam[] | Record<string, any> | void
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
          url: "/package-category/all-categories",
          method: "GET",
          params: params,
        };
      },
      providesTags: [TagTypes.PACKAGE_CATEGORIES],
    }),

    createPackageCategory: builder.mutation<
      { success: boolean; message: string; data: any },
      ICreatePackageCategoryPayload
    >({
      query: (body) => ({
        url: "/package-category/create-category",
        method: "POST",
        body,
      }),
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.PACKAGE_CATEGORIES] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Package category created successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to create package category";
          ErrorToast(message);
        }
      },
    }),

    updatePackageCategory: builder.mutation<
      { success: boolean; message: string; data: any },
      IUpdatePackageCategoryPayload
    >({
      query: ({ categoryId, data }) => ({
        url: `/package-category/update-category/${categoryId}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.PACKAGE_CATEGORIES] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Package category updated successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to update package category";
          ErrorToast(message);
        }
      },
    }),

    deletePackageCategory: builder.mutation<
      { success: boolean; message: string; data: any },
      string
    >({
      query: (categoryId) => ({
        url: `/package-category/delete-category/${categoryId}`,
        method: "DELETE",
      }),
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.PACKAGE_CATEGORIES] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Package category deleted successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to delete package category";
          ErrorToast(message);
        }
      },
    }),
  }),
});

export const {
  useGetPackageCategoryDropdownQuery,
  useGetPackageCategoriesQuery,
  useCreatePackageCategoryMutation,
  useUpdatePackageCategoryMutation,
  useDeletePackageCategoryMutation,
} = packageCategoryApi;
