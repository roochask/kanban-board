import { prisma } from "../../../../packages/db";
import { ForbiddenError, NotFoundError } from "../../lib/errors";
import type { createBoardInput } from "./board.schema";

export async function createBoard(input: createBoardInput, orgId: string, userId: string) {
    const { title, description } = input;
    let backgroundUrl = input.backgroundUrl ? input.backgroundUrl : "";

    return await prisma.board.create({
        data: {
            title,
            description,
            backgroundUrl,
            organizationId: orgId,
            createdById: userId,
            members: {
                create: {
                    userId, role: "OWNER"
                }
            }
        }
    })
}

export async function getAllBoards(orgId: string) {
    return await prisma.board.findMany({
        where: { organizationId: orgId, isArchived: false },
        orderBy: { createdAt: 'desc' }
    })
}

export async function getBoardById(boardId: string) {
    return await prisma.board.findUnique({
        where: {
            id: boardId
        },
        include: {
            lists: {
                where: { isArchived: false },
                orderBy: { position: 'asc' },
                include: {
                    cards: {
                        where: { isArchived: false },
                        orderBy: { position: 'asc' },
                        include: {
                            assignees: { include: { user: true } },
                            label: { include: { label: true } }
                        }
                    }
                }
            }
        }
    })
}

export async function updateBoard(boardId: string, data: Partial<createBoardInput>) {
    return await prisma.board.update({ where: { id: boardId }, data });
}

export async function archiveBoard(boardId: string) {
    return await prisma.board.update({ where: { id: boardId }, data: { isArchived: true }});
}

export async function deleteBoard(boardId: string, requesterId: string) {
    const board = await prisma.board.findUnique({ where: { id: boardId } })

    if(!board) {
        throw new NotFoundError("Board not found");
    }

    if(board.createdById !== requesterId) {
        throw new ForbiddenError("Only creator of this board can delete it");
    }
    
    return await prisma.board.delete({ where: { id: boardId } });
}

export async function addMember(boardId: string, email:string, role: string) {
    const user = await prisma.user.findUnique({ where: { email: email } });

   if(!user) {
    throw new NotFoundError("User not found");
   }

   return await prisma.boardMember.create({
    data: {
        userId: user.id,
        boardId: boardId,
        role: role as never
    }
   });
}

export async function getMembersFromBoard(boardId: string) {
    const result = await prisma.board.findUnique({
        where: {
            id: boardId
        },
        include: {
            members: {
                include: {
                    user: {
                        select: {
                            email: true,
                            firstName: true,
                            lastName: true,
                            avatarUrl: true,
                            role: true
                        }
                    }
                }
            }
        }
    })

    return result;
}

export async function deleteMember(boardId: string, targetUserId: string) {
    return await prisma.boardMember.delete({ where: { userId_boardId: { userId: targetUserId, boardId: boardId } } });
}