"use client";

import type { SelectOption } from "@/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface AppSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  id?: string;
  className?: string;
  disabled?: boolean;
  invalid?: boolean;
  "aria-label"?: string;
}

/** Single-value select that always renders the option label in the trigger. */
export function AppSelect({
  value,
  onValueChange,
  options,
  placeholder = "Select…",
  id,
  className,
  disabled,
  invalid,
  "aria-label": ariaLabel,
}: AppSelectProps) {
  const items = Object.fromEntries(options.map((option) => [option.value, option.label]));
  return (
    <Select
      items={items}
      value={value || null}
      onValueChange={(next) => onValueChange(typeof next === "string" ? next : "")}
      disabled={disabled}
    >
      <SelectTrigger id={id} aria-label={ariaLabel} aria-invalid={invalid || undefined} className={cn("w-full", className)}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
