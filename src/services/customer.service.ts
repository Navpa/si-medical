import type { Customer, CustomerPayload, Sale } from "@/types";
import { http } from "./http";

/**
 * Customer API contract
 * GET    /customers?search                 → Customer[]
 * GET    /customers/:id                    → Customer
 * GET    /customers/:id/sales              → Sale[]
 * POST   /customers      body: CustomerPayload → Customer
 * PUT    /customers/:id  body: CustomerPayload → Customer
 * DELETE /customers/:id                    → void
 */
export interface CustomerService {
  list(search?: string): Promise<Customer[]>;
  get(id: string): Promise<Customer>;
  getSales(id: string): Promise<Sale[]>;
  create(payload: CustomerPayload): Promise<Customer>;
  update(id: string, payload: CustomerPayload): Promise<Customer>;
  remove(id: string): Promise<void>;
}

const customerApi: CustomerService = {
  list: (search) => http.get<Customer[]>("/customers", { search }),
  get: (id) => http.get<Customer>(`/customers/${id}`),
  getSales: (id) => http.get<Sale[]>(`/customers/${id}/sales`),
  create: (payload) => http.post<Customer>("/customers", payload),
  update: (id, payload) => http.put<Customer>(`/customers/${id}`, payload),
  remove: (id) => http.delete(`/customers/${id}`),
};

export const customerService: CustomerService = customerApi;
