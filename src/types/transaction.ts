import type { ID } from "./common";

export type PaymentStatus = "paid" | "partial" | "unpaid";
export type PaymentMethod = "cash" | "card" | "upi" | "credit";

export interface PurchaseItem {
  medicineId: ID;
  medicineName: string;
  batchNumber: string;
  manufactureDate: string;
  expiryDate: string;
  quantity: number;
  freeQuantity: number;
  purchasePrice: number;
  mrp: number;
  discountPercent: number;
  gstRate: number;
}

export type PurchaseStatus = "draft" | "ordered" | "received" | "returned";

export interface Purchase {
  id: ID;
  purchaseNumber: string;
  supplierId: ID;
  supplierName: string;
  invoiceNumber: string;
  invoiceDate: string;
  items: PurchaseItem[];
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  grandTotal: number;
  paidAmount: number;
  paymentStatus: PaymentStatus;
  status: PurchaseStatus;
  notes: string;
  createdAt: string;
}

export interface PurchasePayload {
  supplierId: ID;
  invoiceNumber: string;
  invoiceDate: string;
  items: PurchaseItem[];
  paidAmount: number;
  status: PurchaseStatus;
  notes: string;
}

export interface PurchaseReturnPayload {
  purchaseId: ID;
  items: { batchNumber: string; medicineId: ID; quantity: number }[];
  reason: string;
}

export interface SaleItem {
  medicineId: ID;
  medicineName: string;
  batchId: ID;
  batchNumber: string;
  expiryDate: string;
  quantity: number;
  mrp: number;
  discountPercent: number;
  gstRate: number;
  returnedQuantity: number;
}

export type SaleStatus = "completed" | "partially_returned" | "returned";

export interface Sale {
  id: ID;
  invoiceNumber: string;
  customerId?: ID;
  customerName: string;
  customerPhone: string;
  items: SaleItem[];
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  grandTotal: number;
  paymentMethod: PaymentMethod;
  amountReceived: number;
  status: SaleStatus;
  prescriptionNumber: string;
  soldBy: string;
  createdAt: string;
}

export interface SalePayload {
  customerId?: ID;
  customerName: string;
  customerPhone: string;
  items: Omit<SaleItem, "returnedQuantity">[];
  billDiscountPercent: number;
  paymentMethod: PaymentMethod;
  amountReceived: number;
  prescriptionNumber: string;
}

export interface SaleReturnPayload {
  saleId: ID;
  items: { batchId: ID; quantity: number }[];
  reason: string;
}
