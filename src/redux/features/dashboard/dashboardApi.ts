/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import { IDashboardStatsResponse, IModuleOverviewResponse } from "@/types/dashboard";

export const dashboardApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getStats: builder.query<IDashboardStatsResponse, void>({
      query: () => ({
        url: "/dashboard/stats",
        method: "GET",
      }),
      providesTags: [TagTypes.DASHBOARD, TagTypes.SHOPS, TagTypes.USERS],
    }),
    getModuleOverview: builder.query<IModuleOverviewResponse, void>({
      query: () => ({
        url: "/dashboard/module-overview",
        method: "GET",
      }),
      providesTags: [TagTypes.DASHBOARD],
    }),
  }),
});

export const { useGetStatsQuery, useGetModuleOverviewQuery } = dashboardApi;
