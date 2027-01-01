
import axios from "axios";

import { APP_CONFIG } from "../config/appConfig";

import { apiErrorHandler } from "./apiErrorHandler";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  APP_CONFIG.api.baseUrl;

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,

  timeout: APP_CONFIG.api.timeout,

  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(apiErrorHandler(error))
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,

  (error) => Promise.reject(apiErrorHandler(error))
);
