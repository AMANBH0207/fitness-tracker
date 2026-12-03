import { z } from "zod";

const email = z.string().trim().min(1, "Enter your email address.")
  .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address.")
  .max(191, "Use 191 characters or fewer.");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
});

const name = (label: string) => z.string().trim().min(1, `Enter your ${label}.`)
  .max(191, "Use 191 characters or fewer.");

export const signupSchema = z.object({
  firstName: name("first name"),
  lastName: name("last name"),
  email,
  password: z.string().min(1, "Enter a password.").min(6, "Use at least 6 characters.")
    .refine(value => value.trim().length > 0, "Include a character other than a space.")
    .refine(value => new TextEncoder().encode(value).length <= 72, "Use a password of 72 bytes or fewer."),
});

export const signupFormSchema = signupSchema.extend({
  confirmPassword: z.string().min(1, "Confirm your password."),
}).refine(data => data.password === data.confirmPassword, {
  path: ["confirmPassword"], message: "Passwords must match.",
});
