import z from "zod";

export const createCardSchema = z.object({
    title: z.string(),
    description: z.string(),
    coverUrl: z.string().optional(),
    dueDate: z.coerce.date().optional(),
    position: z.number()
})

export const updateCardSchema = createCardSchema.partial();

export const moveCardSchema = z.object({
    listId: z.string(),
    position: z.number()
})

export const cardParamsSchema = z.object({
    cardId: z.uuid()
})

export const addMemberToCardSchema = z.object({
    email: z.email(),
})

export type createCardInput = z.infer<typeof createCardSchema>;
export type updateCardInput = z.infer<typeof updateCardSchema>;
export type moveCardInput = z.infer<typeof moveCardSchema>;
