import { z } from "zod";

/** API DTOs (TS + Zod) */
export const ContactRequestZ = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(5)
});
export type ContactRequest = z.infer<typeof ContactRequestZ>;
export interface ContactResponse { ok: boolean; error?: string; }

export const LoginRequestZ = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});
export type LoginRequest = z.infer<typeof LoginRequestZ>;
export interface LoginResponse { accessToken: string; refreshToken: string; }

export const RefreshRequestZ = z.object({ refreshToken: z.string().min(10) });
export type RefreshRequest = z.infer<typeof RefreshRequestZ>;
export interface RefreshResponse { accessToken: string; }

export const LogoutRequestZ = z.object({ refreshToken: z.string().min(10) });
export type LogoutRequest = z.infer<typeof LogoutRequestZ>;

export const OrderCreateRequestZ = z.object({
  items: z.array(z.object({ sku: z.string(), qty: z.number().int().positive() })),
  currency: z.enum(["UAH","USD","EUR"])
});
export type OrderCreateRequest = z.infer<typeof OrderCreateRequestZ>;
export interface OrderCreateResponse { clientSecret: string; }
