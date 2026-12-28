import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { ProfileSettings } from "@/features/settings/profile-settings";

export const metadata: Metadata = { title: "My profile" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="My profile" description="Manage your personal details and password." />
      <ProfileSettings />
    </div>
  );
}
