import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { validate } from "../../middleware/validate.middleware";
import { addMemberToBoardSchema, boardParamsSchema, createBoardSchema, deleteMemberSchema, updateBoardSchema } from "./board.schema";
import { asyncHandler } from "../../lib/async-handler";
import * as boardController from "./board.controller";
import { requireOrgAdmin, requireOrgMember } from "../../middleware/requireOrgMember.middleware";
import { orgParamsSchema } from "../organization/organization.schema";
import { requireBoardAdmin, requireBoardMember } from "../../middleware/requireBoardMember.middleware";

export const boardRouter = Router();

boardRouter.use(authMiddleware);

// create board
boardRouter.post("/organizations/:orgId/boards", 
    validate(orgParamsSchema, "params"), 
    requireOrgMember,
    requireOrgAdmin, 
    validate(createBoardSchema), 
    asyncHandler(boardController.createBoard)
);

// get all boards from organization
boardRouter.get("/organizations/:orgId/boards", 
    validate(orgParamsSchema, "params"),
    requireOrgMember,
    asyncHandler(boardController.getAllBoards)
);

// Get board by Id with all content
boardRouter.get("/boards/:boardId", 
    validate(boardParamsSchema, "params"),
    requireBoardMember,
    asyncHandler(boardController.getBoardById)
);

// update board
boardRouter.patch("/boards/:boardId",
    validate(boardParamsSchema, "params"),
    requireBoardMember,
    requireBoardAdmin,
    validate(updateBoardSchema),
    asyncHandler(boardController.updateBoard)
);

// archive board
boardRouter.patch("/boards/:boardId/archive", 
    validate(boardParamsSchema, "params"),
    requireBoardMember,
    requireBoardAdmin,
    asyncHandler(boardController.archiveBoard)
);

// delete the board
boardRouter.delete("/boards/:boardId",
    validate(boardParamsSchema, "params"),
    requireBoardMember,
    requireBoardAdmin,
    asyncHandler(boardController.deleteBoard)
);

// add member to the board
boardRouter.post("/boards/:boardId/addMember",
    validate(boardParamsSchema, "params"),
    requireBoardMember,
    requireBoardAdmin,
    validate(addMemberToBoardSchema),
    asyncHandler(boardController.addMemberToBoard)
);

// get all members from the board
boardRouter.get("/boards/:boardId/membrs",
    validate(boardParamsSchema, "params"),
    requireBoardMember,
    asyncHandler(boardController.getMembers)
);

// delete member from the board
boardRouter.delete("/boards/:boardId/member/:userId",
    validate(boardParamsSchema, "params"),
    requireBoardMember,
    requireBoardAdmin,
    validate(deleteMemberSchema),
    asyncHandler(boardController.deleteMemberFromBoard)
);