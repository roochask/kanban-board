import type {  Request, Response, NextFunction } from "express";
import { prisma } from "../../../packages/db";
import { ForbiddenError } from "../lib/errors";


export async function requireBoardMember(req: Request, res: Response, next: NextFunction) {
    const boardId = req.params.boardId as string;

    const member = await prisma.boardMember.findUnique({
        where: { userId_boardId: { boardId: boardId, userId: req.user?.userId as string } }
    })

    if(!member) {
        return next(new ForbiddenError("You are not a member of this board"));
    }

    req.boardRole = member.role;
    next();
}

export async function requireBoardAdmin(req: Request, res: Response, next: NextFunction) {
    if(req.boardRole !== "OWNER" && req.boardRole !== "ADMIN") {
        return next(new ForbiddenError("Only board admins can perform this action"));
    }

    next();
}