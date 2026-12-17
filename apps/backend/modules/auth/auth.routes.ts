import { Router } from "express";
import { validate } from "../../middleware/validate.middleware";
import { loginSchema, signupSchema } from "./auth.schema";
import * as authcController from "./auth.controller";
import { authMiddleware } from "../../middleware/auth.middleware";
import { asyncHandler } from "../../lib/async-handler";

export const authRouter = Router();
authRouter.post("/auth", validate(signupSchema), asyncHandler(authcController.signup));
authRouter.post("/login", validate(loginSchema), asyncHandler(authcController.login));
authRouter.get("/me", authMiddleware, asyncHandler(authcController.me));