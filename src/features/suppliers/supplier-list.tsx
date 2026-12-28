"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import type { Supplier } from "@/types";
import { DataTable } from "@/components/tables/data-table";
import { LinkButton } from "@/components/common/link-button";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { usePermission } from "@/hooks/use-permission";
import { useConfirmTarget } from "@/hooks/use-confirm-delete";
import { STATUS_OPTIONS } from "@/lib/constants/options";
import { useDeleteSupplier, useSuppliers } from "./hooks";
import { getSupplierColumns } from "./supplier-columns";
import { EditSupplierDialog } from "./edit-supplier-dialog";

export function SupplierList() {
  const router = useRouter();
  const canManage = usePermission("suppliers.manage");
  const { data, isLoading, error, refetch } = useSuppliers();
  const deleteSupplier = useDeleteSupplier();
  const confirm = useConfirmTarget<Supplier>();
  const [editing, setEditing] = useState<Supplier | null>(null);

  const columns = useMemo(
    () =>
      getSupplierColumns({
        canManage,
        onView: (s) => router.push(`/suppliers/${s.id}`),
        onEdit: setEditing,
        onDelete: confirm.request,
      }),
    [canManage, router, confirm.request],
  );

  return (
    <>
      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        error={error}
        onRetry={() => void refetch()}
        searchPlaceholder="Search supplier, contact, phone, GSTIN…"
        filters={[{ columnId: "status", label: "Statuses", options: STATUS_OPTIONS }]}
        initialHidden={{ gstin: false }}
        onRowClick={(s) => router.push(`/suppliers/${s.id}`)}
        emptyTitle="No suppliers found"
        emptyAction={canManage ? <LinkButton href="/suppliers/create"><Plus /> Add supplier</LinkButton> : undefined}
      />
      <EditSupplierDialog supplier={editing} onOpenChange={(open) => !open && setEditing(null)} />
      <ConfirmDialog
        open={confirm.open}
        onOpenChange={confirm.onOpenChange}
        title={`Delete ${confirm.target?.name ?? "supplier"}?`}
        description="Suppliers with purchase history cannot be deleted — mark them inactive instead."
        confirmLabel="Delete supplier"
        loading={deleteSupplier.isPending}
        onConfirm={() => confirm.target && deleteSupplier.mutate(confirm.target.id, { onSuccess: confirm.close })}
      />
    </>
  );
}
