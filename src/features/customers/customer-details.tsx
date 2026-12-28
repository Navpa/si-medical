"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ColumnDef } from "@tanstack/react-table";
import { CalendarDays, IndianRupee, Pencil, Receipt } from "lucide-react";
import type { Sale } from "@/types";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { StatCard } from "@/components/common/stat-card";
import { DetailGrid, DetailItem } from "@/components/common/detail-item";
import { SaleStatusBadge } from "@/components/common/status-badges";
import { ErrorState, PageSkeleton } from "@/components/common/state-views";
import { PermissionGate } from "@/components/common/permission-gate";
import { DataTable } from "@/components/tables/data-table";
import { DataTableColumnHeader } from "@/components/tables/data-table-column-header";
import { formatCurrency, formatDate, formatDateTime } from "@/lib/utils/format";
import { useCustomer, useCustomerSales } from "./hooks";
import { CustomerFormDialog } from "./customer-form-dialog";

const saleColumns: ColumnDef<Sale>[] = [
  { accessorKey: "invoiceNumber", meta: { label: "Invoice" }, header: "Invoice", cell: ({ row }) => <span className="font-mono text-xs font-medium">{row.original.invoiceNumber}</span> },
  { accessorKey: "createdAt", meta: { label: "Date" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Date" />, cell: ({ row }) => formatDateTime(row.original.createdAt) },
  { id: "items", meta: { label: "Items" }, accessorFn: (s) => s.items.length, header: "Items" },
  { accessorKey: "grandTotal", meta: { label: "Total", className: "text-right" }, header: "Total", cell: ({ row }) => formatCurrency(row.original.grandTotal) },
  { accessorKey: "status", meta: { label: "Status" }, header: "Status", cell: ({ row }) => <SaleStatusBadge status={row.original.status} /> },
];

export function CustomerDetails({ id }: { id: string }) {
  const router = useRouter();
  const { data: customer, isLoading, error, refetch } = useCustomer(id);
  const sales = useCustomerSales(id);
  const [editing, setEditing] = useState(false);
  const sorted = useMemo(() => [...(sales.data ?? [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt)), [sales.data]);

  if (isLoading) return <PageSkeleton />;
  if (error || !customer) return <ErrorState message={error?.message ?? "Customer not found."} onRetry={() => void refetch()} />;

  const total = sorted.reduce((s, x) => s + x.grandTotal, 0);
  const { address } = customer;

  return (
    <div className="space-y-6">
      <PageHeader
        title={customer.name}
        description={`Customer since ${formatDate(customer.createdAt)}`}
        actions={
          <PermissionGate permission="customers.manage">
            <Button onClick={() => setEditing(true)}><Pencil /> Edit</Button>
          </PermissionGate>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Total orders" value={String(sorted.length)} icon={Receipt} tone="secondary" />
        <StatCard title="Total purchases" value={formatCurrency(total)} hint={sorted.length ? `Avg ${formatCurrency(total / sorted.length)}` : undefined} icon={IndianRupee} />
        <StatCard title="Last purchase" value={formatDate(sorted[0]?.createdAt)} icon={CalendarDays} tone="info" />
      </div>
      <SectionCard title="Contact information">
        <DetailGrid>
          <DetailItem label="Phone" value={customer.phone} />
          <DetailItem label="Email" value={customer.email} />
          <DetailItem label="Date of birth" value={formatDate(customer.dateOfBirth)} />
          <DetailItem label="Address" value={`${address.line1}, ${address.city}, ${address.state} ${address.pincode}`} />
        </DetailGrid>
      </SectionCard>
      <SectionCard title="Purchase history" description="Click an invoice to view or print it.">
        <DataTable
          columns={saleColumns}
          data={sorted}
          isLoading={sales.isLoading}
          error={sales.error}
          onRetry={() => void sales.refetch()}
          searchPlaceholder="Search invoice…"
          onRowClick={(s) => router.push(`/sales/${s.id}`)}
          emptyTitle="No purchases yet"
        />
      </SectionCard>
      <CustomerFormDialog customer={editing ? customer : null} onOpenChange={setEditing} />
    </div>
  );
}
