import { db } from "./db";
import {
  learningPaths,
  insights,
  type InsertLearningPath,
  type LearningPath,
  type InsertInsight,
  type Insight
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Learning Paths
  createLearningPath(path: InsertLearningPath): Promise<LearningPath>;
  getLearningPath(id: number): Promise<LearningPath | undefined>;
  getLearningPaths(): Promise<LearningPath[]>;

  // Insights
  createInsight(insight: InsertInsight): Promise<Insight>;
  getInsight(id: number): Promise<Insight | undefined>;
  getInsights(): Promise<Insight[]>;
}

export class DatabaseStorage implements IStorage {
  async createLearningPath(path: InsertLearningPath): Promise<LearningPath> {
    const [result] = await db.insert(learningPaths).values(path).returning();
    return result;
  }

  async getLearningPath(id: number): Promise<LearningPath | undefined> {
    const [result] = await db.select().from(learningPaths).where(eq(learningPaths.id, id));
    return result;
  }

  async getLearningPaths(): Promise<LearningPath[]> {
    return await db.select().from(learningPaths).orderBy(desc(learningPaths.createdAt));
  }

  async createInsight(insight: InsertInsight): Promise<Insight> {
    const [result] = await db.insert(insights).values(insight).returning();
    return result;
  }

  async getInsight(id: number): Promise<Insight | undefined> {
    const [result] = await db.select().from(insights).where(eq(insights.id, id));
    return result;
  }

  async getInsights(): Promise<Insight[]> {
    return await db.select().from(insights).orderBy(desc(insights.createdAt));
  }
}

export const storage = new DatabaseStorage();
