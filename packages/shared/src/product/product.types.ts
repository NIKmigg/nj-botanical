import { z } from "zod";
import {
  plantUnitSchema,
  productKindSchema,
  productAttributesSchema,
  localizedStringSchema,
  localizedStringArraySchema,
  localizedTextListWithLongSchema,
  productSpecsSchema,
  productVariantDbSchema,
  productDbSchema,
  productVariantDtoSchema,
  productDtoSchema,
  createProductInputSchema,
  updateProductInputSchema,
} from "./product.schemas";

export type PlantUnit = z.infer<typeof plantUnitSchema>;
export type ProductKind = z.infer<typeof productKindSchema>;

export type ProductAttributes = z.infer<typeof productAttributesSchema>;
export type LocalizedString = z.infer<typeof localizedStringSchema>;
export type LocalizedStringArray = z.infer<typeof localizedStringArraySchema>;
export type LocalizedTextListWithLong = z.infer<
  typeof localizedTextListWithLongSchema
>;
export type ProductSpecs = z.infer<typeof productSpecsSchema>;

export type ProductVariantDb = z.infer<typeof productVariantDbSchema>;
export type ProductDb = z.infer<typeof productDbSchema>;

export type ProductVariantDto = z.infer<typeof productVariantDtoSchema>;
export type ProductDto = z.infer<typeof productDtoSchema>;

export type CreateProductInput = z.infer<typeof createProductInputSchema>;
export type UpdateProductInput = z.infer<typeof updateProductInputSchema>;
