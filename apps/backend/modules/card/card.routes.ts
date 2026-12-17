import { Router } from "express";
import { validate } from "../../middleware/validate.middleware";
import { listParamsSchema } from "../list/list.schema";
import { cardParamsSchema, createCardSchema, moveCardSchema, updateCardSchema } from "./card.schema";
import { asyncHandler } from "../../lib/async-handler";
import * as cardController from "./card.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

export const cardRouter = Router();

cardRouter.use(authMiddleware);

// create card
cardRouter.post("/lists/:listId/card", 
    validate(listParamsSchema, "params"), 
    validate(createCardSchema), 
    asyncHandler(cardController.createCard));

// get specific card details
cardRouter.get("/cards/:cardId", validate(cardParamsSchema, "params"), asyncHandler(cardController.getById));

// update card
cardRouter.patch("/cards/:cardId", validate(cardParamsSchema, "params"), validate(updateCardSchema), asyncHandler(cardController.updateCard));

// move card
cardRouter.patch("/cards/:cardId", validate(cardParamsSchema, "params"), validate(moveCardSchema), asyncHandler(cardController.moveCard));

// archive card
cardRouter.patch("/cards/:cardId/archive", validate(cardParamsSchema, "params"), asyncHandler(cardController.archiveCard));

// delete card
cardRouter.delete("/cards/:cardId", validate(cardParamsSchema, "params"), asyncHandler(cardController.deleteCard));

// assign member to the card
cardRouter.post("/cards/:cardId/members", validate(cardParamsSchema, "params"), asyncHandler(cardController.assignMember));

// unassign member from the card
cardRouter.delete("/cards/:cardId/member/:userId", validate(cardParamsSchema, "params"), asyncHandler(cardController.unassignMember));