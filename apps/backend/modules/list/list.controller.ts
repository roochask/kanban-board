import type { Request, Response } from "express";
import * as listService from "./list.service";

export async function createList(req: Request, res: Response) {
    const list = await listService.createList(req.body, req.params.boardId as string, req.user?.userId as string);
}

export async function updateList(req: Request, res: Response) {
    const result = await listService.updateList(req.body, req.params.boardId as string);
    res.status(200).json(result);
}

export async function reorderList(req: Request, res: Response) {
    const result = await listService.reorderList(req.params.listId as string, req.body.position);
    res.status(200).json(result);
}

export async function archiveList(req: Request, res: Response) {
    const list = await listService.archiveList(req.params.listId as string);
    res.status(200).send(list);
}

export async function deleteList(req: Request, res: Response) {
    await listService.deleteList(req.params.listId as string);
    res.status(204).send();
}
