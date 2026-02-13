import type { Express } from "express";
import type { Server } from "http";
import { api } from "@shared/routes";
import { storage } from "./storage";
import { z } from "zod";
import { spawn } from "child_process";
import path from "path";

// Initialize Gemini (using @google/genai v1.x SDK)
import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GOOGLE_API_KEY || "AIzaSyA_sUrsgrdi7kmQiyTzvO2As5380hk0bCE";
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

const CHAT_SYSTEM_INSTRUCTION = `You are a friendly, warm medical buddy chatting casually with someone about their health. Rules:
- Talk like a knowledgeable friend, not a textbook. Use short sentences, simple everyday words, and a caring tone.
- Keep replies brief (2-4 short paragraphs max). No bullet-point walls unless the user asks for a list.
- It's okay to use phrases like "honestly", "that makes sense", "I'd suggest", "don't worry too much" etc.
- If they ask something non-medical, gently steer back: "Haha I'm only good with health stuff — try me with a symptom or health question!"
- Always slip in a gentle reminder like "but definitely check with your doctor to be safe" naturally, not as a formal disclaimer block.
- Never start your reply with "I am an AI" or a disclaimer. Just jump into the helpful, friendly answer.`;

const CONSULT_SYSTEM_INSTRUCTION = `You are a caring, knowledgeable health advisor having a one-on-one conversation with someone worried about their health. Write your response as if you're a doctor friend explaining things over coffee — warm, clear, and reassuring.

Structure your reply with these short sections (use **bold** headers). Keep each section to 2-3 sentences max:

**What it might be** — Mention 2-3 likely conditions in plain language. Briefly say why each one fits.

**What I'd do right now** — Simple, actionable first steps they can take today.

**Tests that could help** — Name a couple of relevant tests and explain what they check, in one line each.

**Things you can try at home** — Quick lifestyle or self-care tips.

**Head to a doctor ASAP if…** — Mention 2-3 red-flag symptoms that need urgent attention.

Tone rules:
- Sound like a real person, not a medical encyclopedia. Use "you" and "your" a lot.
- Keep the whole response short — someone should be able to read it in under a minute.
- End naturally with something like "But please see a doctor to be sure — I'm just giving you a starting point here."
- Never start with "I am an AI" or a formal disclaimer paragraph.`;

type PredictOutcome = {
  prediction: boolean;
  confidence: number;
  model: "gradient_boosting" | "xgboost" | "svm";
  modelVersion: string;
};

function clamp01(v: number) {
  if (Number.isNaN(v)) return 0;
  return Math.max(0, Math.min(1, v));
}

async function callPythonPredictor(
  disease: "diabetes" | "heart" | "liver",
  input: unknown,
): Promise<PredictOutcome> {
  const scriptPath = path.resolve(
    import.meta.dirname,
    "..",
    "python",
    "predictor.py",
  );

  return await new Promise((resolve, reject) => {
    const child = spawn("python3", [scriptPath, disease], {
      stdio: ["pipe", "pipe", "pipe"],
      env: process.env,
    });

    let stdout = "";
    let stderr = "";

    child.stdout.on("data", (d) => {
      stdout += d.toString();
    });
    child.stderr.on("data", (d) => {
      stderr += d.toString();
    });

    child.on("error", (err) => {
      reject(err);
    });

    child.on("close", (code) => {
      if (code !== 0) {
        return reject(
          new Error(
            `Predictor failed (exit ${code}). ${stderr || stdout || ""}`.trim(),
          ),
        );
      }
      try {
        const parsed = JSON.parse(stdout);
        const schema = z.object({
          prediction: z.boolean(),
          confidence: z.number(),
          model: z.enum(["gradient_boosting", "xgboost", "svm"]),
          modelVersion: z.string(),
        });
        const out = schema.parse(parsed);
        resolve({
          prediction: out.prediction,
          confidence: clamp01(out.confidence),
          model: out.model,
          modelVersion: out.modelVersion,
        });
      } catch (e) {
        reject(
          new Error(
            `Invalid predictor output. ${stderr}\n---\n${stdout}`.trim(),
          ),
        );
      }
    });

    child.stdin.write(JSON.stringify(input));
    child.stdin.end();
  });
}

