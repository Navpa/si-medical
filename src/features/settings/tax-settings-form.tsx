"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { TaxSettings } from "@/types";
import { SectionCard } from "@/components/common/section-card";
import { SelectField, SwitchField, TextField, TextareaField } from "@/components/forms/form-fields";
import { GST_RATES } from "@/lib/constants/options";
import { taxSettingsSchema, type TaxSettingsFormValues } from "@/lib/validations/settings";
import { useSaveSettings, useSettings } from "./hooks";
import { SaveBar, SettingsLoader } from "./settings-form-shell";

export function TaxSettingsPanel() {
  const query = useSettings("tax");
  return (
    <SettingsLoader data={query.data} isLoading={query.isLoading} error={query.error} onRetry={() => void query.refetch()}>
      {(data) => <TaxSettingsForm initial={data} />}
    </SettingsLoader>
  );
}

function TaxSettingsForm({ initial }: { initial: TaxSettings }) {
  const save = useSaveSettings("tax");
  const form = useForm<TaxSettingsFormValues>({ resolver: zodResolver(taxSettingsSchema), defaultValues: initial });
  const { control } = form;
  const prefix = useWatch({ control: form.control, name: "invoicePrefix" });
  return (
    <form onSubmit={form.handleSubmit((values) => save.mutate(values, { onSuccess: (saved) => form.reset(saved) }))} className="space-y-6" noValidate>
      <SectionCard title="GST configuration" description="Applied to new medicines and invoice calculations.">
        <div className="grid gap-4 md:grid-cols-2">
          <SwitchField control={control} name="gstEnabled" label="Charge GST" description="Disable only if your store is not GST-registered." />
          <SwitchField control={control} name="pricesIncludeTax" label="Prices include GST" description="Treat MRP as tax-inclusive when computing invoices." />
          <SelectField control={control} name="defaultGstRate" label="Default GST rate" options={GST_RATES} numeric required />
        </div>
      </SectionCard>
      <SectionCard title="Invoice settings">
        <div className="grid gap-4 md:grid-cols-2">
          <TextField control={control} name="invoicePrefix" label="Invoice number prefix" description={`Next invoice looks like ${prefix || "INV-"}05071`} required />
          <SwitchField control={control} name="showHsnOnInvoice" label="Show HSN codes on invoice" description="Required for B2B GST invoices." />
          <TextareaField control={control} name="invoiceFooter" label="Invoice footer note" className="md:col-span-2" placeholder="Return policy, thank-you note…" />
        </div>
      </SectionCard>
      <SaveBar isSaving={save.isPending} isDirty={form.formState.isDirty} onReset={() => form.reset()} />
    </form>
  );
}
