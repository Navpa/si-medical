"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import type { ColumnDef } from "@tanstack/react-table";
import { AlertTriangle, Boxes, IndianRupee, PackageMinus, PackageX } from "lucide-react";
import type { StockSummary } from "@/types";
import { DataTable } from "@/components/tables/data-table";
import { DataTableColumnHeader } from "@/components/tables/data-table-column-header";
import { StatCard } from "@/components/common/stat-card";
import { StockStatusBadge, ExpiryBadge } from "@/components/common/status-badges";
import { LinkButton } from "@/components/common/link-button";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils/format";
import { useStockSummary } from "./hooks";

type StockState = "in" | "low" | "out";
const stockState = (s: StockSummary): StockState =>
  s.totalQuantity === 0 ? "out" : s.totalQuantity <= s.minStockQuantity ? "low" : "in";

const STOCK_OPTIONS = [
  { value: "in", label: "In stock" },
  { value: "low", label: "Low stock" },
  { value: "out", label: "Out of stock" },
];

const columns: ColumnDef<StockSummary>[] = [
  {
    accessorKey: "medicineName",
    meta: { label: "Medicine" },
    header: ({ column }) => <DataTableColumnHeader column={column} title="Medicine" />,
    cell: ({ row }) => (
      <div className="min-w-40">
        <p className="font-medium text-secondary">{row.original.medicineName}</p>
        <p className="text-xs text-muted-foreground">{row.original.genericName}</p>
      </div>
    ),
  },
  { accessorKey: "categoryName", meta: { label: "Category" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Category" /> },
  { accessorKey: "totalQuantity", meta: { label: "Quantity", className: "text-right" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Quantity" />, cell: ({ row }) => <span className="font-medium">{formatNumber(row.original.totalQuantity)}</span> },
  { accessorKey: "minStockQuantity", meta: { label: "Minimum", className: "text-right" }, header: "Min.", cell: ({ row }) => formatNumber(row.original.minStockQuantity) },
  { accessorKey: "batchCount", meta: { label: "Batches", className: "text-right" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Batches" /> },
  {
    accessorKey: "nearestExpiry",
    meta: { label: "Nearest expiry" },
    header: ({ column }) => <DataTableColumnHeader column={column} title="Nearest expiry (FEFO)" />,
    cell: ({ row }) =>
      row.original.nearestExpiry ? (
        <div className="space-y-1">
          <p>{formatDate(row.original.nearestExpiry)}</p>
          <ExpiryBadge expiryDate={row.original.nearestExpiry} />
        </div>
      ) : (
        "—"
      ),
  },
  { accessorKey: "stockValue", meta: { label: "Stock value", className: "text-right" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Value" />, cell: ({ row }) => formatCurrency(row.original.stockValue) },
  {
    id: "stockState",
    accessorFn: stockState,
    meta: { label: "Status" },
    header: "Status",
    cell: ({ row }) => <StockStatusBadge quantity={row.original.totalQuantity} minimum={row.original.minStockQuantity} />,
  },
];

export function StockSummaryView() {
  const router = useRouter();
  const { data, isLoading, error, refetch } = useStockSummary();
  const stats = useMemo(() => {
    const rows = data ?? [];
    return {
      units: rows.reduce((s, r) => s + r.totalQuantity, 0),
      value: rows.reduce((s, r) => s + r.stockValue, 0),
      low: rows.filter((r) => stockState(r) === "low").length,
      out: rows.filter((r) => stockState(r) === "out").length,
    };
  }, [data]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total units" value={formatNumber(stats.units)} hint="Sellable, non-expired" icon={Boxes} />
        <StatCard title="Stock value (cost)" value={formatCurrency(stats.value)} icon={IndianRupee} tone="secondary" />
        <StatCard title="Low stock" value={String(stats.low)} hint="At or below minimum" icon={PackageMinus} tone="warning" />
        <StatCard title="Out of stock" value={String(stats.out)} icon={PackageX} tone="danger" />
      </div>
      {stats.low + stats.out > 0 && (
        <div role="alert" className="flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <AlertTriangle className="size-5 shrink-0" aria-hidden />
            {stats.low} medicine(s) are low on stock and {stats.out} are out of stock. Reorder soon to avoid stockouts.
          </p>
          <LinkButton href="/purchases/create" size="sm">Create purchase</LinkButton>
        </div>
      )}
      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        error={error}
        onRetry={() => void refetch()}
        searchPlaceholder="Search medicine, generic, category…"
        filters={[{ columnId: "stockState", label: "Stock levels", options: STOCK_OPTIONS }]}
        initialSorting={[{ id: "totalQuantity", desc: false }]}
        onRowClick={(row) => router.push(`/medicines/${row.medicineId}`)}
        emptyTitle="No stock records"
      />
    </div>
  );
}
