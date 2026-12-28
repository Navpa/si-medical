import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { SalesReport } from "@/features/reports/sales-report";

export const metadata: Metadata = { title: "Sales report" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Sales report" description="Sales performance by day or month with GST and returns." />
      <SalesReport />
    </div>
  );
}
