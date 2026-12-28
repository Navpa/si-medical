"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { NotificationSettings } from "@/types";
import { SectionCard } from "@/components/common/section-card";
import { NumberField, SwitchField } from "@/components/forms/form-fields";
import { notificationSettingsSchema, type NotificationSettingsFormValues } from "@/lib/validations/settings";
import { useSaveSettings, useSettings } from "./hooks";
import { SaveBar, SettingsLoader } from "./settings-form-shell";

export function NotificationSettingsPanel() {
  const query = useSettings("notifications");
  return (
    <SettingsLoader data={query.data} isLoading={query.isLoading} error={query.error} onRetry={() => void query.refetch()}>
      {(data) => <NotificationSettingsForm initial={data} />}
    </SettingsLoader>
  );
}

function NotificationSettingsForm({ initial }: { initial: NotificationSettings }) {
  const save = useSaveSettings("notifications");
  const form = useForm<NotificationSettingsFormValues>({ resolver: zodResolver(notificationSettingsSchema), defaultValues: initial });
  const { control } = form;
  const expiryOn = useWatch({ control: form.control, name: "expiryAlerts" });
  return (
    <form onSubmit={form.handleSubmit((values) => save.mutate(values, { onSuccess: (saved) => form.reset(saved) }))} className="space-y-6" noValidate>
      <SectionCard title="Inventory alerts" description="Shown in the notification bell and on the dashboard.">
        <div className="grid gap-4 md:grid-cols-2">
          <SwitchField control={control} name="lowStockAlerts" label="Low stock alerts" description="Notify when stock falls to the medicine's minimum level." />
          <SwitchField control={control} name="expiryAlerts" label="Expiry alerts" description="Notify about batches approaching expiry." />
          <NumberField control={control} name="expiryAlertDays" label="Expiry alert window (days)" description="Batches expiring within this many days are flagged." disabled={!expiryOn} required />
        </div>
      </SectionCard>
      <SectionCard title="Reminders & summaries">
        <div className="grid gap-4 md:grid-cols-2">
          <SwitchField control={control} name="purchaseDueReminders" label="Supplier payment reminders" description="Remind before supplier payment terms are due." />
          <SwitchField control={control} name="dailySummaryEmail" label="Daily summary email" description="Sales, purchases and alerts emailed every evening." />
        </div>
      </SectionCard>
      <SaveBar isSaving={save.isPending} isDirty={form.formState.isDirty} onReset={() => form.reset()} />
    </form>
  );
}
