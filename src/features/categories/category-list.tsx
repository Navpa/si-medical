"use client";

import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Pencil, Plus, Trash2 } from "lucide-react";
import type { Category } from "@/types";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/tables/data-table";
import { DataTableColumnHeader } from "@/components/tables/data-table-column-header";
import { DataTableRowActions } from "@/components/tables/data-table-row-actions";
import { ActiveStatusBadge } from "@/components/common/status-badges";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { useConfirmTarget } from "@/hooks/use-confirm-delete";
import { STATUS_OPTIONS } from "@/lib/constants/options";
import { formatDate } from "@/lib/utils/format";
import { CategoryDialog } from "./category-dialog";
import { useCategories, useDeleteCategory } from "./hooks";

export function CategoryList() {
  const { data, isLoading, error, refetch } = useCategories();
  const remove = useDeleteCategory();
  const confirm = useConfirmTarget<Category>();
  const requestConfirm = confirm.request;
  const [dialog, setDialog] = useState<{ open: boolean; category: Category | null }>({ open: false, category: null });
  const openDialog = (category: Category | null) => setDialog({ open: true, category });

  const columns = useMemo<ColumnDef<Category>[]>(
    () => [
      { accessorKey: "name", meta: { label: "Name" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Name" />, cell: ({ row }) => <span className="font-medium text-secondary">{row.original.name}</span> },
      { accessorKey: "description", meta: { label: "Description" }, header: "Description", cell: ({ row }) => <span className="text-muted-foreground">{row.original.description || "—"}</span> },
      { accessorKey: "medicineCount", meta: { label: "Medicines", className: "text-right" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Medicines" /> },
      { accessorKey: "status", meta: { label: "Status" }, header: "Status", cell: ({ row }) => <ActiveStatusBadge status={row.original.status} /> },
      { accessorKey: "createdAt", meta: { label: "Created" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Created" />, cell: ({ row }) => formatDate(row.original.createdAt) },
      {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => (
          <DataTableRowActions
            actions={[
              { label: "Edit", icon: Pencil, onSelect: () => openDialog(row.original) },
              { label: "Delete", icon: Trash2, destructive: true, onSelect: () => requestConfirm(row.original) },
            ]}
          />
        ),
      },
    ],
    [requestConfirm],
  );

  return (
    <>
      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        error={error}
        onRetry={() => void refetch()}
        searchPlaceholder="Search categories…"
        filters={[{ columnId: "status", label: "Statuses", options: STATUS_OPTIONS }]}
        toolbarActions={<Button className="h-9" onClick={() => openDialog(null)}><Plus /> New category</Button>}
        emptyTitle="No categories found"
        emptyAction={<Button onClick={() => openDialog(null)}><Plus /> New category</Button>}
      />
      <CategoryDialog open={dialog.open} category={dialog.category} onOpenChange={(open) => setDialog((d) => ({ ...d, open }))} />
      <ConfirmDialog
        open={confirm.open}
        onOpenChange={confirm.onOpenChange}
        title={`Delete ${confirm.target?.name ?? "category"}?`}
        description="Categories that still contain medicines cannot be deleted. Reassign those medicines first."
        confirmLabel="Delete category"
        loading={remove.isPending}
        onConfirm={() => confirm.target && remove.mutate(confirm.target.id, { onSuccess: confirm.close })}
      />
    </>
  );
}
