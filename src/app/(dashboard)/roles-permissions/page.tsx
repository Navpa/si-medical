import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { RolePermissionsMatrix } from "@/features/users/role-permissions-matrix";

export const metadata: Metadata = { title: "Roles & permissions" };

export default function RolesPermissionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Roles & permissions" description="Choose what pharmacists and staff can access." />
      <RolePermissionsMatrix />
    </div>
  );
}
