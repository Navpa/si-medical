import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { CreateSupplier } from "@/features/suppliers/create-supplier";

export const metadata: Metadata = { title: "Add supplier" };

export default function CreateSupplierPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Add supplier" description="Register a new distributor with licensing and payment terms." />
      <CreateSupplier />
    </div>
  );
}
