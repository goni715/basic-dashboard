/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import { SuccessToast, ErrorToast } from "@/helpers/ValidationHelper";
import { IParam } from "@/types/global.type";
import {
  IGetTestReportsResponse,
  IGetSingleTestReportResponse,
  ITestReportQueryParams,
} from "@/types/test-report.type";

export const testReportApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllTestReports: builder.query<
      IGetTestReportsResponse,
      ITestReportQueryParams | IParam[] | Record<string, any> | void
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
          url: "/test-report/all-reports",
          method: "GET",
          params: params,
        };
      },
      providesTags: [TagTypes.TEST_REPORTS, TagTypes.REPORTS],
    }),

    getSingleTestReport: builder.query<IGetSingleTestReportResponse, string>({
      query: (identifier) => ({
        url: `/test-report/single-report/${identifier}`,
        method: "GET",
      }),
      providesTags: [TagTypes.TEST_REPORTS, TagTypes.REPORTS],
    }),

    updateTestReport: builder.mutation<
      { success: boolean; message: string; data: any },
      { testReportId: string; data: any }
    >({
      query: ({ testReportId, data }) => ({
        url: `/test-report/update-report/${testReportId}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.TEST_REPORTS, TagTypes.REPORTS] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Test report updated successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to update test report";
          ErrorToast(message);
        }
      },
    }),

    deleteTestReport: builder.mutation<
      { success: boolean; message: string; data: any },
      string
    >({
      query: (testReportId) => ({
        url: `/test-report/delete-report/${testReportId}`,
        method: "DELETE",
      }),
      invalidatesTags: (result) =>
        result?.success ? [TagTypes.TEST_REPORTS, TagTypes.REPORTS] : [],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Test report deleted successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to delete test report";
          ErrorToast(message);
        }
      },
    }),
  }),
});

export const {
  useGetAllTestReportsQuery,
  useGetSingleTestReportQuery,
  useUpdateTestReportMutation,
  useDeleteTestReportMutation,
} = testReportApi;
