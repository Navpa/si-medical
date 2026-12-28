import { z } from "zod";
import { amount, optionalString, percent, quantity, requiredString, statusSchema } from "./common";

export const medicineSchema = z
  .object({
    name: requiredString("Medicine name"),
    genericName: requiredString("Generic name"),
    categoryId: z.string().min(1, "Category is required"),
    manufacturer: requiredString("Manufacturer"),
    dosageForm: z.enum(["tablet", "capsule", "syrup", "injection", "ointment", "drops", "inhaler", "powder"], {
      error: "Dosage form is required",
    }),
    strength: requiredString("Strength", 40),
    packSize: requiredString("Pack size", 40),
    sku: requiredString("SKU", 40),
    barcode: z.string().trim().regex(/^$|^\d{8,14}$/, "Barcode must be 8–14 digits"),
    hsnCode: z.string().trim().regex(/^\d{4,8}$/, "HSN code must be 4–8 digits"),
    mrp: amount("MRP").positive("MRP must be greater than zero"),
    purchasePrice: amount("Purchase price"),
    gstRate: percent("GST rate"),
    minStockQuantity: quantity("Minimum stock", 0),
    requiresPrescription: z.boolean(),
    description: optionalString(1000),
    status: statusSchema,
  })
  .refine((values) => values.purchasePrice <= values.mrp, {
    message: "Purchase price cannot exceed MRP",
    path: ["purchasePrice"],
  });

export type MedicineFormValues = z.infer<typeof medicineSchema>;
