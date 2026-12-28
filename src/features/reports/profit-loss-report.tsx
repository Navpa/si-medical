"use client";

import { CalendarX2, IndianRupee, PackageOpen, TrendingUp, Wallet } from "lucide-react";
import type { ProfitLossRow } from "@/types";
import { StatCard } from "@/components/common/stat-card";
import { BarChartCard } from "@/components/charts/bar-chart-card";
import { exportToCsv, exportToExcel } from "@/lib/utils/export";
import { formatCurrency } from "@/lib/utils/format";
import { chronological, sumBy, useProfitLossReport, useReportRange } from "./hooks";
import { ReportToolbar } from "./report-toolbar";
import { ReportTable, toExportColumns, type ReportColumn } from "./report-table";

const COLUMNS: ReportColumn<ProfitLossRow>[] = [
  { key: "period", label: "Period" },
  { key: "revenue", label: "Revenue (ex. GST)", format: "currency" },
  { key: "costOfGoods", label: "Cost of goods", format: "currency" },
  { key: "grossProfit", label: "Gross profit", format: "currency" },
  { key: "expiredLoss", label: "Expiry loss", format: "currency" },
  { key: "netProfit", label: "Net profit", format: "currency" },
];

export function ProfitLossReport() {
  const [range, setRange] = useReportRange();
  const { data, isLoading, error, refetch } = useProfitLossReport(range);
  const filename = `profit-loss-${range.from}-to-${range.to}`;
  const revenue = sumBy(data, (r) => r.revenue);
  const net = sumBy(data, (r) => r.netProfit);
  const margin = revenue > 0 ? (net / revenue) * 100 : 0;

  return (
    <div className="space-y-6">
      <ReportToolbar
        range={range}
        onRangeChange={setRange}
        exportDisabled={!data?.length}
        onExportCsv={() => exportToCsv(data ?? [], toExportColumns(COLUMNS), filename)}
        onExportExcel={() => exportToExcel(data ?? [], toExportColumns(COLUMNS), filename)}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Revenue" value={formatCurrency(revenue)} icon={IndianRupee} tone="secondary" />
        <StatCard title="Cost of goods" value={formatCurrency(sumBy(data, (r) => r.costOfGoods))} icon={PackageOpen} tone="info" />
        <StatCard title="Gross profit" value={formatCurrency(sumBy(data, (r) => r.grossProfit))} icon={TrendingUp} />
        <StatCard title="Expiry loss" value={formatCurrency(sumBy(data, (r) => r.expiredLoss))} icon={CalendarX2} tone="danger" />
        <StatCard title="Net profit" value={formatCurrency(net)} hint={`Net margin ${margin.toFixed(1)}%`} icon={Wallet} tone={net >= 0 ? "primary" : "danger"} />
      </div>
      <BarChartCard
        title="Profitability"
        description="Revenue, cost of goods and net profit per period"
        data={chronological(data)}
        xKey="period"
        valueFormat="currency"
        isLoading={isLoading}
        series={[
          { key: "revenue", label: "Revenue", color: "var(--chart-2)" },
          { key: "costOfGoods", label: "Cost of goods", color: "var(--chart-3)" },
          { key: "netProfit", label: "Net profit", color: "var(--chart-1)" },
        ]}
      />
      <ReportTable columns={COLUMNS} data={data} isLoading={isLoading} error={error} onRetry={() => void refetch()} />
    </div>
  );
}
