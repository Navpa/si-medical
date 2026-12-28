import { z } from "zod";
import { addressSchema, emailSchema, gstinSchema, optionalString, percent, phoneSchema, requiredString } from "./common";
import { strongPassword } from "./user";

export const profileSchema = z.object({
  name: requiredString("Full name", 80),
  email: emailSchema,
  phone: phoneSchema,
});
export type ProfileFormValues = z.infer<typeof profileSchema>;

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: strongPassword,
    confirmPassword: z.string().min(1, "Confirm the new password"),
  })
  .refine((v) => v.newPassword === v.confirmPassword, { message: "Passwords do not match", path: ["confirmPassword"] })
  .refine((v) => v.newPassword !== v.currentPassword, { message: "New password must differ from the current one", path: ["newPassword"] });
export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;

export const storeSettingsSchema = z.object({
  pharmacyName: requiredString("Pharmacy name"),
  legalName: requiredString("Legal name"),
  phone: z.string().trim().regex(/^[0-9+\-\s]{8,15}$/, "Enter a valid phone number"),
  email: emailSchema,
  gstin: gstinSchema.refine((v) => v.length > 0, "GSTIN is required"),
  drugLicenseNumber: requiredString("Drug license number", 40),
  address: addressSchema,
});
export type StoreSettingsFormValues = z.infer<typeof storeSettingsSchema>;

export const taxSettingsSchema = z.object({
  gstEnabled: z.boolean(),
  defaultGstRate: percent("Default GST rate"),
  pricesIncludeTax: z.boolean(),
  invoicePrefix: z.string().trim().min(1, "Invoice prefix is required").max(12, "Keep the prefix under 12 characters").regex(/^[A-Z0-9\-/]+$/, "Use uppercase letters, numbers, - or /"),
  invoiceFooter: optionalString(300),
  showHsnOnInvoice: z.boolean(),
});
export type TaxSettingsFormValues = z.infer<typeof taxSettingsSchema>;

export const notificationSettingsSchema = z.object({
  lowStockAlerts: z.boolean(),
  expiryAlerts: z.boolean(),
  expiryAlertDays: z.number({ error: "Alert window is required" }).int("Use whole days").min(7, "Minimum 7 days").max(180, "Maximum 180 days"),
  dailySummaryEmail: z.boolean(),
  purchaseDueReminders: z.boolean(),
});
export type NotificationSettingsFormValues = z.infer<typeof notificationSettingsSchema>;
