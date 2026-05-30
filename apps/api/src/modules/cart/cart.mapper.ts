import type { CartLean } from "./cart.types";
import type { CartDto, CartItemDto } from "@nj-botanical/shared";
import type { ProductLean } from "../product/product.types";

export function toCartViewDto(
  cart: CartLean,
  products: ProductLean[],
): CartDto {
  const productById = new Map<string, ProductLean>();
  for (const p of products) productById.set(p._id.toString(), p);

  const items: CartItemDto[] = [];

  for (const item of cart.items) {
    const product = productById.get(item.productId.toString());
    if (!product) continue;

    const variant = product.variants.find(
      (v) => v._id.toString() === item.variantId.toString(),
    );
    if (!variant) continue;

    const subtotal = variant.price * item.qty;

    items.push({
      id: item._id.toString(),
      productId: product._id.toString(),
      productSlug: product.slug,
      variantId: variant._id.toString(),
      sku: variant.sku,
      qty: item.qty,
      ...(item.priceSnapshotCents !== undefined
        ? { priceSnapshotCents: item.priceSnapshotCents }
        : {}),

      title: product.title,
      img: product.img,
      price: variant.price,
      currency: variant.currency,
      stock: variant.stock,
      isActive: variant.isActive,
      ...(variant.options?.potSizeCm !== undefined
        ? { potSizeCm: variant.options?.potSizeCm }
        : {}),
      ...(variant.options?.packSize !== undefined
        ? { packSize: variant.options?.packSize }
        : {}),
      ...(variant.options?.unit !== undefined
        ? { unit: variant.options?.unit }
        : {}),
      ...(variant.options?.label !== undefined
        ? { variantLabel: variant.options?.label }
        : {}),
      subtotal,
    });
  }

  const total = items.reduce((sum, i) => sum + i.subtotal, 0);

  return {
    id: cart._id.toString(),
    userId: cart.userId.toString(),
    items,
    total,
    ...(cart.createdAt ? { createdAt: cart.createdAt.toISOString() } : {}),
    ...(cart.updatedAt ? { updatedAt: cart.updatedAt.toISOString() } : {}),
  };
}
