import { z } from "zod";
import {
  PLANT_UNITS,
  PRODUCT_KINDS,
  CULTIVATION_TYPES,
  LIGHT_REQUIREMENTS,
  WATER_REQUIREMENTS,
  HARDINESS,
} from "./product.constants";

import { currencySchema } from "../common/currency.schemas";
import { isoDateString } from "../common/date.schemas";
import { idSchema } from "../common/id.schemas";

/* ------------------ Basic enums ------------------ */

export const plantUnitSchema = z.enum(PLANT_UNITS);
export const productKindSchema = z.enum(PRODUCT_KINDS);

/* ------------------ Shared pieces ------------------ */

export const textListWithLongSchema = z
  .object({
    short: z.array(z.string().trim().min(1)).optional(),
    long: z.string().trim().min(1).optional(),
  })
  .strict();

export const localizedStringSchema = z
  .object({
    de: z.string().trim().min(1),
    en: z.string().trim().min(1),
  })
  .strict();

export const localizedStringArraySchema = z
  .object({
    de: z.array(z.string().trim().min(1)),
    en: z.array(z.string().trim().min(1)),
  })
  .strict();

export const localizedTextListWithLongSchema = z
  .object({
    de: textListWithLongSchema,
    en: textListWithLongSchema,
  })
  .strict();

export const baseSpecsSchema = z
  .object({
    brand: z.string().trim().min(1).optional(),
    botanicalName: z.string().trim().min(1).optional(),
    variety: z.string().trim().min(1).optional(),
    cultivation: z.enum(CULTIVATION_TYPES).optional(),
    light: z.enum(LIGHT_REQUIREMENTS).optional(),
    water: z.enum(WATER_REQUIREMENTS).optional(),
    hardiness: z.enum(HARDINESS).optional(),
    plantingMonths: z.array(z.string().trim().min(1)).optional(),
    harvestMonths: z.array(z.string().trim().min(1)).optional(),
    spacingCm: z.number().int().positive().optional(),
    heightCm: z.number().int().positive().optional(),
    care: localizedTextListWithLongSchema.optional(),
    taste: localizedTextListWithLongSchema.optional(),
    companionPlants: z.array(z.string().trim().min(1)).optional(),
  })
  .strict();

/* ------------------ Product specs by kind ------------------ */

export const vegetableSeedlingSpecsSchema = baseSpecsSchema.extend({
  kind: z.literal("vegetable_seedling"),
});

export const herbSpecsSchema = baseSpecsSchema.extend({
  kind: z.literal("herb"),
});

export const fruitPlantSpecsSchema = baseSpecsSchema.extend({
  kind: z.literal("fruit_plant"),
});

export const soilSpecsSchema = baseSpecsSchema.extend({
  kind: z.literal("soil"),
  volumeLiters: z.number().positive().optional(),
  peatFree: z.boolean().optional(),
});

export const accessorySpecsSchema = baseSpecsSchema.extend({
  kind: z.literal("accessory"),
  material: z.string().trim().min(1).optional(),
  compatibility: z.array(z.string().trim().min(1)).optional(),
});

export const otherSpecsSchema = baseSpecsSchema.extend({
  kind: z.literal("other"),
});

export const productSpecsSchema = z.discriminatedUnion("kind", [
  vegetableSeedlingSpecsSchema,
  herbSpecsSchema,
  fruitPlantSpecsSchema,
  soilSpecsSchema,
  accessorySpecsSchema,
  otherSpecsSchema,
]);

/* ------------------ Flexible attributes ------------------ */

export const productAttributeValueSchema: z.ZodType<
  string | number | boolean | string[]
> = z.union([z.string(), z.number(), z.boolean(), z.array(z.string())]);

export const productAttributesSchema = z.record(
  z.string(),
  productAttributeValueSchema,
);

/* ------------------ Variant ------------------ */

export const productVariantOptionsSchema = z
  .object({
    potSizeCm: z.number().positive().optional(),
    packSize: z.number().int().positive().optional(),
    unit: plantUnitSchema.optional(),
    size: z.string().trim().min(1).optional(),
    color: z.string().trim().min(1).optional(),
    label: localizedStringSchema.optional(),
  })
  .strict();

export const productVariantDbSchema = z
  .object({
    sku: z.string().trim().min(1, "Variant SKU is required"),
    title: localizedStringSchema.optional(),
    price: z
      .number()
      .int()
      .nonnegative("Price must be a positive integer (cent)"),
    currency: currencySchema.default("EUR"),
    stock: z.number().int().nonnegative().default(0),
    isActive: z.boolean().default(true),
    options: productVariantOptionsSchema.optional(),
    barcode: z.string().trim().min(1).optional(),
  })
  .strict();

/* ------------------ Product DB / Domain ------------------ */

export const productBaseSchema = z
  .object({
    title: localizedStringSchema,
    subtitle: localizedStringSchema.optional(),
    description: localizedStringSchema.optional(),

    img: z.string().trim().min(1, "Main image is required"),
    images: z.array(z.string().trim().min(1)).optional(),

    slug: z.string().trim().min(1, "Slug is required"),
    kind: productKindSchema,

    category: localizedStringSchema.optional(),
    badges: localizedStringArraySchema.optional(),
    tags: z.array(z.string().trim().min(1)).optional(),

    isActive: z.boolean().default(true),

    specs: productSpecsSchema.optional(),
    attributes: productAttributesSchema.optional(),
    variants: z
      .array(productVariantDbSchema)
      .min(1, "At least one variant is required"),
  })
  .strict();

export const productDbSchema = productBaseSchema.superRefine((data, ctx) => {
  if (data.specs && data.specs.kind !== data.kind) {
    ctx.addIssue({
      code: "custom",
      path: ["specs", "kind"],
      message: "specs.kind must match product.kind",
    });
  }
});

/* ------------------ API DTOs ------------------ */

export const productVariantDtoSchema = productVariantDbSchema.extend({
  id: idSchema,
});

export const productDtoSchema = productBaseSchema.extend({
  id: idSchema,
  variants: z.array(productVariantDtoSchema),
  createdAt: isoDateString.optional(),
  updatedAt: isoDateString.optional(),
});

/* ------------------ Request schemas ------------------ */

export const createProductInputSchema = productDbSchema;

export const updateProductInputSchema = productBaseSchema
  .partial()
  .superRefine((data, ctx) => {
    if (data.specs && data.kind && data.specs.kind !== data.kind) {
      ctx.addIssue({
        code: "custom",
        path: ["specs", "kind"],
        message: "specs.kind must match product.kind",
      });
    }
  });
