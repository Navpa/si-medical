import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { LinkButton } from "@/components/common/link-button";
import { PermissionGate } from "@/components/common/permission-gate";
import { CustomerList } from "@/features/customers/customer-list";

export const metadata: Metadata = { title: "Customers" };

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        description="Customer contacts and purchase history."
        actions={
          <PermissionGate permission="customers.manage">
            <LinkButton href="/customers/create"><Plus /> Add customer</LinkButton>
          </PermissionGate>
        }
      />
      <CustomerList />
    </div>
  );
}
