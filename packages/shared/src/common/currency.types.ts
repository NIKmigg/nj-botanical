import { z } from "zod";
import { currencySchema } from "./currency.schemas";

export type Currency = z.infer<typeof currencySchema>;
