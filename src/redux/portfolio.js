import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL, SERVER_URL } from './baseurl';
import { PORTFOLIO_API } from '../Api';

export const portfolioApi = createApi({
  reducerPath: 'portfolioApi',
  baseQuery: fetchBaseQuery({
    baseUrl: SERVER_URL,
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    portfolio: builder.mutation({
      query: ({
        clientCode,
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
          clientCode: clientCode,
        },
      }),
    }),
    getportfolio: builder.query({
      query: (clientCode) => ({
        method: 'GET',
        url: `${PORTFOLIO_API}`,//?clientCode=${clientCode}`,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
        body:{
          clientCode: clientCode
        }
      }),
    }),
  }),
});

export const { usePortfolioMutation, useGetportfolioQuery } = portfolioApi;

export default portfolioApi;
