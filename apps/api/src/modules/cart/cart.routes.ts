import { Router } from "express";
import { CartController } from "./cart.controller";
import { CartService } from "./cart.service";
import { CartRepository } from "./cart.repository";
import { ProductRepository } from "../product/product.repository";
import { requireAuth } from "../../middleware/auth.middleware";

const router = Router();

const cartRepo = new CartRepository();
const productRepo = new ProductRepository();
const service = new CartService(cartRepo, productRepo);
const controller = new CartController(service);

router.get("/", requireAuth, controller.getMyCart);
router.post("/items", requireAuth, controller.addItem);
router.patch("/items/:itemId", requireAuth, controller.updateQty);
router.delete("/items/:itemId", requireAuth, controller.removeItem);
router.delete("/", requireAuth, controller.clear);

export default router;
