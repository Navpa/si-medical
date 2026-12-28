"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { Purchase } from "@/types";
import { DataTableColumnHeader } from "@/components/tables/data-table-column-header";
import { PaymentStatusBadge, PurchaseStatusBadge } from "@/components/common/status-badges";
import { formatCurrency, formatDate } from "@/lib/utils/format";

export function getPurchaseColumns({ showSupplier = true }: { showSupplier?: boolean } = {}): ColumnDef<Purchase>[] {
  const columns: ColumnDef<Purchase>[] = [
    {
      accessorKey: "purchaseNumber",
      meta: { label: "PO number" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="PO No." />,
      cell: ({ row }) => <span className="font-mono text-xs font-medium text-secondary">{row.original.purchaseNumber}</span>,
    },
    { accessorKey: "supplierName", meta: { label: "Supplier" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Supplier" /> },
    {
      accessorKey: "invoiceNumber",
      meta: { label: "Invoice" },
      header: "Invoice",
      cell: ({ row }) => (
        <div>
          <p className="font-mono text-xs">{row.original.invoiceNumber}</p>
          <p className="text-xs text-muted-foreground">{formatDate(row.original.invoiceDate)}</p>
        </div>
      ),
    },
    { id: "items", meta: { label: "Items", className: "text-right" }, accessorFn: (p) => p.items.length, header: "Items" },
    {
      accessorKey: "grandTotal",
      meta: { label: "Total", className: "text-right" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="Total" />,
      cell: ({ row }) => <span className="font-medium">{formatCurrency(row.original.grandTotal)}</span>,
    },
    { accessorKey: "paidAmount", meta: { label: "Paid", className: "text-right" }, header: "Paid", cell: ({ row }) => formatCurrency(row.original.paidAmount) },
    { accessorKey: "paymentStatus", meta: { label: "Payment" }, header: "Payment", cell: ({ row }) => <PaymentStatusBadge status={row.original.paymentStatus} /> },
    { accessorKey: "status", meta: { label: "Status" }, header: "Status", cell: ({ row }) => <PurchaseStatusBadge status={row.original.status} /> },
    {
      accessorKey: "createdAt",
      meta: { label: "Created" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="Created" />,
      cell: ({ row }) => formatDate(row.original.createdAt),
    },
  ];
  return showSupplier ? columns : columns.filter((c) => !("accessorKey" in c && c.accessorKey === "supplierName"));
}
