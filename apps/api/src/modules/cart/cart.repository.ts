import { Types } from "mongoose";
import { CartModel } from "./cart.model";
import type { CartLean } from "./cart.types";

export class CartRepository {
  async ensureCart(userId: string): Promise<void> {
    await CartModel.updateOne(
      { userId: new Types.ObjectId(userId) },
      { $setOnInsert: { userId: new Types.ObjectId(userId), items: [] } },
      { upsert: true },
    ).exec();
  }

  async findByUserIdLean(userId: string): Promise<CartLean | null> {
    return CartModel.findOne({ userId: new Types.ObjectId(userId) })
      .lean<CartLean>()
      .exec();
  }

  /**
   * Add-or-increment:
   * - wenn Item (productId+variantId) existiert -> qty += delta
   * - sonst push neues Item
   * Atomar & safe gegen Doppelklicks.
   */
  async addOrIncItem(
    userId: string,
    productId: string,
    variantId: string,
    deltaQty: number,
  ): Promise<void> {
    const u = new Types.ObjectId(userId);
    const p = new Types.ObjectId(productId);
    const v = new Types.ObjectId(variantId);

    // 1) versuche vorhandenes item zu erhöhen
    const incRes = await CartModel.updateOne(
      { userId: u, "items.productId": p, "items.variantId": v },
      { $inc: { "items.$.qty": deltaQty } },
    ).exec();

    if (incRes.modifiedCount > 0) return;

    // 2) sonst push neues item (mit upsert, falls cart noch nicht existiert)
    await CartModel.updateOne(
      { userId: u },
      {
        $setOnInsert: { userId: u },
        $push: { items: { productId: p, variantId: v, qty: deltaQty } },
      },
      { upsert: true },
    ).exec();
  }

  async setQty(userId: string, itemId: string, qty: number): Promise<void> {
    await CartModel.updateOne(
      {
        userId: new Types.ObjectId(userId),
        "items.productId": new Types.ObjectId(itemId),
      },
      { $set: { "items.$.qty": qty } },
    ).exec();
  }

  async removeItem(userId: string, itemId: string): Promise<void> {
    await CartModel.updateOne(
      { userId: new Types.ObjectId(userId) },
      { $pull: { items: { productId: new Types.ObjectId(itemId) } } },
    ).exec();
  }

  async clear(userId: string): Promise<void> {
    await CartModel.updateOne(
      { userId: new Types.ObjectId(userId) },
      { $set: { items: [] } },
      { upsert: true },
    ).exec();
  }

  async deleteByUserId(userId: string): Promise<void> {
    await CartModel.deleteOne({ userId });
  }
}
