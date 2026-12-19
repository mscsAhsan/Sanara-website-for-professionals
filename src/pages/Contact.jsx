import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarCheck, CheckCircle2, ChevronRight, Clock, Mail, MapPin,
  Navigation, Phone, Send, Siren,
} from "lucide-react";
import { BRAND } from "../config";
import Reveal from "../components/Reveal";
import SectionHead from "../components/SectionHead";
import Img from "../components/Img";

const TOPICS = [
  "General question",
  "Booking help",
  "Insurance and billing",
  "Online consultations",
  "Feedback",
  "Careers",
  "Other",
];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${BRAND.name} clinic, ${BRAND.address}`
)}`;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", topic: TOPICS[0], message: "" });
  const [state, setState] = useState("idle"); // idle | sending | ok | error
  const [error, setError] = useState("");

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setError("Please enter your name."), setState("error");
    if (!EMAIL_RE.test(form.email.trim())) return setError("Please enter a valid email address."), setState("error");
    if (form.message.trim().length < 5) return setError("Please write a short message so we can help."), setState("error");
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          topic: form.topic,
          message: form.message.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setState("ok");
      setForm({ name: "", email: "", topic: TOPICS[0], message: "" });
    } catch (err) {
      setState("error");
      setError(
        err.message && err.message !== "Failed to fetch"
          ? err.message
          : `We could not send your message just now. Please call us on ${BRAND.phone} or email ${BRAND.email}.`
      );
    }
  };

  const info = [
    { icon: MapPin, title: "Visit us", lines: [BRAND.address, "Parking and step-free access"] },
    { icon: Phone, title: "Call us", lines: [BRAND.phone, "Front desk and bookings"], href: BRAND.phoneHref },
    { icon: Mail, title: "Email us", lines: [BRAND.email, "We reply within one working day"], href: `mailto:${BRAND.email}` },
    { icon: Clock, title: "Opening hours", lines: [BRAND.hours, "Closed on Sundays"] },
  ];

  return (
    <div className="page-top">
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={15} />
            <span className="crumb-now">Contact and location</span>
          </nav>

          <SectionHead
            kicker="We are here to help"
            title={<>Contact <span className="grad">{BRAND.name}</span></>}
            sub="Questions about booking, insurance or your visit? Call, email or send a message and our front desk will take care of the rest."
          />

          <div className="contact-info-grid">
            {info.map(({ icon: Icon, title, lines, href }, i) => (
              <Reveal key={title} delay={i * 0.07}>
                <article className="card info-card" style={{ height: "100%" }}>
                  <span className="icon-tile"><Icon size={24} /></span>
                  <div>
                    <h3 className="h3" style={{ fontSize: "1.1rem", marginBottom: 4 }}>{title}</h3>
                    {lines.map((line, j) =>
                      j === 0 && href ? (
                        <a key={line} href={href} style={{ display: "block", fontWeight: 700, color: "var(--teal-dark)" }}>
                          {line}
                        </a>
                      ) : (
                        <p key={line} className={j === 0 ? "" : "muted"} style={{ fontSize: ".95rem" }}>
                          {line}
                        </p>
                      )
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.28}>
              <article className="emergency-card" style={{ height: "100%" }}>
                <span className="icon-tile" style={{ background: "#FBE3DC", color: "#A64A34" }}>
                  <Siren size={24} />
                </span>
                <div>
                  <h3 className="h3" style={{ fontSize: "1.1rem", marginBottom: 4 }}>Emergency line</h3>
                  <a href={`tel:${BRAND.emergency.replace(/[^+\d]/g, "")}`} style={{ display: "block", fontWeight: 800, color: "#A64A34" }}>
                    {BRAND.emergency}
                  </a>
                  <p className="muted" style={{ fontSize: ".95rem" }}>
                    For urgent care. In a life-threatening emergency, call your local emergency number first.
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.35}>
              <article className="card info-card" style={{ height: "100%" }}>
                <span className="icon-tile"><CalendarCheck size={24} /></span>
                <div>
                  <h3 className="h3" style={{ fontSize: "1.1rem", marginBottom: 4 }}>Book a visit</h3>
                  <p style={{ fontSize: ".95rem" }}>Same-day family medicine slots every morning.</p>
                  <Link to="/book" style={{ fontWeight: 700, color: "var(--teal-dark)" }}>
                    Book online in two minutes
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>

          <div className="contact-split">
            <Reveal>
              <Img
                className="contact-img"
                sizes="(max-width: 980px) 92vw, 600px"
                src="/images/facility-exterior.jpg"
                alt="Sanara clinic building at City Center"
                loading="lazy"
              />
              <div className="map-box" role="img" aria-label={`Map showing ${BRAND.name} at ${BRAND.address}`}>
                <div className="map-roads" />
                <div className="map-pin">
                  <span className="pin"><MapPin size={24} /></span>
                </div>
                <span className="map-label glass">{BRAND.name} - {BRAND.address}</span>
                <a className="btn btn-primary sm map-cta" href={MAPS_URL} target="_blank" rel="noreferrer">
                  <Navigation size={16} /> Get directions
                </a>
              </div>
              <p className="muted" style={{ marginTop: 14, fontSize: ".92rem" }}>
                Two minutes from City Center station. On-site parking, step-free
                entrance and a calm lounge while you wait.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card panel-pad">
                <h2 className="h3" style={{ marginBottom: 6 }}>Send us a message</h2>
                <p className="muted" style={{ marginBottom: 22 }}>
                  We reply within one working day, {BRAND.hours.toLowerCase()}.
                </p>
                {state === "ok" ? (
                  <div>
                    <div className="form-ok" style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <CheckCircle2 size={20} />
                      Thank you. Your message is with our front desk and we will reply soon.
                    </div>
                    <button type="button" className="btn btn-ghost" style={{ marginTop: 18 }} onClick={() => setState("idle")}>
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form className="form" onSubmit={submit} noValidate>
                    {state === "error" && error && <div className="form-err">{error}</div>}
                    <div className="form-grid-2">
                      <label>
                        Your name
                        <input className="input" value={form.name} onChange={set("name")} placeholder="Your full name" autoComplete="name" />
                      </label>
                      <label>
                        Email
                        <input className="input" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" />
                      </label>
                    </div>
                    <label>
                      Topic
                      <select className="input" value={form.topic} onChange={set("topic")}>
                        {TOPICS.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Message
                      <textarea
                        className="input"
                        rows={6}
                        value={form.message}
                        onChange={set("message")}
                        placeholder="How can we help?"
                      />
                    </label>
                    <button type="submit" className="btn btn-primary block" disabled={state === "sending"}>
                      <Send size={17} /> {state === "sending" ? "Sending..." : "Send message"}
                    </button>
                    <p className="summary-note">
                      Please do not share urgent symptoms by message. Call{" "}
                      <a href={BRAND.phoneHref} style={{ color: "var(--teal-dark)", fontWeight: 700 }}>{BRAND.phone}</a>{" "}
                      or the emergency line {BRAND.emergency} instead.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
