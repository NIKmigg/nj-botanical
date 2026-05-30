import type { Types, HydratedDocument } from "mongoose";

/* ------------------ DB / Domain (für Mongoose Schema nicht aus shared weil die ObjectId gebraucht wird) ------------------ */
export type CartItemDb = {
  productId: Types.ObjectId;
  variantId: Types.ObjectId;
  qty: number;
  priceSnapshotCents?: number;
};

export type CartDb = {
  userId: Types.ObjectId;
  items: CartItemDb[];
};

/* ------------------ Mongoose Document (WRITE) ------------------ */
export type CartDocument = HydratedDocument<CartDb>;

/* ------------------ Lean Types (READ: .lean()) ------------------ */
export type CartItemLean = CartItemDb & {
  _id: Types.ObjectId;
};

export type CartLean = Omit<CartDb, "items"> & {
  _id: Types.ObjectId;
  items: CartItemLean[];
  createdAt?: Date;
  updatedAt?: Date;
};
