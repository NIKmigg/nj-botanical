import { z } from "zod";

/** bewusst NICHT strict */
export const idSchema = z.string().min(1);
