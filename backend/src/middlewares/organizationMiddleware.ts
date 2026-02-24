import { Request, Response, NextFunction } from "express";
import { Container } from "inversify";

export interface TenantContext {
    organizationId: string | null;
    organizationSlug: string | null;
}

export const organizationMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const orgSlug = req.headers["x-organization-slug"] as string;
    const referralCode = req.headers["x-referral-code"] as string;

    // Initial context
    req.tenantContext = {
        organizationId: null,
        organizationSlug: orgSlug || null,
    };

    next();
};

// Extend Express Request type
declare global {
    namespace Express {
        interface Request {
            tenantContext: TenantContext;
        }
    }
}
