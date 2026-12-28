import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { StockAdjustmentForm } from "@/features/inventory/stock-adjustment-form";
import { RecentAdjustments } from "@/features/inventory/recent-adjustments";

export const metadata: Metadata = { title: "Stock Adjustment" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Stock Adjustment" description="Correct batch quantities for damage, loss, count differences or write-offs." />
      <div className="grid gap-6 xl:grid-cols-[3fr_2fr]">
        <StockAdjustmentForm />
        <RecentAdjustments />
      </div>
    </div>
  );
}
