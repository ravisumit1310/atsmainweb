import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { SERVER_URL } from './baseurl';
import { ADD_NOMINEE } from '../Api';

export const AddNomineeApi = createApi({
    reducerPath: 'AddNomineeApi',
    baseQuery: fetchBaseQuery({ baseUrl: SERVER_URL }),
    endpoints: (builder) => ({
        postNominee: builder.mutation({
            query: ({
                nomineeDetails, token, type
                // relationship,
                // fullName,
                // emailid,
                // dateofBirth,
                // mobile,
                // sharePercent,
                // address,
                // pincode,
                // nomineeIdentificationDetailsType,
                // identificationNumber,
                // event
            }) => ({
                url: `${ADD_NOMINEE}?type=${type}&token=${token}`,
                method: 'POST',
                body: {
                    nomineeDetails,
                    //   relationship,
                    //   fullName,
                    //   emailid,
                    //   dateofBirth,
                    //   mobile,
                    //   sharePercent,
                    //   address,
                    //   pincode,
                    //   nomineeIdentificationDetailsType,
                    //   identificationNumber,
                    //   event,
                },
            }),
        }),
    }),
});

export const { usePostNomineeMutation } = AddNomineeApi;


// let body = {
//     "relationship": relationship.value,
//     "fullName": fullName.value,
//     "emailid": emailid.value,
//     "dateofBirth": dateofBirth.value,
//     "mobile": mobile.value,
//     "sharePercent": sharePercent.value,
//     "address": address.value,
//     "pincode": pincode.value,
//     "nomineeIdentificationDetailsType": IdentificationDetailsType,
//     "identificationNumber": identificationNumber.value,
//     "event": event
// }