"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Eye, Pencil, Trash2 } from "lucide-react";
import type { Medicine } from "@/types";
import { DataTableColumnHeader } from "@/components/tables/data-table-column-header";
import { DataTableRowActions } from "@/components/tables/data-table-row-actions";
import { ActiveStatusBadge, StockStatusBadge } from "@/components/common/status-badges";
import { formatCurrency, formatNumber } from "@/lib/utils/format";

interface MedicineColumnHandlers {
  onView: (medicine: Medicine) => void;
  onEdit: (medicine: Medicine) => void;
  onDelete: (medicine: Medicine) => void;
  canManage: boolean;
}

export function getMedicineColumns({ onView, onEdit, onDelete, canManage }: MedicineColumnHandlers): ColumnDef<Medicine>[] {
  return [
    {
      accessorKey: "name",
      meta: { label: "Medicine" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="Medicine" />,
      cell: ({ row }) => (
        <div className="min-w-44">
          <p className="font-medium text-secondary">{row.original.name}</p>
          <p className="text-xs text-muted-foreground">{row.original.genericName} · {row.original.strength}</p>
        </div>
      ),
    },
    { accessorKey: "sku", meta: { label: "SKU" }, header: ({ column }) => <DataTableColumnHeader column={column} title="SKU" />, cell: ({ row }) => <span className="font-mono text-xs">{row.original.sku}</span> },
    { accessorKey: "barcode", meta: { label: "Barcode" }, header: "Barcode", cell: ({ row }) => <span className="font-mono text-xs">{row.original.barcode || "—"}</span> },
    { accessorKey: "categoryName", meta: { label: "Category" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Category" /> },
    { accessorKey: "categoryId", meta: { label: "Category ID" }, enableHiding: false, header: () => null, cell: () => null },
    { accessorKey: "manufacturer", meta: { label: "Manufacturer" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Manufacturer" /> },
    { accessorKey: "mrp", meta: { label: "MRP", className: "text-right" }, header: ({ column }) => <DataTableColumnHeader column={column} title="MRP" />, cell: ({ row }) => formatCurrency(row.original.mrp) },
    { accessorKey: "purchasePrice", meta: { label: "Purchase Price", className: "text-right" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Cost" />, cell: ({ row }) => formatCurrency(row.original.purchasePrice) },
    {
      accessorKey: "totalStock",
      meta: { label: "Stock", className: "text-right" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="Stock" />,
      cell: ({ row }) => (
        <div className="space-y-1 text-right">
          <p className="font-medium">{formatNumber(row.original.totalStock)}</p>
          <StockStatusBadge quantity={row.original.totalStock} minimum={row.original.minStockQuantity} />
        </div>
      ),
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
