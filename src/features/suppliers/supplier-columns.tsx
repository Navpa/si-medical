"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Eye, Pencil, Trash2 } from "lucide-react";
import type { Supplier } from "@/types";
import { DataTableColumnHeader } from "@/components/tables/data-table-column-header";
import { DataTableRowActions } from "@/components/tables/data-table-row-actions";
import { ActiveStatusBadge } from "@/components/common/status-badges";
import { formatCurrency } from "@/lib/utils/format";

interface Handlers {
  onView: (s: Supplier) => void;
  onEdit: (s: Supplier) => void;
  onDelete: (s: Supplier) => void;
  canManage: boolean;
}

export function getSupplierColumns({ onView, onEdit, onDelete, canManage }: Handlers): ColumnDef<Supplier>[] {
  return [
    {
      accessorKey: "name",
      meta: { label: "Supplier" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="Supplier" />,
      cell: ({ row }) => (
        <div className="min-w-44">
          <p className="font-medium text-secondary">{row.original.name}</p>
          <p className="text-xs text-muted-foreground">{row.original.address.city}, {row.original.address.state}</p>
        </div>
      ),
    },
    { accessorKey: "contactPerson", meta: { label: "Contact" }, header: "Contact" },
    { accessorKey: "phone", meta: { label: "Phone" }, header: "Phone" },
    { accessorKey: "gstin", meta: { label: "GSTIN" }, header: "GSTIN", cell: ({ row }) => <span className="font-mono text-xs">{row.original.gstin || "—"}</span> },
    { accessorKey: "paymentTermsDays", meta: { label: "Terms" }, header: "Terms", cell: ({ row }) => `${row.original.paymentTermsDays} days` },
    {
      accessorKey: "outstandingAmount",
      meta: { label: "Outstanding", className: "text-right" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="Outstanding" />,
      cell: ({ row }) => (
        <span className={row.original.outstandingAmount > 0 ? "font-semibold text-red-600" : "text-muted-foreground"}>
          {formatCurrency(row.original.outstandingAmount)}
        </span>
      ),
    },
    {
      accessorKey: "totalPurchases",
      meta: { label: "Total purchases", className: "text-right" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="Purchases" />,
      cell: ({ row }) => formatCurrency(row.original.totalPurchases),
    },
    { accessorKey: "status", meta: { label: "Status" }, header: "Status", cell: ({ row }) => <ActiveStatusBadge status={row.original.status} /> },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => (
        <div onClick={(event) => event.stopPropagation()}>
          <DataTableRowActions
            actions={[
              { label: "View details", icon: Eye, onSelect: () => onView(row.original) },
              { label: "Edit", icon: Pencil, onSelect: () => onEdit(row.original), hidden: !canManage },
              { label: "Delete", icon: Trash2, onSelect: () => onDelete(row.original), destructive: true, hidden: !canManage },
            ]}
          />
        </div>
      ),
    },
  ];
}
