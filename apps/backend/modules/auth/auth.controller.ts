import type { Request, Response } from "express";
import * as authService from "./auth.service";

export async function signup(req: Request, res: Response) {
    const result = await authService.signup(req.body);
    res.status(201).json(result);
}

export async function login(req: Request, res: Response) {
    const result = await authService.login(req.body);
    res.status(200).json(result);
}

export async function me(req: Request, res: Response) {
    const user = await authService.getCurrentUser(req.user!.userId);
    res.status(200).json(user);
}