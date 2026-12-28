import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { TaxSettingsPanel } from "@/features/settings/tax-settings-form";

export const metadata: Metadata = { title: "Tax & invoice" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Tax & invoice" description="GST configuration and invoice formatting." />
      <TaxSettingsPanel />
    </div>
  );
}
