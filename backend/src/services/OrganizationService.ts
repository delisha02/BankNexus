import "reflect-metadata";
import { injectable } from "inversify";
import { db } from "../db/db";
import { organizations, referralCodes } from "../models/schema";
import { eq } from "drizzle-orm";

@injectable()
export class OrganizationService {
    async getOrganizationBySlug(slug: string) {
        const result = await db.select().from(organizations).where(eq(organizations.slug, slug)).limit(1);
        return result[0] || null;
    }

    async validateReferralCode(code: string) {
        const result = await db.select().from(referralCodes).where(eq(referralCodes.code, code)).limit(1);
        const referral = result[0];

        if (!referral) return null;

        if (referral.expiresAt && new Date(referral.expiresAt) < new Date()) {
            return null;
        }

        if (referral.maxUses && referral.currentUses !== null && referral.currentUses >= referral.maxUses) {
            return null;
        }

        return referral;
    }
}
