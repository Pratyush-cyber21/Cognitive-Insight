import { pgTable, text, serial, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const learningPaths = pgTable("learning_paths", {
  id: serial("id").primaryKey(),
  sourceUrl: text("source_url").notNull(),
  timeframeDays: serial("timeframe_days").notNull(),
  title: text("title").notNull(),
  conceptualMap: jsonb("conceptual_map").notNull(),
  modules: jsonb("modules").notNull(), // Array of modules
  dailyPlan: jsonb("daily_plan").notNull(), // Array of daily tasks
  cognitiveLoadNotes: text("cognitive_load_notes").notNull(),
  reinforcementStrategies: jsonb("reinforcement_strategies").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertLearningPathSchema = createInsertSchema(learningPaths).pick({
  sourceUrl: true,
  timeframeDays: true,
  title: true,
  conceptualMap: true,
  modules: true,
  dailyPlan: true,
  cognitiveLoadNotes: true,
  reinforcementStrategies: true,
});

export type InsertLearningPath = z.infer<typeof insertLearningPathSchema>;
export type LearningPath = typeof learningPaths.$inferSelect;

export const insights = pgTable("insights", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(), // "human_behavior", "cross_domain", "curiosity"
  input: text("input").notNull(),
  result: jsonb("result").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertInsightSchema = createInsertSchema(insights).pick({
  type: true,
  input: true,
  result: true,
});

export type InsertInsight = z.infer<typeof insertInsightSchema>;
export type Insight = typeof insights.$inferSelect;

// Request Schemas for AI Generation
export const generateInsightSchema = z.object({
  type: z.enum(["human_behavior", "cross_domain", "curiosity"]),
  input: z.string().min(1, "Input is required"),
});

export type GenerateInsightRequest = z.infer<typeof generateInsightSchema>;

export const generateLearningPathSchema = z.object({
  sourceUrl: z.string().url("Must be a valid URL"),
  timeframeDays: z.number().min(1, "Timeframe must be at least 1 day").max(365, "Maximum 1 year"),
});

export type GenerateLearningPathRequest = z.infer<typeof generateLearningPathSchema>;
