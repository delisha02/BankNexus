import { pgTable, uuid, text, varchar, timestamp, jsonb, boolean, integer, numeric, date } from "drizzle-orm/pg-core";

export const organizations = pgTable("organizations", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: text("slug").unique().notNull(),
    brandingConfig: jsonb("branding_config").default({}),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
});

export const referralCodes = pgTable("referral_codes", {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id").references(() => organizations.id).notNull(),
    code: varchar("code", { length: 50 }).unique().notNull(),
    maxUses: integer("max_uses"),
    currentUses: integer("current_uses").default(0),
    expiresAt: timestamp("expires_at"),
    createdAt: timestamp("created_at").defaultNow(),
});

export const users = pgTable("user", {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id").references(() => organizations.id),
    displayName: text("display_name"),
    email: text("email").unique().notNull(),
    phone: varchar("phone", { length: 50 }),
    profilePicture: text("profile_picture"),
    fuid: text("fuid").notNull(),
    providerId: text("provider_id"),
    createdAt: timestamp("created_at").defaultNow(),
});
