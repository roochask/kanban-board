import type { Request, Response } from "express";
import * as organizationService from "./organization.service";

export async function createOrganization(req: Request, res: Response) {
    const result = await organizationService.createOrganization(req.body, req.user?.userId as string);
    res.status(201).json(result);
}

export async function getUserOrganizations(req: Request, res: Response) {
    const result = await organizationService.getUserOrganizations(req.user!.userId);
    res.status(200).json(result);
}

export async function getOrganizationById(req: Request, res: Response) {
    console.log("inside organization controller");
    const result = await organizationService.getOrganizationById(req.params.orgId as string);
    res.status(200).json(result);
}

export async function updateOrganization(req: Request, res: Response) {
    const org = await organizationService.updateOrganizationById(req.params.orgId as string, req.body);
    res.status(200).json(org);
}

export async function deleteOrganization(req: Request, res: Response) {
    await organizationService.deleteOrganizationById(req.params.orgId as string, req.user?.userId as string);
    res.status(204).send();
}

export async function addMember(req: Request, res: Response) {
    const result = await organizationService.addOrganizationMember(req.params.orgId as string, req.body.email, req.body.role);
    res.status(201).json(result);
}

export async function deleteMember(req: Request, res: Response) {
    await organizationService.deleteOrganizationMember(req.params.orgId as string, req.params.userId as string);
    res.status(204).send();
}