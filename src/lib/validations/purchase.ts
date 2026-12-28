import { z } from "zod";
import { startOfToday, parseISO } from "date-fns";
import { amount, optionalString, percent, quantity, requiredString } from "./common";

const purchaseItemSchema = z
  .object({
    medicineId: z.string().min(1, "Select a medicine"),
    medicineName: z.string(),
    batchNumber: requiredString("Batch number", 40),
    manufactureDate: z.string().min(1, "Mfg. date is required"),
    expiryDate: z.string().min(1, "Expiry date is required"),
    quantity: quantity("Quantity"),
    freeQuantity: quantity("Free quantity", 0),
    purchasePrice: amount("Purchase price"),
    mrp: amount("MRP").positive("MRP must be greater than zero"),
    discountPercent: percent("Discount"),
    gstRate: percent("GST"),
  })
  .refine((i) => !i.manufactureDate || !i.expiryDate || i.expiryDate > i.manufactureDate, {
    message: "Expiry must be after mfg. date",
    path: ["expiryDate"],
  })
  .refine((i) => !i.expiryDate || parseISO(i.expiryDate) > startOfToday(), {
    message: "Expiry must be in the future",
    path: ["expiryDate"],
  })
  .refine((i) => Number.isNaN(i.mrp) || i.purchasePrice <= i.mrp, {
    message: "Cannot exceed MRP",
    path: ["purchasePrice"],
  });

export const purchaseSchema = z
  .object({
    supplierId: z.string().min(1, "Supplier is required"),
    invoiceNumber: requiredString("Invoice number", 40),
    invoiceDate: z.string().min(1, "Invoice date is required"),
    status: z.enum(["draft", "ordered", "received"]),
    items: z.array(purchaseItemSchema).min(1, "Add at least one item"),
    paidAmount: amount("Paid amount"),
    notes: optionalString(500),
  })
  .superRefine((values, ctx) => {
    const seen = new Set<string>();
    values.items.forEach((item, index) => {
      const key = `${item.medicineId}::${item.batchNumber.trim().toUpperCase()}`;
      if (item.medicineId && item.batchNumber && seen.has(key)) {
        ctx.addIssue({ code: "custom", message: "Duplicate medicine + batch", path: ["items", index, "batchNumber"] });
      }
      seen.add(key);
    });
  });

export type PurchaseFormValues = z.infer<typeof purchaseSchema>;
export type PurchaseItemFormValues = PurchaseFormValues["items"][number];

export const purchaseReturnSchema = z.object({
  reason: requiredString("Reason", 300),
  quantities: z.array(z.number({ error: "Enter a number" }).int("Whole numbers only").min(0, "Cannot be negative")),
});
export type PurchaseReturnFormValues = z.infer<typeof purchaseReturnSchema>;
