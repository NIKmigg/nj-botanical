import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { HttpError } from "../errors/http-error"; // Pfad ggf. anpassen

// payload aus deinem Login Token
export interface JwtPayload {
  userId: string;
  email: string;
}

/* eslint-disable @typescript-eslint/no-namespace */
// Express Request erweitern
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
/* eslint-enable @typescript-eslint/no-namespace */

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new HttpError("Missing Authorization header", "UNAUTHORIZED", 401);
    }

    // erwartet: "Bearer TOKEN"
    const [scheme, token] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
      throw new HttpError("Invalid authorization format", "UNAUTHORIZED", 401);
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET not configured");
    }

    const payload = jwt.verify(token, secret) as JwtPayload;

    // user an request hängen
    req.user = payload;

    next();
  } catch (error) {
    next(new HttpError("Unauthorized", "UNAUTHORIZED", 401, error));
  }
}
