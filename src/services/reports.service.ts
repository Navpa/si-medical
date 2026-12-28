import type {
  InventoryReportRow,
  ProfitLossRow,
  PurchaseReportRow,
  ReportRange,
  SalesReportRow,
} from "@/types";
import { http } from "./http";

/**
 * Reports API contract (all amounts in INR)
 * GET /reports/sales?from&to&period        → SalesReportRow[]
 * GET /reports/purchases?from&to&period    → PurchaseReportRow[]
 * GET /reports/inventory                   → InventoryReportRow[]
 * GET /reports/profit-loss?from&to&period  → ProfitLossRow[]
 */
export interface ReportsService {
  sales(range: ReportRange): Promise<SalesReportRow[]>;
  purchases(range: ReportRange): Promise<PurchaseReportRow[]>;
  inventory(): Promise<InventoryReportRow[]>;
  profitLoss(range: ReportRange): Promise<ProfitLossRow[]>;
}

const reportsApi: ReportsService = {
  sales: (range) => http.get<SalesReportRow[]>("/reports/sales", range),
  purchases: (range) => http.get<PurchaseReportRow[]>("/reports/purchases", range),
  inventory: () => http.get<InventoryReportRow[]>("/reports/inventory"),
  profitLoss: (range) => http.get<ProfitLossRow[]>("/reports/profit-loss", range),
};

export const reportsService: ReportsService = reportsApi;
