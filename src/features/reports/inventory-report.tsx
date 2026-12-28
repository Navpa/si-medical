"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Boxes, IndianRupee, PackageX, TrendingUp } from "lucide-react";
import type { InventoryReportRow } from "@/types";
import { StatCard } from "@/components/common/stat-card";
import { StatusBadge } from "@/components/common/status-badge";
import { DataTable } from "@/components/tables/data-table";
import { exportToCsv, exportToExcel } from "@/lib/utils/export";
import { formatCurrency, formatNumber } from "@/lib/utils/format";
import { sumBy, useInventoryReport } from "./hooks";
import { ReportToolbar } from "./report-toolbar";
import { buildReportColumns, toExportColumns, type ReportColumn } from "./report-table";

const STATUS: Record<InventoryReportRow["status"], { label: string; tone: "success" | "warning" | "danger" }> = {
  in_stock: { label: "In stock", tone: "success" },
  low_stock: { label: "Low stock", tone: "warning" },
  out_of_stock: { label: "Out of stock", tone: "danger" },
};

const COLUMNS: ReportColumn<InventoryReportRow>[] = [
  { key: "medicineName", label: "Medicine" },
  { key: "categoryName", label: "Category" },
  { key: "batches", label: "Batches", format: "number" },
  { key: "quantity", label: "Quantity", format: "number" },
  { key: "purchaseValue", label: "Cost value", format: "currency" },
  { key: "saleValue", label: "MRP value", format: "currency" },
];

export function InventoryReport() {
  const { data, isLoading, error, refetch } = useInventoryReport();
  const columns = useMemo<ColumnDef<InventoryReportRow>[]>(
    () => [
      ...buildReportColumns(COLUMNS),
      {
        accessorKey: "status",
        meta: { label: "Status" },
        header: "Status",
        cell: ({ row }) => <StatusBadge tone={STATUS[row.original.status].tone} label={STATUS[row.original.status].label} />,
      },
    ],
    [],
  );
  const exportColumns = [...toExportColumns(COLUMNS), { header: "Status", value: (r: InventoryReportRow) => STATUS[r.status].label }];
  const costValue = sumBy(data, (r) => r.purchaseValue);
  const saleValue = sumBy(data, (r) => r.saleValue);

  return (
    <div className="space-y-6">
      <ReportToolbar
        exportDisabled={!data?.length}
        onExportCsv={() => exportToCsv(data ?? [], exportColumns, "inventory-report")}
        onExportExcel={() => exportToExcel(data ?? [], exportColumns, "inventory-report")}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Units in stock" value={formatNumber(sumBy(data, (r) => r.quantity))} icon={Boxes} />
        <StatCard title="Stock value (cost)" value={formatCurrency(costValue)} icon={IndianRupee} tone="secondary" />
        <StatCard title="Potential margin" value={formatCurrency(saleValue - costValue)} hint={`MRP value ${formatCurrency(saleValue)}`} icon={TrendingUp} tone="info" />
        <StatCard title="Low / out of stock" value={formatNumber((data ?? []).filter((r) => r.status !== "in_stock").length)} icon={PackageX} tone="warning" />
      </div>
      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        error={error}
        onRetry={() => void refetch()}
        searchPlaceholder="Search medicine or category…"
        filters={[{ columnId: "status", label: "Statuses", options: Object.entries(STATUS).map(([value, s]) => ({ value, label: s.label })) }]}
        initialSorting={[{ id: "purchaseValue", desc: true }]}
        emptyTitle="No inventory data"
      />
    </div>
  );
}
