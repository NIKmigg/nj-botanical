import { z } from "zod";
import { USER_STATUSES } from "./user.constants";
import { addressSchema } from "../common/address.schemas";

export const userStatusSchema = z.enum(USER_STATUSES);

export const userDbSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string(),

  status: userStatusSchema,

  defaultBillingAddress: addressSchema.optional(),
  defaultShippingAddress: addressSchema.optional(),
});

export const signupInputSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string(),
});

export const loginInputSchema = z.object({
  email: z.email(),
  password: z.string(),
});

export const authUserSchema = z.object({
  id: z.string(),
  email: z.email(),
  name: z.string(),
  status: userStatusSchema,

  defaultShippingAddress: addressSchema.optional(),
  defaultBillingAddress: addressSchema.optional(),
});

export const authResultSchema = z.object({
  token: z.string(),
  user: authUserSchema,
});

export const authStateSchema = z.union([
  z.object({
    token: z.string(),
    user: authUserSchema,
  }),
  z.object({
    token: z.null(),
    user: z.null(),
  }),
]);