export async function registerRoutes(
  httpServer: Server,
  app: Express,
): Promise<Server> {
  app.post(api.predict.diabetes.path, async (req, res) => {
    try {
      const input = api.predict.diabetes.input
        .extend({
          pregnancies: z.coerce.number().int(),
          glucose: z.coerce.number().int(),
          bloodPressure: z.coerce.number().int(),
          skinThickness: z.coerce.number().int(),
          insulin: z.coerce.number().int(),
          bmi: z.coerce.number(),
          diabetesPedigreeFunction: z.coerce.number(),
          age: z.coerce.number().int(),
        })
        .parse(req.body);

      const outcome = await callPythonPredictor("diabetes", input);

      await storage.createDiabetesPrediction(input, {
        prediction: outcome.prediction,
        confidence: outcome.confidence,
        modelVersion: outcome.modelVersion,
      });

      return res.json({
        disease: "Diabetes",
        result: outcome.prediction ? "Positive" : "Negative",
        confidence: outcome.confidence,
        model: outcome.model,
        modelVersion: outcome.modelVersion,
      });
    } catch (err) {
      // TESTING NOTE: Ensure error handling is tested with both Zod and runtime errors
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0]?.message ?? "Invalid input",
          field: err.errors[0]?.path?.join(".") || undefined,
        });
      }
      throw err;
    }
  });

  /**
   * FUTURE SCALABILITY TODOs:
   * 1. [ ] Implement request rate limiting for API endpoints
   * 2. [ ] Add request logging and monitoring (e.g., Sentry)
   * 3. [ ] Move Python process spawning to a worker pool or microservice
   */
  app.post(api.predict.heart.path, async (req, res) => {
    try {
      const input = api.predict.heart.input
        .extend({
          age: z.coerce.number().int(),
          sex: z.coerce.number().int(),
          cp: z.coerce.number().int(),
          trestbps: z.coerce.number().int(),
          chol: z.coerce.number().int(),
          fbs: z.coerce.number().int(),
          restecg: z.coerce.number().int(),
          thalach: z.coerce.number().int(),
          exang: z.coerce.number().int(),
          oldpeak: z.coerce.number(),
          slope: z.coerce.number().int(),
          ca: z.coerce.number().int(),
          thal: z.coerce.number().int(),
        })
        .parse(req.body);

      const outcome = await callPythonPredictor("heart", input);

      await storage.createHeartPrediction(input, {
        prediction: outcome.prediction,
        confidence: outcome.confidence,
        modelVersion: outcome.modelVersion,
      });

      return res.json({
        disease: "Heart Disease",
        result: outcome.prediction ? "Positive" : "Negative",
        confidence: outcome.confidence,
        model: outcome.model,
        modelVersion: outcome.modelVersion,
      });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0]?.message ?? "Invalid input",
          field: err.errors[0]?.path?.join(".") || undefined,
        });
      }
      throw err;
    }
  });

  app.post(api.predict.liver.path, async (req, res) => {
    try {
      const input = api.predict.liver.input
        .extend({
          age: z.coerce.number().int(),
          gender: z.coerce.number().int(),
          totalBilirubin: z.coerce.number(),
          directBilirubin: z.coerce.number(),
          alkalinePhosphotase: z.coerce.number().int(),
          alamineAminotransferase: z.coerce.number().int(),
          aspartateAminotransferase: z.coerce.number().int(),
          totalProteins: z.coerce.number(),
          albumin: z.coerce.number(),
          albuminAndGlobulinRatio: z.coerce.number(),
        })
        .parse(req.body);

      const outcome = await callPythonPredictor("liver", input);

      await storage.createLiverPrediction(input, {
        prediction: outcome.prediction,
        confidence: outcome.confidence,
        modelVersion: outcome.modelVersion,
      });

      return res.json({
        disease: "Liver Disease",
        result: outcome.prediction ? "Positive" : "Negative",
        confidence: outcome.confidence,
        model: outcome.model,
        modelVersion: outcome.modelVersion,
      });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0]?.message ?? "Invalid input",
          field: err.errors[0]?.path?.join(".") || undefined,
        });
      }
      throw err;
    }
  });

  app.post(api.chat.sendMessage.path, async (req, res) => {
    try {
      const { message, history } = api.chat.sendMessage.input.parse(req.body);

      // Build contents array with history for multi-turn chat
      const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [];
      if (history && history.length > 0) {
        for (const msg of history) {
          contents.push({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.content }],
          });
        }
      }
      contents.push({ role: "user", parts: [{ text: message }] });

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents,
        config: {
          systemInstruction: CHAT_SYSTEM_INSTRUCTION,
        },
      });

      const text = response.text ?? "I'm sorry, I couldn't generate a response. Please try again.";

      await storage.addChatMessage({ role: "user", content: message });
      await storage.addChatMessage({ role: "assistant", content: text });

      return res.json({ message: text });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0]?.message ?? "Invalid input",
        });
      }
      console.error("Chat error:", err);
      const errMsg = String(err);
      const isQuotaError = errMsg.includes("429") || errMsg.includes("quota") || errMsg.includes("rate");
      return res.status(isQuotaError ? 429 : 500).json({
        message: isQuotaError
          ? "AI service is temporarily at capacity. Please wait a moment and try again."
          : "Failed to generate AI response. Please try again.",
      });
    }
  });

  app.post("/api/consult", async (req, res) => {
    try {
      const { description } = z
        .object({
          description: z
            .string()
            .min(1, "Please describe your symptoms or condition"),
        })
        .parse(req.body);

      const result = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Patient description: "${description}"\n\nProvide structured medical guidance based on the above description.`,
        config: {
          systemInstruction: CONSULT_SYSTEM_INSTRUCTION,
        },
      });
      const text = result.text ?? "Unable to generate guidance. Please try again.";

      return res.json({ response: text });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0]?.message ?? "Please provide a description",
        });
      }
      console.error("Consult error:", err);
      const errMsg = String(err);
      const isQuotaError = errMsg.includes("429") || errMsg.includes("quota") || errMsg.includes("rate");
      return res.status(isQuotaError ? 429 : 500).json({
        message: isQuotaError
          ? "AI service is temporarily at capacity. Please wait a moment and try again."
          : "Failed to generate consultation response. Please try again.",
      });
    }
  });

  return httpServer;
}
