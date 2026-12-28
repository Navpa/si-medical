import type { Address, ID, Status } from "./common";

export interface Supplier {
  id: ID;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  gstin: string;
  drugLicenseNumber: string;
  address: Address;
  paymentTermsDays: number;
  outstandingAmount: number;
  totalPurchases: number;
  status: Status;
  createdAt: string;
}

export type SupplierPayload = Omit<
  Supplier,
  "id" | "outstandingAmount" | "totalPurchases" | "createdAt"
>;

export interface Customer {
  id: ID;
  name: string;
  phone: string;
  email: string;
  address: Address;
  dateOfBirth?: string;
  totalPurchases: number;
  totalOrders: number;
  lastPurchaseAt?: string;
  createdAt: string;
}

export type CustomerPayload = Omit<
  Customer,
  "id" | "totalPurchases" | "totalOrders" | "lastPurchaseAt" | "createdAt"
>;
