import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from './baseurl';
import { MOBILE_API } from '../Api';
import Cookies from 'js-cookie';
// console.log(MOBILE_API);
// const getCsrfTokenFromCookie = () => {
//   var csrftoken = Cookies.get('csrftoken');
//   console.log(`CSRF Token: ${csrftoken}`);
//   console.log('All Cookies:', Cookies.get());
//   const csrfToken = Cookies.get('csrftoken'); // Adjust the cookie name if needed
//   console.log('CSRF Token:', csrfToken);
//   return csrfToken || '';
// };

// Set up API slice with headers including CSRF token
export const mobilemailApi = createApi({
  reducerPath: 'mobileApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      // If CSRF token is found, include it in the headers
      // if (csrfToken) {
      //   headers.set('X-CSRFToken', csrfToken); // Include CSRF token in the headers
      // }

      headers.set('Content-Type', 'application/json'); // Ensure content type is set
      return headers;
    },
    credentials: 'include', // Ensure credentials are included for cookie support
  }),
  endpoints: (builder) => ({
    mobileOtp: builder.mutation({
      query: ({ clientCode, event }) => ({
        url: MOBILE_API,

        method: 'POST',
        body: { clientCode, event }, // Body for OTP request
      }),
    }),
    oldotpVerify: builder.mutation({
      query: ({ otp, sentOtp, event }) => ({
        url: MOBILE_API,

        method: 'POST',
        body: { otp, sentOtp, event }, // Body for OTP request
      }),
    }),
    newNumberOtpSend: builder.mutation({
      query: ({ mobileNumber, event }) => ({
        url: MOBILE_API,

        method: 'POST',
        body: { mobileNumber, event }, // Body for OTP request
      }),
    }),
    otpmobileNumberNew: builder.mutation({
      query: ({ otp, sentOtp, clientCode, mobileNumber, event }) => ({
        url: MOBILE_API,

        method: 'POST',
        body: {
          otp, // Current OTP entered by the user
          sentOtp, // OTP sent to the user's mobile
          clientCode, // Client code of the user
          mobileNumber, // New mobile number to be updated
          event,
        }, // Body for OTP request
      }),
    }),
  }),
});

// Export the auto-generated hook for the `mobileOtp` mutation
export const {
  useMobileOtpMutation,
  useOldotpVerifyMutation,
  useNewNumberOtpSendMutation,
  useOtpmobileNumberNewMutation,
} = mobilemailApi;

export default mobilemailApi;
