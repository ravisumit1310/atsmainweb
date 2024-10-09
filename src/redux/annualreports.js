import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from './baseurl';
import { ANNUAL_REPORT_API } from '../Api';

// Create an API slice
export const annualReportsApi = createApi({
  reducerPath: 'annualReports',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
  }),
  endpoints: (builder) => ({
    getannualReports: builder.mutation({
      query: ({ tickerCode }) => ({
        method: 'POST',
        url: ANNUAL_REPORT_API,
        body: { tickerCode },
      }),
    }),
  }),
});

// Export the auto-generated hook for the `generateOtp` mutation
export const { useGetannualReportsMutation } = annualReportsApi;

export default annualReportsApi;
