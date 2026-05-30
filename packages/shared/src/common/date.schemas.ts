import { z } from "zod";

export const isoDateString = z
  .string()
  .refine((val) => !isNaN(Date.parse(val)), "Invalid datetime");
