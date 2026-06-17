import { Router } from "express";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { UserRepository } from "./user.repository";
import { CartRepository } from "../cart/cart.repository";
import { OrderRepository } from "../order/order.repository";

import { requireAuth } from "../../middleware/auth.middleware";

const router = Router();

const userRepo = new UserRepository();
const cartRepo = new CartRepository();
const orderRepo = new OrderRepository();
const userService = new UserService(userRepo, cartRepo, orderRepo);
const userController = new UserController(userService);

router.get("/me", requireAuth, userController.me);
router.delete("/me", requireAuth, userController.deleteMe);

export default router;
