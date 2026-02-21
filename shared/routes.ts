import { z } from "zod";
import { insertLearningPathSchema, learningPaths, insights, insertInsightSchema, generateInsightSchema, generateLearningPathSchema } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  learningPaths: {
    generate: {
      method: "POST" as const,
      path: "/api/learning-paths/generate" as const,
      input: generateLearningPathSchema,
      responses: {
        200: z.custom<typeof learningPaths.$inferSelect>(),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/learning-paths/:id" as const,
      responses: {
        200: z.custom<typeof learningPaths.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    list: {
      method: "GET" as const,
      path: "/api/learning-paths" as const,
      responses: {
        200: z.array(z.custom<typeof learningPaths.$inferSelect>()),
      },
    },
  },
  insights: {
    generate: {
      method: "POST" as const,
      path: "/api/insights/generate" as const,
      input: generateInsightSchema,
      responses: {
        200: z.custom<typeof insights.$inferSelect>(),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/insights/:id" as const,
      responses: {
        200: z.custom<typeof insights.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    list: {
      method: "GET" as const,
      path: "/api/insights" as const,
      responses: {
        200: z.array(z.custom<typeof insights.$inferSelect>()),
      },
    },
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type GenerateInsightRequest = z.infer<typeof api.insights.generate.input>;
export type InsightResponse = z.infer<typeof api.insights.generate.responses[200]>;
export type GenerateLearningPathRequest = z.infer<typeof api.learningPaths.generate.input>;
export type LearningPathResponse = z.infer<typeof api.learningPaths.generate.responses[200]>;
