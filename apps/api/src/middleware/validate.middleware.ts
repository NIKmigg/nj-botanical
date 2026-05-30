import type { RequestHandler, Request } from "express";
import { HttpError } from "../errors/http-error";

import type { ZodType } from "zod";
import { z } from "zod";

export const validateBody = <TSchema extends ZodType>(
  schema: TSchema,
): RequestHandler => {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      throw new HttpError(
        "Validation failed",
        "VALIDATION_FAILED",
        422,
        z.flattenError(result.error),
      );
    }

    req.body = result.data;
    next();
  };
};

export const validateQuery = <TSchema extends ZodType>(
  schema: TSchema,
): RequestHandler => {
  return (req, _res, next) => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      throw new HttpError(
        "Validation failed",
        "VALIDATION_FAILED",
        422,
        z.flattenError(result.error),
      );
    }

    req.query = result.data as Request["query"];
    next();
  };
};
