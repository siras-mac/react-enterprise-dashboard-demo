import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/axiosBaseQuery';
import type { Agent, DashboardSummary } from '@/types';

/** RTK Query service. Caching, loading and error states are handled for us. */
export const dashboardApi = createApi({
  reducerPath: 'dashboardApi',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Agents', 'Summary'],
  endpoints: (builder) => ({
    getSummary: builder.query<DashboardSummary, void>({
      query: () => ({ url: '/dashboard/summary' }),
      providesTags: ['Summary'],
    }),
    getAgents: builder.query<Agent[], void>({
      query: () => ({ url: '/agents' }),
      providesTags: ['Agents'],
    }),
  }),
});

export const { useGetSummaryQuery, useGetAgentsQuery } = dashboardApi;
