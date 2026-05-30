import { z } from "zod";
import { ORDER_STATUSES } from "./order.constants";
import { addressSchema } from "../common/address.schemas";
import { currencySchema } from "../common/currency.schemas";
import { isoDateString } from "../common/date.schemas";
import { localizedStringSchema } from "../product/product.schemas";

/* ------------------------------------------------ */
/* ENUMS */
/* ------------------------------------------------ */

export const orderStatusSchema = z.enum(ORDER_STATUSES);

/* ------------------------------------------------ */
/* ORDER ITEM (DB / DOMAIN) */
/* ------------------------------------------------ */

export const orderItemBaseSchema = z.object({
  productId: z.string(),
  variantId: z.string(),

  title: localizedStringSchema,
  sku: z.string().min(1),

  potSizeCm: z.number().optional(),
  packSize: z.number().int().optional(),
  unit: z.string().optional(),
  variantLabel: localizedStringSchema.optional(),

  price: z.number().int().nonnegative(),
  currency: currencySchema,

  qty: z.number().int().positive(),
  subtotal: z.number().int().nonnegative(),
});

/* optional: Business Rule */
export const orderItemSchema = orderItemBaseSchema.superRefine((data, ctx) => {
  if (data.subtotal !== data.price * data.qty) {
    ctx.addIssue({
      code: "custom",
      path: ["subtotal"],
      message: "subtotal must equal price * qty",
    });
  }
});

/* ------------------------------------------------ */
/* ORDER BASE (WICHTIG: OHNE refine) */
/* ------------------------------------------------ */

export const orderBaseSchema = z.object({
  userId: z.string(),
  email: z.email(),

  shippingAddress: addressSchema,
  billingAddress: addressSchema,

  items: z.array(orderItemBaseSchema),

  total: z.number().int().nonnegative(),
  status: orderStatusSchema,

  comment: z.string().optional(),
});

/* ------------------------------------------------ */
/* ORDER DB (mit refine) */
/* ------------------------------------------------ */

export const orderDbSchema = orderBaseSchema.superRefine((data, ctx) => {
  const calculatedTotal = data.items.reduce(
    (sum, item) => sum + item.subtotal,
    0,
  );

  if (data.total !== calculatedTotal) {
    ctx.addIssue({
      code: "custom",
      path: ["total"],
      message: "total does not match sum of items",
    });
  }
});

/* ------------------------------------------------ */
/* DTO */
/* ------------------------------------------------ */

export const orderItemDtoSchema = orderItemBaseSchema.extend({
  id: z.string(),
});

export const orderDtoSchema = orderBaseSchema
  .omit({
    userId: true,
    items: true,
  })
  .extend({
    id: z.string(),
    items: z.array(orderItemDtoSchema),
    createdAt: isoDateString,
    updatedAt: isoDateString.optional(),
  });

/* ------------------------------------------------ */
/* INPUT */
/* ------------------------------------------------ */

export const createOrderInputSchema = z.object({
  shippingAddress: addressSchema,
  billingAddress: addressSchema,
  comment: z.string().optional(),
  saveAddressesAsDefault: z.boolean().optional(),
});
