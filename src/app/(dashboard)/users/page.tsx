import type { Metadata } from "next";
import { UserPlus } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { LinkButton } from "@/components/common/link-button";
import { UserList } from "@/features/users/user-list";

export const metadata: Metadata = { title: "Users" };

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Manage administrators, pharmacists and staff accounts."
        actions={<LinkButton href="/users/create"><UserPlus /> Add user</LinkButton>}
      />
      <UserList />
    </div>
  );
}
