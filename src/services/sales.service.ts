import type { Sale, SalePayload, SaleReturnPayload } from "@/types";
import { http } from "./http";

/**
 * Sales API contract
 * GET  /sales                                   → Sale[]
 * GET  /sales/:id                               → Sale
 * POST /sales             body: SalePayload     → Sale
 *      Backend MUST re-validate batch stock/expiry and prices; never trust client totals.
 * POST /sales/:id/returns body: SaleReturnPayload → Sale
 */
export interface SalesService {
  list(): Promise<Sale[]>;
  get(id: string): Promise<Sale>;
  create(payload: SalePayload): Promise<Sale>;
  createReturn(payload: SaleReturnPayload): Promise<Sale>;
}

const salesApi: SalesService = {
  list: () => http.get<Sale[]>("/sales"),
  get: (id) => http.get<Sale>(`/sales/${id}`),
  create: (payload) => http.post<Sale>("/sales", payload),
  createReturn: (payload) => http.post<Sale>(`/sales/${payload.saleId}/returns`, payload),
};

export const salesService: SalesService = salesApi;
