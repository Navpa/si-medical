import { z } from "zod";

export const requiredString = (label: string, max = 120) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} must be at most ${max} characters`);

export const optionalString = (max = 500) => z.string().trim().max(max);

export const phoneSchema = z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number");

export const emailSchema = z.string().trim().email("Enter a valid email address");

export const optionalEmail = z.union([z.literal(""), emailSchema]);

export const amount = (label: string) =>
  z.number({ error: `${label} is required` }).min(0, `${label} cannot be negative`);

export const quantity = (label: string, min = 1) =>
  z.number({ error: `${label} is required` }).int(`${label} must be a whole number`).min(min, `${label} must be at least ${min}`);

export const percent = (label: string) =>
  z.number({ error: `${label} is required` }).min(0, `${label} cannot be negative`).max(100, `${label} cannot exceed 100%`);

export const gstinSchema = z
  .string()
  .trim()
  .regex(/^$|^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/, "Enter a valid 15-character GSTIN");

export const addressSchema = z.object({
  line1: requiredString("Address", 200),
  city: requiredString("City", 60),
  state: requiredString("State", 60),
  pincode: z.string().trim().regex(/^\d{6}$/, "Enter a valid 6-digit PIN code"),
});

export const statusSchema = z.enum(["active", "inactive"]);
