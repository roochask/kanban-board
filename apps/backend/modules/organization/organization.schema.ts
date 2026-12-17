import { z } from "zod";

export const createOrganizationSchema = z.object({
    name: z.string(),
    slug: z.string(),
    logoUrl: z.string().optional()
})

export const updateOrganizationSchema = createOrganizationSchema.partial();

export const orgParamsSchema = z.object({
    orgId: z.uuid()
})

export const addOrgMemberSchema = z.object({
    email: z.email(),
    role: z.enum(["OWNER", "ADMIN", "MEMBER" ]).default("MEMBER")
})

export const deleteOrgMemberSchema = z.object({
    orgId: z.uuid(),
    userId: z.uuid()
})

export type createOrganizationInput = z.infer<typeof createOrganizationSchema>;