import type { OrderRepository } from "./order.repository";
import type { CartRepository } from "../cart/cart.repository";
import type { ProductRepository } from "../product/product.repository";
import type { MailService } from "../../shared/mail/mail.service";
import { toOrderDTO } from "./order.mapper";
import type { UserRepository } from "../user/user.repository";

import type { CreateOrderInput, OrderDto } from "@nj-botanical/shared";
import type { OrderDb, OrderItemDb } from "./order.types";
import { logger } from "../../utils/logger";

export class OrderService {
  constructor(
    private readonly orderRepo: OrderRepository,
    private readonly cartRepo: CartRepository,
    private readonly productRepo: ProductRepository,
    private readonly userRepo: UserRepository,
    private readonly mailService: MailService,
  ) {}

  /* ------------------------------------------------ */
  /* CREATE ORDER (CHECKOUT) */
  /* ------------------------------------------------ */

  async createOrder(
    userId: string,
    email: string,
    input: CreateOrderInput,
  ): Promise<OrderDto> {
    /* ------------------------------------------------ */
    /* LOAD CART */
    /* ------------------------------------------------ */

    const cart = await this.cartRepo.findByUserIdLean(userId);

    if (!cart || cart.items.length === 0) {
      throw new Error("Cart is empty");
    }

    /* ------------------------------------------------ */
    /* LOAD PRODUCTS */
    /* ------------------------------------------------ */

    const productIds = Array.from(
      new Set(cart.items.map((i) => i.productId.toString())),
    );

    const products = await this.productRepo.findByIdsLean(productIds);

    /* ------------------------------------------------ */
    /* BUILD ORDER ITEMS */
    /* ------------------------------------------------ */

    const orderItems: OrderItemDb[] = [];
    let total = 0;

    for (const cartItem of cart.items) {
      const product = products.find(
        (p) => p._id.toString() === cartItem.productId.toString(),
      );

      if (!product) {
        throw new Error("Product not found");
      }

      const variant = product.variants.find(
        (v) => v._id.toString() === cartItem.variantId.toString(),
      );

      if (!variant || !variant.isActive) {
        throw new Error("Variant not available");
      }

      const subtotal = variant.price * cartItem.qty;

      const orderItem: OrderItemDb = {
        productId: cartItem.productId,
        variantId: cartItem.variantId,

        title: product.title,
        sku: variant.sku,
        ...(variant.options?.potSizeCm !== undefined
          ? { potSizeCm: variant.options.potSizeCm }
          : {}),
        ...(variant.options?.packSize !== undefined
          ? { packSize: variant.options.packSize }
          : {}),
        ...(variant.options?.unit !== undefined
          ? { unit: variant.options.unit }
          : {}),
        ...(variant.options?.label !== undefined
          ? { variantLabel: variant.options.label }
          : {}),
        price: variant.price,
        currency: variant.currency,

        qty: cartItem.qty,
        subtotal,
      };

      orderItems.push(orderItem);
      total += subtotal;
    }

    /* ------------------------------------------------ */
    /* BUILD ORDER */
    /* ------------------------------------------------ */

    const orderData: OrderDb = {
      userId: cart.userId,
      email,

      shippingAddress: input.shippingAddress,
      billingAddress: input.billingAddress,

      ...(input.comment ? { comment: input.comment } : {}),

      items: orderItems,

      total,

      status: "submitted",
    };

    const created = await this.orderRepo.create(orderData);

    const order = await this.orderRepo.findById(created._id.toString());

    if (!order) {
      throw new Error("Order creation failed");
    }

    const dto = toOrderDTO(order);

    try {
      await this.mailService.sendAdminOrderNotification(dto);
      logger.info({ orderId: dto.id }, "Order notification mail sent");
    } catch (err) {
      logger.error({ err }, "Failed to send order notification mail");
    }

    /* ------------------------------------------------ */
    /* CLEAR CART */
    /* ------------------------------------------------ */

    await this.cartRepo.clear(userId);

    /* ------------------------------------------------ */
    /* SAVE ADDRESSES AS DEFAULT */
    /* ------------------------------------------------ */

    if (input.saveAddressesAsDefault) {
      await this.userRepo.saveDefaultAddresses(
        userId,
        input.billingAddress,
        input.shippingAddress,
      );
    }

    return dto;
  }

  /* ------------------------------------------------ */
  /* GET MY ORDERS */
  /* ------------------------------------------------ */

  async getMyOrders(userId: string): Promise<OrderDto[]> {
    const orders = await this.orderRepo.findByUser(userId);

    return orders.map(toOrderDTO);
  }

  /* ------------------------------------------------ */
  /* GET ORDER BY ID */
  /* ------------------------------------------------ */

  async getOrderById(id: string): Promise<OrderDto> {
    const order = await this.orderRepo.findById(id);

    if (!order) {
      throw new Error("Order not found");
    }

    return toOrderDTO(order);
  }
}
