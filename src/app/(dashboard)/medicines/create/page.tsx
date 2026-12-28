import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { MedicineForm } from "@/features/medicines/medicine-form";

export const metadata: Metadata = { title: "Add medicine" };

export default function CreateMedicinePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Add medicine" description="Create a catalog entry. Stock is added later through purchases (batch-wise)." />
      <MedicineForm />
    </div>
  );
}
