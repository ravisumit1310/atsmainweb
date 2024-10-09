import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from './baseurl';
import { PORTFOLIO_API } from '../Api';

export const portfolioApi = createApi({
  reducerPath: 'portfolioApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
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
      }) => ({
        method: 'POST',
        url: PORTFOLIO_API,
        body: {
          exchange,
          securityName,
          token,
          segment,
          type,
          date,
          price,
          quantity,
          clientCode: 'BJ634', // Hardcoded clientCode for POST (could be dynamic too)
        },
      }),
    }),
    getportfolio: builder.query({
      query: (clientCode) => ({
        method: 'GET',
        url: `${PORTFOLIO_API}?clientCode=${clientCode}`, // clientCode passed dynamically
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
      }),
    }),
  }),
});

export const { usePortfolioMutation, useGetportfolioQuery } = portfolioApi;

export default portfolioApi;
