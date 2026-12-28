"use client";

import type { HTMLInputTypeAttribute } from "react";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";
import type { SelectOption } from "@/types";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { AppSelect } from "./app-select";
import { FormFieldShell } from "./form-field-shell";

interface BaseFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  description?: string;
  required?: boolean;
  className?: string;
  disabled?: boolean;
}

const fieldId = (name: string) => `field-${name.replace(/\./g, "-")}`;

interface TextFieldProps<T extends FieldValues> extends BaseFieldProps<T> {
  type?: HTMLInputTypeAttribute;
  placeholder?: string;
  autoComplete?: string;
}

export function TextField<T extends FieldValues>({ control, name, label, description, required, className, disabled, type = "text", placeholder, autoComplete }: TextFieldProps<T>) {
  const id = fieldId(name);
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormFieldShell id={id} label={label} error={fieldState.error?.message} description={description} required={required} className={className}>
          <Input
            id={id}
            type={type}
            placeholder={placeholder}
            autoComplete={autoComplete}
            disabled={disabled}
            aria-invalid={fieldState.invalid || undefined}
            aria-describedby={fieldState.error ? `${id}-error` : undefined}
            {...field}
            value={(field.value as string | undefined) ?? ""}
          />
        </FormFieldShell>
      )}
    />
  );
}

interface NumberFieldProps<T extends FieldValues> extends BaseFieldProps<T> {
  placeholder?: string;
  step?: string;
  min?: number;
}

export function NumberField<T extends FieldValues>({ control, name, label, description, required, className, disabled, placeholder, step = "1", min = 0 }: NumberFieldProps<T>) {
  const id = fieldId(name);
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormFieldShell id={id} label={label} error={fieldState.error?.message} description={description} required={required} className={className}>
          <Input
            id={id}
            type="number"
            inputMode="decimal"
            step={step}
            min={min}
            placeholder={placeholder}
            disabled={disabled}
            aria-invalid={fieldState.invalid || undefined}
            name={field.name}
            ref={field.ref}
            onBlur={field.onBlur}
            value={Number.isNaN(field.value) || field.value === undefined ? "" : String(field.value)}
            onChange={(event) => field.onChange(event.target.value === "" ? Number.NaN : Number(event.target.value))}
          />
        </FormFieldShell>
      )}
    />
  );
}

interface SelectFieldProps<T extends FieldValues> extends BaseFieldProps<T> {
  options: SelectOption[];
  placeholder?: string;
  /** Store the selected value as a number (e.g. GST rate). */
  numeric?: boolean;
}

export function SelectField<T extends FieldValues>({ control, name, label, description, required, className, disabled, options, placeholder, numeric = false }: SelectFieldProps<T>) {
  const id = fieldId(name);
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormFieldShell id={id} label={label} error={fieldState.error?.message} description={description} required={required} className={className}>
          <AppSelect
            id={id}
            value={field.value === undefined || field.value === null ? "" : String(field.value)}
            onValueChange={(value) => field.onChange(numeric ? Number(value) : value)}
            options={options}
            placeholder={placeholder}
            disabled={disabled}
            invalid={fieldState.invalid}
          />
        </FormFieldShell>
      )}
    />
  );
}

interface TextareaFieldProps<T extends FieldValues> extends BaseFieldProps<T> {
  placeholder?: string;
  rows?: number;
}

export function TextareaField<T extends FieldValues>({ control, name, label, description, required, className, disabled, placeholder, rows = 3 }: TextareaFieldProps<T>) {
  const id = fieldId(name);
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormFieldShell id={id} label={label} error={fieldState.error?.message} description={description} required={required} className={className}>
          <Textarea id={id} rows={rows} placeholder={placeholder} disabled={disabled} aria-invalid={fieldState.invalid || undefined} {...field} value={(field.value as string | undefined) ?? ""} />
        </FormFieldShell>
      )}
    />
  );
}

export function SwitchField<T extends FieldValues>({ control, name, label, description, className, disabled }: BaseFieldProps<T>) {
  const id = fieldId(name);
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className={`flex items-start justify-between gap-4 rounded-lg border p-4 ${className ?? ""}`}>
          <div className="space-y-0.5">
            <label htmlFor={id} className="text-sm font-medium">{label}</label>
            {description && <p className="text-xs text-muted-foreground">{description}</p>}
          </div>
          <Switch id={id} checked={Boolean(field.value)} onCheckedChange={field.onChange} disabled={disabled} />
        </div>
      )}
    />
  );
}
