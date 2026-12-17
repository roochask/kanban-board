import type { Request, Response, NextFunction } from "express";
import { UnauthorizedError } from "../lib/errors";
import { verifyJwt } from "../lib/jwt";

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const header = req.headers["authorization"];
    const token = header?.startsWith('Bearer ') ? header.slice(7) : null;

    if(!token) {
        return next(new UnauthorizedError("No token provided"));
    }

    try {
        const payload = verifyJwt(token);
        req.user = { userId: payload.userId, email: payload.email }
        next();
    } catch(e) {
        next(new UnauthorizedError("Invalid or expired token"));
    }
}