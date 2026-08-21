import { neon } from "@neondatabase/serverless";

/**
 * Lazily created so local dev / builds without DATABASE_URL set don't crash
 * at import time — the contact route treats a missing DB as "not configured"
 * and falls back to email-only, same as it already does for Resend.
 */
export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  return neon(url);
}
