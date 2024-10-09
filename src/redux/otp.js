import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { SERVER_URL } from './baseurl';
import { OTP_API, CHECK_OTP_API } from '../Api';
// Function to get CSRF token from the meta tag
const getCsrfToken = () => {
  const metaTag = document.querySelector('meta[name="csrf-token"]');
  return metaTag ? metaTag.getAttribute('content') : '';
};

// Create an API slice
export const otpApi = createApi({
  reducerPath: 'otpApi',
  baseQuery: fetchBaseQuery({
    baseUrl: SERVER_URL,
    prepareHeaders: (headers) => {
      
      // Get the CSRF token and include it in the headers
      const csrfToken = getCsrfToken();
      if (csrfToken) {
        headers.set('X-CSRFToken', csrfToken);
      }
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    generateOtp: builder.mutation({
      query: (phoneNumber) => ({
        url: OTP_API,
        method: 'POST',
        body: { phone_number: phoneNumber },
      }),
    }),
    checkOTP: builder.mutation({
      query: ({ phone_number, otp }) => ({
        url: CHECK_OTP_API,
        method: 'POST',
        body: { phone_number, otp },
      }),
    }),
  }),
});

// Export the auto-generated hook for the `generateOtp` mutation
export const { useGenerateOtpMutation, useCheckOTPMutation } = otpApi;

export default otpApi;
