import type { Types, HydratedDocument } from "mongoose";
import type { ProductVariantDb, ProductDb } from "@nj-botanical/shared";

/* ------------------ Mongoose Document (WRITE) ------------------ */
export type ProductDocument = HydratedDocument<ProductDb>;

/* ------------------ Lean Document (READ) ------------------ */
export type ProductVariantLean = ProductVariantDb & {
  _id: Types.ObjectId;
};

export type ProductLean = Omit<ProductDb, "variants"> & {
  _id: Types.ObjectId;
  variants: ProductVariantLean[];
  createdAt?: Date;
  updatedAt?: Date;
};
