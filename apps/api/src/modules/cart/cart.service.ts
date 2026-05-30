import { Types } from "mongoose";
import type { CartRepository } from "./cart.repository";
import type { ProductRepository } from "../product/product.repository";
import type { CartDto } from "@nj-botanical/shared";
import { toCartViewDto } from "./cart.mapper";
import type { ProductVariantLean } from "../product/product.types";

export class CartService {
  constructor(
    private readonly cartRepo: CartRepository,
    private readonly productRepo: ProductRepository,
  ) {}

  private async hydrate(userId: string): Promise<CartDto> {
    const cart = await this.cartRepo.findByUserIdLean(userId);

    // falls noch kein Cart existiert -> erzeugen & leer zurückgeben
    if (!cart) {
      await this.cartRepo.ensureCart(userId);
      const created = await this.cartRepo.findByUserIdLean(userId);
      return toCartViewDto(created!, []);
    }

    const uniqueProductIds = Array.from(
      new Set(cart.items.map((i) => i.productId.toString())),
    );
    const products =
      uniqueProductIds.length > 0
        ? await this.productRepo.findByIdsLean(uniqueProductIds)
        : [];

    return toCartViewDto(cart, products);
  }

  async getCart(userId: string): Promise<CartDto> {
    return this.hydrate(userId);
  }

  async addItem(
    userId: string,
    input: { productId: string; variantId: string; qty: number },
  ): Promise<CartDto> {
    const qty = input.qty ?? 1;
    if (!Number.isInteger(qty) || qty < 1) {
      throw new Error("qty must be an integer >= 1");
    }

    if (!input.productId || !Types.ObjectId.isValid(input.productId)) {
      throw new Error("Invalid productId");
    }
    if (!input.variantId || !Types.ObjectId.isValid(input.variantId)) {
      throw new Error("Invalid variantId");
    }

    // Validierung: Product + Variant existiert & aktiv?
    const product = await this.productRepo.findByIdLean(input.productId);

    if (!product) throw new Error("Product not found");

    const variantExists = (product.variants ?? []).some(
      (v: ProductVariantLean) =>
        v._id?.toString?.() === input.variantId && v.isActive !== false,
    );
    if (!variantExists) throw new Error("Variant not found or inactive");

    await this.cartRepo.addOrIncItem(
      userId,
      input.productId,
      input.variantId,
      qty,
    );
    return this.hydrate(userId);
  }

  async updateQty(
    userId: string,
    itemId: string,
    qty: number,
  ): Promise<CartDto> {
    if (!Types.ObjectId.isValid(itemId)) throw new Error("Invalid itemId");
    if (!Number.isInteger(qty) || qty < 1)
      throw new Error("qty must be an integer >= 1");

    await this.cartRepo.setQty(userId, itemId, qty);
    return this.hydrate(userId);
  }

  async removeItem(userId: string, itemId: string): Promise<CartDto> {
    if (!Types.ObjectId.isValid(itemId)) throw new Error("Invalid itemId");

    await this.cartRepo.removeItem(userId, itemId);
    return this.hydrate(userId);
  }

  async clear(userId: string): Promise<CartDto> {
    await this.cartRepo.clear(userId);
    return this.hydrate(userId);
  }
}
