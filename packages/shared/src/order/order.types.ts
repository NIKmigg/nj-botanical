import { z } from "zod";
import {
  orderItemBaseSchema,
  orderItemSchema,
  orderDbSchema,
  orderDtoSchema,
  createOrderInputSchema,
  orderStatusSchema,
  orderItemDtoSchema,
} from "./order.schemas";

export type OrderItemBase = z.infer<typeof orderItemBaseSchema>;
export type OrderItemDb = z.infer<typeof orderItemSchema>;
export type OrderDb = z.infer<typeof orderDbSchema>;

export type OrderItemDto = z.infer<typeof orderItemDtoSchema>;
export type OrderDto = z.infer<typeof orderDtoSchema>;

export type CreateOrderInput = z.infer<typeof createOrderInputSchema>;

export type OrderStatus = z.infer<typeof orderStatusSchema>;
