import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { KYC_API } from "./baseurl";

export const closureApi = createApi({
    reducerPath: 'closureApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://kyc.adityatrading.in/api/',
    }),//accountClosure
    tagTypes:['AccountClosure'],
    endpoints: (builder) => ({
        accountClosure: builder.mutation({
            query:({remarks, mobileNumber })=>({
                method:'POST',
                url:'accountClosure',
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
