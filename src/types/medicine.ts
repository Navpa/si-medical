import type { ID, Status } from "./common";

export type DosageForm =
  | "tablet"
  | "capsule"
  | "syrup"
  | "injection"
  | "ointment"
  | "drops"
  | "inhaler"
  | "powder";

export interface Category {
  id: ID;
  name: string;
  description: string;
  medicineCount: number;
  status: Status;
  createdAt: string;
}

export interface Medicine {
  id: ID;
  name: string;
  genericName: string;
  categoryId: ID;
  categoryName: string;
  manufacturer: string;
  dosageForm: DosageForm;
  strength: string;
  packSize: string;
  sku: string;
  barcode: string;
  hsnCode: string;
  mrp: number;
  purchasePrice: number;
  gstRate: number;
  minStockQuantity: number;
  /** Sum of all non-expired batch quantities (derived by backend). */
  totalStock: number;
  requiresPrescription: boolean;
  description: string;
  status: Status;
  createdAt: string;
  updatedAt: string;
}

export type MedicinePayload = Omit<
  Medicine,
  "id" | "categoryName" | "totalStock" | "createdAt" | "updatedAt"
>;

export interface MedicineFilters {
  search?: string;
  categoryId?: string;
  status?: Status;
  stockStatus?: "low" | "out" | "in";
}
