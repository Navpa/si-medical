import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { LinkButton } from "@/components/common/link-button";
import { PermissionGate } from "@/components/common/permission-gate";
import { MedicineList } from "@/features/medicines/medicine-list";

export const metadata: Metadata = { title: "Medicines" };

export default function MedicinesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Medicines"
        description="Manage your medicine catalog, pricing and stock thresholds."
        actions={
          <PermissionGate permission="medicines.manage">
            <LinkButton href="/medicines/create"><Plus /> Add medicine</LinkButton>
          </PermissionGate>
        }
      />
      <MedicineList />
    </div>
  );
}
