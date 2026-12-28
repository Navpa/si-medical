import type { Purchase, Supplier, SupplierPayload } from "@/types";
import { http } from "./http";

/**
 * Supplier API contract
 * GET    /suppliers                        → Supplier[]
 * GET    /suppliers/:id                    → Supplier
 * GET    /suppliers/:id/purchases          → Purchase[]
 * POST   /suppliers      body: SupplierPayload → Supplier
 * PUT    /suppliers/:id  body: SupplierPayload → Supplier
 * DELETE /suppliers/:id                    → void (409 if purchases exist)
 */
export interface SupplierService {
  list(): Promise<Supplier[]>;
  get(id: string): Promise<Supplier>;
  getPurchases(id: string): Promise<Purchase[]>;
  create(payload: SupplierPayload): Promise<Supplier>;
  update(id: string, payload: SupplierPayload): Promise<Supplier>;
  remove(id: string): Promise<void>;
}

const supplierApi: SupplierService = {
  list: () => http.get<Supplier[]>("/suppliers"),
  get: (id) => http.get<Supplier>(`/suppliers/${id}`),
  getPurchases: (id) => http.get<Purchase[]>(`/suppliers/${id}/purchases`),
  create: (payload) => http.post<Supplier>("/suppliers", payload),
  update: (id, payload) => http.put<Supplier>(`/suppliers/${id}`, payload),
  remove: (id) => http.delete(`/suppliers/${id}`),
};

export const supplierService: SupplierService = supplierApi;
