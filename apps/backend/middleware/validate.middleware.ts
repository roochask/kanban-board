import type {  Request, Response, NextFunction } from "express";
import { z } from "zod";

type RequestPart = "body" | "params" | "query";

export function validate(schema: z.ZodType, part: RequestPart = "body") {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req[part]);

        if(!result.success) {
            return next(result.error);
        }

        req[part] = result.data;
        console.log("part: ", part);
        console.log("req[part] in middleware", req[part]);
        next();
    }
}