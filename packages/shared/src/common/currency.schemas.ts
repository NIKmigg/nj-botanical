import { z } from "zod";
import { CURRENCIES } from "./currency.constants";

export const currencySchema = z.enum(CURRENCIES);
