import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { InventoryReport } from "@/features/reports/inventory-report";

export const metadata: Metadata = { title: "Inventory report" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Inventory report" description="Current stock levels and valuation across all live batches." />
      <InventoryReport />
    </div>
  );
}
