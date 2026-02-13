import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type {
  DiabetesPredictInput,
  HeartPredictInput,
  LiverPredictInput,
  DiseasePredictResponse,
  ValidationError,
  InternalError,
} from "@shared/routes";
import { apiRequest } from "@/lib/queryClient";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

async function parseError(res: Response): Promise<string> {
  try {
    const json = await res.json();
    if (res.status === 400) {
      const parsed = parseWithLogging(api.predict.diabetes.responses[400], json, "error.validation");
      return (parsed as ValidationError).field
        ? `${(parsed as ValidationError).field}: ${(parsed as ValidationError).message}`
        : (parsed as ValidationError).message;
    }
    if (res.status === 500) {
      const parsed = parseWithLogging(api.predict.diabetes.responses[500], json, "error.internal");
      return (parsed as InternalError).message;
    }
    if (typeof json?.message === "string") return json.message;
  } catch {
    // ignore
  }
  return `${res.status}: ${res.statusText || "Request failed"}`;
}

export function usePredictDiabetes() {
  return useMutation({
    mutationFn: async (input: DiabetesPredictInput): Promise<DiseasePredictResponse> => {
      const validated = parseWithLogging(api.predict.diabetes.input, input, "predict.diabetes.input");
      const res = await apiRequest(api.predict.diabetes.method, api.predict.diabetes.path, validated);
      const json = await res.json();
      return parseWithLogging(api.predict.diabetes.responses[200], json, "predict.diabetes.response");
    },
    onError: async (err) => {
      // keep default error; pages will toast more informative message from Response when possible
      console.error("[PredictDiabetes] error:", err);
    },
  });
}

export function usePredictHeart() {
  return useMutation({
    mutationFn: async (input: HeartPredictInput): Promise<DiseasePredictResponse> => {
      const validated = parseWithLogging(api.predict.heart.input, input, "predict.heart.input");
      const res = await apiRequest(api.predict.heart.method, api.predict.heart.path, validated);
      const json = await res.json();
      return parseWithLogging(api.predict.heart.responses[200], json, "predict.heart.response");
    },
    onError: (err) => console.error("[PredictHeart] error:", err),
  });
}

export function usePredictLiver() {
  return useMutation({
    mutationFn: async (input: LiverPredictInput): Promise<DiseasePredictResponse> => {
      const validated = parseWithLogging(api.predict.liver.input, input, "predict.liver.input");
      const res = await apiRequest(api.predict.liver.method, api.predict.liver.path, validated);
      const json = await res.json();
      return parseWithLogging(api.predict.liver.responses[200], json, "predict.liver.response");
    },
    onError: (err) => console.error("[PredictLiver] error:", err),
  });
}

/**
 * Helper exposed for UI layers that call fetch directly (rare),
 * but also useful for decoding typed errors from mutations when we only have a message string.
 */
export async function getPredictErrorMessageFromResponse(res: Response): Promise<string> {
  return parseError(res);
}
