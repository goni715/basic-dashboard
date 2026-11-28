/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import { SuccessToast, ErrorToast } from "@/helpers/ValidationHelper";
import { IParam } from "@/types/global.type";
import {
  IGetDiagnosticTestsResponse,
  ICreateDiagnosticTestPayload,
  IUpdateDiagnosticTestPayload,
  IDiagnosticTestItem,
} from "@/types/diagnostic-test.type";

export const diagnosticTestApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDiagnosticTests: builder.query<
      IGetDiagnosticTestsResponse,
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
          url: "/diagnostic-test/all-tests",
          method: "GET",
          params: params,
        };
      },
      providesTags: [TagTypes.DIAGNOSTIC_TESTS],
    }),

    getDiagnosticTestById: builder.query<
      { success: boolean; data: IDiagnosticTestItem },
      string
    >({
      query: (id) => ({
        url: `/diagnostic-test/single-test/${id}`,
        method: "GET",
      }),
      providesTags: [TagTypes.DIAGNOSTIC_TESTS],
    }),

    createDiagnosticTest: builder.mutation<any, ICreateDiagnosticTestPayload>({
      query: (data) => ({
        url: "/diagnostic-test/create-test",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [TagTypes.DIAGNOSTIC_TESTS, TagTypes.LABORATORIES],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Diagnostic test created successfully!");
        } catch (err: any) {
          const msg =
            err?.error?.data?.message ||
            err?.error?.data?.errorMessages?.[0]?.message ||
            "Failed to create diagnostic test.";
          ErrorToast(msg);
        }
      },
    }),

    updateDiagnosticTest: builder.mutation<
      any,
      { id: string; data: IUpdateDiagnosticTestPayload }
    >({
      query: ({ id, data }) => ({
        url: `/diagnostic-test/update-test/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [TagTypes.DIAGNOSTIC_TESTS, TagTypes.LABORATORIES],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Diagnostic test updated successfully!");
        } catch (err: any) {
          const msg =
            err?.error?.data?.message ||
            err?.error?.data?.errorMessages?.[0]?.message ||
            "Failed to update diagnostic test.";
          ErrorToast(msg);
        }
      },
    }),

    deleteDiagnosticTest: builder.mutation<any, string>({
      query: (id) => ({
        url: `/diagnostic-test/delete-test/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [TagTypes.DIAGNOSTIC_TESTS, TagTypes.LABORATORIES],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Diagnostic test deleted successfully!");
        } catch (err: any) {
          const msg =
            err?.error?.data?.message ||
            err?.error?.data?.errorMessages?.[0]?.message ||
            "Failed to delete diagnostic test.";
          ErrorToast(msg);
        }
      },
    }),
  }),
});

export const {
  useGetDiagnosticTestsQuery,
  useGetDiagnosticTestByIdQuery,
  useCreateDiagnosticTestMutation,
  useUpdateDiagnosticTestMutation,
  useDeleteDiagnosticTestMutation,
} = diagnosticTestApi;
