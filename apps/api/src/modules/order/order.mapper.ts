import type { OrderLean } from "./order.types";
import type { OrderDto, OrderItemDto } from "@nj-botanical/shared";

export const toOrderDTO = (order: OrderLean): OrderDto => {
  const items: OrderItemDto[] = order.items.map((item) => ({
    id: item._id.toString(),

    productId: item.productId.toString(),
    variantId: item.variantId.toString(),

    title: item.title,
    sku: item.sku,

    ...(item.potSizeCm !== undefined ? { potSizeCm: item.potSizeCm } : {}),
    ...(item.packSize !== undefined ? { packSize: item.packSize } : {}),
    ...(item.unit !== undefined ? { unit: item.unit } : {}),
    ...(item.variantLabel !== undefined
      ? { variantLabel: item.variantLabel }
      : {}),

    price: item.price,
    currency: item.currency,

    qty: item.qty,
    subtotal: item.subtotal,
  }));

  return {
    id: order._id.toString(),

    email: order.email,

    shippingAddress: order.shippingAddress,
    billingAddress: order.billingAddress,

    items,

    total: order.total,

    status: order.status,

    ...(order.comment ? { comment: order.comment } : {}),

    createdAt: order.createdAt?.toISOString() ?? "",

    ...(order.updatedAt ? { updatedAt: order.updatedAt.toISOString() } : {}),
  };
};
