import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { ProfitLossReport } from "@/features/reports/profit-loss-report";

export const metadata: Metadata = { title: "Profit & loss" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Profit & loss" description="Revenue, cost of goods sold, expiry losses and net profit." />
      <ProfitLossReport />
    </div>
  );
}
