import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { CIRCULAR_API } from '.././Api';
import { BASE_URL, SERVER_URL } from './baseurl';

export const circularsAPI = createApi({
  reducerPath: 'circularsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: SERVER_URL,
  }),
  tagTypes: ['Circular'],
  endpoints: (builder) => ({
    circulars: builder.query({
      query: () => ({
        method: 'GET',
        url: CIRCULAR_API,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
      }),
      providesTags: ['Circular'],
    }),
  }),
});

export const { useCircularsQuery } = circularsAPI;

export default circularsAPI;
