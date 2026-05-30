import { z } from "zod";
import { isoDateString } from "../common/date.schemas";
import { idSchema } from "../common/id.schemas";
import { localizedStringSchema } from "../product/product.schemas";

/* ------------------ DB / Domain ------------------ */

export const cartItemDbSchema = z.object({
  productId: idSchema,
  variantId: idSchema,
  qty: z.number().int(),
  priceSnapshotCents: z.number().int().optional(),
});

export const cartDbSchema = z.object({
  userId: idSchema,
  items: z.array(cartItemDbSchema),
});

/****************** DTOs / Views ****************** */

export const cartItemDtoSchema = z.object({
  id: idSchema,
  title: localizedStringSchema,
  productId: idSchema,
  productSlug: z.string(),
  variantId: idSchema,
  sku: z.string(),
  qty: z.number().int(),
  img: z.string(),
  stock: z.number().int(),
  isActive: z.boolean(),
  potSizeCm: z.number().optional(),
  packSize: z.number().int().optional(),
  unit: z.string().optional(),
  variantLabel: localizedStringSchema.optional(),
  price: z.number().int(),
  currency: z.string(),
  subtotal: z.number().int(),
});

export const cartDtoSchema = z.object({
  id: idSchema,
  items: z.array(cartItemDtoSchema),
  userId: idSchema,
  total: z.number().int(),
  createdAt: isoDateString.optional(),
  updatedAt: isoDateString.optional(),
});
