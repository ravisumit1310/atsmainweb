import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { SERVER_URL } from './baseurl';
import { PORTFOLIO_API } from '../Api';
import Cookies from 'js-cookie';


export const portfolioApi = createApi({
  reducerPath: 'portfolioApi',
  baseQuery: fetchBaseQuery({
    baseUrl: SERVER_URL,
  }),
  tagTypes: ['Portfolio'],
  endpoints: (builder) => ({
    portfolio: builder.mutation({
      query: ({
        exchange,
        securityName,
        token,
        segment,
        type,
        date,
        price,
        quantity,
        action,
        // clientCode
      }) => ({
        method: 'POST',
        url: PORTFOLIO_API, // '/portfolioOperation/'
        headers:{
          'Content-Type': 'application/json; charset=utf-8',
        },
        body: {
          // clientCode,
          securityName,
          segment,
          token,
          exchange,
          type,
          date,
          price,
          quantity,
          action,
        },
      }),
    }),
    getportfolio: builder.query({
      query: () => ({
        method: 'GET',
        url: PORTFOLIO_API,
        // headers: {
        //   'Content-Type': 'application/json; charset=utf-8',
        // },
      }),
    }),
  }),
});

export const { usePortfolioMutation, useGetportfolioQuery } = portfolioApi;

export default portfolioApi;
