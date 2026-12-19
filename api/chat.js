// Vercel serverless version of /api/chat (same logic as server/index.js).
// Logs each answered question to Turso when configured; logging never
// breaks the chat response, and a missing database never causes a 500.
import { getReply } from "../server/llm.js";
import { getClient, ensureTables, jsonBody } from "./_lib/db.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const body = jsonBody(req);
  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (!messages.length) {
    return res.status(400).json({ error: "Please send at least one message." });
  }
  try {
    const { reply, provider } = await getReply(messages);
    const lastUser = [...messages].reverse().find((m) => m && m.role === "user" && typeof m.content === "string");
    if (lastUser) {
      try {
        const db = getClient();
        if (db) {
          await ensureTables(db);
          await db.execute({
            sql: "INSERT INTO chat_queries (question, answer, created_at) VALUES (?, ?, ?)",
            args: [lastUser.content.slice(0, 2000), reply, new Date().toISOString()],
          });
        }
      } catch (err) {
        console.error("[chat] log failed:", err);
      }
    }
    res.status(200).json({ reply, provider });
  } catch (e) {
    console.error("[chat] error:", e.message);
    res.status(200).json({
      reply: "I am having a little trouble right now. You can book on the Book page, or call our front desk on +1 (555) 010-2840, Monday to Saturday, 8 AM - 9 PM.",
      provider: "fallback",
    });
  }
}
