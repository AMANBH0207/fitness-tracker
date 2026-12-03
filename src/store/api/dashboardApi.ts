import { baseApi } from "./baseApi";

export interface DashboardResponse {
  success: boolean;

  greeting: {
    name: string;
    message: string;
    date: string;
  };

  metrics: {
    steps: {
      today: number;
      goal: number;
    };

    weight: {
      current: number;
    };

    calories: {
      consumed: number;
      goal: number;
    };

    water: {
      consumed: number;
      goal: number;
    };
  };

  charts: {
    steps: any[];
    weight: any[];
  };

  workout: any;

  activities: any[];
}

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    dashboard: builder.query<DashboardResponse, void>({
      query: () => ({
        url: "/dashboard",
        method: "GET",
      }),

      providesTags: ["Dashboard"],
    }),
  }),
});

export const {
  useDashboardQuery,
} = dashboardApi;