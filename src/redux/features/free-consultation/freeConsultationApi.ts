import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import {
  IFreeConsultationResponse,
  TFreeConsultationStatus,
} from "@/types/freeConsultation.type";
import { SuccessToast, ErrorToast } from "@/helpers/ValidationHelper";

export const freeConsultationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getFreeConsultations: builder.query<
      IFreeConsultationResponse,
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
          url: "/free-consultation/all",
          method: "GET",
          params,
        };
      },
      providesTags: [TagTypes.FREE_CONSULTATIONS],
    }),

    addFreeConsultationFollowUp: builder.mutation<
      { success: boolean; message?: string },
      { id: string; status?: TFreeConsultationStatus; note?: string }
    >({
      query: ({ id, status, note }) => ({
        url: `/free-consultation/follow-up/${id}`,
        method: "PATCH",
        body: { status, note },
      }),
      invalidatesTags: [TagTypes.FREE_CONSULTATIONS],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(
            res?.data?.message || "Follow-up activity saved successfully."
          );
        } catch (err: unknown) {
          const errorObj = err as {
            error?: { data?: { message?: string; error?: string } };
          };
          ErrorToast(
            errorObj?.error?.data?.message ||
              errorObj?.error?.data?.error ||
              "Failed to update follow-up"
          );
        }
      },
    }),

    deleteFreeConsultation: builder.mutation<
      { success: boolean; message?: string },
      string
    >({
      query: (id) => ({
        url: `/free-consultation/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [TagTypes.FREE_CONSULTATIONS],
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(
            res?.data?.message || "Free consultation deleted successfully."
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
  useGetFreeConsultationsQuery,
  useAddFreeConsultationFollowUpMutation,
  useDeleteFreeConsultationMutation,
} = freeConsultationApi;
