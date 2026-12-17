import { prisma } from "../../../../packages/db";
import { ForbiddenError, NotFoundError } from "../../lib/errors";
import type { createOrganizationInput } from "./organization.schema";


export async function createOrganization(input: createOrganizationInput, userId: string) {
    const { name, slug } = input;
    let logoUrl = "";
    if (input.logoUrl) {
        logoUrl = input.logoUrl;
    }

    return await prisma.organization.create({
        data: {
            name,
            slug,
            logoUrl,
            createdById: userId,
            members: {
                create: { userId, role: "OWNER" }
            }
        }
    })
}

export async function getUserOrganizations(userId: string) {
    return await prisma.organization.findMany({
        where: { members: { some : { userId }} },
        orderBy: { createdAt: 'desc' }
    })
}

export async function getOrganizationById(orgId: string) {
    console.log("inside organization service");
    const org = await prisma.organization.findUnique({
        where: {
            id: orgId
        },
        include: {
            members: {
                include: {
                    user: {
                        select: {
                            email: true,
                            firstName: true,
                            lastName: true,
                            avatarUrl: true
                        }
                    }
                }
            }
        }
    })

    if(!org) {
        throw new NotFoundError("Organization not found");
    }

    return org;
}

export async function updateOrganizationById(orgId: string, data: Partial<createOrganizationInput>) {
    return await prisma.organization.update({ where: { id: orgId }, data })
}

export async function deleteOrganizationById(orgId: string, requesterId: string) {
    const org = await prisma.organization.findUnique({ where: { id: orgId } });
    if(!org) {
        throw new NotFoundError("Organization not found");
    }

    if(org.createdById !== requesterId) {
        throw new ForbiddenError("Only organization's creator can delete it.")
    }

    return await prisma.organization.delete({ where: { id: orgId } });
}

export async function addOrganizationMember(orgId: string, email: string, role: string ) {
    const user = await prisma.user.findUnique({ where: { email: email } });

    if(!user) {
        throw new NotFoundError("User not found");
    }

    return await prisma.organizationMember.create({
        data: {
            userId: user.id,
            organizationId: orgId,
            role: role as never
        }
    })
}

export async function deleteOrganizationMember(orgId: string, targetUserId: string) {
    return await prisma.organizationMember.delete({ where: { organizationId_userId: { organizationId: orgId, userId: targetUserId } }});
}

