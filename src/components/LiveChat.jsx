import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Headset, MessageCircle, Paperclip, Send, X } from "lucide-react";
import { BRAND } from "../config";

const QUICK_REPLIES = [
  "I need to reschedule",
  "Do you accept my insurance?",
  "Where do I park?",
];

const STAFF_REPLIES = [
  "Thanks for your message. I can help with that right away - could you share your booking reference or the name on the appointment?",
  "Of course. I have noted that for you, and our team will confirm by email within the hour during opening times.",
  "Happy to help. If it is easier, you can also call us on " + BRAND.phone + " and we will sort it out together.",
];

const nowTime = () =>
  new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" });

export default function LiveChat() {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(2);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [replyIndex, setReplyIndex] = useState(0);
  const [messages, setMessages] = useState([
    {
      from: "staff",
      text: "Hello and welcome to Sanara. This is the front desk - how can we help you today?",
      time: "9:02 AM",
    },
    {
      from: "staff",
      text: "We hold same-day family medicine slots every morning, in person or by video.",
      time: "9:02 AM",
    },
  ]);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const fileRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) {
      setUnread(0);
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const staffReply = () => {
    setTyping(true);
    timerRef.current = setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        { from: "staff", text: STAFF_REPLIES[replyIndex % STAFF_REPLIES.length], time: nowTime() },
      ]);
      setReplyIndex((i) => i + 1);
    }, 1500);
  };

  const send = (raw) => {
    const text = (raw ?? draft).trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "me", text, time: nowTime() }]);
    setDraft("");
    staffReply();
  };

  const attach = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessages((m) => [...m, { from: "me", text: `Attachment: ${file.name}`, time: nowTime() }]);
    e.target.value = "";
    staffReply();
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            className="chat-panel"
            aria-label="Sanara front desk live chat"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "bottom right" }}
          >
            <header
              className="chat-head"
              style={{ background: "linear-gradient(130deg, #B45A2E, var(--coral))" }}
            >
              <span className="chat-avatar">
                <Headset size={22} />
                <span className="online-dot" />
              </span>
              <div className="chat-who">
                <div className="chat-name">Sanara Front Desk</div>
                <div className="chat-status">Online - typically replies in minutes</div>
              </div>
              <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label="Close live chat">
                <X size={18} />
              </button>
            </header>

            <div className="chat-body" ref={bodyRef}>
              {messages.map((m, i) => (
                <div key={i} className={`bubble ${m.from === "me" ? "user" : "bot"}`}>
                  {m.text}
                  <span className="time">{m.time}</span>
                </div>
              ))}
              {typing && (
                <div className="bubble bot typing" aria-label="Front desk is typing">
                  <i /><i /><i />
                </div>
              )}
            </div>

            <div className="suggest">
              {QUICK_REPLIES.map((q) => (
                <button key={q} type="button" onClick={() => send(q)}>
                  {q}
                </button>
              ))}
            </div>

            <form
              className="chat-input"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <button
                type="button"
                className="chat-attach"
                onClick={() => fileRef.current?.click()}
                aria-label="Attach a file"
              >
                <Paperclip size={18} />
              </button>
              <input ref={fileRef} type="file" hidden onChange={attach} aria-label="Attach a file" />
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Message the front desk..."
                aria-label="Message the front desk"
              />
              <button type="submit" className="send-btn" aria-label="Send message">
                <Send size={18} />
              </button>
            </form>
            <p className="chat-note">
              Front desk hours: {BRAND.hours}. For urgent care call {BRAND.emergency}.
            </p>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="fab live"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close front desk live chat" : "Open front desk live chat"}
        aria-expanded={open}
      >
        <span className="fab-label">Live chat</span>
        {open ? <X size={26} /> : <MessageCircle size={26} />}
        {!open && unread > 0 && <span className="unread">{unread}</span>}
      </button>
    </>
  );
}
