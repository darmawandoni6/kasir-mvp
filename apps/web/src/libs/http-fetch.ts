import type { AxiosError, AxiosInstance, AxiosRequestConfig } from 'axios';
import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const config: AxiosRequestConfig = {
  baseURL: baseURL + '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
};

const httpFetch: AxiosInstance = axios.create(config);

httpFetch.interceptors.request.use(
  config => {
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

httpFetch.interceptors.response.use(
  response => response,
  error => {
    const newError = error as AxiosError<{ message: string }>;
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
    } else if (newError.response?.data) {
      const { message } = newError.response.data;
      newError.message = message;
    }

    return Promise.reject(error);
  },
);

export default httpFetch;
