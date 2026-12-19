// Vercel serverless version of /api/booking.
// Validates the booking, stores it in Turso when configured, and always
// returns a booking reference. A missing or failing database never
// causes a 500: the booking is logged and accepted.
import { getClient, ensureTables, jsonBody } from "./_lib/db.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function makeReference() {
  const part = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `SAN-${part}`;
}

export function cleanBooking(body) {
  const str = (v, max) => String(v || "").trim().slice(0, max);
  return {
    service: str(body.service, 120),
    doctor: str(body.doctor, 120),
    date: str(body.date, 40),
    time: str(body.time, 40),
    type: str(body.type, 60),
    name: str(body.name, 100),
    email: str(body.email, 150),
    phone: str(body.phone, 40),
    notes: str(body.notes, 2000),
  };
}

export function validateBooking(b) {
  if (!b.service || !b.date || !b.time || !b.type) {
    return "Please choose a service, date, time and appointment type.";
  }
  if (!b.name || !b.email || !b.phone) {
    return "Please add your name, email and phone number.";
  }
  if (!EMAIL_RE.test(b.email)) return "Please enter a valid email address.";
  if (b.phone.replace(/\D/g, "").length < 7) return "Please enter a valid phone number.";
  return null;
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const booking = cleanBooking(jsonBody(req));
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
      console.error("[booking] Turso save failed, accepting anyway:", err);
      console.log("[booking] new booking:", entry);
    }
  } else {
    console.log("[booking] new booking:", entry);
  }
  res.status(200).json({ ok: true, reference });
}
