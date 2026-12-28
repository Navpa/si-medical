import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { ReportsOverview } from "@/features/reports/reports-overview";

export const metadata: Metadata = { title: "Reports" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Reports" description="Business insights across sales, purchases, inventory and profitability." />
      <ReportsOverview />
    </div>
  );
}
