import { prisma } from "../../../../packages/db";
import { NotFoundError } from "../../lib/errors";
import type { createListInput } from "./list.schema";

export async function createList(input: createListInput, boardId: string, userId: string) {
    const lastList = await prisma.list.findFirst({
        where: {
            boardId: boardId
        },
        orderBy: {
            position: 'desc'
        }
    });

    const position = lastList ? lastList.position + 1 : 0;

    return await prisma.list.create({
        data:{
            title: input.title,
            boardId: boardId,
            position,
            createdById: userId
        }
    })
}

export async function updateList(listId: string, title: string) {
    return await prisma.list.update({
        where: {
            id: listId
        },
        data: {
            title
        }
    })
}

export async function reorderList(listId: string, position: number) {
    return await prisma.list.update({ where: { id: listId }, data: { position: position } });
}

export async function archiveList(listId: string) {
    return await prisma.list.update({
        where: {
            id: listId
        },
        data: {
            isArchived: true
        }
    })
}

export async function deleteList(listId: string) {
    const list = await prisma.list.findUnique({ where: { id: listId } });
    if(!list) throw new NotFoundError("List not found");
    return await prisma.list.delete({ where: { id: listId } });
}