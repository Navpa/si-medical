export type ID = string;

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ApiErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
}

export interface ListParams {
  search?: string;
  page?: number;
  pageSize?: number;
}

export type Status = "active" | "inactive";

export interface SelectOption {
  label: string;
  value: string;
}

export interface Address {
  line1: string;
  city: string;
  state: string;
  pincode: string;
}
