import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { ExpiredList } from "@/features/expiry/expired-list";

export const metadata: Metadata = { title: "Expired Medicines" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Expired Medicines" description="Expired batches still in stock. Write them off or return to suppliers." />
      <ExpiredList />
    </div>
  );
}
