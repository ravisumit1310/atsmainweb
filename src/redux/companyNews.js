import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { COMPANY_NEWS_API } from './baseurl';

// Create an API slice
export const companynewsApi = createApi({
  reducerPath: 'companynewsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: COMPANY_NEWS_API,
  }),
  endpoints: (builder) => ({
    companyNews: builder.mutation({
      query: ({ exchange, segment, tickerCode, fundamentalReport }) => ({
        method: 'POST',
        body: { exchange, segment, tickerCode, fundamentalReport },
      }),
    }),
  }),
});

// Export the auto-generated hook for the `generateOtp` mutation
export const { useCompanyNewsMutation } = companynewsApi;

export default companynewsApi;
