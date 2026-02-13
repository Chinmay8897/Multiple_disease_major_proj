import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

export const isDatabaseAvailable = !!process.env.DATABASE_URL;

if (!isDatabaseAvailable) {
  console.warn(
    "⚠️  DATABASE_URL not set. Running without database - predictions will not be persisted.",
  );
}

export const pool = isDatabaseAvailable
  ? new Pool({ connectionString: process.env.DATABASE_URL })
  : null;

export const db = isDatabaseAvailable && pool
  ? drizzle(pool, { schema })
  : null as any;
