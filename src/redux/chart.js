import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { CHART_API } from './baseurl';

// Create an API slice
export const chartApi = createApi({
  reducerPath: 'chartApi',
  baseQuery: fetchBaseQuery({
    baseUrl: CHART_API,
  }),
  endpoints: (builder) => ({
    createChart: builder.mutation({
      query: ({ ticker, period }) => ({
        method: 'POST',
        body: { ticker, period },
      }),
    }),
  }),
});

// Export the auto-generated hook for the `generateOtp` mutation
export const { useCreateChartMutation } = chartApi;

export default chartApi;
