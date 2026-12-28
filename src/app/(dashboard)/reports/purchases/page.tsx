import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PurchaseReport } from "@/features/reports/purchase-report";

export const metadata: Metadata = { title: "Purchase report" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Purchase report" description="Purchase value and input GST by period." />
      <PurchaseReport />
    </div>
  );
}
