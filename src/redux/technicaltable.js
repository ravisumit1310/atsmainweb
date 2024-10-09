import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { TECHNICAL_NEWS_APi } from './baseurl';

// Create an API slice
export const technicalnewsApi = createApi({
  reducerPath: 'technicalnewsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: TECHNICAL_NEWS_APi,
  }),
  endpoints: (builder) => ({
    technicalNews: builder.mutation({
      query: ({ exchange, segment, tickerCode }) => ({
        method: 'POST',
        body: { exchange, segment, tickerCode },
      }),
    }),
  }),
});

// Export the auto-generated hook for the `generateOtp` mutation
export const { useTechnicalNewsMutation } = technicalnewsApi;

export default technicalnewsApi;
