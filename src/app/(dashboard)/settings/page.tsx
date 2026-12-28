import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { SettingsHub } from "@/features/settings/settings-hub";

export const metadata: Metadata = { title: "Settings" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Configure your pharmacy, taxes, invoices and alerts." />
      <SettingsHub />
    </div>
  );
}
