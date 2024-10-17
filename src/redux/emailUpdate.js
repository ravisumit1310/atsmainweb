import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from './baseurl';
import { EMAIL_API } from '../Api';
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
export const emailApi = createApi({
  reducerPath: 'emailApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://adityatrading.in',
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
    emailOtp: builder.mutation({
      query: ({ clientCode, event }) => ({
        url: EMAIL_API,

        method: 'POST',
        body: { clientCode, event }, // Body for OTP request
      }),
    }),
    emailoldotpVerify: builder.mutation({
      query: ({ otp, sentOtp, event }) => ({
        url: EMAIL_API,

        method: 'POST',
        body: { otp, sentOtp, event }, // Body for OTP request
      }),
    }),
    newEmailOtpSend: builder.mutation({
      query: ({ email, event, clientCode }) => ({
        url: EMAIL_API,

        method: 'POST',
        body: { email, event, clientCode }, // Body for OTP request
      }),
    }),
    otpEmailNewVerift: builder.mutation({
      query: ({ otp, sentOtp, clientCode, email, event }) => ({
        url: EMAIL_API,

        method: 'POST',
        body: {
          otp, // Current OTP entered by the user
          sentOtp, // OTP sent to the user's mobile
          clientCode, // Client code of the user
          email, // New mobile number to be updated
          event,
        }, // Body for OTP request
      }),
    }),
  }),
});

// Export the auto-generated hook for the `mobileOtp` mutation
export const {
  useEmailOtpMutation,
  useEmailoldotpVerifyMutation,
  useNewEmailOtpSendMutation,
  useOtpEmailNewVeriftMutation,
} = emailApi;

export default emailApi;
