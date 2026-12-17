import type { BoardRole, OrgRole } from "../../../packages/db/generated/prisma/enums";

export {};

declare global {
    namespace Express {
        export interface Request {
            user?: { userId: string; email: string };
            orgRole?: OrgRole;
            boardRole: BoardRole;
        }
    }
}