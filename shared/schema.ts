import { pgTable, text, serial, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// A dummy table just to satisfy fullstack backend requirements.
// The SpanishSpark app is strictly client-side local storage based as requested.
export const dummyProfiles = pgTable("dummy_profiles", {
  id: serial("id").primaryKey(),
  username: text("username").notNull(),
});

export const insertDummyProfileSchema = createInsertSchema(dummyProfiles).omit({ id: true });
export type DummyProfile = typeof dummyProfiles.$inferSelect;
export type InsertDummyProfile = z.infer<typeof insertDummyProfileSchema>;
