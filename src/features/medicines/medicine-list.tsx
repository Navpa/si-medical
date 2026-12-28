"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { Download, Plus } from "lucide-react";
import type { Medicine } from "@/types";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/tables/data-table";
import { LinkButton } from "@/components/common/link-button";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { usePermission } from "@/hooks/use-permission";
import { useConfirmTarget } from "@/hooks/use-confirm-delete";
import { STATUS_OPTIONS } from "@/lib/constants/options";
import { exportToCsv } from "@/lib/utils/export";
import { useCategoryOptions, useDeleteMedicine, useMedicines } from "./hooks";
import { getMedicineColumns } from "./medicine-columns";

export function MedicineList() {
  const router = useRouter();
  const canManage = usePermission("medicines.manage");
  const { data, isLoading, error, refetch } = useMedicines();
  const { data: categoryOptions = [] } = useCategoryOptions();
  const deleteMedicine = useDeleteMedicine();
  const confirm = useConfirmTarget<Medicine>();

  const columns = useMemo(
    () =>
      getMedicineColumns({
        canManage,
        onView: (m) => router.push(`/medicines/${m.id}`),
        onEdit: (m) => router.push(`/medicines/${m.id}/edit`),
        onDelete: confirm.request,
      }),
    [canManage, router, confirm.request],
  );

  const handleExport = (rows: Medicine[]) =>
    exportToCsv(
      rows,
      [
        { header: "Name", value: (m) => m.name },
        { header: "Generic", value: (m) => m.genericName },
        { header: "SKU", value: (m) => m.sku },
        { header: "Barcode", value: (m) => m.barcode },
        { header: "Category", value: (m) => m.categoryName },
        { header: "MRP", value: (m) => m.mrp },
        { header: "Stock", value: (m) => m.totalStock },
      ],
      "medicines",
    );

  return (
    <>
      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        error={error}
        onRetry={() => void refetch()}
        searchPlaceholder="Search name, generic, SKU, barcode…"
        filters={[
          { columnId: "categoryId", label: "Categories", options: categoryOptions },
          { columnId: "status", label: "Statuses", options: STATUS_OPTIONS },
        ]}
        initialHidden={{ barcode: false, purchasePrice: false, categoryId: false }}
        enableRowSelection
        selectionActions={(table) => (
          <>
            <span className="font-medium">{table.getFilteredSelectedRowModel().rows.length} selected</span>
            <Button size="sm" variant="outline" onClick={() => handleExport(table.getFilteredSelectedRowModel().rows.map((r) => r.original))}>
              <Download /> Export selected
            </Button>
          </>
        )}
        toolbarActions={
          <Button variant="outline" className="h-9" onClick={() => handleExport(data ?? [])} disabled={!data?.length}>
            <Download /> Export
          </Button>
        }
        onRowClick={(m) => router.push(`/medicines/${m.id}`)}
        emptyTitle="No medicines found"
        emptyAction={canManage ? <LinkButton href="/medicines/create"><Plus /> Add medicine</LinkButton> : undefined}
      />
      <ConfirmDialog
        open={confirm.open}
        onOpenChange={confirm.onOpenChange}
        title={`Delete ${confirm.target?.name ?? "medicine"}?`}
        description="This permanently removes the medicine from the catalog. Medicines with stock remaining in any batch cannot be deleted."
        confirmLabel="Delete medicine"
        loading={deleteMedicine.isPending}
        onConfirm={() => confirm.target && deleteMedicine.mutate(confirm.target.id, { onSuccess: confirm.close })}
      />
    </>
  );
}
