/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import { SuccessToast, ErrorToast } from "@/helpers/ValidationHelper";
import { IParam } from "@/types/global.type";
import {
  IGetLaboratoriesResponse,
  IGetLaboratoryDropdownResponse,
  ICreateLaboratoryPayload,
  IUpdateLaboratoryPayload,
  ILaboratoryItem,
} from "@/types/laboratory.type";

export const laboratoryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getLaboratoryDropdown: builder.query<IGetLaboratoryDropdownResponse, void>({
      query: () => ({
        url: "/laboratory/dropdown",
        method: "GET",
      }),
      providesTags: [TagTypes.LABORATORIES],
    }),

    getLaboratories: builder.query<
      IGetLaboratoriesResponse,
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
          url: "/laboratory/all-laboratories",
          method: "GET",
          params: params,
        };
      },
      providesTags: [TagTypes.LABORATORIES],
    }),

    getLaboratoryById: builder.query<
      { success: boolean; data: ILaboratoryItem },
      string
    >({
      query: (id) => ({
        url: `/laboratory/single-laboratory/${id}`,
        method: "GET",
      }),
      providesTags: [TagTypes.LABORATORIES],
    }),

    createLaboratory: builder.mutation<any, ICreateLaboratoryPayload>({
      query: (data) => ({
        url: "/laboratory/create-laboratory",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [TagTypes.LABORATORIES],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Laboratory created successfully!");
        } catch (err: any) {
          const msg =
            err?.error?.data?.message ||
            err?.error?.data?.errorMessages?.[0]?.message ||
            "Failed to create laboratory.";
          ErrorToast(msg);
        }
      },
    }),

    updateLaboratory: builder.mutation<
      any,
      { id: string; data: IUpdateLaboratoryPayload }
    >({
      query: ({ id, data }) => ({
        url: `/laboratory/update-laboratory/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [TagTypes.LABORATORIES],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Laboratory updated successfully!");
        } catch (err: any) {
          const msg =
            err?.error?.data?.message ||
            err?.error?.data?.errorMessages?.[0]?.message ||
            "Failed to update laboratory.";
          ErrorToast(msg);
        }
      },
    }),

    deleteLaboratory: builder.mutation<any, string>({
      query: (id) => ({
        url: `/laboratory/delete-laboratory/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [TagTypes.LABORATORIES],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Laboratory deleted successfully!");
        } catch (err: any) {
          const msg =
            err?.error?.data?.message ||
            err?.error?.data?.errorMessages?.[0]?.message ||
            "Failed to delete laboratory.";
          ErrorToast(msg);
        }
      },
    }),
  }),
});

export const {
  useGetLaboratoriesQuery,
  useGetLaboratoryDropdownQuery,
  useGetLaboratoryByIdQuery,
  useCreateLaboratoryMutation,
  useUpdateLaboratoryMutation,
  useDeleteLaboratoryMutation,
} = laboratoryApi;
