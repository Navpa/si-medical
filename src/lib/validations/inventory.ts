import { z } from "zod";
import { quantity } from "./common";

export const stockAdjustmentSchema = z
  .object({
    medicineId: z.string().min(1, "Medicine is required"),
    batchId: z.string().min(1, "Batch is required"),
    type: z.enum(["increase", "decrease"]),
    quantity: quantity("Quantity"),
    reason: z.enum(["damaged", "lost", "count_correction", "expired", "returned_to_supplier", "other"], { error: "Reason is required" }),
    note: z.string().trim().max(500),
  })
  .refine((v) => v.reason !== "other" || v.note.length > 0, { message: "Please describe the reason", path: ["note"] });

export type StockAdjustmentFormValues = z.infer<typeof stockAdjustmentSchema>;
