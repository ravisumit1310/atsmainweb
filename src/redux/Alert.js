import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { CREATE_ALERT, UPCOMING_API } from '.././Api';
import { SERVER_URL } from './baseurl';

export const CreateAlertConnect = createApi({
  reducerPath: 'alertCreationApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://newwebsitetest.adityatrading.in',//SERVER_URL,
  }),
  tagTypes: ['Create Alert'],
  endpoints: (builder) => ({
    createAlert: builder.mutation({
      query: (alertData) => ({
        url: '/api/create-alert/',
        method: 'POST',
        body: alertData,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
      }),
      invalidatesTags: ['Create Alert'],
    }),
  }),
});

export const { useCreateAlertMutation } = CreateAlertConnect;

export default CreateAlertConnect;
