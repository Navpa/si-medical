import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { StoreSettingsPanel } from "@/features/settings/store-settings-form";

export const metadata: Metadata = { title: "Store details" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Store details" description="Pharmacy information printed on invoices." />
      <StoreSettingsPanel />
    </div>
  );
}
