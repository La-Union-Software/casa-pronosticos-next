import { z } from "zod";

// Esquemas Zod Validation
export const userRegisterSchema = z.object({
  username: z.string().min(6),
  province: z.string(),
  city: z.string(),
});

export const userAuthenticateSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const userProfileSchema = z.object({
  username: z.string().min(3).max(50),
  province: z.string(),
  city: z.string(),
});
