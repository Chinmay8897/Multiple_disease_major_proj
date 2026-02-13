import { z } from "zod";
import {
  insertDiabetesPredictionSchema,
  insertHeartPredictionSchema,
  insertLiverPredictionSchema,
  insertChatMessageSchema,
  type DiseasePredictionResponse,
} from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const diseasePredictionResponseSchema: z.ZodType<DiseasePredictionResponse> =
  z.object({
    disease: z.enum(["Diabetes", "Heart Disease", "Liver Disease"]),
    result: z.enum(["Positive", "Negative"]),
    confidence: z.number().min(0).max(1),
    model: z.enum(["gradient_boosting", "xgboost", "svm"]),
    modelVersion: z.string(),
  });

export const chatResponseSchema = z.object({
  message: z.string(),
});

export const api = {
  predict: {
    diabetes: {
      method: "POST" as const,
      path: "/api/predict/diabetes",
      input: insertDiabetesPredictionSchema,
      responses: {
        200: diseasePredictionResponseSchema,
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
    heart: {
      method: "POST" as const,
      path: "/api/predict/heart",
      input: insertHeartPredictionSchema,
      responses: {
        200: diseasePredictionResponseSchema,
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
    liver: {
      method: "POST" as const,
      path: "/api/predict/liver",
      input: insertLiverPredictionSchema,
      responses: {
        200: diseasePredictionResponseSchema,
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
  },
  chat: {
    sendMessage: {
      method: "POST" as const,
      path: "/api/chat",
      input: z.object({
        message: z.string(),
        history: z.array(z.object({ role: z.string(), content: z.string() })).optional(),
      }),
      responses: {
        200: chatResponseSchema,
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
  },
  consult: {
    analyze: {
      method: "POST" as const,
      path: "/api/consult",
      input: z.object({
        description: z.string().min(1),
      }),
      responses: {
        200: z.object({ response: z.string() }),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
  },
};

export function buildUrl(
  path: string,
  params?: Record<string, string | number>,
): string {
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

export type DiabetesPredictInput = z.infer<typeof api.predict.diabetes.input>;
export type HeartPredictInput = z.infer<typeof api.predict.heart.input>;
export type LiverPredictInput = z.infer<typeof api.predict.liver.input>;
export type DiseasePredictResponse = z.infer<typeof api.predict.diabetes.responses[200]>;
export type ValidationError = z.infer<typeof errorSchemas.validation>;
export type InternalError = z.infer<typeof errorSchemas.internal>;
