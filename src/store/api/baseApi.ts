import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({
        baseUrl: "/api",
        credentials: "include", // sends HttpOnly cookie
    }),
    tagTypes: [
        "User",
        "Workout",
        "Weight",
        "Water",
        "Calories",
        "Dashboard"
    ],
    endpoints: () => ({}),
});