import { baseApi } from "./baseApi";

interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
}

interface MeUser {
    id: string;
    name: string;
    email: string;
}

interface SignupRequest {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}

interface LoginRequest {
    email: string;
    password: string;
}

interface AuthResponse {
    success: boolean;
    message: string;
    user: User;
}

interface MeResponse {
    success: boolean;
    message: string;
    user: MeUser;
}

export const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        signup: builder.mutation<AuthResponse, SignupRequest>({
            query: (body) => ({
                url: "/auth/signup",
                method: "POST",
                body,
            }),
        }),

        login: builder.mutation<AuthResponse, LoginRequest>({
            query: (body) => ({
                url: "/auth/login",
                method: "POST",
                body,
            }),
            invalidatesTags: ["User"],
        }),

        logout: builder.mutation<{ success: boolean; message: string }, void>({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
            invalidatesTags: ["User"],
        }),

        me: builder.query<MeResponse, void>({
            query: () => "/auth/me",
            providesTags: ["User"],
        }),

    }),
});

export const {
    useSignupMutation,
    useLoginMutation,
    useLogoutMutation,
    useMeQuery,
} = authApi;