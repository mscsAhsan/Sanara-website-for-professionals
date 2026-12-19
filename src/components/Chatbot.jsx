import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Send, Sparkles, X } from "lucide-react";
import { BRAND } from "../config";

const SUGGESTIONS = [
  "Book an appointment",
  "Opening hours",
  "Insurance",
  "Online consultations",
  "Prices",
];

const FALLBACK =
  `I am having a little trouble connecting right now. You can book on the Book page, ` +
  `or call our front desk on ${BRAND.phone}, ${BRAND.hours.toLowerCase()}.`;

const nowTime = () =>
  new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" });

export default function Chatbot() {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello, I am Sana, your Sanara care assistant. I can help you book an appointment, check opening hours, prices and insurance, or explain online consultations. What would you like to know?",
      time: nowTime(),
    },
  ]);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = async (raw) => {
    const text = (raw ?? draft).trim();
    if (!text || typing) return;
    const history = [...messages, { role: "user", content: text, time: nowTime() }];
    setMessages(history);
    setDraft("");
    setTyping(true);
    let reply = FALLBACK;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.reply) reply = data.reply;
    } catch {
      reply = FALLBACK;
    }
    setTyping(false);
    setMessages((m) => [...m, { role: "assistant", content: reply, time: nowTime() }]);
  };

  const asked = messages.some((m) => m.role === "user");

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            className="chat-panel"
            aria-label="Sana, Sanara care assistant"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "bottom right" }}
          >
            <header className="chat-head">
              <span className="chat-avatar">
                <Sparkles size={22} />
                <span className="online-dot" />
              </span>
              <div className="chat-who">
                <div className="chat-name">Sana - Care Assistant</div>
                <div className="chat-status">Online - replies instantly</div>
              </div>
              <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label="Close chat">
                <X size={18} />
              </button>
            </header>

            <div className="chat-body" ref={bodyRef}>
              {messages.map((m, i) => (
                <div key={i} className={`bubble ${m.role === "user" ? "user" : "bot"}`}>
                  {m.content}
                  <span className="time">{m.time}</span>
                </div>
              ))}
              {typing && (
                <div className="bubble bot typing" aria-label="Sana is typing">
                  <i /><i /><i />
                </div>
              )}
            </div>

            {!asked && (
              <div className="suggest">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}

            <form
              className="chat-input"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask Sana anything..."
                aria-label="Ask Sana anything"
              />
              <button type="submit" className="send-btn" aria-label="Send message" disabled={typing}>
                <Send size={18} />
              </button>
            </form>
            <p className="chat-note">
              Sana can help with bookings and clinic information. She does not
              diagnose or prescribe - for medical advice, please book a consultation.
            </p>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="fab ai"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close Sana care assistant" : "Open Sana care assistant"}
        aria-expanded={open}
      >
        <span className="fab-label">Ask Sana</span>
        {open ? <X size={26} /> : <Sparkles size={26} />}
      </button>
    </>
  );
}
