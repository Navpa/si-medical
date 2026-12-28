import type { Purchase, PurchasePayload, PurchaseReturnPayload } from "@/types";
import { http } from "./http";

/**
 * Purchase API contract
 * GET  /purchases                                   → Purchase[]
 * GET  /purchases/:id                               → Purchase
 * POST /purchases           body: PurchasePayload   → Purchase
 *      When status = "received" the backend MUST create one batch per item
 *      (batchNumber, expiryDate, purchasePrice) and add stock transactions.
 * POST /purchases/:id/receive                       → Purchase
 *      Moves a draft/ordered purchase to "received" and creates its batches.
 * POST /purchases/:id/returns body: PurchaseReturnPayload → Purchase
 */
export interface PurchaseService {
  list(): Promise<Purchase[]>;
  get(id: string): Promise<Purchase>;
  create(payload: PurchasePayload): Promise<Purchase>;
  receive(id: string): Promise<Purchase>;
  createReturn(payload: PurchaseReturnPayload): Promise<Purchase>;
}

const purchaseApi: PurchaseService = {
  list: () => http.get<Purchase[]>("/purchases"),
  get: (id) => http.get<Purchase>(`/purchases/${id}`),
  create: (payload) => http.post<Purchase>("/purchases", payload),
  receive: (id) => http.post<Purchase>(`/purchases/${id}/receive`),
  createReturn: (payload) => http.post<Purchase>(`/purchases/${payload.purchaseId}/returns`, payload),
};

export const purchaseService: PurchaseService = purchaseApi;
