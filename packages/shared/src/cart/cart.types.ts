import { z } from "zod";
import {
  cartDbSchema,
  cartDtoSchema,
  cartItemDbSchema,
  cartItemDtoSchema,
} from "./cart.schemas";

export type CartItemDb = z.infer<typeof cartItemDbSchema>;
export type CartDb = z.infer<typeof cartDbSchema>;
export type CartDto = z.infer<typeof cartDtoSchema>;
export type CartItemDto = z.infer<typeof cartItemDtoSchema>;
