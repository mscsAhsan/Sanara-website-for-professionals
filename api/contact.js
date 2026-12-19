// Vercel serverless version of /api/contact.
// Inserts into Turso when configured; otherwise logs and still accepts
// the message so the form never breaks (local dev stores to messages.jsonl).
import { getClient, ensureTables, jsonBody } from "./_lib/db.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const body = jsonBody(req);
  const name = String(body.name || "").trim().slice(0, 100);
  const email = String(body.email || "").trim().slice(0, 150);
  const topic = String(body.topic || body.service || "").trim().slice(0, 100);
  const message = String(body.message || "").trim().slice(0, 5000);
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill in your name, a valid email and a message." });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }
  const entry = { at: new Date().toISOString(), name, email, topic, message };
  const db = getClient();
  if (db) {
    try {
      await ensureTables(db);
      await db.execute({
        sql: "INSERT INTO contact_messages (name, email, topic, message, created_at, is_read) VALUES (?, ?, ?, ?, ?, 0)",
        args: [name, email, topic, message, entry.at],
      });
    } catch (err) {
      // Never lose the message or 500 on a database problem: log and accept.
      console.error("[contact] Turso save failed, accepting anyway:", err);
      console.log("[contact] new message:", entry);
    }
  } else {
    console.log("[contact] new message:", entry);
  }
  res.status(200).json({ ok: true });
}
