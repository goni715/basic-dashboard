import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import { SuccessToast, ErrorToast } from "@/helpers/ValidationHelper";

export type TJourneyStage = "planning" | "treatment" | "recovery";
export type TJourneyInquiryStatus =
  | "open"
  | "in-progress"
  | "resolved"
  | "closed";

export interface IJourneyInquiryItem {
  _id: string;
  inquiryCode: string;
  journeyStage: TJourneyStage;
  fullName: string;
  email?: string;
  phone: string;
  treatmentInterest: string;
  preferredCountry?: string;
  budget?: string;
  inquiryDetails: string;
  adminNote?: string;
  status: TJourneyInquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface IJourneyInquiriesResponse {
  success: boolean;
  message?: string;
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  stats?: {
    total: number;
    open: number;
    inProgress: number;
    resolved: number;
  };
  data: IJourneyInquiryItem[];
}

export const journeyInquiryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getJourneyInquiries: builder.query<
      IJourneyInquiriesResponse,
      Record<string, string | number | undefined> | void
    >({
      query: (args) => {
        const params = new URLSearchParams();
        if (args && typeof args === "object") {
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
          url: "/journey-inquiry/all-inquiries",
          method: "GET",
          params,
        };
      },
      providesTags: [TagTypes.JOURNEY_INQUIRIES],
    }),

    updateJourneyInquiryStatus: builder.mutation<
      { success: boolean; message?: string },
      { id: string; status?: TJourneyInquiryStatus; adminNote?: string }
    >({
      query: ({ id, status, adminNote }) => ({
        url: `/journey-inquiry/update-status/${id}`,
        method: "PATCH",
        body: { status, adminNote },
      }),
      invalidatesTags: [TagTypes.JOURNEY_INQUIRIES],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(
            res?.data?.message || "Journey inquiry updated successfully."
          );
        } catch (err: unknown) {
          const errorObj = err as {
            error?: { data?: { message?: string } };
          };
          ErrorToast(
            errorObj?.error?.data?.message || "Failed to update inquiry"
          );
        }
      },
    }),

    deleteJourneyInquiry: builder.mutation<
      { success: boolean; message?: string },
      string
    >({
      query: (id) => ({
        url: `/journey-inquiry/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [TagTypes.JOURNEY_INQUIRIES],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(
            res?.data?.message || "Journey inquiry deleted successfully."
          );
        } catch (err: unknown) {
          const errorObj = err as {
            error?: { data?: { message?: string } };
          };
          ErrorToast(
            errorObj?.error?.data?.message || "Failed to delete inquiry"
          );
        }
      },
    }),
  }),
});

export const {
  useGetJourneyInquiriesQuery,
  useUpdateJourneyInquiryStatusMutation,
  useDeleteJourneyInquiryMutation,
} = journeyInquiryApi;
