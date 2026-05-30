import { Router } from "express";
import { OrderController } from "./order.controller";
import { OrderService } from "./order.service";
import { OrderRepository } from "./order.repository";
import { CartRepository } from "../cart/cart.repository";
import { ProductRepository } from "../product/product.repository";
import { MailService } from "../../shared/mail/mail.service";
import { requireAuth } from "../../middleware/auth.middleware";
import { UserRepository } from "../user/user.repository";

import { createOrderInputSchema } from "@nj-botanical/shared";
import { validateBody } from "../../middleware/validate.middleware";

const router = Router();

const orderRepo = new OrderRepository();
const cartRepo = new CartRepository();
const productRepo = new ProductRepository();
const mailService = new MailService();
const userRepo = new UserRepository();

const service = new OrderService(
  orderRepo,
  cartRepo,
  productRepo,
  userRepo,
  mailService,
);

const controller = new OrderController(service);

router.get("/", requireAuth, controller.getMyOrders);
router.get("/:id", requireAuth, controller.getById);
router.post(
  "/",
  requireAuth,
  validateBody(createOrderInputSchema),
  controller.create,
);

export default router;
