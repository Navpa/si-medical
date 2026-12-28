import { z } from "zod";

export const checkoutSchema = z
  .object({
    itemCount: z.number().min(1, "Add at least one medicine to the cart"),
    requiresPrescription: z.boolean(),
    prescriptionNumber: z.string().trim().max(60),
    customerPhone: z.string().trim().regex(/^$|^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
    paymentMethod: z.enum(["cash", "card", "upi", "credit"]),
    amountReceived: z.number({ error: "Amount received is required" }).min(0),
    grandTotal: z.number(),
    hasCustomer: z.boolean(),
  })
  .refine((v) => !v.requiresPrescription || v.prescriptionNumber.length > 0, {
    message: "Prescription number is required for Rx medicines",
    path: ["prescriptionNumber"],
  })
  .refine((v) => v.paymentMethod === "credit" || v.amountReceived >= v.grandTotal, {
    message: "Amount received is less than the bill total",
    path: ["amountReceived"],
  })
  .refine((v) => v.paymentMethod !== "credit" || v.hasCustomer, {
    message: "Credit sales require a registered customer",
    path: ["paymentMethod"],
  });

export const saleReturnSchema = z.object({
  reason: z.string().trim().min(3, "Reason is required").max(200),
  quantities: z.record(z.string(), z.number().int().min(0)),
});
