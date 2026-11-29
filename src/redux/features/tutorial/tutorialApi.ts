/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import {
  IGetTutorialsResponse,
  IGetTutorialStatsResponse,
  IAdminTutorial,
} from "@/types/admin-tutorial.type";

export const tutorialApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTutorials: builder.query<
      IGetTutorialsResponse,
      Record<string, any> | void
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
          url: "/tutorial/all-tutorials",
          method: "GET",
          params,
        };
      },
      providesTags: [TagTypes.TUTORIALS],
    }),

    getTutorialStats: builder.query<IGetTutorialStatsResponse, void>({
      query: () => ({
        url: "/tutorial/stats",
        method: "GET",
      }),
      providesTags: [TagTypes.TUTORIALS],
    }),

    getTutorialById: builder.query<{ success: boolean; data: IAdminTutorial }, string>({
      query: (id) => ({
        url: `/tutorial/single-tutorial/${id}`,
        method: "GET",
      }),
      providesTags: [TagTypes.TUTORIALS],
    }),

    createTutorial: builder.mutation<
      { success: boolean; message: string; data: IAdminTutorial },
      Partial<IAdminTutorial>
    >({
      query: (data) => ({
        url: "/tutorial/create-tutorial",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [TagTypes.TUTORIALS],
    }),

    updateTutorial: builder.mutation<
      { success: boolean; message: string; data: IAdminTutorial },
      { id: string; data: Partial<IAdminTutorial> }
    >({
      query: ({ id, data }) => ({
        url: `/tutorial/update-tutorial/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [TagTypes.TUTORIALS],
    }),

    deleteTutorial: builder.mutation<
      { success: boolean; message: string },
      string
    >({
      query: (id) => ({
        url: `/tutorial/delete-tutorial/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [TagTypes.TUTORIALS],
    }),
  }),
});

export const {
  useGetTutorialsQuery,
  useGetTutorialStatsQuery,
  useGetTutorialByIdQuery,
  useCreateTutorialMutation,
  useUpdateTutorialMutation,
  useDeleteTutorialMutation,
} = tutorialApi;
