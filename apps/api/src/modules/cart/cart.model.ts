import { Schema, model } from "mongoose";
import type { CartDb, CartItemDb } from "./cart.types";

const cartItemSchema = new Schema<CartItemDb>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    variantId: { type: Schema.Types.ObjectId, required: true },
    qty: { type: Number, required: true, min: 1, default: 1 },
  },
  { _id: true },
);

const cartSchema = new Schema<CartDb>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    items: { type: [cartItemSchema], default: [] },
  },
  { timestamps: true },
);

// Damit du schnell findest, ob ein Produkt/Variante schon im Cart ist:
cartSchema.index({ userId: 1, "items.productId": 1, "items.variantId": 1 });

export const CartModel = model<CartDb>("Cart", cartSchema);
