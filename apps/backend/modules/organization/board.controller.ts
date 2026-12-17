import type { Request, Response } from "express";
import * as boardService from "./board.service";

export async function createBoard(req: Request, res: Response) {
    const result = await boardService.createBoard(req.body, req.params.orgId as string, req.user!.userId);
    res.status(201).json(result);
}

export async function getAllBoards(req: Request, res: Response) {
    const result = await boardService.getAllBoards(req.params.orgId as string);
    res.status(200).json(result);
}

export async function getBoardById(req: Request, res: Response) {
    const result = await boardService.getBoardById(req.params.boardId as string);
    res.status(200).json(result);
}

export async function updateBoard(req: Request, res: Response) {
    const result = await boardService.updateBoard(req.params.boardId as string, req.body);
    res.status(200).json(result);
}

export async function archiveBoard(req: Request, res: Response) {
    const board = await boardService.archiveBoard(req.params.boardId as string);
    res.status(200).json(board);
}

export async function deleteBoard(req: Request, res: Response) {
    await boardService.deleteBoard(req.params.boardId as string, req.user?.userId as string);
    res.status(204).send();
}

export async function addMemberToBoard(req: Request, res: Response) {
    const result = await boardService.addMember(req.params.boardId as string, req.body.email, req.body.role);
    res.status(201).json(result);
}

export async function getMembers(req: Request, res: Response) {
    const result = await boardService.getMembersFromBoard(req.params.boardId as string);
    res.status(200).json(result);
}

export async function deleteMemberFromBoard(req: Request, res: Response) {
    await boardService.deleteMember(req.params.boardId as string, req.params.userId as string);
    res.status(204).send();
}