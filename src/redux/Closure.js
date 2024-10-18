// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// export const closureApi = createApi({
//     reducerPath: 'closureApi',
//     baseQuery: fetchBaseQuery({
//         baseUrl: 'https://kyc.adityatrading.in/api/',
//         prepareHeaders: (headers, { getState }) => {
//             // If using CSRF protection, you might need to include the token
//             const token = getState().auth.csrfToken;
//             if (token) {
//                 headers.set('X-CSRFToken', token);
//             }
//             return headers;
//         },
//     }),
//     tagTypes: ['AccountClosure'],
//     endpoints: (builder) => ({
//         accountClosure: builder.mutation({
//             query: ({ remarks, mobileNumber }) => ({
//                 url: 'accountClosure',
//                 method: 'POST',
//                 body: {
//                     remarks,
//                     mobileNumber,
//                 }
//             }),
//             // You can add transformResponse here if you need to 
//             // transform the API response before it reaches your components
//             transformResponse: (response) => {
//                 if (response.redirectUrl) {
//                     return { status: 'success', redirectUrl: response.redirectUrl };
//                 } else {
//                     return { status: 'error', message: response.message };
//                 }
//             },
//         }),
//     })
// });

// export const { useAccountClosureMutation } = closureApi;
// export default closureApi;

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { KYC_API } from "./baseurl";

export const closureApi = createApi({
    reducerPath: 'closureApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://kyc.adityatrading.in/api/', //https://kyc.adityatrading.in/api/accountClosure
    }),
    tagTypes:['accountClosure'],
    endpoints: (builder) => ({
        accountClosure: builder.mutation({
            query:({remarks, mobileNumber })=>({
                method:'POST',
                url:'accountClosure',
                // headers:{
                //     mobileNumber,
                // },
                body:{
                    remarks,
                    mobileNumber,
                }
            })
        }),
    })
});

export const {useAccountClosureMutation} = closureApi;
export default closureApi;
