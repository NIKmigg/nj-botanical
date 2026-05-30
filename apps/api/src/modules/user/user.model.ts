import { Schema, model } from "mongoose";
import type { UserDb, UserStatus } from "@nj-botanical/shared";
import { addressSchema } from "../order/order.model";

const userSchema = new Schema<UserDb>(
  {
    name: { type: String, required: true, trim: true },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },

    password: { type: String, required: true },

    status: {
      type: String,
      default: "new",
      enum: ["new", "active", "blocked"] satisfies UserStatus[],
    },

    defaultShippingAddress: {
      type: addressSchema,
    },
    defaultBillingAddress: {
      type: addressSchema,
    },
  },
  { timestamps: true },
);

export const UserModel = model<UserDb>("User", userSchema);
