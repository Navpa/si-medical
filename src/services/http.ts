import { apiClient } from "@/lib/axios/client";

/** Thin typed wrappers over the shared Axios instance. */
export const http = {
  get: <T>(url: string, params?: object) => apiClient.get<T>(url, { params }).then((r) => r.data),
  post: <T>(url: string, body?: unknown) => apiClient.post<T>(url, body).then((r) => r.data),
  put: <T>(url: string, body?: unknown) => apiClient.put<T>(url, body).then((r) => r.data),
  patch: <T>(url: string, body?: unknown) => apiClient.patch<T>(url, body).then((r) => r.data),
  delete: <T = void>(url: string) => apiClient.delete<T>(url).then((r) => r.data),
};
