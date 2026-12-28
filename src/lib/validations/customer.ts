import { z } from "zod";
import { addressSchema, optionalEmail, phoneSchema, requiredString } from "./common";

export const customerSchema = z.object({
  name: requiredString("Customer name"),
  phone: phoneSchema,
  email: optionalEmail,
  address: addressSchema,
  dateOfBirth: z.string().refine((v) => v === "" || !Number.isNaN(Date.parse(v)), "Enter a valid date"),
});
export type CustomerFormValues = z.infer<typeof customerSchema>;
