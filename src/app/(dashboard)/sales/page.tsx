import type { Metadata } from "next";
import { ScanBarcode } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { LinkButton } from "@/components/common/link-button";
import { PermissionGate } from "@/components/common/permission-gate";
import { SalesList } from "@/features/sales/sales-list";

export const metadata: Metadata = { title: "Sales" };

export default function SalesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Sales history"
        description="All invoices, returns and payment details."
        actions={
          <PermissionGate permission="sales.create">
            <LinkButton href="/sales/create"><ScanBarcode /> New bill</LinkButton>
          </PermissionGate>
        }
      />
      <SalesList />
    </div>
  );
}
