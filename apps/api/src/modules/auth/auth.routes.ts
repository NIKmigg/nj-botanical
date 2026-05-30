import { Router } from "express";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { UserRepository } from "../user/user.repository";

import { signupInputSchema, loginInputSchema } from "@nj-botanical/shared";
import { validateBody } from "../../middleware/validate.middleware";

const router = Router();

const userRepo = new UserRepository();
const authService = new AuthService(userRepo);
const authController = new AuthController(authService);

router.post("/signup", validateBody(signupInputSchema), authController.signup);
router.post("/login", validateBody(loginInputSchema), authController.login);

export default router;
