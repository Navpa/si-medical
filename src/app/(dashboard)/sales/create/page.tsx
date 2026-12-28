import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { LinkButton } from "@/components/common/link-button";
import { PosBilling } from "@/features/sales/pos-billing";

export const metadata: Metadata = { title: "POS Billing" };

export default function CreateSalePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="POS Billing" description="Create a GST invoice. Stock is deducted batch-wise on completion." actions={<LinkButton href="/sales" variant="outline">Sales history</LinkButton>} />
      <PosBilling />
    </div>
  );
}
