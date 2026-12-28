import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { NotificationSettingsPanel } from "@/features/settings/notification-settings-form";

export const metadata: Metadata = { title: "Notifications" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Notifications" description="Choose which alerts and reminders you receive." />
      <NotificationSettingsPanel />
    </div>
  );
}
