"use client";

import type { Control, FieldValues, Path } from "react-hook-form";
import { SelectField, TextField } from "@/components/forms/form-fields";
import { STATUS_OPTIONS } from "@/lib/constants/options";
import { ROLE_OPTIONS } from "./role-badge";

interface UserFieldsProps<T extends FieldValues> {
  control: Control<T>;
}

/** Profile fields shared by the create page and the edit dialog. */
export function UserFields<T extends FieldValues>({ control }: UserFieldsProps<T>) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <TextField control={control} name={"name" as Path<T>} label="Full name" placeholder="e.g. Meera Kapoor" required />
      <TextField control={control} name={"email" as Path<T>} label="Email" type="email" placeholder="name@pharmacy.com" required />
      <TextField control={control} name={"phone" as Path<T>} label="Mobile number" type="tel" placeholder="9876543210" required />
      <SelectField control={control} name={"role" as Path<T>} label="Role" options={ROLE_OPTIONS} required />
      <SelectField control={control} name={"status" as Path<T>} label="Status" options={STATUS_OPTIONS} required />
    </div>
  );
}
