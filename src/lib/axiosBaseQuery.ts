import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import type { AxiosRequestConfig } from 'axios';
import { http } from './axios';

export interface AxiosBaseQueryArgs {
  url: string;
  method?: AxiosRequestConfig['method'];
  data?: unknown;
  params?: unknown;
}

export interface AxiosBaseQueryError {
  status?: number;
  message: string;
}

/**
 * RTK Query base query backed by our axios instance, so RTK Query benefits from the
 * shared interceptors (auth header, error normalisation) instead of a separate fetch.
 */
export const axiosBaseQuery =
  (): BaseQueryFn<AxiosBaseQueryArgs, unknown, AxiosBaseQueryError> =>
  async ({ url, method = 'GET', data, params }) => {
    try {
      const result = await http({ url, method, data, params });
      return { data: result.data };
    } catch (err) {
      const e = err as AxiosBaseQueryError;
      return { error: { status: e.status, message: e.message ?? 'Request failed' } };
    }
  };
