import { Router } from "express";
import { ProductRepository } from "./product.repository";
import { ProductService } from "./product.service";
import { ProductController } from "./product.controller";
import { requireAuth } from "../../middleware/auth.middleware";
import { createProductInputSchema } from "@nj-botanical/shared";
import { validateBody } from "../../middleware/validate.middleware";

const router = Router();

const repo = new ProductRepository();
const service = new ProductService(repo);
const controller = new ProductController(service);

/**
 * GET /products?kind=vegetable_seedling&isActive=true&limit=50&skip=0
 */
router.get("/", requireAuth, controller.list);

/**
 * GET /products/slug/:slug
 */
router.get("/slug/:slug", requireAuth, controller.getBySlug);

/**
 * GET /products/:id
 */
router.get("/:id", requireAuth, controller.getById);

/**
 * POST /products
 */
router.post(
  "/",
  requireAuth,
  validateBody(createProductInputSchema),
  controller.create,
);

export default router;
