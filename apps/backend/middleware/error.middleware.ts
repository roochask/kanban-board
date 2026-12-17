import type { Request, Response, NextFunction } from "express";
import { AppError } from "../lib/errors";
import { ZodError } from "zod";
import { Prisma } from "../../../packages/db/generated/prisma/client";

export function errorHandler(err: unknown, req:Request, res: Response, next: NextFunction) {
    if(err instanceof AppError) {
        return res.status(err.statusCode).json({ error: err.message });
    }

    if(err instanceof ZodError) {
        return res.status(400).json({
            message: "Validation failed",
            details: err.flatten().fieldErrors,
        })
    }

    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if(err.code === "P2002") return res.status(409).json({ error: "Already exists" });
        if(err.code === "P2025") return res.status(400).json({ error: "Not found" });
    }

    console.log(err);
    res.status(500).json({ error: "Internal server error" });
}