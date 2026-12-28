import type { ID, Status } from "./common";

export type Role = "admin" | "pharmacist" | "staff";

export type Permission =
  | "dashboard.view"
  | "medicines.view"
  | "medicines.manage"
  | "inventory.view"
  | "inventory.adjust"
  | "categories.manage"
  | "suppliers.view"
  | "suppliers.manage"
  | "purchases.view"
  | "purchases.manage"
  | "sales.view"
  | "sales.create"
  | "sales.return"
  | "customers.view"
  | "customers.manage"
  | "expiry.view"
  | "reports.view"
  | "users.manage"
  | "settings.manage";

export interface User {
  id: ID;
  name: string;
  email: string;
  phone: string;
  role: Role;
  status: Status;
  lastLoginAt?: string;
  createdAt: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface CreateUserPayload {
  name: string;
  email: string;
  phone: string;
  role: Role;
  status: Status;
  password: string;
}
