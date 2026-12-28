"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import type { ColumnDef } from "@tanstack/react-table";
import { Download, Eye, Printer } from "lucide-react";
import type { Sale } from "@/types";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/tables/data-table";
import { DataTableColumnHeader } from "@/components/tables/data-table-column-header";
import { DataTableRowActions } from "@/components/tables/data-table-row-actions";
import { SaleStatusBadge } from "@/components/common/status-badges";
import { PAYMENT_METHODS } from "@/lib/constants/options";
import { exportToCsv } from "@/lib/utils/export";
import { formatCurrency, formatDateTime, toTitleCase } from "@/lib/utils/format";
import { useSales } from "./hooks";

const STATUS_OPTIONS = [
  { value: "completed", label: "Completed" },
  { value: "partially_returned", label: "Partially returned" },
  { value: "returned", label: "Returned" },
];

export function SalesList() {
  const router = useRouter();
  const { data, isLoading, error, refetch } = useSales();

  const columns = useMemo<ColumnDef<Sale>[]>(
    () => [
      { accessorKey: "invoiceNumber", meta: { label: "Invoice" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Invoice" />, cell: ({ row }) => <span className="font-mono text-xs font-medium text-secondary">{row.original.invoiceNumber}</span> },
      { accessorKey: "createdAt", meta: { label: "Date" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Date" />, cell: ({ row }) => <span className="whitespace-nowrap">{formatDateTime(row.original.createdAt)}</span> },
      { accessorKey: "customerName", meta: { label: "Customer" }, header: "Customer", cell: ({ row }) => <div><p className="font-medium">{row.original.customerName}</p><p className="text-xs text-muted-foreground">{row.original.customerPhone}</p></div> },
      { id: "items", meta: { label: "Items", className: "text-right" }, accessorFn: (s) => s.items.reduce((n, i) => n + i.quantity, 0), header: "Units" },
      { accessorKey: "paymentMethod", meta: { label: "Payment" }, header: "Payment", cell: ({ row }) => toTitleCase(row.original.paymentMethod === "upi" ? "UPI" : row.original.paymentMethod) },
      { accessorKey: "grandTotal", meta: { label: "Total", className: "text-right" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Total" />, cell: ({ row }) => <span className="font-medium">{formatCurrency(row.original.grandTotal)}</span> },
      { accessorKey: "status", meta: { label: "Status" }, header: "Status", cell: ({ row }) => <SaleStatusBadge status={row.original.status} /> },
      { accessorKey: "soldBy", meta: { label: "Sold by" }, header: "Sold by" },
      {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => (
          <div onClick={(e) => e.stopPropagation()}>
            <DataTableRowActions
              actions={[
                { label: "View invoice", icon: Eye, onSelect: () => router.push(`/sales/${row.original.id}`) },
                { label: "Print invoice", icon: Printer, onSelect: () => router.push(`/sales/${row.original.id}?print=1`) },
              ]}
            />
          </div>
        ),
      },
    ],
    [router],
  );

  const exportRows = () =>
    exportToCsv(
      data ?? [],
      [
        { header: "Invoice", value: (s) => s.invoiceNumber },
        { header: "Date", value: (s) => formatDateTime(s.createdAt) },
        { header: "Customer", value: (s) => s.customerName },
        { header: "Payment", value: (s) => s.paymentMethod },
        { header: "Subtotal", value: (s) => s.subtotal },
        { header: "Discount", value: (s) => s.discountTotal },
        { header: "GST", value: (s) => s.taxTotal },
        { header: "Total", value: (s) => s.grandTotal },
        { header: "Status", value: (s) => s.status },
      ],
      "sales-history",
    );

  return (
    <DataTable
      columns={columns}
      data={data}
      isLoading={isLoading}
      error={error}
      onRetry={() => void refetch()}
      searchPlaceholder="Search invoice or customer…"
      filters={[
        { columnId: "paymentMethod", label: "Payments", options: PAYMENT_METHODS },
        { columnId: "status", label: "Statuses", options: STATUS_OPTIONS },
      ]}
      initialHidden={{ soldBy: false }}
      toolbarActions={
        <Button variant="outline" className="h-9" onClick={exportRows} disabled={!data?.length}>
          <Download /> Export
        </Button>
      }
      onRowClick={(s) => router.push(`/sales/${s.id}`)}
      emptyTitle="No sales yet"
    />
  );
}
