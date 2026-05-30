import type { ErrorRequestHandler } from "express";
import { HttpError } from "../errors/http-error";
import { logger } from "../utils/logger";

export const errorMiddleware: ErrorRequestHandler = (err, req, res, _next) => {
  const error =
    err instanceof HttpError
      ? err
      : new HttpError("Internal Server Error", "INTERNAL_SERVER_ERROR", 500);

  logger.error(
    {
      err,
      method: req.method,
      url: req.originalUrl,
      code: error.statusCode,
      userId: req.user?.userId,
    },
    "Request failed",
  );

  res.status(error.statusCode).json({
    message: error.message,
    code: error.code,
    statusCode: error.statusCode,
    data: error.data ?? null,
  });
};
