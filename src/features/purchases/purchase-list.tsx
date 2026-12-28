"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { Download, Plus } from "lucide-react";
import type { Purchase } from "@/types";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/tables/data-table";
import { LinkButton } from "@/components/common/link-button";
import { usePermission } from "@/hooks/use-permission";
import { exportToCsv } from "@/lib/utils/export";
import { formatDate } from "@/lib/utils/format";
import { usePurchases } from "./hooks";
import { getPurchaseColumns } from "./purchase-columns";

const PAYMENT_OPTIONS = [
  { value: "paid", label: "Paid" },
  { value: "partial", label: "Partial" },
  { value: "unpaid", label: "Unpaid" },
];
const STATUS_OPTIONS = [
  { value: "draft", label: "Draft" },
  { value: "ordered", label: "Ordered" },
  { value: "received", label: "Received" },
  { value: "returned", label: "Returned" },
];

function exportPurchases(rows: Purchase[]) {
  exportToCsv(
    rows,
    [
      { header: "PO Number", value: (p) => p.purchaseNumber },
      { header: "Supplier", value: (p) => p.supplierName },
      { header: "Invoice", value: (p) => p.invoiceNumber },
      { header: "Invoice Date", value: (p) => formatDate(p.invoiceDate) },
      { header: "Items", value: (p) => p.items.length },
      { header: "Grand Total", value: (p) => p.grandTotal },
      { header: "Paid", value: (p) => p.paidAmount },
      { header: "Payment Status", value: (p) => p.paymentStatus },
      { header: "Status", value: (p) => p.status },
    ],
    "purchases",
  );
}

export function PurchaseList() {
  const router = useRouter();
  const canManage = usePermission("purchases.manage");
  const { data, isLoading, error, refetch } = usePurchases();
  const columns = useMemo(() => getPurchaseColumns(), []);

  return (
    <DataTable
      columns={columns}
      data={data}
      isLoading={isLoading}
      error={error}
      onRetry={() => void refetch()}
      searchPlaceholder="Search PO, supplier, invoice…"
      filters={[
        { columnId: "paymentStatus", label: "Payments", options: PAYMENT_OPTIONS },
        { columnId: "status", label: "Statuses", options: STATUS_OPTIONS },
      ]}
      initialSorting={[{ id: "createdAt", desc: true }]}
      toolbarActions={
        <Button variant="outline" className="h-9" onClick={() => exportPurchases(data ?? [])} disabled={!data?.length}>
          <Download /> Export CSV
        </Button>
      }
      onRowClick={(p) => router.push(`/purchases/${p.id}`)}
      emptyTitle="No purchases found"
      emptyAction={canManage ? <LinkButton href="/purchases/create"><Plus /> New purchase</LinkButton> : undefined}
    />
  );
}
