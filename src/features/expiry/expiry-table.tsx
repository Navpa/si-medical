"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Eye, PackageX } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Batch } from "@/types";
import { DataTable } from "@/components/tables/data-table";
import { DataTableRowActions } from "@/components/tables/data-table-row-actions";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { getBatchColumns } from "@/features/inventory/batch-columns";
import { useAdjustStock } from "@/features/inventory/hooks";
import { useConfirmTarget } from "@/hooks/use-confirm-delete";
import { usePermission } from "@/hooks/use-permission";
import { daysUntilExpiry } from "@/lib/utils/expiry";

interface ExpiryTableProps {
  batches: Batch[] | undefined;
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
  emptyTitle: string;
}

export function ExpiryTable({ batches, isLoading, error, onRetry, emptyTitle }: ExpiryTableProps) {
  const router = useRouter();
  const canAdjust = usePermission("inventory.adjust");
  const adjust = useAdjustStock();
  const confirm = useConfirmTarget<Batch>();
  const requestConfirm = confirm.request;

  const columns = useMemo<ColumnDef<Batch>[]>(
    () => [
      ...getBatchColumns(),
      {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => (
          <DataTableRowActions
            actions={[
              { label: "View medicine", icon: Eye, onSelect: () => router.push(`/medicines/${row.original.medicineId}`) },
              {
                label: "Write off",
                icon: PackageX,
                destructive: true,
                hidden: !canAdjust || row.original.quantity === 0 || daysUntilExpiry(row.original.expiryDate) >= 0,
                onSelect: () => requestConfirm(row.original),
              },
            ]}
          />
        ),
      },
    ],
    [router, canAdjust, requestConfirm],
  );

  return (
    <>
      <DataTable
        columns={columns}
        data={batches}
        isLoading={isLoading}
        error={error}
        onRetry={onRetry}
        searchPlaceholder="Search medicine, batch, supplier…"
        initialHidden={{ manufactureDate: false }}
        initialSorting={[{ id: "expiryDate", desc: false }]}
        emptyTitle={emptyTitle}
        emptyDescription="Nothing needs attention here right now."
      />
      <ConfirmDialog
        open={confirm.open}
        onOpenChange={confirm.onOpenChange}
        title={`Write off batch ${confirm.target?.batchNumber ?? ""}?`}
        description={`This removes ${confirm.target?.quantity ?? 0} expired unit(s) of ${confirm.target?.medicineName ?? ""} from stock and records an expiry loss.`}
        confirmLabel="Write off"
        loading={adjust.isPending}
        onConfirm={() => {
          const batch = confirm.target;
          if (!batch) return;
          adjust.mutate(
            { medicineId: batch.medicineId, batchId: batch.id, type: "decrease", quantity: batch.quantity, reason: "expired", note: "Expired stock write-off" },
            { onSuccess: confirm.close },
          );
        }}
      />
    </>
  );
}
