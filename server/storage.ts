import { db, isDatabaseAvailable } from "./db";
import {
  diabetes_predictions,
  heart_predictions,
  liver_predictions,
  chat_messages,
  type CreateDiabetesPredictionRequest,
  type CreateHeartPredictionRequest,
  type CreateLiverPredictionRequest,
  type DiabetesPredictionResponse,
  type HeartPredictionResponse,
  type LiverPredictionResponse,
  type ChatMessage,
  type CreateChatMessageRequest,
} from "@shared/schema";

export interface IStorage {
  createDiabetesPrediction(
    input: CreateDiabetesPredictionRequest,
    output: {
      prediction: boolean;
      confidence: number;
      modelVersion: string;
    },
  ): Promise<DiabetesPredictionResponse>;

  createHeartPrediction(
    input: CreateHeartPredictionRequest,
    output: {
      prediction: boolean;
      confidence: number;
      modelVersion: string;
    },
  ): Promise<HeartPredictionResponse>;

  createLiverPrediction(
    input: CreateLiverPredictionRequest,
    output: {
      prediction: boolean;
      confidence: number;
      modelVersion: string;
    },
  ): Promise<LiverPredictionResponse>;

  getChatHistory(): Promise<ChatMessage[]>;
  addChatMessage(message: CreateChatMessageRequest): Promise<ChatMessage>;
}

export class DatabaseStorage implements IStorage {
  async getChatHistory(): Promise<ChatMessage[]> {
    return await db.select().from(chat_messages).orderBy(chat_messages.createdAt);
  }

  async addChatMessage(message: CreateChatMessageRequest): Promise<ChatMessage> {
    const [created] = await db.insert(chat_messages).values(message).returning();
    return created;
  }

  async createDiabetesPrediction(
    input: CreateDiabetesPredictionRequest,
    output: { prediction: boolean; confidence: number; modelVersion: string },
  ): Promise<DiabetesPredictionResponse> {
    const [created] = await db
      .insert(diabetes_predictions)
      .values({
        ...input,
        prediction: output.prediction,
        confidence: output.confidence,
        modelVersion: output.modelVersion,
      })
      .returning();

    return created;
  }

  async createHeartPrediction(
    input: CreateHeartPredictionRequest,
    output: { prediction: boolean; confidence: number; modelVersion: string },
  ): Promise<HeartPredictionResponse> {
    const [created] = await db
      .insert(heart_predictions)
      .values({
        ...input,
        prediction: output.prediction,
        confidence: output.confidence,
        modelVersion: output.modelVersion,
      })
      .returning();

    return created;
  }

  async createLiverPrediction(
    input: CreateLiverPredictionRequest,
    output: { prediction: boolean; confidence: number; modelVersion: string },
  ): Promise<LiverPredictionResponse> {
    const [created] = await db
      .insert(liver_predictions)
      .values({
        ...input,
        prediction: output.prediction,
        confidence: output.confidence,
        modelVersion: output.modelVersion,
      })
      .returning();

    return created;
  }
}

class InMemoryStorage implements IStorage {
  private chatHistory: ChatMessage[] = [];

  async getChatHistory(): Promise<ChatMessage[]> {
    return this.chatHistory;
  }

  async addChatMessage(message: CreateChatMessageRequest): Promise<ChatMessage> {
    const created: ChatMessage = {
      id: crypto.randomUUID(),
      role: message.role,
      content: message.content,
      createdAt: new Date(),
    };
    this.chatHistory.push(created);
    return created;
  }

  async createDiabetesPrediction(
    input: CreateDiabetesPredictionRequest,
    output: { prediction: boolean; confidence: number; modelVersion: string },
  ): Promise<DiabetesPredictionResponse> {
    return {
      id: crypto.randomUUID(),
      ...input,
      prediction: output.prediction,
      confidence: output.confidence,
      modelVersion: output.modelVersion,
    };
  }

  async createHeartPrediction(
    input: CreateHeartPredictionRequest,
    output: { prediction: boolean; confidence: number; modelVersion: string },
  ): Promise<HeartPredictionResponse> {
    return {
      id: crypto.randomUUID(),
      ...input,
      prediction: output.prediction,
      confidence: output.confidence,
      modelVersion: output.modelVersion,
    };
  }

  async createLiverPrediction(
    input: CreateLiverPredictionRequest,
    output: { prediction: boolean; confidence: number; modelVersion: string },
  ): Promise<LiverPredictionResponse> {
    return {
      id: crypto.randomUUID(),
      ...input,
      prediction: output.prediction,
      confidence: output.confidence,
      modelVersion: output.modelVersion,
    };
  }
}

/**
 * AUTOMATION & TESTING TODOs:
 * 1. [ ] Implement automated integration tests for each prediction type
 * 2. [ ] Add load testing for the chat history retrieval
 * 3. [ ] Set up automated database cleanup for test runs
 */
export const storage = isDatabaseAvailable
  ? new DatabaseStorage()
  : new InMemoryStorage();
