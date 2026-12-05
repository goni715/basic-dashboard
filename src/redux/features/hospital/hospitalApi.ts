/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import { ErrorToast, SuccessToast } from "@/helpers/ValidationHelper";
import { IParam } from "@/types/global.type";
import {
  IGetHospitalsResponse,
  IHospitalQueryParams,
} from "@/types/hospital.type";
import { IGetDoctorsResponse } from "@/types/doctor.type";
import {
  SetCreateHospitalError,
  SetUpdateHospitalError,
  SetDeleteHospitalError,
} from "./hospitalSlice";

const createHospitalFormData = (data: Record<string, unknown>) => {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    if (value instanceof File) {
      formData.append(key, value);
    } else if (typeof value === "object") {
      formData.append(key, JSON.stringify(value));
    } else {
      formData.append(key, String(value));
    }
  });
  return formData;
};

export const hospitalApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getHospitals: builder.query<
      IGetHospitalsResponse,
      IHospitalQueryParams | IParam[] | Record<string, any> | void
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
          url: "/hospital/get-hospitals",
          method: "GET",
          params: params,
        };
      },
      providesTags: [TagTypes.HOSPITALS],
    }),

    getHospitalById: builder.query({
      query: (hospitalId: string) => ({
        url: `/hospital/get-hospital/${hospitalId}`,
        method: "GET",
      }),
      providesTags: [TagTypes.HOSPITALS],
    }),

    getDoctorsByHospital: builder.query<
      IGetDoctorsResponse,
      { hospitalId: string; page?: number; limit?: number; searchTerm?: string }
    >({
      query: ({ hospitalId, page, limit, searchTerm }) => ({
        url: `/hospital-doctor/doctors-by-hospital/${hospitalId}`,
        method: "GET",
        params: {
          ...(page ? { page } : {}),
          ...(limit ? { limit } : {}),
          ...(searchTerm?.trim() ? { searchTerm: searchTerm.trim() } : {}),
        },
      }),
      providesTags: [TagTypes.DOCTORS, TagTypes.HOSPITALS],
    }),

    assignDoctorToHospital: builder.mutation<
      { success: boolean; message: string; data: any },
      { hospitalId: string; doctorUserId: string }
    >({
      query: (body) => ({
        url: "/hospital-doctor/assign-doctor",
        method: "POST",
        body,
      }),
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.HOSPITALS, TagTypes.DOCTORS] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          if (res?.data?.success) {
            SuccessToast(res?.data?.message || "Doctor assigned to hospital");
          } else {
            ErrorToast(res?.data?.message || "Failed to assign doctor");
          }
        } catch (err: any) {
          ErrorToast(
            err?.error?.data?.message || err?.message || "Failed to assign doctor"
          );
        }
      },
    }),

    removeDoctorFromHospital: builder.mutation<
      { success: boolean; message: string; data: any },
      { hospitalId: string; doctorUserId: string }
    >({
      query: (body) => ({
        url: "/hospital-doctor/remove-doctor",
        method: "DELETE",
        body,
      }),
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.HOSPITALS, TagTypes.DOCTORS] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          if (res?.data?.success) {
            SuccessToast(res?.data?.message || "Doctor removed from hospital");
          } else {
            ErrorToast(res?.data?.message || "Failed to remove doctor");
          }
        } catch (err: any) {
          ErrorToast(
            err?.error?.data?.message || err?.message || "Failed to remove doctor"
          );
        }
      },
    }),

    createHospital: builder.mutation({
      query: (data) => {
        let body = data;
        if (!(data instanceof FormData) && data?.image instanceof File) {
          body = createHospitalFormData(data);
        }
        return {
          url: "/hospital/create-hospital",
          method: "POST",
          body,
        };
      },
      invalidatesTags: (result) => {
        if (result?.success) {
          return [TagTypes.HOSPITALS];
        }
        return [];
      },
      async onQueryStarted(_arg, { queryFulfilled, dispatch }) {
        try {
          await queryFulfilled;
          SuccessToast("Hospital added successfully");
        } catch (err: any) {
          const status = err?.error?.status;
          const message =
            err?.error?.data?.message ||
            err?.error?.data?.error ||
            "Something Went Wrong";
          if (status === 500) {
            dispatch(SetCreateHospitalError("Something Went Wrong"));
            ErrorToast("Something Went Wrong");
          } else {
            dispatch(SetCreateHospitalError(message));
            ErrorToast(message);
          }
        }
      },
    }),

    updateHospital: builder.mutation({
      query: ({ id, data }) => {
        let body = data;
        if (!(data instanceof FormData) && data?.image instanceof File) {
          body = createHospitalFormData(data);
        }
        return {
          url: `/hospital/update-hospital/${id}`,
          method: "PATCH",
          body,
        };
      },
      invalidatesTags: (result) => {
        if (result?.success) {
          return [TagTypes.HOSPITALS];
        }
        return [];
      },
      async onQueryStarted(_arg, { queryFulfilled, dispatch }) {
        try {
          await queryFulfilled;
          SuccessToast("Hospital updated successfully");
        } catch (err: any) {
          const status = err?.error?.status;
          const message =
            err?.error?.data?.message ||
            err?.error?.data?.error ||
            "Something Went Wrong";
          if (status === 500) {
            dispatch(SetUpdateHospitalError("Something Went Wrong"));
            ErrorToast("Something Went Wrong");
          } else {
            dispatch(SetUpdateHospitalError(message));
            ErrorToast(message);
          }
        }
      },
    }),

    deleteHospital: builder.mutation({
      query: (id) => ({
        url: `/hospital/delete-hospital/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result) => {
        if (result?.success) {
          return [TagTypes.HOSPITALS];
        }
        return [];
      },
      async onQueryStarted(_arg, { queryFulfilled, dispatch }) {
        try {
          await queryFulfilled;
          SuccessToast("Hospital deleted successfully");
        } catch (err: any) {
          const status = err?.error?.status;
          const message =
            err?.error?.data?.message ||
            err?.error?.data?.error ||
            "Something Went Wrong";
          if (status === 500) {
            dispatch(SetDeleteHospitalError("Something Went Wrong"));
            ErrorToast("Something Went Wrong");
          } else {
            dispatch(SetDeleteHospitalError(message));
            ErrorToast(message);
          }
        }
      },
    }),

    changeHospitalStatus: builder.mutation<
      { success: boolean; message: string; data: any },
      {
        hospitalId: string;
        status: "published" | "draft" | "archive";
      }
    >({
      query: ({ hospitalId, status }) => ({
        url: `/hospital/update-hospital/${hospitalId}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: (result) => {
        if (result?.success) {
          return [TagTypes.HOSPITALS];
        }
        return [];
      },
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(
            res?.data?.message || "Hospital status updated successfully"
          );
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.error?.data?.error ||
            "Failed to update hospital status";
          ErrorToast(message);
        }
      },
    }),

    addHospitalDoctor: builder.mutation<
      { success: boolean; message: string; data: any },
      { hospitalId: string; data: FormData | Record<string, any> }
    >({
      query: ({ hospitalId, data }) => ({
        url: `/hospital/add-doctor/${hospitalId}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: (result) => (result?.success ? [TagTypes.HOSPITALS] : []),
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Doctor added to hospital successfully");
        } catch (err: any) {
          ErrorToast(err?.error?.data?.message || err?.message || "Failed to add doctor");
        }
      },
    }),

    updateHospitalDoctor: builder.mutation<
      { success: boolean; message: string; data: any },
      { hospitalId: string; doctorId: string; data: FormData | Record<string, any> }
    >({
      query: ({ hospitalId, doctorId, data }) => ({
        url: `/hospital/update-doctor/${hospitalId}/${doctorId}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result) => (result?.success ? [TagTypes.HOSPITALS] : []),
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Doctor updated successfully");
        } catch (err: any) {
          ErrorToast(err?.error?.data?.message || err?.message || "Failed to update doctor");
        }
      },
    }),

    deleteHospitalDoctor: builder.mutation<
      { success: boolean; message: string; data: any },
      { hospitalId: string; doctorId: string }
    >({
      query: ({ hospitalId, doctorId }) => ({
        url: `/hospital/delete-doctor/${hospitalId}/${doctorId}`,
        method: "DELETE",
      }),
      invalidatesTags: (result) => (result?.success ? [TagTypes.HOSPITALS] : []),
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Doctor removed successfully");
        } catch (err: any) {
          ErrorToast(err?.error?.data?.message || err?.message || "Failed to remove doctor");
        }
      },
    }),
  }),
});

export const {
  useGetHospitalsQuery,
  useGetHospitalByIdQuery,
  useGetDoctorsByHospitalQuery,
  useAssignDoctorToHospitalMutation,
  useRemoveDoctorFromHospitalMutation,
  useCreateHospitalMutation,
  useUpdateHospitalMutation,
  useDeleteHospitalMutation,
  useChangeHospitalStatusMutation,
  useAddHospitalDoctorMutation,
  useUpdateHospitalDoctorMutation,
  useDeleteHospitalDoctorMutation,
} = hospitalApi;
