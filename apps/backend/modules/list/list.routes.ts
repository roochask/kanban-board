import { Router } from "express";
import { validate } from "../../middleware/validate.middleware";
import { createListSchema, listParamsSchema, listReorderSchema, updateListSchema } from "./list.schema";
import { requireBoardMember } from "../../middleware/requireBoardMember.middleware";
import { authMiddleware } from "../../middleware/auth.middleware";
import { asyncHandler } from "../../lib/async-handler";
import { boardParamsSchema } from "../board/board.schema";
import * as listController from "./list.controller";

export const listRoutes = Router();

listRoutes.use(authMiddleware);

// to add list to board
listRoutes.post("/boards/:boardId/lists",
    validate(boardParamsSchema, "params"),
    requireBoardMember,
    validate(createListSchema),
    asyncHandler(listController.createList)
);

// reoreder the list
listRoutes.patch("/lists/:listId/reorder", validate(listReorderSchema), requireBoardMember, asyncHandler(listController.reorderList));

// update the list
listRoutes.patch("/list/:listId", validate(listParamsSchema, "params"), requireBoardMember, validate(updateListSchema), asyncHandler(listController.updateList));

// archive the list
listRoutes.patch("/lists/:listId/archive", validate(listParamsSchema, "params"), requireBoardMember, asyncHandler(listController.archiveList));

// delete the whole list
listRoutes.delete("/list/:listId", validate(listParamsSchema, "params"), requireBoardMember, asyncHandler(listController.deleteList));


