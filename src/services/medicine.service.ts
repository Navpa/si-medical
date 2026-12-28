import type { Medicine, MedicineFilters, MedicinePayload } from "@/types";
import { http } from "./http";

/**
 * Medicine API contract
 * GET    /medicines?search&categoryId&status&stockStatus → Medicine[]
 * GET    /medicines/:id                                  → Medicine
 * POST   /medicines         body: MedicinePayload        → Medicine
 * PUT    /medicines/:id     body: MedicinePayload        → Medicine
 * DELETE /medicines/:id                                  → void (409 if batches with stock exist)
 */
export interface MedicineService {
  list(filters?: MedicineFilters): Promise<Medicine[]>;
  get(id: string): Promise<Medicine>;
  create(payload: MedicinePayload): Promise<Medicine>;
  update(id: string, payload: MedicinePayload): Promise<Medicine>;
  remove(id: string): Promise<void>;
}

const medicineApi: MedicineService = {
  list: (filters) => http.get<Medicine[]>("/medicines", filters),
  get: (id) => http.get<Medicine>(`/medicines/${id}`),
  create: (payload) => http.post<Medicine>("/medicines", payload),
  update: (id, payload) => http.put<Medicine>(`/medicines/${id}`, payload),
  remove: (id) => http.delete(`/medicines/${id}`),
};

export const medicineService: MedicineService = medicineApi;
