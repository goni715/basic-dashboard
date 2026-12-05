/* eslint-disable @next/next/no-location-assign-relative-destination */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { BASE_URL } from "@/constants/global.constant";
import TagTypes from "@/constants/tagType.constant";
import { clearSession, getToken, setToken } from "@/helpers/SessionHelper";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
    baseUrl: BASE_URL,
    credentials: "include",
    prepareHeaders: async (headers) => {
        const token = getToken();
        if (token) {
            headers.set("Authorization", `${token}`);
        }
        return headers;
    },
});

const redirectToLogin = () => {
    clearSession();
    if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        window.location.href = "/login";
    }
};

export const apiSlice = createApi({
    reducerPath: "api",
    baseQuery: async (args, api, extraOptions) => {
        let result = await baseQuery(args, api, extraOptions);
        if (result?.error?.status === 401) {
            let refreshResponse: Response;
            try {
                refreshResponse = await fetch(`${BASE_URL}/auth/refresh-token`, {
                    method: "POST",
                    credentials: "include",
                });
            } catch {
                redirectToLogin();
                return result;
            }

            if (!refreshResponse.ok) {
                redirectToLogin();
                return result;
            }

            let data;
            try {
                data = await refreshResponse.json();
            } catch {
                redirectToLogin();
                return result;
            }

            const accessToken = data?.data?.accessToken;
            if (typeof accessToken !== "string" || !accessToken.trim()) {
                redirectToLogin();
                return result;
            }

            setToken(accessToken);
            result = await baseQuery(args, api, extraOptions);
            if (result?.error?.status === 401) {
                redirectToLogin();
            }
        }
        return result;
    },
    tagTypes: Object.values(TagTypes), //TagS WhiteLists
    endpoints: (_builder) => ({}),
});