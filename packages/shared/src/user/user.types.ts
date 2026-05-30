import { z } from "zod";
import {
  authResultSchema,
  authStateSchema,
  authUserSchema,
  loginInputSchema,
  signupInputSchema,
  userDbSchema,
  userStatusSchema,
} from "./user.schemas";

export type UserStatus = z.infer<typeof userStatusSchema>;
export type UserDb = z.infer<typeof userDbSchema>;
export type SignupInput = z.infer<typeof signupInputSchema>;
export type LoginInput = z.infer<typeof loginInputSchema>;
export type AuthUser = z.infer<typeof authUserSchema>;
export type AuthResult = z.infer<typeof authResultSchema>;
export type AuthState = z.infer<typeof authStateSchema>;
