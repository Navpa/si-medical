import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { CreateCustomer } from "@/features/customers/create-customer";

export const metadata: Metadata = { title: "Add customer" };

export default function CreateCustomerPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Add customer" description="Register a customer for faster billing and purchase tracking." />
      <CreateCustomer />
    </div>
  );
}
