import { JsonController, Get, Post, Body, Param, Req, UseBefore, InternalServerError } from "routing-controllers";
import { injectable } from "inversify";
import { OrganizationService } from "../services/OrganizationService";
import { organizationMiddleware } from "../middlewares/organizationMiddleware";
import { Request } from "express";

@injectable()
@JsonController("/organizations")
export class OrganizationController {
    constructor(private organizationService: OrganizationService) { }

    @Get("/:slug")
    async getBySlug(@Param("slug") slug: string) {
        const org = await this.organizationService.getOrganizationBySlug(slug);
        if (!org) {
            return { success: false, message: "Organization not found" };
        }
        return { success: true, data: org };
    }

    @Post("/validate-referral/:code")
    async validateReferral(@Param("code") code: string) {
        const referral = await this.organizationService.validateReferralCode(code);
        if (!referral) {
            return { success: false, message: "Invalid or expired referral code" };
        }
        return { success: true, data: referral };
    }
}
