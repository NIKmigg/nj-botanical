import type { Request, Response, NextFunction } from "express";
import type { CartService } from "./cart.service";

type ItemParams = {
  itemId: string;
};

export class CartController {
  constructor(private readonly service: CartService) {}

  getMyCart = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.userId;
      const dto = await this.service.getCart(userId);
      res.json(dto);
    } catch (err) {
      next(err);
    }
  };

  addItem = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.userId;

      const { productId, variantId, qty } = req.body as {
        productId: string;
        variantId: string;
        qty: number;
      };

      const dto = await this.service.addItem(userId, {
        productId,
        variantId,
        qty,
      });
      res.json(dto);
    } catch (err) {
      next(err);
    }
  };

  updateQty = async (
    req: Request<ItemParams>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user!.userId;
      const itemId = req.params.itemId;

      const { qty } = req.body as { qty: number };

      const dto = await this.service.updateQty(userId, itemId, qty);
      res.json(dto);
    } catch (err) {
      next(err);
    }
  };

  removeItem = async (
    req: Request<ItemParams>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user!.userId;
      const itemId = req.params.itemId;

      const dto = await this.service.removeItem(userId, itemId);
      res.json(dto);
    } catch (err) {
      next(err);
    }
  };

  clear = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.userId;
      const dto = await this.service.clear(userId);
      res.json(dto);
    } catch (err) {
      next(err);
    }
  };
}
