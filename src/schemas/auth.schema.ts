import { z } from "zod";

const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)/;


export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Please enter a valid email address" }),
  password: z
    .string()
    .min(1, { message: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters" })
    .max(60, "Password must not exceed 60 characters")
    .regex(
      passwordRegex,
      "Password must contain at least one letter and one number",
    ),
  isRememberMe: z.boolean().optional(),
});

export type TLoginValues = z.infer<typeof loginSchema>;

const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required")
  .email("Please enter a valid email address");

export const forgotPasswordEmailSchema = z.object({ email: emailSchema });

export const forgotPasswordOtpSchema = z.object({
  email: emailSchema,
  otp: z.string().length(6, "Please enter all 6 digits").regex(/^\d{6}$/, "OTP must contain only numbers"),
});

export const setNewPasswordSchema = z
  .object({
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(passwordRegex, "Password must contain at least one letter and one number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
