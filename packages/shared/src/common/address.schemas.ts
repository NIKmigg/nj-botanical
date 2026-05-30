import { z } from "zod";

export const addressSchema = z.object({
  firstName: z.string().trim().min(1),
  lastName: z.string().trim().min(1),
  street: z.string().trim().min(1),
  houseNumber: z.string().trim().optional(),
  zip: z.string().trim().min(1),
  city: z.string().trim().min(1),
  country: z.string().trim().min(1),
  phone: z.string().trim().optional(),
});
