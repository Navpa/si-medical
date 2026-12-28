"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { StoreSettings } from "@/types";
import { SectionCard } from "@/components/common/section-card";
import { TextField } from "@/components/forms/form-fields";
import { AddressFields } from "@/components/forms/address-fields";
import { storeSettingsSchema, type StoreSettingsFormValues } from "@/lib/validations/settings";
import { useSaveSettings, useSettings } from "./hooks";
import { SaveBar, SettingsLoader } from "./settings-form-shell";

export function StoreSettingsPanel() {
  const query = useSettings("store");
  return (
    <SettingsLoader data={query.data} isLoading={query.isLoading} error={query.error} onRetry={() => void query.refetch()}>
      {(data) => <StoreSettingsForm initial={data} />}
    </SettingsLoader>
  );
}

function StoreSettingsForm({ initial }: { initial: StoreSettings }) {
  const save = useSaveSettings("store");
  const form = useForm<StoreSettingsFormValues>({ resolver: zodResolver(storeSettingsSchema), defaultValues: initial });
  const { control } = form;
  return (
    <form onSubmit={form.handleSubmit((values) => save.mutate(values, { onSuccess: (saved) => form.reset(saved) }))} className="space-y-6" noValidate>
      <SectionCard title="Pharmacy information" description="Printed on invoices and purchase orders.">
        <div className="grid gap-4 md:grid-cols-2">
          <TextField control={control} name="pharmacyName" label="Pharmacy (display) name" required />
          <TextField control={control} name="legalName" label="Registered legal name" required />
          <TextField control={control} name="phone" label="Phone" type="tel" required />
          <TextField control={control} name="email" label="Email" type="email" required />
        </div>
      </SectionCard>
      <SectionCard title="Registration" description="Statutory identifiers required on GST invoices.">
        <div className="grid gap-4 md:grid-cols-2">
          <TextField control={control} name="gstin" label="GSTIN" placeholder="27AAACM1234F1Z5" required />
          <TextField control={control} name="drugLicenseNumber" label="Drug license number" required />
        </div>
      </SectionCard>
      <SectionCard title="Store address">
        <AddressFields control={control} prefix="address" />
      </SectionCard>
      <SaveBar isSaving={save.isPending} isDirty={form.formState.isDirty} onReset={() => form.reset()} />
    </form>
  );
}
