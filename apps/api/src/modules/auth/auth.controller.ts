import type { Request, Response, NextFunction } from "express";
import type { AuthService } from "./auth.service";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  signup = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, email, password } = req.body as {
        name: string;
        email: string;
        password: string;
      };

      const result = await this.authService.signup({ name, email, password });
      res.status(201).json(result.user);
    } catch (err) {
      next(err);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body as {
        email: string;
        password: string;
      };

      const result = await this.authService.login({ email, password });
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  };
}
