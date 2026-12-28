import { z } from "zod";
import { optionalString, requiredString, statusSchema } from "./common";

export const categorySchema = z.object({
  name: requiredString("Category name", 60),
  description: optionalString(300),
  status: statusSchema,
});

export type CategoryFormValues = z.infer<typeof categorySchema>;
