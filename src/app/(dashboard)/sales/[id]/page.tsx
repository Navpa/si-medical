import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/common/state-views";
import { SaleInvoice } from "@/features/sales/sale-invoice";

export const metadata: Metadata = { title: "Invoice" };

export default async function SaleDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <Suspense fallback={<PageSkeleton />}>
      <SaleInvoice id={id} />
    </Suspense>
  );
}
