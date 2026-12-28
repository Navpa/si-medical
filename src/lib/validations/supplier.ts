import { z } from "zod";
import { addressSchema, emailSchema, gstinSchema, phoneSchema, quantity, requiredString, statusSchema } from "./common";

export const supplierSchema = z.object({
  name: requiredString("Supplier name"),
  contactPerson: requiredString("Contact person"),
  phone: phoneSchema,
  email: emailSchema,
  gstin: gstinSchema,
  drugLicenseNumber: requiredString("Drug license number", 40),
  address: addressSchema,
  paymentTermsDays: quantity("Payment terms", 0).max(365, "Payment terms cannot exceed 365 days"),
  status: statusSchema,
});

export type SupplierFormValues = z.infer<typeof supplierSchema>;
