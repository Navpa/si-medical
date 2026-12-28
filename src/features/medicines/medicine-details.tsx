"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Boxes, IndianRupee, Layers, Pencil, Trash2, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { StatCard } from "@/components/common/stat-card";
import { DetailGrid, DetailItem } from "@/components/common/detail-item";
import { ActiveStatusBadge, StockStatusBadge } from "@/components/common/status-badges";
import { ErrorState, PageSkeleton } from "@/components/common/state-views";
import { LinkButton } from "@/components/common/link-button";
import { PermissionGate } from "@/components/common/permission-gate";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { DataTable } from "@/components/tables/data-table";
import { getBatchColumns } from "@/features/inventory/batch-columns";
import { useBatches } from "@/features/inventory/hooks";
import { StockTransactionTable } from "@/features/inventory/stock-transaction-table";
import { DOSAGE_FORMS } from "@/lib/constants/options";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils/format";
import { sortBatchesByFefo } from "@/lib/utils/expiry";
import { useDeleteMedicine, useMedicine } from "./hooks";

export function MedicineDetails({ id }: { id: string }) {
  const router = useRouter();
  const { data: medicine, isLoading, error, refetch } = useMedicine(id);
  const batches = useBatches(id);
  const deleteMedicine = useDeleteMedicine();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const batchColumns = useMemo(() => getBatchColumns({ showMedicine: false }), []);

  if (isLoading) return <PageSkeleton />;
  if (error || !medicine) return <ErrorState message={error?.message ?? "Medicine not found."} onRetry={() => void refetch()} />;

  const fefo = sortBatchesByFefo(batches.data ?? []);
  const stockValue = fefo.reduce((sum, b) => sum + b.quantity * b.purchasePrice, 0);
  const margin = medicine.mrp > 0 ? ((medicine.mrp - medicine.purchasePrice) / medicine.mrp) * 100 : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title={medicine.name}
        description={`${medicine.genericName} · ${medicine.strength} · ${medicine.manufacturer}`}
        actions={
          <PermissionGate permission="medicines.manage">
            <Button variant="outline" onClick={() => setConfirmOpen(true)}>
              <Trash2 /> Delete
            </Button>
            <LinkButton href={`/medicines/${id}/edit`}>
              <Pencil /> Edit
            </LinkButton>
          </PermissionGate>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Sellable stock" value={formatNumber(medicine.totalStock)} hint={`Minimum ${medicine.minStockQuantity}`} icon={Boxes} tone={medicine.totalStock <= medicine.minStockQuantity ? "warning" : "primary"} />
        <StatCard title="Active batches" value={String(fefo.length)} hint="Non-expired, in stock" icon={Layers} tone="secondary" />
        <StatCard title="Next to dispense (FEFO)" value={fefo[0]?.batchNumber ?? "—"} hint={fefo[0] ? `Expires ${formatDate(fefo[0].expiryDate)}` : "No sellable batch"} icon={TriangleAlert} tone="info" />
        <StatCard title="Stock value (cost)" value={formatCurrency(stockValue)} hint={`Margin ${margin.toFixed(1)}% on MRP`} icon={IndianRupee} tone="secondary" />
      </div>
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="batches">Batches ({batches.data?.length ?? 0})</TabsTrigger>
          <TabsTrigger value="history">Stock history</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="mt-4">
          <SectionCard title="Medicine information">
            <DetailGrid>
              <DetailItem label="Category" value={medicine.categoryName} />
              <DetailItem label="Dosage form" value={DOSAGE_FORMS.find((d) => d.value === medicine.dosageForm)?.label} />
              <DetailItem label="Pack size" value={medicine.packSize} />
              <DetailItem label="SKU" value={<span className="font-mono">{medicine.sku}</span>} />
              <DetailItem label="Barcode" value={<span className="font-mono">{medicine.barcode}</span>} />
              <DetailItem label="HSN code" value={medicine.hsnCode} />
              <DetailItem label="MRP" value={formatCurrency(medicine.mrp)} />
              <DetailItem label="Purchase price" value={formatCurrency(medicine.purchasePrice)} />
              <DetailItem label="GST rate" value={`${medicine.gstRate}%`} />
              <DetailItem label="Prescription" value={medicine.requiresPrescription ? "Required (Rx)" : "Not required (OTC)"} />
              <DetailItem label="Stock status" value={<StockStatusBadge quantity={medicine.totalStock} minimum={medicine.minStockQuantity} />} />
              <DetailItem label="Status" value={<ActiveStatusBadge status={medicine.status} />} />
              <DetailItem label="Last updated" value={formatDate(medicine.updatedAt)} />
            </DetailGrid>
            {medicine.description && <p className="mt-6 border-t pt-4 text-sm text-muted-foreground">{medicine.description}</p>}
          </SectionCard>
        </TabsContent>
        <TabsContent value="batches" className="mt-4">
          <DataTable
            columns={batchColumns}
            data={batches.data}
            isLoading={batches.isLoading}
            error={batches.error}
            onRetry={() => void batches.refetch()}
            searchPlaceholder="Search batch or supplier…"
            emptyTitle="No batches yet"
            emptyDescription="Stock is added batch-wise when a purchase is received."
          />
        </TabsContent>
        <TabsContent value="history" className="mt-4">
          <StockTransactionTable medicineId={id} />
        </TabsContent>
      </Tabs>
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={`Delete ${medicine.name}?`}
        description="This permanently removes the medicine. It is blocked while any batch still holds stock."
        confirmLabel="Delete medicine"
        loading={deleteMedicine.isPending}
        onConfirm={() => deleteMedicine.mutate(id, { onSuccess: () => router.replace("/medicines") })}
      />
    </div>
  );
}
