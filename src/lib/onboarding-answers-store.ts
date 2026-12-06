import { Pool } from "pg";

import type { OnboardingAnswers } from "@/lib/onboarding-questions";

export type OnboardingAnswerRecord = {
  userId: string;
  answers: OnboardingAnswers;
  updatedAt: string;
};

const memoryAnswers = new Map<string, OnboardingAnswerRecord>();
let pool: Pool | null | undefined;
let tableReady = false;

function getPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  if (pool === undefined) {
    pool = new Pool({
      connectionString,
      ssl: connectionString.includes("localhost") ? undefined : { rejectUnauthorized: false },
    });
  }
  return pool;
}

async function ensureTable(client: Pool) {
  if (tableReady) return;
  await client.query(`
    CREATE TABLE IF NOT EXISTS onboarding_answers (
      user_id TEXT PRIMARY KEY,
      answers JSONB NOT NULL DEFAULT '{}'::jsonb,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  tableReady = true;
}

function mapRow(row: Record<string, unknown>): OnboardingAnswerRecord {
  const raw = row.answers;
  const answers = (typeof raw === "string" ? JSON.parse(raw) : raw) as OnboardingAnswers;
  return {
    userId: String(row.user_id),
    answers: answers ?? {},
    updatedAt: new Date(String(row.updated_at)).toISOString(),
  };
}

export async function getOnboardingAnswers(userId: string): Promise<OnboardingAnswerRecord | null> {
  const client = getPool();
  if (!client) return memoryAnswers.get(userId) ?? null;
  try {
    await ensureTable(client);
    const result = await client.query("SELECT * FROM onboarding_answers WHERE user_id = $1", [userId]);
    return result.rows[0] ? mapRow(result.rows[0]) : null;
  } catch (error) {
    console.error("Failed to load onboarding answers", error);
    return null;
  }
}

export async function saveOnboardingAnswers(userId: string, answers: OnboardingAnswers) {
  const record: OnboardingAnswerRecord = { userId, answers, updatedAt: new Date().toISOString() };
  const client = getPool();
  if (!client) {
    memoryAnswers.set(userId, record);
    return record;
  }
  await ensureTable(client);
  await client.query(
    `
    INSERT INTO onboarding_answers (user_id, answers, updated_at)
    VALUES ($1, $2::jsonb, NOW())
    ON CONFLICT (user_id) DO UPDATE SET answers = EXCLUDED.answers, updated_at = NOW()
    `,
    [userId, JSON.stringify(answers)],
  );
  return record;
}

export async function listOnboardingAnswers(): Promise<OnboardingAnswerRecord[]> {
  const client = getPool();
  if (!client) return [...memoryAnswers.values()];
  try {
    await ensureTable(client);
    const result = await client.query("SELECT * FROM onboarding_answers ORDER BY updated_at DESC LIMIT 1000");
    return result.rows.map(mapRow);
  } catch (error) {
    console.error("Failed to list onboarding answers", error);
    return [];
  }
}
