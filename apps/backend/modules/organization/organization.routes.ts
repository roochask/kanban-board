import { Router } from "express";
import { asyncHandler } from "../../lib/async-handler";
import * as organizationController from "./organization.controller";
import { validate } from "../../middleware/validate.middleware";
import { addOrgMemberSchema, createOrganizationSchema, deleteOrgMemberSchema, orgParamsSchema, updateOrganizationSchema } from "./organization.schema";
import { requireOrgAdmin, requireOrgMember } from "../../middleware/requireOrgMember.middleware";
import { authMiddleware } from "../../middleware/auth.middleware";

export const organizationRouter = Router();
organizationRouter.use(authMiddleware);
console.log("inside organization router");
organizationRouter.post("/organization",validate(createOrganizationSchema) ,asyncHandler(organizationController.createOrganization));
organizationRouter.get("/organizations", asyncHandler(organizationController.getUserOrganizations));
organizationRouter.get("/organizations/:orgId", validate(orgParamsSchema, "params"), requireOrgMember, asyncHandler(organizationController.getOrganizationById));
organizationRouter.patch("/organizations/:orgId", validate(orgParamsSchema, "params"), requireOrgMember, requireOrgAdmin, validate(updateOrganizationSchema) , asyncHandler(organizationController.updateOrganization));
organizationRouter.delete("organizations/:orgId", requireOrgMember, requireOrgAdmin, validate(orgParamsSchema, "params"), asyncHandler(organizationController.deleteOrganization));
organizationRouter.post("/organization/:orgId/member", validate(orgParamsSchema, "params"), requireOrgMember, requireOrgAdmin, validate(addOrgMemberSchema), asyncHandler(organizationController.addMember));
organizationRouter.delete("/organization/:orgId/members/:userId", validate(deleteOrgMemberSchema, "params"), requireOrgMember, requireOrgAdmin, asyncHandler(organizationController.deleteMember));
