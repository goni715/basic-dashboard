/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiSlice } from "../api/apiSlice";
import TagTypes from "@/constants/tagType.constant";
import { SuccessToast, ErrorToast } from "@/helpers/ValidationHelper";
import { IParam } from "@/types/global.type";
import {
  IGetBlogsResponse,
  IBlogQueryParams,
  ICreateBlogPayload,
} from "@/types/blog.type";

export const blogApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getBlogs: builder.query<
      IGetBlogsResponse,
      IBlogQueryParams | IParam[] | Record<string, any> | void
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
          url: "/blog/all-blogs",
          method: "GET",
          params: params,
        };
      },
      providesTags: [TagTypes.BLOGS],
    }),

    createBlog: builder.mutation<
      { success: boolean; message: string; data: any },
      ICreateBlogPayload | FormData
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
          url: "/blog/create-blog",
          method: "POST",
          body,
        };
      },
      invalidatesTags: (result) => (result?.success ? [TagTypes.BLOGS] : []),
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          SuccessToast(res?.data?.message || "Blog created successfully");
        } catch (err: any) {
          const message =
            err?.error?.data?.message ||
            err?.message ||
            "Failed to create blog";
          ErrorToast(message);
        }
      },
    }),
  }),
});

export const { useGetBlogsQuery, useCreateBlogMutation } = blogApi;
