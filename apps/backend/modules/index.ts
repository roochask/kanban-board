import { Router } from "express";
import { authRouter } from "./auth/auth.routes";
import { organizationRouter } from "./organization/organization.routes";
import { boardRouter } from "./board/board.routes";

export const router = Router();
router.use(authRouter);
router.use(organizationRouter);
router.use(boardRouter);