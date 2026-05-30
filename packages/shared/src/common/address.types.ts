import { z } from "zod";
import { addressSchema } from "./address.schemas";

export type Address = z.infer<typeof addressSchema>;
