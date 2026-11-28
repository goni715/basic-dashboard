/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import { SuccessToast, ErrorToast } from "@/helpers/ValidationHelper";
import { IParam } from "@/types/global.type";
import {
  IGetPackagesResponse,
  IGetSinglePackageResponse,
  IPackageQueryParams,
  ICreatePackagePayload,
  IUpdatePackagePayload,
} from "@/types/package.type";

export const packageApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPackages: builder.query<
      IGetPackagesResponse,
      IPackageQueryParams | IParam[] | Record<string, any> | void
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
          url: "/package/all-packages",
          method: "GET",
          params: params,
        };
      },
      providesTags: [TagTypes.PACKAGES],
    }),

    getSinglePackage: builder.query<IGetSinglePackageResponse, string>({
      query: (id) => ({
        url: `/package/single-package/${id}`,
        method: "GET",
      }),
      providesTags: [TagTypes.PACKAGES],
    }),

    createPackage: builder.mutation<
      { success: boolean; message: string; data: any },
      ICreatePackagePayload | FormData
    >({
      query: (data) => {
        let body: any = data;
        if (!(data instanceof FormData)) {
          const formData = new FormData();
          Object.keys(data).forEach((key) => {
            const val = (data as any)[key];
            if (val !== undefined && val !== null) {
              if (typeof val === "object" && !(val instanceof File)) {
                formData.append(key, JSON.stringify(val));
              } else {
                formData.append(key, val);
              }
            }
          });
          body = formData;
        }
        return {
          url: "/package/create-package",
          method: "POST",
          body,
        };
      },
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.PACKAGES] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Medical package created successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to create medical package";
          ErrorToast(message);
        }
      },
    }),

    updatePackage: builder.mutation<
      { success: boolean; message: string; data: any },
      IUpdatePackagePayload
    >({
      query: ({ packageId, data }) => {
        let body: any = data;
        if (!(data instanceof FormData)) {
          const formData = new FormData();
          Object.keys(data).forEach((key) => {
            const val = (data as any)[key];
            if (val !== undefined && val !== null) {
              if (typeof val === "object" && !(val instanceof File)) {
                formData.append(key, JSON.stringify(val));
              } else {
                formData.append(key, val);
              }
            }
          });
          body = formData;
        }
        return {
          url: `/package/update-package/${packageId}`,
          method: "PATCH",
          body,
        };
      },
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.PACKAGES] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Package updated successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to update package";
          ErrorToast(message);
        }
      },
    }),

    updatePackageStatus: builder.mutation<
      { success: boolean; message: string; data: any },
      { packageId: string; status: string }
    >({
      query: ({ packageId, status }) => ({
        url: `/package/update-status/${packageId}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.PACKAGES] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Package status updated successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to update status";
          ErrorToast(message);
        }
      },
    }),

    deletePackage: builder.mutation<
      { success: boolean; message: string; data: any },
      string
    >({
      query: (packageId) => ({
        url: `/package/delete-package/${packageId}`,
        method: "DELETE",
      }),
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.PACKAGES] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Package deleted successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to delete package";
          ErrorToast(message);
        }
      },
    }),
  }),
});

export const {
  useGetPackagesQuery,
  useGetSinglePackageQuery,
  useCreatePackageMutation,
  useUpdatePackageMutation,
  useUpdatePackageStatusMutation,
  useDeletePackageMutation,
} = packageApi;
