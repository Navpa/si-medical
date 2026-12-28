"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ColumnDef } from "@tanstack/react-table";
import { Eye, Pencil, Trash2 } from "lucide-react";
import type { Customer } from "@/types";
import { DataTable } from "@/components/tables/data-table";
import { DataTableColumnHeader } from "@/components/tables/data-table-column-header";
import { DataTableRowActions } from "@/components/tables/data-table-row-actions";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { usePermission } from "@/hooks/use-permission";
import { useConfirmTarget } from "@/hooks/use-confirm-delete";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { useCustomers, useDeleteCustomer } from "./hooks";
import { CustomerFormDialog } from "./customer-form-dialog";

export function CustomerList() {
  const router = useRouter();
  const canManage = usePermission("customers.manage");
  const { data, isLoading, error, refetch } = useCustomers();
  const remove = useDeleteCustomer();
  const confirm = useConfirmTarget<Customer>();
  const [editing, setEditing] = useState<Customer | null>(null);
  const requestDelete = confirm.request;

  const columns = useMemo<ColumnDef<Customer>[]>(
    () => [
      { accessorKey: "name", meta: { label: "Name" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Name" />, cell: ({ row }) => <span className="font-medium text-secondary">{row.original.name}</span> },
      { accessorKey: "phone", meta: { label: "Phone" }, header: "Phone" },
      { accessorKey: "email", meta: { label: "Email" }, header: "Email", cell: ({ row }) => row.original.email || "—" },
      { id: "city", accessorFn: (c) => c.address.city, meta: { label: "City" }, header: "City" },
      { accessorKey: "totalOrders", meta: { label: "Orders", className: "text-right" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Orders" /> },
      { accessorKey: "totalPurchases", meta: { label: "Total purchases", className: "text-right" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Purchases" />, cell: ({ row }) => formatCurrency(row.original.totalPurchases) },
      { accessorKey: "lastPurchaseAt", meta: { label: "Last purchase" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Last purchase" />, cell: ({ row }) => formatDate(row.original.lastPurchaseAt) },
      {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => (
          <div onClick={(e) => e.stopPropagation()}>
            <DataTableRowActions
              actions={[
                { label: "View details", icon: Eye, onSelect: () => router.push(`/customers/${row.original.id}`) },
                { label: "Edit", icon: Pencil, onSelect: () => setEditing(row.original), hidden: !canManage },
                { label: "Delete", icon: Trash2, onSelect: () => requestDelete(row.original), destructive: true, hidden: !canManage },
              ]}
            />
          </div>
        ),
      },
    ],
    [router, canManage, requestDelete],
  );

  return (
    <>
      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        error={error}
        onRetry={() => void refetch()}
        searchPlaceholder="Search name, phone, email…"
        onRowClick={(c) => router.push(`/customers/${c.id}`)}
        initialSorting={[{ id: "name", desc: false }]}
        emptyTitle="No customers found"
      />
      <CustomerFormDialog customer={editing} onOpenChange={(open) => !open && setEditing(null)} />
      <ConfirmDialog
        open={confirm.open}
        onOpenChange={confirm.onOpenChange}
        title={`Delete ${confirm.target?.name ?? "customer"}?`}
        description="The customer record will be removed. Past invoices remain in sales history."
        confirmLabel="Delete customer"
        loading={remove.isPending}
        onConfirm={() => confirm.target && remove.mutate(confirm.target.id, { onSuccess: confirm.close })}
      />
    </>
  );
}
