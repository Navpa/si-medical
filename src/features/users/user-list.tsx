"use client";

import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash2, UserCheck, UserX } from "lucide-react";
import type { User } from "@/types";
import { DataTable } from "@/components/tables/data-table";
import { DataTableColumnHeader } from "@/components/tables/data-table-column-header";
import { DataTableRowActions } from "@/components/tables/data-table-row-actions";
import { ActiveStatusBadge } from "@/components/common/status-badges";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useConfirmTarget } from "@/hooks/use-confirm-delete";
import { useAuthStore } from "@/store/auth-store";
import { STATUS_OPTIONS } from "@/lib/constants/options";
import { formatDateTime, getInitials } from "@/lib/utils/format";
import { RoleBadge, ROLE_OPTIONS } from "./role-badge";
import { EditUserDialog } from "./edit-user-dialog";
import { useDeleteUser, useUpdateUser, useUsers } from "./hooks";

export function UserList() {
  const currentUserId = useAuthStore((s) => s.user?.id);
  const { data, isLoading, error, refetch } = useUsers();
  const update = useUpdateUser();
  const remove = useDeleteUser();
  const confirm = useConfirmTarget<User>();
  const requestDelete = confirm.request;
  const [editing, setEditing] = useState<User | null>(null);

  const columns = useMemo<ColumnDef<User>[]>(
    () => [
      {
        accessorKey: "name",
        meta: { label: "User" },
        header: ({ column }) => <DataTableColumnHeader column={column} title="User" />,
        cell: ({ row }) => (
          <div className="flex min-w-48 items-center gap-3">
            <Avatar className="size-8">
              <AvatarFallback className="bg-secondary text-xs text-white">{getInitials(row.original.name)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-secondary">
                {row.original.name}
                {row.original.id === currentUserId && <span className="ml-1 text-xs text-muted-foreground">(you)</span>}
              </p>
              <p className="text-xs text-muted-foreground">{row.original.email}</p>
            </div>
          </div>
        ),
      },
      { accessorKey: "email", meta: { label: "Email" }, header: "Email" },
      { accessorKey: "phone", meta: { label: "Phone" }, header: "Phone" },
      { accessorKey: "role", meta: { label: "Role" }, header: "Role", cell: ({ row }) => <RoleBadge role={row.original.role} /> },
      { accessorKey: "status", meta: { label: "Status" }, header: "Status", cell: ({ row }) => <ActiveStatusBadge status={row.original.status} /> },
      {
        accessorKey: "lastLoginAt",
        meta: { label: "Last login" },
        header: ({ column }) => <DataTableColumnHeader column={column} title="Last login" />,
        cell: ({ row }) => <span className="whitespace-nowrap">{row.original.lastLoginAt ? formatDateTime(row.original.lastLoginAt) : "Never"}</span>,
      },
      {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
          const user = row.original;
          const isSelf = user.id === currentUserId;
          const { id, createdAt: _c, lastLoginAt: _l, ...payload } = user;
          void [_c, _l];
          return (
            <DataTableRowActions
              actions={[
                { label: "Edit", icon: Pencil, onSelect: () => setEditing(user) },
                {
                  label: user.status === "active" ? "Deactivate" : "Activate",
                  icon: user.status === "active" ? UserX : UserCheck,
                  hidden: isSelf,
                  onSelect: () => update.mutate({ id, payload: { ...payload, status: user.status === "active" ? "inactive" : "active" } }),
                },
                { label: "Delete", icon: Trash2, destructive: true, hidden: isSelf, onSelect: () => requestDelete(user) },
              ]}
            />
          );
        },
      },
    ],
    [currentUserId, update, requestDelete],
  );

  return (
    <>
      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        error={error}
        onRetry={() => void refetch()}
        searchPlaceholder="Search name, email, phone…"
        filters={[
          { columnId: "role", label: "Roles", options: ROLE_OPTIONS },
          { columnId: "status", label: "Statuses", options: STATUS_OPTIONS },
        ]}
        initialHidden={{ email: false }}
        emptyTitle="No users found"
      />
      <EditUserDialog user={editing} onOpenChange={(open) => !open && setEditing(null)} />
      <ConfirmDialog
        open={confirm.open}
        onOpenChange={confirm.onOpenChange}
        title={`Delete ${confirm.target?.name ?? "user"}?`}
        description="The user will lose access immediately. Their past sales and stock records are kept for audit."
        confirmLabel="Delete user"
        loading={remove.isPending}
        onConfirm={() => confirm.target && remove.mutate(confirm.target.id, { onSuccess: confirm.close })}
      />
    </>
  );
}
