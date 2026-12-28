"use client";

import { IndianRupee, Percent, ShoppingCart, Truck } from "lucide-react";
import type { PurchaseReportRow } from "@/types";
import { StatCard } from "@/components/common/stat-card";
import { AreaChartCard } from "@/components/charts/area-chart-card";
import { exportToCsv, exportToExcel } from "@/lib/utils/export";
import { formatCurrency, formatNumber } from "@/lib/utils/format";
import { chronological, sumBy, usePurchaseReport, useReportRange } from "./hooks";
import { ReportToolbar } from "./report-toolbar";
import { ReportTable, toExportColumns, type ReportColumn } from "./report-table";

const COLUMNS: ReportColumn<PurchaseReportRow>[] = [
  { key: "period", label: "Period" },
  { key: "orders", label: "Orders", format: "number" },
  { key: "supplierCount", label: "Suppliers", format: "number" },
  { key: "subtotal", label: "Taxable value", format: "currency" },
  { key: "tax", label: "GST", format: "currency" },
  { key: "total", label: "Total", format: "currency" },
];

export function PurchaseReport() {
  const [range, setRange] = useReportRange();
  const { data, isLoading, error, refetch } = usePurchaseReport(range);
  const filename = `purchase-report-${range.from}-to-${range.to}`;

  return (
    <div className="space-y-6">
      <ReportToolbar
        range={range}
        onRangeChange={setRange}
        exportDisabled={!data?.length}
        onExportCsv={() => exportToCsv(data ?? [], toExportColumns(COLUMNS), filename)}
        onExportExcel={() => exportToExcel(data ?? [], toExportColumns(COLUMNS), filename)}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total purchases" value={formatCurrency(sumBy(data, (r) => r.total))} icon={IndianRupee} tone="secondary" />
        <StatCard title="Purchase orders" value={formatNumber(sumBy(data, (r) => r.orders))} icon={ShoppingCart} />
        <StatCard title="Input GST" value={formatCurrency(sumBy(data, (r) => r.tax))} icon={Percent} tone="info" />
        <StatCard title="Peak suppliers / period" value={formatNumber(Math.max(0, ...(data ?? []).map((r) => r.supplierCount)))} icon={Truck} tone="warning" />
      </div>
      <AreaChartCard
        title="Purchase trend"
        description={`${range.period === "daily" ? "Daily" : "Monthly"} purchase value`}
        data={chronological(data)}
        xKey="period"
        valueFormat="currency"
        isLoading={isLoading}
        series={[{ key: "total", label: "Total purchases", color: "var(--chart-2)" }]}
      />
      <ReportTable columns={COLUMNS} data={data} isLoading={isLoading} error={error} onRetry={() => void refetch()} />
    </div>
  );
}
