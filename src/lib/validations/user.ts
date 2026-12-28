import { z } from "zod";
import { emailSchema, phoneSchema, requiredString, statusSchema } from "./common";

export const roleSchema = z.enum(["admin", "pharmacist", "staff"], { error: "Role is required" });

export const strongPassword = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Include at least one uppercase letter")
  .regex(/[a-z]/, "Include at least one lowercase letter")
  .regex(/\d/, "Include at least one number")
  .regex(/[^A-Za-z0-9]/, "Include at least one special character");

export const userBaseSchema = z.object({
  name: requiredString("Full name", 80),
  email: emailSchema,
  phone: phoneSchema,
  role: roleSchema,
  status: statusSchema,
});
export type UserBaseFormValues = z.infer<typeof userBaseSchema>;

export const createUserSchema = userBaseSchema
  .extend({ password: strongPassword, confirmPassword: z.string().min(1, "Confirm the password") })
  .refine((v) => v.password === v.confirmPassword, { message: "Passwords do not match", path: ["confirmPassword"] });
export type CreateUserFormValues = z.infer<typeof createUserSchema>;
