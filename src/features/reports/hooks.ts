"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { format, startOfMonth, subMonths } from "date-fns";
import type { ReportRange } from "@/types";
import { reportsService } from "@/services/reports.service";
import { queryKeys } from "@/lib/constants/query-keys";

export function defaultRange(): ReportRange {
  return {
    from: format(startOfMonth(subMonths(new Date(), 5)), "yyyy-MM-dd"),
    to: format(new Date(), "yyyy-MM-dd"),
    period: "monthly",
  };
}

export function useReportRange() {
  return useState<ReportRange>(defaultRange);
}

export function useSalesReport(range: ReportRange) {
  return useQuery({ queryKey: [...queryKeys.reports, "sales", range], queryFn: () => reportsService.sales(range) });
}

export function usePurchaseReport(range: ReportRange) {
  return useQuery({ queryKey: [...queryKeys.reports, "purchases", range], queryFn: () => reportsService.purchases(range) });
}

export function useInventoryReport() {
  return useQuery({ queryKey: [...queryKeys.reports, "inventory"], queryFn: () => reportsService.inventory() });
}

export function useProfitLossReport(range: ReportRange) {
  return useQuery({ queryKey: [...queryKeys.reports, "profit-loss", range], queryFn: () => reportsService.profitLoss(range) });
}

/** Rows come newest-first; charts read oldest-first. */
export function chronological<T extends { period: string }>(rows: T[] | undefined): T[] {
  return [...(rows ?? [])].sort((a, b) => a.period.localeCompare(b.period));
}

export function sumBy<T>(rows: T[] | undefined, pick: (row: T) => number): number {
  return (rows ?? []).reduce((total, row) => total + pick(row), 0);
}
