import { z } from "zod";

export type BoardParams = {
    boardId: string;
}

export const createBoardSchema = z.object({
    title: z.string(),
    description: z.string(),
    backgroundUrl: z.string().optional(),
})

export const updateBoardSchema = createBoardSchema.partial();

export const addMemberToBoardSchema = z.object({
    email: z.string(),
    role: z.enum([ "OWNER", "ADMIN", "MEMBER", "VIEWER" ]).default("MEMBER")
})

export const boardParamsSchema = z.object({
    boardId: z.uuid()
})

export const deleteMemberSchema = z.object({
    boardId: z.string(),
    userId: z.string()
})

export type createBoardInput = z.infer<typeof createBoardSchema>;