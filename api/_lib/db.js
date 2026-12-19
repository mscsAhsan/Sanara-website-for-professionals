import { createClient } from "@libsql/client";

// Turso (libSQL) client, created lazily from server-only env vars.
// Returns null when TURSO_DATABASE_URL / TURSO_AUTH_TOKEN are not set,
// so every handler can log-and-accept instead of failing.
let client = null;

export function getClient() {
  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;
  if (!url || !authToken) return null;
  if (!client) {
    client = createClient({ url, authToken });
  }
  return client;
}

export async function ensureTables(db) {
  await db.execute(
    "CREATE TABLE IF NOT EXISTS contact_messages (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL, topic TEXT, message TEXT NOT NULL, created_at TEXT NOT NULL, is_read INTEGER NOT NULL DEFAULT 0)"
  );
  await db.execute(
    "CREATE TABLE IF NOT EXISTS bookings (id INTEGER PRIMARY KEY AUTOINCREMENT, reference TEXT NOT NULL, service TEXT, doctor TEXT, date TEXT, time TEXT, type TEXT, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT, notes TEXT, created_at TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending')"
  );
  await db.execute(
    "CREATE TABLE IF NOT EXISTS chat_queries (id INTEGER PRIMARY KEY AUTOINCREMENT, question TEXT NOT NULL, answer TEXT NOT NULL, created_at TEXT NOT NULL)"
  );
}

// Vercel usually parses JSON bodies for us, but be tolerant of raw strings.
export function jsonBody(req) {
  const body = req.body;
  if (!body) return {};
  if (typeof body === "string") {
    try {
      return JSON.parse(body);
    } catch {
      return {};
    }
  }
  return body;
}
