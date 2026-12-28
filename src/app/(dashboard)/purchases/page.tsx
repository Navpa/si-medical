import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { LinkButton } from "@/components/common/link-button";
import { PermissionGate } from "@/components/common/permission-gate";
import { PurchaseList } from "@/features/purchases/purchase-list";

export const metadata: Metadata = { title: "Purchases" };

export default function PurchasesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Purchases"
        description="Supplier invoices, batch-wise stock receipts and payment status."
        actions={
          <PermissionGate permission="purchases.manage">
            <LinkButton href="/purchases/create"><Plus /> New purchase</LinkButton>
          </PermissionGate>
        }
      />
      <PurchaseList />
    </div>
  );
}
