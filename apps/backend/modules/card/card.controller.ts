import type { Request, Response } from "express";
import * as cardService from "./card.service";

export async function createCard(req: Request, res: Response) {
    const result = await cardService.createCard(req.body, req.params.listId as string, req.user?.userId as string);
    res.status(201).send(result);
}

export async function getById(req: Request, res: Response) {
    const result = await cardService.getById(req.params.cardId as string);
    res.status(200).json(result);
}

export async function updateCard(req: Request, res: Response) {
    const result = await cardService.updateCard(req.params.cardId as string, req.body);
    res.status(200).json(result);
}

export async function archiveCard(req: Request, res: Response) {
    await cardService.archiveCard(req.params.cardId as string);
    res.status(204).send();
}

export async function moveCard(req: Request, res: Response) {
    const result = await cardService.moveCard(req.params.cardId as string, req.body);
    res.status(200).json(result);
}

export async function deleteCard(req: Request, res: Response) {
    await cardService.deleteCard(req.params.cardId as string, req.user?.userId as string);
    res.status(204).send();
}

export async function assignMember(req: Request, res: Response) {
    const result = await cardService.assignMember(req.params.cardId as string, req.body.email);
    res.status(201).json(result);
}

export async function unassignMember(req: Request, res: Response) {
    await cardService.unassignMember(req.params.cardId as string, req.params.userId as string);
    res.status(204).send();
} 