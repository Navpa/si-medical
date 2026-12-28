"use client";

import { FileText, IndianRupee, Percent, Undo2 } from "lucide-react";
import type { SalesReportRow } from "@/types";
import { StatCard } from "@/components/common/stat-card";
import { BarChartCard } from "@/components/charts/bar-chart-card";
import { exportToCsv, exportToExcel } from "@/lib/utils/export";
import { formatCurrency, formatNumber } from "@/lib/utils/format";
import { chronological, sumBy, useReportRange, useSalesReport } from "./hooks";
import { ReportToolbar } from "./report-toolbar";
import { ReportTable, toExportColumns, type ReportColumn } from "./report-table";

const COLUMNS: ReportColumn<SalesReportRow>[] = [
  { key: "period", label: "Period" },
  { key: "invoices", label: "Invoices", format: "number" },
  { key: "grossSales", label: "Gross sales", format: "currency" },
  { key: "discounts", label: "Discounts", format: "currency" },
  { key: "tax", label: "GST", format: "currency" },
  { key: "returns", label: "Returns", format: "currency" },
  { key: "netSales", label: "Net sales", format: "currency" },
];

export function SalesReport() {
  const [range, setRange] = useReportRange();
  const { data, isLoading, error, refetch } = useSalesReport(range);
  const filename = `sales-report-${range.from}-to-${range.to}`;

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
        <StatCard title="Net sales" value={formatCurrency(sumBy(data, (r) => r.netSales))} icon={IndianRupee} />
        <StatCard title="Invoices" value={formatNumber(sumBy(data, (r) => r.invoices))} icon={FileText} tone="secondary" />
        <StatCard title="GST collected" value={formatCurrency(sumBy(data, (r) => r.tax))} icon={Percent} tone="info" />
        <StatCard title="Returns" value={formatCurrency(sumBy(data, (r) => r.returns))} icon={Undo2} tone="warning" />
      </div>
      <BarChartCard
        title="Sales trend"
        description={`${range.period === "daily" ? "Daily" : "Monthly"} gross vs net sales`}
        data={chronological(data)}
        xKey="period"
        valueFormat="currency"
        isLoading={isLoading}
        series={[
          { key: "grossSales", label: "Gross sales", color: "var(--chart-2)" },
          { key: "netSales", label: "Net sales", color: "var(--chart-1)" },
        ]}
      />
      <ReportTable columns={COLUMNS} data={data} isLoading={isLoading} error={error} onRetry={() => void refetch()} />
    </div>
  );
}
