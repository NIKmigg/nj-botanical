import { Schema, model } from "mongoose";
import type {
  ProductDb,
  ProductKind,
  ProductVariantDb,
  Currency,
} from "@nj-botanical/shared";

const variantSchema = new Schema<ProductVariantDb>(
  {
    sku: { type: String, required: true, trim: true },
      title: { type: Schema.Types.Mixed },
    price: { type: Number, required: true, min: 0 },
    currency: {
      type: String,
      required: true,
      default: "EUR" satisfies Currency,
    },
    stock: { type: Number, required: true, default: 0, min: 0 },
    isActive: { type: Boolean, required: true, default: true },
    options: {
      potSizeCm: { type: Number },
      packSize: { type: Number },
      unit: { type: String, enum: ["piece", "tray", "bundle"] },
      size: { type: String },
      color: { type: String },
      label: { type: Schema.Types.Mixed },
    },
    barcode: { type: String },
  },
  { _id: true },
);

const productSchema = new Schema<ProductDb>(
  {
    title: { type: Schema.Types.Mixed, required: true },
    subtitle: { type: Schema.Types.Mixed },
    description: { type: Schema.Types.Mixed },
    img: { type: String, required: true },
    images: [{ type: String }],
    slug: { type: String, required: true, unique: true, trim: true },
    kind: {
      type: String,
      required: true,
      enum: [
        "vegetable_seedling",
        "herb",
        "fruit_plant",
        "soil",
        "accessory",
        "other",
      ] satisfies ProductKind[],
    },
    category: { type: Schema.Types.Mixed },
    badges: { type: Schema.Types.Mixed },
    tags: [{ type: String }],
    isActive: { type: Boolean, default: true },
    specs: { type: Schema.Types.Mixed },
    attributes: { type: Schema.Types.Mixed },
    variants: { type: [variantSchema], default: [] },
  },
  { timestamps: true },
);

// Optional: Indexe (sinnvoll)
productSchema.index({ kind: 1, isActive: 1 });
productSchema.index({ "variants.sku": 1 }); // Achtung: nicht global unique, aber hilfreich fürs Suchen

export const ProductModel = model<ProductDb>("Product", productSchema);
