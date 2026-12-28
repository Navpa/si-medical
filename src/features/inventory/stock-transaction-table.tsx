"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { StockTransaction, StockTransactionType } from "@/types";
import { DataTable } from "@/components/tables/data-table";
import { DataTableColumnHeader } from "@/components/tables/data-table-column-header";
import { StatusBadge, type BadgeTone } from "@/components/common/status-badge";
import { TRANSACTION_TYPE_LABELS } from "@/lib/constants/options";
import { formatDateTime, formatNumber } from "@/lib/utils/format";
import { useStockTransactions } from "./hooks";

const TYPE_TONES: Record<StockTransactionType, BadgeTone> = {
  purchase: "success",
  sale: "navy",
  sale_return: "info",
  purchase_return: "warning",
  adjustment_in: "success",
  adjustment_out: "warning",
  expired_writeoff: "danger",
};

const TYPE_OPTIONS = Object.entries(TRANSACTION_TYPE_LABELS).map(([value, label]) => ({ value, label }));

function getColumns(showMedicine: boolean): ColumnDef<StockTransaction>[] {
  const columns: ColumnDef<StockTransaction>[] = [
    { accessorKey: "createdAt", meta: { label: "Date" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Date" />, cell: ({ row }) => <span className="whitespace-nowrap">{formatDateTime(row.original.createdAt)}</span> },
    { accessorKey: "medicineName", meta: { label: "Medicine" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Medicine" />, cell: ({ row }) => <span className="font-medium text-secondary">{row.original.medicineName}</span> },
    { accessorKey: "batchNumber", meta: { label: "Batch" }, header: "Batch", cell: ({ row }) => <span className="font-mono text-xs">{row.original.batchNumber}</span> },
    { accessorKey: "type", meta: { label: "Type" }, header: "Type", cell: ({ row }) => <StatusBadge tone={TYPE_TONES[row.original.type]} label={TRANSACTION_TYPE_LABELS[row.original.type]} /> },
    {
      accessorKey: "quantity",
      meta: { label: "Qty", className: "text-right" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="Qty" />,
      cell: ({ row }) => (
        <span className={row.original.quantity > 0 ? "font-semibold text-green-700" : "font-semibold text-red-600"}>
          {row.original.quantity > 0 ? "+" : ""}
          {formatNumber(row.original.quantity)}
        </span>
      ),
    },
    { accessorKey: "balanceAfter", meta: { label: "Balance", className: "text-right" }, header: "Batch balance", cell: ({ row }) => formatNumber(row.original.balanceAfter) },
    { accessorKey: "reference", meta: { label: "Reference" }, header: "Reference", cell: ({ row }) => <span className="font-mono text-xs">{row.original.reference}</span> },
    { accessorKey: "performedBy", meta: { label: "By" }, header: "By" },
    { accessorKey: "note", meta: { label: "Note" }, header: "Note", cell: ({ row }) => <span className="text-muted-foreground">{row.original.note || "—"}</span> },
  ];
  return showMedicine ? columns : columns.filter((c) => !("accessorKey" in c && c.accessorKey === "medicineName"));
}

export function StockTransactionTable({ medicineId }: { medicineId?: string }) {
  const { data, isLoading, error, refetch } = useStockTransactions(medicineId);
  return (
    <DataTable
      columns={getColumns(!medicineId)}
      data={data}
      isLoading={isLoading}
      error={error}
      onRetry={() => void refetch()}
      searchPlaceholder="Search medicine, batch, reference…"
      filters={[{ columnId: "type", label: "Types", options: TYPE_OPTIONS }]}
      initialHidden={{ note: false }}
      pageSize={20}
      emptyTitle="No stock movements"
    />
  );
}
