import { z } from "zod";

export const reportRangeSchema = z
  .object({
    from: z.string().min(1, "Start date is required"),
    to: z.string().min(1, "End date is required"),
    period: z.enum(["daily", "monthly"]),
  })
  .refine((v) => v.from <= v.to, { message: "Start date must be before end date", path: ["to"] });
