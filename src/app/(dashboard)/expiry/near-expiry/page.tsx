import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { NearExpiryList } from "@/features/expiry/near-expiry-list";

export const metadata: Metadata = { title: "Near Expiry" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Near Expiry" description="Batches expiring within the next 30 or 60 days." />
      <NearExpiryList />
    </div>
  );
}
