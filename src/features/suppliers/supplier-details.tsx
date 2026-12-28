"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarClock, IndianRupee, Pencil, ShoppingCart, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { StatCard } from "@/components/common/stat-card";
import { DetailGrid, DetailItem } from "@/components/common/detail-item";
import { ActiveStatusBadge } from "@/components/common/status-badges";
import { ErrorState, PageSkeleton } from "@/components/common/state-views";
import { PermissionGate } from "@/components/common/permission-gate";
import { DataTable } from "@/components/tables/data-table";
import { getPurchaseColumns } from "@/features/purchases/purchase-columns";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { useSupplier, useSupplierPurchases } from "./hooks";
import { EditSupplierDialog } from "./edit-supplier-dialog";

export function SupplierDetails({ id }: { id: string }) {
  const router = useRouter();
  const { data: supplier, isLoading, error, refetch } = useSupplier(id);
  const purchases = useSupplierPurchases(id);
  const [editing, setEditing] = useState(false);
  const columns = useMemo(() => getPurchaseColumns({ showSupplier: false }), []);

  if (isLoading) return <PageSkeleton />;
  if (error || !supplier) return <ErrorState message={error?.message ?? "Supplier not found."} onRetry={() => void refetch()} />;

  const { address } = supplier;

  return (
    <div className="space-y-6">
      <PageHeader
        title={supplier.name}
        description={`${supplier.contactPerson} · ${address.city}, ${address.state}`}
        actions={
          <PermissionGate permission="suppliers.manage">
            <Button onClick={() => setEditing(true)}>
              <Pencil /> Edit supplier
            </Button>
          </PermissionGate>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Outstanding" value={formatCurrency(supplier.outstandingAmount)} hint="Amount payable" icon={Wallet} tone={supplier.outstandingAmount > 0 ? "danger" : "primary"} />
        <StatCard title="Total purchases" value={formatCurrency(supplier.totalPurchases)} hint="All received orders" icon={IndianRupee} tone="secondary" />
        <StatCard title="Purchase orders" value={String(purchases.data?.length ?? 0)} icon={ShoppingCart} tone="info" />
        <StatCard title="Payment terms" value={`${supplier.paymentTermsDays} days`} icon={CalendarClock} tone="warning" />
      </div>
      <SectionCard title="Supplier information">
        <DetailGrid>
          <DetailItem label="Contact person" value={supplier.contactPerson} />
          <DetailItem label="Phone" value={<a className="text-primary hover:underline" href={`tel:${supplier.phone}`}>{supplier.phone}</a>} />
          <DetailItem label="Email" value={<a className="text-primary hover:underline" href={`mailto:${supplier.email}`}>{supplier.email}</a>} />
          <DetailItem label="GSTIN" value={<span className="font-mono">{supplier.gstin}</span>} />
          <DetailItem label="Drug license" value={supplier.drugLicenseNumber} />
          <DetailItem label="Status" value={<ActiveStatusBadge status={supplier.status} />} />
          <DetailItem label="Address" value={`${address.line1}, ${address.city}, ${address.state} – ${address.pincode}`} />
          <DetailItem label="Supplier since" value={formatDate(supplier.createdAt)} />
        </DetailGrid>
      </SectionCard>
      <SectionCard title="Purchase history" description="Click a purchase to view its invoice.">
        <DataTable
          columns={columns}
          data={purchases.data}
          isLoading={purchases.isLoading}
          error={purchases.error}
          onRetry={() => void purchases.refetch()}
          searchPlaceholder="Search PO or invoice…"
          initialSorting={[{ id: "createdAt", desc: true }]}
          onRowClick={(p) => router.push(`/purchases/${p.id}`)}
          emptyTitle="No purchases yet"
          emptyDescription="Purchases from this supplier will appear here."
        />
      </SectionCard>
      <EditSupplierDialog supplier={editing ? supplier : null} onOpenChange={setEditing} />
    </div>
  );
}
