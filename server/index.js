import "dotenv/config";
import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getReply } from "./llm.js";
import { getClient, ensureTables } from "../api/_lib/db.js";
import { cleanBooking, validateBooking, makeReference } from "../api/booking.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 8787;

app.use(cors());
app.use(express.json({ limit: "20kb" }));

// ---- tiny in-memory rate limiter (per IP) ----
const hits = new Map();
function rateLimit(max, windowMs) {
  return (req, res, next) => {
    const key = req.ip + req.path;
    const now = Date.now();
    const arr = (hits.get(key) || []).filter((t) => now - t < windowMs);
    if (arr.length >= max) return res.status(429).json({ error: "Too many requests, please slow down." });
    arr.push(now);
    hits.set(key, arr);
    next();
  };
}

const appendJsonl = (file, entry) =>
  fs.appendFile(path.join(__dirname, file), JSON.stringify(entry) + "\n", () => {});

app.get("/api/health", (_req, res) =>
  res.json({
    ok: true,
    groq: Boolean(process.env.GROQ_API_KEY),
    cohere: Boolean(process.env.COHERE_API_KEY),
    turso: Boolean(process.env.TURSO_DATABASE_URL && process.env.TURSO_AUTH_TOKEN),
  })
);

app.post("/api/chat", rateLimit(20, 60_000), async (req, res) => {
  const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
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
    res.json({ reply, provider });
  } catch (e) {
    console.error("[chat] error:", e.message);
    res.json({
      reply: "I am having a little trouble right now. You can book on the Book page, or call our front desk on +1 (555) 010-2840, Monday to Saturday, 8 AM - 9 PM.",
      provider: "fallback",
    });
  }
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post("/api/contact", rateLimit(5, 60_000), async (req, res) => {
  const { name, email, topic, service, message } = req.body || {};
  const ok = (v, max) => typeof v === "string" && v.trim().length > 0 && v.length <= max;
  if (!ok(name, 100) || !ok(email, 150) || !EMAIL_RE.test(email) || !ok(message, 5000)) {
    return res.status(400).json({ error: "Please fill in your name, a valid email and a message." });
  }
  const entry = {
    at: new Date().toISOString(),
    name: name.trim(),
    email: email.trim(),
    topic: String(topic || service || "").trim().slice(0, 100),
    message: message.trim(),
  };
  const db = getClient();
  if (db) {
    try {
      await ensureTables(db);
      await db.execute({
        sql: "INSERT INTO contact_messages (name, email, topic, message, created_at, is_read) VALUES (?, ?, ?, ?, ?, 0)",
        args: [entry.name, entry.email, entry.topic, entry.message, entry.at],
      });
    } catch (err) {
      console.error("[contact] Turso save failed, storing locally:", err);
      appendJsonl("messages.jsonl", entry);
    }
  } else {
    console.log("[contact] new message:", entry);
    appendJsonl("messages.jsonl", entry);
  }
  res.json({ ok: true });
});

app.post("/api/booking", rateLimit(10, 60_000), async (req, res) => {
  const booking = cleanBooking(req.body || {});
  const problem = validateBooking(booking);
  if (problem) return res.status(400).json({ error: problem });

  const reference = makeReference();
  const entry = { at: new Date().toISOString(), reference, ...booking };
  const db = getClient();
  if (db) {
    try {
      await ensureTables(db);
      await db.execute({
        sql: "INSERT INTO bookings (reference, service, doctor, date, time, type, name, email, phone, notes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        args: [
          reference, booking.service, booking.doctor, booking.date, booking.time,
          booking.type, booking.name, booking.email, booking.phone, booking.notes, entry.at,
        ],
      });
    } catch (err) {
      console.error("[booking] Turso save failed, storing locally:", err);
      appendJsonl("bookings.jsonl", entry);
    }
  } else {
    console.log("[booking] new booking:", entry);
    appendJsonl("bookings.jsonl", entry);
  }
  res.json({ ok: true, reference });
});

// ---- serve the built site in production ----
const dist = path.join(__dirname, "..", "dist");
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));
}

app.listen(PORT, () =>
  console.log(
    `Sanara API ready on http://localhost:${PORT}  (Groq: ${!!process.env.GROQ_API_KEY}, Cohere: ${!!process.env.COHERE_API_KEY}, Turso: ${!!getClient()})`
  )
);
