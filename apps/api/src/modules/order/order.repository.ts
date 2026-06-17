import { Types } from "mongoose";
import { OrderModel } from "./order.model";
import type { OrderLean, OrderDocument, OrderDb } from "./order.types";

export class OrderRepository {
  /* ------------------------------------------------ */
  /* CREATE ORDER */
  /* ------------------------------------------------ */

  async create(data: OrderDb): Promise<OrderDocument> {
    return OrderModel.create(data);
  }

  /* ------------------------------------------------ */
  /* FIND BY ID */
  /* ------------------------------------------------ */

  async findById(id: string): Promise<OrderLean | null> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }

    return OrderModel.findById(id).lean<OrderLean>().exec();
  }

  /* ------------------------------------------------ */
  /* FIND ORDERS BY USER */
  /* ------------------------------------------------ */

  async findByUser(userId: string): Promise<OrderLean[]> {
    return OrderModel.find({ userId: new Types.ObjectId(userId) })
      .sort({ createdAt: -1 })
      .lean<OrderLean[]>()
      .exec();
  }

  /* ------------------------------------------------ */
  /* UPDATE ORDER STATUS */
  /* ------------------------------------------------ */

  async updateStatus(
    id: string,
    status: OrderDb["status"],
  ): Promise<OrderLean | null> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }

    return OrderModel.findByIdAndUpdate(id, { status }, { new: true })
      .lean<OrderLean>()
      .exec();
  }

  /* ------------------------------------------------ */
  /* ANONYMIZE DELETED USER IN ORDER */
  /* ------------------------------------------------ */

  async anonymizeByUserId(userId: string): Promise<void> {
    await OrderModel.updateMany(
      { userId },
      {
        $unset: {
          userId: "",
        },
        $set: {
          email: "deleted@user.local",

          shippingAddress: {
            firstName: "Deleted",
            lastName: "User",
            street: "",
            houseNumber: "",
            zip: "",
            city: "",
            country: "",
            phone: "",
          },

          billingAddress: {
            firstName: "Deleted",
            lastName: "User",
            street: "",
            houseNumber: "",
            zip: "",
            city: "",
            country: "",
            phone: "",
          },

          anonymizedAt: new Date(),
        },
      },
    );
  }
}
