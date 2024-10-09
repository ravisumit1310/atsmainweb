import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query";
import { FREEZE_UNFREEZE_API } from "./baseurl";

export const freezeUnfreezeApi = createApi({
    reducerPath: 'freezeUnfreezeApi',
    baseQuery: fetchBaseQuery({
        baseUrl: FREEZE_UNFREEZE_API,
    }),
    endpoints: (builder) => ({
        freezeUnfreeze: builder.query({
            query:({ freezeunfreeze, clientCode, choice })=>({
                method:'POST',
                url:'post-account-freeze-or-unfreeze',
                body:{
                    event:  {freezeunfreeze},
                    clientCode: {clientCode},
                    choice:  {choice},
                },
                headers:{},
            }),
        }),
    }),
});

export const { useFreezeUnfreezeMutation } = freezeUnfreezeApi;

export default freezeUnfreezeApi;
