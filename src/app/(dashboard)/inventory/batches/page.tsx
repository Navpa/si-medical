import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { BatchList } from "@/features/inventory/batch-list";

export const metadata: Metadata = { title: "Batches" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Batches" description="Batch-wise inventory with expiry dates and purchase prices." />
      <BatchList />
    </div>
  );
}
