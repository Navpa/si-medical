import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { LinkButton } from "@/components/common/link-button";
import { PermissionGate } from "@/components/common/permission-gate";
import { SupplierList } from "@/features/suppliers/supplier-list";

export const metadata: Metadata = { title: "Suppliers" };

export default function SuppliersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Suppliers"
        description="Distributors and wholesalers, their contacts and outstanding payments."
        actions={
          <PermissionGate permission="suppliers.manage">
            <LinkButton href="/suppliers/create"><Plus /> Add supplier</LinkButton>
          </PermissionGate>
        }
      />
      <SupplierList />
    </div>
  );
}
