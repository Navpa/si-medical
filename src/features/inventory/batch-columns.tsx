"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { Batch } from "@/types";
import { DataTableColumnHeader } from "@/components/tables/data-table-column-header";
import { ExpiryBadge } from "@/components/common/status-badges";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils/format";

/** Batch columns shared by the batches page, medicine details and expiry views. */
export function getBatchColumns({ showMedicine = true }: { showMedicine?: boolean } = {}): ColumnDef<Batch>[] {
  const columns: ColumnDef<Batch>[] = [
    {
      accessorKey: "batchNumber",
      meta: { label: "Batch" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="Batch No." />,
      cell: ({ row }) => <span className="font-mono text-xs font-medium">{row.original.batchNumber}</span>,
    },
    { accessorKey: "supplierName", meta: { label: "Supplier" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Supplier" /> },
    { accessorKey: "manufactureDate", meta: { label: "Mfg. Date" }, header: "Mfg. Date", cell: ({ row }) => formatDate(row.original.manufactureDate, "MMM yyyy") },
    {
      accessorKey: "expiryDate",
      meta: { label: "Expiry" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="Expiry" />,
      cell: ({ row }) => (
        <div className="space-y-1">
          <p>{formatDate(row.original.expiryDate)}</p>
          <ExpiryBadge expiryDate={row.original.expiryDate} />
        </div>
      ),
    },
    {
      accessorKey: "quantity",
      meta: { label: "Quantity", className: "text-right" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="Qty" />,
      cell: ({ row }) => (
        <span className="font-medium">
          {formatNumber(row.original.quantity)}
          <span className="text-xs text-muted-foreground"> / {formatNumber(row.original.initialQuantity)}</span>
        </span>
      ),
    },
    { accessorKey: "purchasePrice", meta: { label: "Cost", className: "text-right" }, header: "Cost", cell: ({ row }) => formatCurrency(row.original.purchasePrice) },
    { accessorKey: "mrp", meta: { label: "MRP", className: "text-right" }, header: "MRP", cell: ({ row }) => formatCurrency(row.original.mrp) },
    {
      id: "value",
      meta: { label: "Stock value", className: "text-right" },
      accessorFn: (batch) => batch.quantity * batch.purchasePrice,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Value" />,
      cell: ({ getValue }) => formatCurrency(getValue<number>()),
    },
  ];
  if (showMedicine) {
    columns.unshift({
      accessorKey: "medicineName",
      meta: { label: "Medicine" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="Medicine" />,
      cell: ({ row }) => <span className="font-medium text-secondary">{row.original.medicineName}</span>,
    });
  }
  return columns;
}
