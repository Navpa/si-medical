import type { Metadata } from "next";
import { Plus, ScanBarcode } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { LinkButton } from "@/components/common/link-button";
import { PermissionGate } from "@/components/common/permission-gate";
import { DashboardView } from "@/features/dashboard/dashboard-view";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Today's pharmacy performance, stock health and alerts at a glance."
        actions={
          <>
            <PermissionGate permission="purchases.manage">
              <LinkButton href="/purchases/create" variant="outline"><Plus /> New purchase</LinkButton>
            </PermissionGate>
            <PermissionGate permission="sales.create">
              <LinkButton href="/sales/create"><ScanBarcode /> New bill</LinkButton>
            </PermissionGate>
          </>
        }
      />
      <DashboardView />
    </div>
  );
}
