import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { CREATE_ALERT, UPCOMING_API } from '.././Api';
import { LOCAL_URL, SERVER_URL } from './baseurl';

export const CreateAlertConnect = createApi({
  reducerPath: 'alertCreationApi',
  baseQuery: fetchBaseQuery({
    baseUrl: SERVER_URL,//'https://newwebsitetest.adityatrading.in',//LOCAL_URL,
  }),
  tagTypes: ['Create Alert'],
  endpoints: (builder) => ({
    createAlert: builder.mutation({
      query: (
        //alertData,
        {
          ticker_code,
          tokenID,
          segment,
          exchange,
          type,
          value,
          frequency,
          triggerName,
        }
      ) => ({
        url: 'api/create-alert/',
        method: 'POST',
        body: {
          ticker_code,
          tokenID,
          segment,
          exchange,
          type,
          value,
          frequency,
          triggerName,
        },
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
