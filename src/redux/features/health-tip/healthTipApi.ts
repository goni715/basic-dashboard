/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import { SuccessToast, ErrorToast } from "@/helpers/ValidationHelper";
import { IParam } from "@/types/global.type";
import {
  IGetHealthTipsResponse,
  IGetSingleHealthTipResponse,
  IHealthTipQueryParams,
  ICreateHealthTipPayload,
  IUpdateHealthTipPayload,
} from "@/types/health-tip.type";

export const healthTipApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getHealthTips: builder.query<
      IGetHealthTipsResponse,
      IHealthTipQueryParams | IParam[] | Record<string, any> | void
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
          url: "/health-tip/all-tips",
          method: "GET",
          params: params,
        };
      },
      providesTags: [TagTypes.HEALTH_TIPS],
    }),

    getSingleHealthTip: builder.query<IGetSingleHealthTipResponse, string>({
      query: (id) => ({
        url: `/health-tip/single-tip/${id}`,
        method: "GET",
      }),
      providesTags: [TagTypes.HEALTH_TIPS],
    }),

    createHealthTip: builder.mutation<
      { success: boolean; message: string; data: any },
      ICreateHealthTipPayload | FormData
    >({
      query: (data) => {
        let body: any = data;
        if (!(data instanceof FormData)) {
          const formData = new FormData();
          Object.keys(data).forEach((key) => {
            const val = (data as any)[key];
            if (val !== undefined && val !== null) {
              formData.append(key, val);
            }
          });
          body = formData;
        }
        return {
          url: "/health-tip/create-health-tip",
          method: "POST",
          body,
        };
      },
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.HEALTH_TIPS] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Health tip created successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to create health tip";
          ErrorToast(message);
        }
      },
    }),

    updateHealthTip: builder.mutation<
      { success: boolean; message: string; data: any },
      IUpdateHealthTipPayload
    >({
      query: ({ id, data }) => {
        let body: any = data;
        if (!(data instanceof FormData)) {
          const formData = new FormData();
          Object.keys(data).forEach((key) => {
            const val = (data as any)[key];
            if (val !== undefined && val !== null) {
              formData.append(key, val);
            }
          });
          body = formData;
        }
        return {
          url: `/health-tip/update-health-tip/${id}`,
          method: "PATCH",
          body,
        };
      },
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.HEALTH_TIPS] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Health tip updated successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to update health tip";
          ErrorToast(message);
        }
      },
    }),

    deleteHealthTip: builder.mutation<
      { success: boolean; message: string; data: any },
      string
    >({
      query: (id) => ({
        url: `/health-tip/delete-health-tip/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.HEALTH_TIPS] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Health tip deleted successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to delete health tip";
          ErrorToast(message);
        }
      },
    }),
  }),
});

export const {
  useGetHealthTipsQuery,
  useGetSingleHealthTipQuery,
  useCreateHealthTipMutation,
  useUpdateHealthTipMutation,
  useDeleteHealthTipMutation,
} = healthTipApi;
