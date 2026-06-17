import type { Request, Response, NextFunction } from "express";
import type { UserService } from "./user.service";

export class UserController {
  constructor(private readonly userService: UserService) {}

  me = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.userId;

      const result = await this.userService.me(userId);

      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  };

  deleteMe = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.userService.deleteAccount(req.user!.userId);

      res.status(200).json({
        message: "Account deleted successfully",
      });
    } catch (err) {
      next(err);
    }
  };
}
