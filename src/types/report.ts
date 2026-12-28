export type ReportPeriod = "daily" | "monthly";

export interface ReportRange {
  from: string;
  to: string;
  period: ReportPeriod;
}

export interface SalesReportRow {
  period: string;
  invoices: number;
  grossSales: number;
  discounts: number;
  tax: number;
  returns: number;
  netSales: number;
}

export interface PurchaseReportRow {
  period: string;
  orders: number;
  supplierCount: number;
  subtotal: number;
  tax: number;
  total: number;
}

export interface InventoryReportRow {
  medicineName: string;
  categoryName: string;
  batches: number;
  quantity: number;
  purchaseValue: number;
  saleValue: number;
  status: "in_stock" | "low_stock" | "out_of_stock";
}

export interface ProfitLossRow {
  period: string;
  revenue: number;
  costOfGoods: number;
  grossProfit: number;
  expiredLoss: number;
  netProfit: number;
}
