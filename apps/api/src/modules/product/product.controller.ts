import type { Request, Response, NextFunction } from "express";
import type { ProductService } from "./product.service";

export class ProductController {
  constructor(private readonly service: ProductService) {}

  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const params: {
        kind?: string;
        isActive?: boolean;
        limit?: number;
        skip?: number;
      } = {};

      if (typeof req.query.kind === "string") {
        params.kind = req.query.kind;
      }

      if (typeof req.query.isActive === "string") {
        params.isActive = req.query.isActive === "true";
      }

      if (typeof req.query.limit === "string") {
        const n = Number(req.query.limit);
        if (!Number.isNaN(n)) params.limit = n;
      }

      if (typeof req.query.skip === "string") {
        const n = Number(req.query.skip);
        if (!Number.isNaN(n)) params.skip = n;
      }

      const products = await this.service.getProducts(params);
      res.json(products);
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (typeof req.params.id === "string") {
        const product = await this.service.getById(req.params.id);
        res.json(product);
      }
    } catch (err) {
      next(err);
    }
  };

  getBySlug = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (typeof req.params.slug === "string") {
        const product = await this.service.getBySlug(req.params.slug);
        res.json(product);
      }
    } catch (err) {
      next(err);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const created = await this.service.createProduct(req.body);

      // 201 Created ist Standard für create
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  };
}
