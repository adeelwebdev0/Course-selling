import { z } from "zod";
export const signupSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name must contain atleast two character"),
  lastName: z
    .string()
    .trim()
    .min(2, "Last name must contain atleast two character"),
  email: z.string().trim().email("Invalid email Address").toLowerCase(),
  password: z.string().min(8, "Password must contain at least 8 characters"),
});
// Login validation
export const loginSchema = z.object({
  email: z.string().trim().email("Invalid email address").toLowerCase(),

  password: z.string().min(8, "Password must contain at least 8 characters"),
});
