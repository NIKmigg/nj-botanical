import { Schema, model } from "mongoose";
import type { OrderDb, OrderItemDb } from "./order.types";
import type { OrderStatus } from "@nj-botanical/shared";

/* ------------------------------------------------ */
/* ADDRESS SCHEMA */
/* ------------------------------------------------ */

export const addressSchema = new Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },

    street: { type: String, required: true },
    houseNumber: { type: String },

    zip: { type: String, required: true },
    city: { type: String, required: true },
    country: { type: String, required: true },

    phone: { type: String },
  },
  { _id: false },
);

/* ------------------------------------------------ */
/* ORDER ITEM SCHEMA */
/* ------------------------------------------------ */

const orderItemSchema = new Schema<OrderItemDb>(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    variantId: {
      type: Schema.Types.ObjectId,
      required: true,
    },

    title: { type: Schema.Types.Mixed, required: true },
    sku: { type: String, required: true },

    potSizeCm: { type: Number },
    packSize: { type: Number },
    unit: { type: String },
    variantLabel: { type: Schema.Types.Mixed },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      required: true,
      default: "EUR",
    },

    qty: {
      type: Number,
      required: true,
      min: 1,
    },

    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: true },
);

/* ------------------------------------------------ */
/* ORDER SCHEMA */
/* ------------------------------------------------ */

const orderSchema = new Schema<OrderDb>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    shippingAddress: {
      type: addressSchema,
      required: true,
    },

    billingAddress: {
      type: addressSchema,
      required: true,
    },

    items: {
      type: [orderItemSchema],
      required: true,
      default: [],
    },

    total: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      required: true,
      enum: ["pending", "submitted", "cancelled"] satisfies OrderStatus[],
      default: "pending",
      index: true,
    },

    comment: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

/* ------------------------------------------------ */
/* INDEXES */
/* ------------------------------------------------ */

orderSchema.index({ userId: 1, createdAt: -1 });

/* ------------------------------------------------ */
/* MODEL */
/* ------------------------------------------------ */

export const OrderModel = model<OrderDb>("Order", orderSchema);
