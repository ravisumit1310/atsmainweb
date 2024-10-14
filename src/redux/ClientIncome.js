//https://kyc.adityatrading.in/api/update-client-annual-income


import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const clientIncomeApi = createApi({
  reducerPath: 'clientIncomeApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://kyc.adityatrading.in/api/' }),
  endpoints: (builder) => ({
    postClientIncome: builder.mutation({
      // Define the query to make a POST request
      query: ({ rangeVal, clientCode, emailid }) => ({
        url: 'update-client-annual-income',
        method: 'POST',
        body: {
          event: 'UPDATE_INCOME_RANGE',
          rangeVal,
          clientCode,
          emailid,
        },
      }),
    }),
  }),
});
export const { usePostClientIncomeMutation } = clientIncomeApi;



// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query";
// import { KYC_API } from "./baseurl";
// import { UPDATE_CLIENT_INCOME } from "../Api";

// export const clientIncomeApi = createApi({
//     reducerPath:'clientIncomeApi',
//     baseQuery: fetchBaseQuery({ baseUrl: KYC_API }), //'https://kyc.adityatrading.in/api/'
//     endpoints:(builder)=>({
//         postclientIncome: builder.mutation({
//             query:(data)=>({
//                 method: 'POST',
//                 url: UPDATE_CLIENT_INCOME, //'update-client-annual-income'
//                 body: data,
//             //    {
//             // "event": "UPDATE_INCOME_RANGE",
//             // "rangeVal": rangeVal,
//             // "clientCode": clientcodeVal,
//             // "emailid": emailidVal
//             //    }
//             }),
//         }),
//     }),
// });
// export const { usePostClientIncomeMutation } = clientIncomeApi;

