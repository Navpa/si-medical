import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PurchaseForm } from "@/features/purchases/purchase-form";

export const metadata: Metadata = { title: "New purchase" };

export default function CreatePurchasePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="New purchase" description="Record a supplier invoice with batch numbers, expiry dates and GST." />
      <PurchaseForm />
    </div>
  );
}
