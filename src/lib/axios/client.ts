import axios, { AxiosError } from "axios";
import { env } from "@/config/env";
import type { ApiErrorResponse } from "@/types";
import { getAuthToken, clearAuthSession } from "@/lib/utils/session";

/** Shared Axios instance for every backend call. */
export const apiClient = axios.create({
  baseURL: env.apiUrl,
  timeout: 20_000,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorResponse>) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      clearAuthSession();
      // Hard redirect is intentional: interceptors run outside the React tree.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/login");
    }
    return Promise.reject(new Error(getApiErrorMessage(error)));
  },
);

export function getApiErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data as ApiErrorResponse | undefined;
    return data?.message ?? error.message;
  }
  if (error instanceof Error) return error.message;
  return "Something went wrong. Please try again.";
}
