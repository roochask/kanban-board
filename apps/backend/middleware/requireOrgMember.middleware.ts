import type { Request, Response, NextFunction } from "express";
import { prisma } from "../../../packages/db";
import { ForbiddenError } from "../lib/errors";

export async function requireOrgMember(req: Request, res: Response, next: NextFunction) {
    const orgId = req.params.orgId as string;

    const member = await prisma.organizationMember.findUnique({
        where: { organizationId_userId: { organizationId: orgId, userId: req.user?.userId as string } }
    })

    if(!member) {
        return next(new ForbiddenError("You are not a member of this organization"));
    }

    req.orgRole = member.role;
    next();
}

export async function requireOrgAdmin(req: Request, res: Response, next: NextFunction) {
    if(req.orgRole !== "OWNER" && req.orgRole !== "ADMIN") {
        return next(new ForbiddenError("Only org admins can perform this action"));
    }

    next();
}