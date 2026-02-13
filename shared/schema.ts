import { sql } from "drizzle-orm";
import {
  pgTable,
  varchar,
  integer,
  real,
  boolean,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const diabetes_predictions = pgTable("diabetes_predictions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  pregnancies: integer("pregnancies").notNull(),
  glucose: integer("glucose").notNull(),
  bloodPressure: integer("blood_pressure").notNull(),
  skinThickness: integer("skin_thickness").notNull(),
  insulin: integer("insulin").notNull(),
  bmi: real("bmi").notNull(),
  diabetesPedigreeFunction: real("diabetes_pedigree_function").notNull(),
  age: integer("age").notNull(),
  prediction: boolean("prediction").notNull(),
  confidence: real("confidence").notNull(),
  modelVersion: text("model_version").notNull(),
});

export const heart_predictions = pgTable("heart_predictions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  age: integer("age").notNull(),
  sex: integer("sex").notNull(),
  cp: integer("cp").notNull(),
  trestbps: integer("trestbps").notNull(),
  chol: integer("chol").notNull(),
  fbs: integer("fbs").notNull(),
  restecg: integer("restecg").notNull(),
  thalach: integer("thalach").notNull(),
  exang: integer("exang").notNull(),
  oldpeak: real("oldpeak").notNull(),
  slope: integer("slope").notNull(),
  ca: integer("ca").notNull(),
  thal: integer("thal").notNull(),
  prediction: boolean("prediction").notNull(),
  confidence: real("confidence").notNull(),
  modelVersion: text("model_version").notNull(),
});

export const liver_predictions = pgTable("liver_predictions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  age: integer("age").notNull(),
  gender: integer("gender").notNull(),
  totalBilirubin: real("total_bilirubin").notNull(),
  directBilirubin: real("direct_bilirubin").notNull(),
  alkalinePhosphotase: integer("alkaline_phosphotase").notNull(),
  alamineAminotransferase: integer("alamine_aminotransferase").notNull(),
  aspartateAminotransferase: integer("aspartate_aminotransferase").notNull(),
  totalProteins: real("total_proteins").notNull(),
  albumin: real("albumin").notNull(),
  albuminAndGlobulinRatio: real("albumin_and_globulin_ratio").notNull(),
  prediction: boolean("prediction").notNull(),
  confidence: real("confidence").notNull(),
  modelVersion: text("model_version").notNull(),
});

export const chat_messages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  role: text("role").notNull(), // 'user' or 'assistant'
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertDiabetesPredictionSchema = createInsertSchema(
  diabetes_predictions,
).omit({
  id: true,
  prediction: true,
  confidence: true,
  modelVersion: true,
});

export const insertHeartPredictionSchema = createInsertSchema(
  heart_predictions,
).omit({
  id: true,
  prediction: true,
  confidence: true,
  modelVersion: true,
});

export const insertLiverPredictionSchema = createInsertSchema(liver_predictions).omit({
  id: true,
  prediction: true,
  confidence: true,
  modelVersion: true,
});

export const insertChatMessageSchema = createInsertSchema(chat_messages).omit({
  id: true,
  createdAt: true,
});

export type DiabetesPrediction = typeof diabetes_predictions.$inferSelect;
export type HeartPrediction = typeof heart_predictions.$inferSelect;
export type LiverPrediction = typeof liver_predictions.$inferSelect;
export type ChatMessage = typeof chat_messages.$inferSelect;

export type CreateDiabetesPredictionRequest = z.infer<
  typeof insertDiabetesPredictionSchema
>;
export type CreateHeartPredictionRequest = z.infer<typeof insertHeartPredictionSchema>;
export type CreateLiverPredictionRequest = z.infer<typeof insertLiverPredictionSchema>;
export type CreateChatMessageRequest = z.infer<typeof insertChatMessageSchema>;

export type DiabetesPredictionResponse = DiabetesPrediction;
export type HeartPredictionResponse = HeartPrediction;
export type LiverPredictionResponse = LiverPrediction;

export type PredictionResult = "Positive" | "Negative";

export interface DiseasePredictionResponse {
  disease: "Diabetes" | "Heart Disease" | "Liver Disease";
  result: PredictionResult;
  confidence: number;
  model: "gradient_boosting" | "xgboost" | "svm";
  modelVersion: string;
}

/**
 * AUTOMATION & TESTING TODOs:
 * 1. [ ] Implement automated schema validation tests using Vitest
 * 2. [ ] Add integration tests for database constraints (unique username, etc.)
 * 3. [ ] Set up CI/CD pipeline to verify schema migrations
 * 4. [ ] Implement data factory patterns for consistent test data generation
 */
