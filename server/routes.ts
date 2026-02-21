import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { openai } from "./replit_integrations/image/client"; // Reusing the openai instance from image/client as it's correctly configured with AI Integrations env vars

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Create a learning path
  app.post(api.learningPaths.generate.path, async (req, res) => {
    try {
      const { sourceUrl, timeframeDays } = api.learningPaths.generate.input.parse(req.body);

      // 1. Generate learning path via OpenAI
      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [
          {
            role: "system",
            content: `You are an adaptive learning path generator for a Cognitive Insight Engine.
Generate a highly structured learning journey for the provided resource and timeframe.
Format your response as a valid JSON object matching this schema:
{
  "title": "String - compelling title for the path",
  "conceptualMap": "Object - high-level conceptual map of the material",
  "modules": ["Array of strings - major themes or modules"],
  "dailyPlan": ["Array of objects - { day: number, focus: string, activities: string[] }"],
  "cognitiveLoadNotes": "String - considerations for cognitive load",
  "reinforcementStrategies": ["Array of strings - reflection/reinforcement strategies"]
}`
          },
          {
            role: "user",
            content: `Resource: ${sourceUrl}\nTarget timeframe: ${timeframeDays} days`
          }
        ],
        response_format: { type: "json_object" }
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error("Failed to generate learning path");
      }

      const generatedData = JSON.parse(content);

      // 2. Save to database
      const learningPath = await storage.createLearningPath({
        sourceUrl,
        timeframeDays,
        title: generatedData.title,
        conceptualMap: generatedData.conceptualMap,
        modules: generatedData.modules,
        dailyPlan: generatedData.dailyPlan,
        cognitiveLoadNotes: generatedData.cognitiveLoadNotes,
        reinforcementStrategies: generatedData.reinforcementStrategies,
      });

      res.status(200).json(learningPath);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: error.errors[0].message,
          field: error.errors[0].path.join('.'),
        });
      }
      console.error("Error generating learning path:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get single learning path
  app.get(api.learningPaths.get.path, async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });

    const path = await storage.getLearningPath(id);
    if (!path) return res.status(404).json({ message: "Learning path not found" });

    res.json(path);
  });

  // List learning paths
  app.get(api.learningPaths.list.path, async (req, res) => {
    const paths = await storage.getLearningPaths();
    res.json(paths);
  });

  // Generate Insight
  app.post(api.insights.generate.path, async (req, res) => {
    try {
      const { type, input } = api.insights.generate.input.parse(req.body);

      let systemPrompt = "";
      if (type === "human_behavior") {
        systemPrompt = `You are a Cognitive Insight Engine operating in Mode A – Human Behavior & Brain Dynamics.
Explain underlying cognitive and neurobiological mechanisms. Identify relevant neurochemicals (dopamine, serotonin, cortisol, etc.). Discuss evolutionary or developmental influences where appropriate. Connect subjective experience with functional brain processes.
Format as JSON: { "mechanism": "string", "neurochemicals": ["string"], "evolutionaryContext": "string", "subjectiveExperience": "string" }`;
      } else if (type === "cross_domain") {
        systemPrompt = `You are a Cognitive Insight Engine operating in Mode B – Cross-Domain Insight & Analogy.
Provide structured cross-domain mappings between humans, animals, nature, systems, space/physics. Explicitly state similarities and limits of analogies. Focus on transferable principles and patterns.
Format as JSON: { "primaryDomain": "string", "analogousDomain": "string", "mapping": "object/string", "limitations": "string", "transferablePrinciples": ["string"] }`;
      } else {
        systemPrompt = `You are a Cognitive Insight Engine operating in Mode E – Curiosity & Unknown Expansion.
Offer surprising cross-disciplinary insights. Present novel but logically grounded conceptual connections. Stimulate intellectual curiosity.
Format as JSON: { "insight": "string", "novelConnections": ["string"], "curiosityPrompts": ["string"] }`;
      }

      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: input }
        ],
        response_format: { type: "json_object" }
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error("Failed to generate insight");
      }

      const insight = await storage.createInsight({
        type,
        input,
        result: JSON.parse(content)
      });

      res.status(200).json(insight);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: error.errors[0].message,
          field: error.errors[0].path.join('.'),
        });
      }
      console.error("Error generating insight:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get single insight
  app.get(api.insights.get.path, async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });

    const insight = await storage.getInsight(id);
    if (!insight) return res.status(404).json({ message: "Insight not found" });

    res.json(insight);
  });

  // List insights
  app.get(api.insights.list.path, async (req, res) => {
    const insightsList = await storage.getInsights();
    res.json(insightsList);
  });

  return httpServer;
}
