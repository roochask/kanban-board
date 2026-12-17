import { z } from "zod";

export const createListSchema = z.object({
    title: z.string().uuid(),
    position: z.number(),
})

export const updateListSchema = z.object({
    title: z.string().min(1).max(15).optional(),
})

export const listReorderSchema = z.object({
    position: z.number(),
})

export const listParamsSchema = z.object({
    listId: z.uuid()
})

export type createListInput = z.infer<typeof createListSchema>;


