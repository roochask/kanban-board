import { prisma } from "../../../../packages/db";
import { ForbiddenError, NotFoundError } from "../../lib/errors";
import type { createCardInput, moveCardInput, updateCardInput } from "./card.schema";

export async function createCard(input: createCardInput, listId: string, userId: string) {
    const lastCard = await prisma.card.findFirst({
        where: {
            id: listId
        },
        orderBy: {
            position: 'desc'
        }
    })

    const position = lastCard ? lastCard.position + 1 : 0; 


    const { title, description } = input;
    let coverUrl = input.coverUrl ? input.coverUrl: "";
    let dueDate = input.dueDate ? input.dueDate: new Date();
    
    return await prisma.card.create({
        data: {
            title,
            description,
            coverUrl,
            dueDate,
            createdById: userId,
            listId,
            position: position
        }
    })
}

export async function getById(cardId: string) {
    return await prisma.card.findUnique({
        where: {
            id: cardId
        }
    });
}

export async function updateCard(cardId: string, data: updateCardInput) {
    return await prisma.card.update({ where: { id: cardId }, data: data  });
}

export async function moveCard(cardId: string, data: moveCardInput) {
    return await prisma.card.update({
        where: {
            id: cardId
        },
        data: data
    })
}

export async function archiveCard(cardId: string) {
    return await prisma.card.update({ where: { id: cardId }, data: { isArchived: true } });
}

export async function deleteCard(cardId: string, userId: string) {
    const card = await prisma.card.findUnique({ where: { id: cardId } });
    if(!card) throw new NotFoundError("Card not found");
    
    if(card.createdById !== userId) {
        throw new ForbiddenError("Only card's creator can delete it.");
    }

    return await prisma.card.delete({ where: { id: cardId } });
}

export async function assignMember(cardId: string, email: string) {
    const user = await prisma.user.findUnique({ where: { email } });

    if(!user) throw new NotFoundError("User not found");

    return await prisma.cardMember.create({
        data: {
            cardId,
            userId: user.id
        }
    })
}

export async function unassignMember(cardId: string, userId: string) {
    return await prisma.cardMember.delete({
        where: { cardId_userId : { cardId, userId} }
    });
}