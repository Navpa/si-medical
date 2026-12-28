import type { ID } from "./common";

export type ExpiryStatus = "expired" | "critical" | "warning" | "good";

export interface Batch {
  id: ID;
  medicineId: ID;
  medicineName: string;
  batchNumber: string;
  supplierId: ID;
  supplierName: string;
  purchaseId?: ID;
  manufactureDate: string;
  expiryDate: string;
  quantity: number;
  initialQuantity: number;
  purchasePrice: number;
  mrp: number;
  createdAt: string;
}

export interface StockSummary {
  medicineId: ID;
  medicineName: string;
  genericName: string;
  categoryName: string;
  totalQuantity: number;
  minStockQuantity: number;
  batchCount: number;
  nearestExpiry: string | null;
  stockValue: number;
}

export type StockTransactionType =
  | "purchase"
  | "sale"
  | "sale_return"
  | "purchase_return"
  | "adjustment_in"
  | "adjustment_out"
  | "expired_writeoff";

export interface StockTransaction {
  id: ID;
  medicineId: ID;
  medicineName: string;
  batchId: ID;
  batchNumber: string;
  type: StockTransactionType;
  /** Positive for stock in, negative for stock out. */
  quantity: number;
  balanceAfter: number;
  reference: string;
  note: string;
  performedBy: string;
  createdAt: string;
}

export type AdjustmentReason =
  | "damaged"
  | "lost"
  | "count_correction"
  | "expired"
  | "returned_to_supplier"
  | "other";

export interface StockAdjustmentPayload {
  medicineId: ID;
  batchId: ID;
  type: "increase" | "decrease";
  quantity: number;
  reason: AdjustmentReason;
  note: string;
}
