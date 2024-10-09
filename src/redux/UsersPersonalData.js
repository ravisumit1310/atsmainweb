import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query";
import { SYNAPSYS_URL } from "./baseurl";

const getCsrfToken = () => {
    const metaTag = document.querySelector('meta[name="csrf-token"]');
    return metaTag ? metaTag.getAttribute('content') : '';
};

export const getPersonalDataApi = createApi({
    reducerPath: 'getPersonalDataApi',
    baseQuery: fetchBaseQuery({
        baseUrl: SYNAPSYS_URL,
        prepareHeaders: (headers) => {
            const csrfToken = getCsrfToken();
            if (csrfToken) {
                headers.set('X-CSRFToken', csrfToken);
            }
            headers.set('Content-Type', 'application/json');
            return headers;
        },
    }),
    endpoints: (builder) => ({
        personalData: builder.query({
            query: (clientNumber) => `/loginkyc${clientNumber}`,
        }),
    }),
});

export const { usePersonalDataQuery } = getPersonalDataApi;

export default getPersonalDataApi;
