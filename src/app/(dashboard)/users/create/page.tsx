import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { CreateUserForm } from "@/features/users/create-user-form";

export const metadata: Metadata = { title: "Add user" };

export default function CreateUserPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Add user" description="Create a team account and assign a role." />
      <CreateUserForm />
    </div>
  );
}
