import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { ExpiryOverview } from "@/features/expiry/expiry-overview";

export const metadata: Metadata = { title: "Expiry Management" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Expiry Management" description="Batch-wise expiry tracking for expired and soon-to-expire stock." />
      <ExpiryOverview />
    </div>
  );
}
