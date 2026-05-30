import type { NextFunction, Request, Response } from "express";
import type { OrderService } from "./order.service";
import type { CreateOrderInput } from "@nj-botanical/shared";

type OrderParams = {
  id: string;
};

export class OrderController {
  constructor(private readonly service: OrderService) {}

  create = async (
    req: Request<unknown, CreateOrderInput>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user!.userId;
      const email = req.user!.email ?? "";

      const order = await this.service.createOrder(userId, email, req.body);

      res.status(201).json(order);
    } catch (err) {
      next(err);
    }
  };

  getMyOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.userId;

      const orders = await this.service.getMyOrders(userId);

      res.json(orders);
    } catch (err) {
      next(err);
    }
  };

  getById = async (
    req: Request<OrderParams>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const order = await this.service.getOrderById(req.params.id);

      res.json(order);
    } catch (err) {
      next(err);
    }
  };
}
