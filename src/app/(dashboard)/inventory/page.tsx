import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { StockSummaryView } from "@/features/inventory/stock-summary";

export const metadata: Metadata = { title: "Current Stock" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Current Stock" description="Batch-aggregated stock levels for every medicine." />
      <StockSummaryView />
    </div>
  );
}
