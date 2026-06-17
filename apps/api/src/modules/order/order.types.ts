import type { Types, HydratedDocument } from "mongoose";
import type {
  Address,
  LocalizedString,
  OrderStatus,
} from "@nj-botanical/shared";

/* ------------------------------------------------ */
/* ORDER ITEM (DB / DOMAIN) */
/* Snapshot der Produktdaten zum Kaufzeitpunkt */
/* ------------------------------------------------ */

export interface OrderItemDb {
  productId: Types.ObjectId;
  variantId: Types.ObjectId;
  title: LocalizedString;
  sku: string;
  potSizeCm?: number;
  packSize?: number;
  unit?: string;
  variantLabel?: LocalizedString;
  price: number;
  currency: "EUR";
  qty: number;
  subtotal: number;
}

/* ------------------------------------------------ */
/* ORDER DB TYPE */
/* ------------------------------------------------ */

export interface OrderDb {
  userId?: Types.ObjectId;
  email: string;
  shippingAddress: Address;
  billingAddress: Address;
  items: OrderItemDb[];
  total: number;
  status: OrderStatus;
  comment?: string;
  anonymizedAt?: Date;
}

/* ------------------------------------------------ */
/* MONGOOSE DOCUMENT (WRITE) */
/* ------------------------------------------------ */

export type OrderDocument = HydratedDocument<OrderDb>;

/* ------------------------------------------------ */
/* LEAN TYPES (READ) */
/* ------------------------------------------------ */

export type OrderItemLean = OrderItemDb & {
  _id: Types.ObjectId;
};

export type OrderLean = Omit<OrderDb, "items"> & {
  _id: Types.ObjectId;

  items: OrderItemLean[];

  createdAt?: Date;
  updatedAt?: Date;
};
