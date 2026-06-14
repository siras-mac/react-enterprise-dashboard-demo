import axios from 'axios';

/**
 * Shared axios instance. In this demo all requests are intercepted by MSW, but the
 * interceptors below are exactly what you'd use against a real backend.
 */
export const http = axios.create({ baseURL: '/api' });

// Request interceptor: attach the bearer token to every outgoing request.
http.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor: normalise errors into a predictable shape.
http.interceptors.response.use(
  (response) => response,
  (error) => {
    const status: number | undefined = error?.response?.status;
    const message: string = error?.response?.data?.message ?? error.message ?? 'Request failed';

    // A real app might dispatch a global logout on 401 here.
    return Promise.reject({ status, message });
  },
);
