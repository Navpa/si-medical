import type { Batch, StockAdjustmentPayload, StockSummary, StockTransaction } from "@/types";
import { http } from "./http";

/**
 * Inventory API contract
 * GET  /inventory/stock                              → StockSummary[]
 * GET  /inventory/batches?medicineId                 → Batch[]  (all batches, incl. expired)
 * GET  /inventory/batches/fefo/:medicineId           → Batch[]  (sellable, nearest expiry first)
 * GET  /inventory/transactions?medicineId            → StockTransaction[]
 * POST /inventory/adjustments body: StockAdjustmentPayload → StockTransaction
 */
export interface InventoryService {
  getStock(): Promise<StockSummary[]>;
  getBatches(medicineId?: string): Promise<Batch[]>;
  getFefoBatches(medicineId: string): Promise<Batch[]>;
  getTransactions(medicineId?: string): Promise<StockTransaction[]>;
  adjustStock(payload: StockAdjustmentPayload): Promise<StockTransaction>;
}

const inventoryApi: InventoryService = {
  getStock: () => http.get<StockSummary[]>("/inventory/stock"),
  getBatches: (medicineId) => http.get<Batch[]>("/inventory/batches", { medicineId }),
  getFefoBatches: (medicineId) => http.get<Batch[]>(`/inventory/batches/fefo/${medicineId}`),
  getTransactions: (medicineId) => http.get<StockTransaction[]>("/inventory/transactions", { medicineId }),
  adjustStock: (payload) => http.post<StockTransaction>("/inventory/adjustments", payload),
};

export const inventoryService: InventoryService = inventoryApi;
