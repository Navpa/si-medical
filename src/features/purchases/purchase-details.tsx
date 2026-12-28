"use client";

import { useState } from "react";
import Link from "next/link";
import { PackageCheck, Printer, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { DetailGrid, DetailItem } from "@/components/common/detail-item";
import { PaymentStatusBadge, PurchaseStatusBadge } from "@/components/common/status-badges";
import { ErrorState, PageSkeleton } from "@/components/common/state-views";
import { PermissionGate } from "@/components/common/permission-gate";
import { formatDate, formatDateTime } from "@/lib/utils/format";
import { useSupplier } from "@/features/suppliers/hooks";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { usePurchase, useReceivePurchase } from "./hooks";
import { PurchaseInvoiceItems } from "./purchase-invoice";
import { PurchaseSummary } from "./purchase-summary";
import { PurchaseReturnDialog } from "./purchase-return-dialog";

export function PurchaseDetails({ id }: { id: string }) {
  const { data: purchase, isLoading, error, refetch } = usePurchase(id);
  const supplier = useSupplier(purchase?.supplierId ?? "");
  const [returnOpen, setReturnOpen] = useState(false);
  const [receiveOpen, setReceiveOpen] = useState(false);
  const receive = useReceivePurchase();

  if (isLoading) return <PageSkeleton />;
  if (error || !purchase) return <ErrorState message={error?.message ?? "Purchase not found."} onRetry={() => void refetch()} />;

  const canReturn = purchase.status === "received";
  const canReceive = purchase.status === "draft" || purchase.status === "ordered";

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Purchase ${purchase.purchaseNumber}`}
        description={`Supplier invoice ${purchase.invoiceNumber} · ${formatDate(purchase.invoiceDate)}`}
        actions={
          <>
            <PermissionGate permission="purchases.manage">
              {canReceive && (
                <Button variant="outline" onClick={() => setReceiveOpen(true)}>
                  <PackageCheck /> Mark as received
                </Button>
              )}
              <Button variant="outline" onClick={() => setReturnOpen(true)} disabled={!canReturn} title={canReturn ? undefined : "Only received purchases can be returned"}>
                <Undo2 /> Purchase return
              </Button>
            </PermissionGate>
            <Button onClick={() => window.print()}>
              <Printer /> Print
            </Button>
          </>
        }
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <SectionCard title="Supplier" className="lg:col-span-2">
          <DetailGrid>
            <DetailItem label="Name" value={<Link className="text-primary hover:underline" href={`/suppliers/${purchase.supplierId}`}>{purchase.supplierName}</Link>} />
            <DetailItem label="GSTIN" value={<span className="font-mono">{supplier.data?.gstin}</span>} />
            <DetailItem label="Drug license" value={supplier.data?.drugLicenseNumber} />
            <DetailItem label="Phone" value={supplier.data?.phone} />
            <DetailItem
              label="Address"
              value={supplier.data ? `${supplier.data.address.line1}, ${supplier.data.address.city}, ${supplier.data.address.state} – ${supplier.data.address.pincode}` : undefined}
            />
          </DetailGrid>
        </SectionCard>
        <SectionCard title="Status">
          <DetailGrid>
            <DetailItem label="Purchase" value={<PurchaseStatusBadge status={purchase.status} />} />
            <DetailItem label="Payment" value={<PaymentStatusBadge status={purchase.paymentStatus} />} />
            <DetailItem label="Recorded" value={formatDateTime(purchase.createdAt)} />
          </DetailGrid>
        </SectionCard>
      </div>
      <SectionCard title="Items" description="Each line is stocked as its own batch.">
        <PurchaseInvoiceItems purchase={purchase} />
      </SectionCard>
      <div className="grid gap-6 lg:grid-cols-3">
        <SectionCard title="Notes" className="lg:col-span-2">
          <p className="text-sm text-muted-foreground">{purchase.notes || "No notes added."}</p>
        </SectionCard>
        <SectionCard title="Totals & GST breakup">
          <PurchaseSummary totals={purchase} paidAmount={purchase.paidAmount} />
        </SectionCard>
      </div>
      <ConfirmDialog
        open={receiveOpen}
        onOpenChange={setReceiveOpen}
        title="Receive this purchase?"
        description="All items will be added to inventory as new batches with their batch numbers, expiry dates and purchase prices."
        confirmLabel="Receive stock"
        destructive={false}
        loading={receive.isPending}
        onConfirm={() => receive.mutate(purchase.id, { onSuccess: () => setReceiveOpen(false) })}
      />
      {canReturn && <PurchaseReturnDialog purchase={purchase} open={returnOpen} onOpenChange={setReturnOpen} />}
    </div>
  );
}
