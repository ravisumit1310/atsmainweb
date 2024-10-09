import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { PROFITLOSS_API, NUERON_STOCKS_API } from './baseurl';
import {
  PL_API,
  BS_API,
  CASH_FLOW_API,
  RATIO_API,
  SHARE_HOLDING_API,
} from '../Api';
// Create an API slice
export const profitandlossApi = createApi({
  reducerPath: 'profitandlossApi',
  baseQuery: fetchBaseQuery({
    baseUrl: NUERON_STOCKS_API,
  }),
  endpoints: (builder) => ({
    profitLoss: builder.mutation({
      query: ({ exchange, segment, tickerCode, fundamentalReport }) => ({
        method: 'POST',
        url: PL_API,
        body: { exchange, segment, tickerCode, fundamentalReport },
      }),
    }),
    balanceSheet: builder.mutation({
      query: ({ exchange, segment, tickerCode, fundamentalReport }) => ({
        method: 'POST',
        url: BS_API,
        body: { exchange, segment, tickerCode, fundamentalReport },
      }),
    }),
    cashFlow: builder.mutation({
      query: ({ exchange, segment, tickerCode, fundamentalReport }) => ({
        method: 'POST',
        url: CASH_FLOW_API,
        body: { exchange, segment, tickerCode, fundamentalReport },
      }),
    }),
    ratios: builder.mutation({
      query: ({ exchange, segment, tickerCode, fundamentalReport }) => ({
        method: 'POST',
        url: RATIO_API,
        body: { exchange, segment, tickerCode, fundamentalReport },
      }),
    }),
    shareHolder: builder.mutation({
      query: ({ exchange, segment, tickerCode, fundamentalReport }) => ({
        method: 'POST',
        url: SHARE_HOLDING_API,
        body: { exchange, segment, tickerCode, fundamentalReport },
      }),
    }),
  }),
});

// Export the auto-generated hook for the `generateOtp` mutation
export const {
  useProfitLossMutation,
  useBalanceSheetMutation,
  useCashFlowMutation,
  useRatiosMutation,
  useShareHolderMutation,
} = profitandlossApi;

export default profitandlossApi;
