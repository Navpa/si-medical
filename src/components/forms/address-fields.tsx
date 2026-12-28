"use client";

import type { Control, FieldPath, FieldValues } from "react-hook-form";
import { INDIAN_STATES } from "@/lib/constants/options";
import { SelectField, TextField } from "./form-fields";

const STATE_OPTIONS = INDIAN_STATES.map((state) => ({ value: state, label: state }));

interface AddressFieldsProps<T extends FieldValues> {
  control: Control<T>;
  /** Path of the address object in the form, e.g. "address". */
  prefix: string;
}

export function AddressFields<T extends FieldValues>({ control, prefix }: AddressFieldsProps<T>) {
  const path = (key: string) => `${prefix}.${key}` as FieldPath<T>;
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <TextField control={control} name={path("line1")} label="Address" placeholder="Street, building" required className="md:col-span-2" />
      <TextField control={control} name={path("city")} label="City" required />
      <SelectField control={control} name={path("state")} label="State" options={STATE_OPTIONS} placeholder="Select state" required />
      <TextField control={control} name={path("pincode")} label="PIN code" placeholder="400001" required />
    </div>
  );
}
