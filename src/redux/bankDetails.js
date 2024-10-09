import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from './baseurl';
import { BANK_API } from '../Api';
export const userProfileBankApi = createApi({
  reducerPath: 'userProfileBankApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
  }),
  endpoints: (builder) => ({
    // Define a POST mutation for bank modification
    bankModification: builder.mutation({
      query: (body) => ({
        url: BANK_API, // Your Django endpoint
        method: 'POST',
        body, // Pass the body including clientCode
        headers: {
          'Content-Type': 'application/json', // Set the headers to JSON
        },
      }),
    }),
  }),
});

// Export the auto-generated hook for the `bankModification` mutation
export const { useBankModificationMutation } = userProfileBankApi;

export default userProfileBankApi;
