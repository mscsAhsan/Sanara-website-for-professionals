import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, CalendarCheck, Check, ChevronRight, Clock, Download, FileText,
  Mic, MicOff, MonitorUp, PhoneOff, Pill, Send, ShieldCheck, Star, Upload,
  Video, VideoOff,
} from "lucide-react";
import { DOCTORS } from "../data";
import Reveal from "../components/Reveal";
import SectionHead from "../components/SectionHead";
import Img from "../components/Img";

const nowTime = () =>
  new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" });

const HISTORY = [
  { doctor: "Dr. Amara Khan", service: "Family Medicine", when: "12 Dec, 10:20 AM", kind: "Video", status: "Completed", badge: "green" },
  { doctor: "Dr. Mei-Lin Chen", service: "Dermatology skin review", when: "28 Nov, 3:00 PM", kind: "Video", status: "Completed", badge: "green" },
  { doctor: "Dr. Amara Khan", service: "Follow-up and lab review", when: "Next visit, Tue 11:00 AM", kind: "Video", status: "Upcoming", badge: "teal" },
];

const HOW = [
  { title: "Book online", text: "Choose online consultation when you book. Pick your doctor, date and time in two minutes." },
  { title: "Check in from anywhere", text: "Open your patient portal a few minutes early. We test your camera and microphone for you." },
  { title: "Meet your doctor", text: "A private, encrypted video visit. Share documents and photos right inside the call." },
  { title: "Care continues", text: "Prescriptions, lab orders and your visit summary arrive in your portal the same day." },
];

export default function Consultation() {
  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState(true);
  const [sharing, setSharing] = useState(false);
  const [inCall, setInCall] = useState(true);
  const [checkedIn, setCheckedIn] = useState(false);
  const [thread, setThread] = useState([
    { from: "doctor", text: "Hello, your blood results are back and everything looks reassuring. I have added a summary to your portal.", time: "9:41 AM" },
    { from: "me", text: "Thank you, doctor. Should I keep taking the same dose?", time: "9:44 AM" },
    { from: "doctor", text: "Yes, same dose for now. We will review together on our video call on Tuesday.", time: "9:46 AM" },
  ]);
  const [draft, setDraft] = useState("");
  const [docs, setDocs] = useState([
    { name: "Prescription - Family Medicine.pdf", sub: "Dr. Amara Khan - 12 Dec", icon: Pill },
    { name: "Blood panel results.pdf", sub: "Sanara Laboratory - 11 Dec", icon: FileText },
    { name: "Visit summary - Dermatology.pdf", sub: "Dr. Mei-Lin Chen - 28 Nov", icon: FileText },
  ]);
  const fileRef = useRef(null);

  const sendMessage = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setThread((t) => [...t, { from: "me", text, time: nowTime() }]);
    setDraft("");
    setTimeout(() => {
      setThread((t) => [
        ...t,
        {
          from: "doctor",
          text: "Thank you for your message. I will reply in detail shortly, and we can cover it on our call too.",
          time: nowTime(),
        },
      ]);
    }, 1600);
  };

  const addDoc = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocs((d) => [{ name: file.name, sub: "Uploaded by you - just now", icon: FileText }, ...d]);
    e.target.value = "";
  };

  return (
    <div className="page-top">
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={15} />
            <span className="crumb-now">Online consultation</span>
          </nav>

          <div className="consult-hero">
            <Reveal className="hero-copy">
              <span className="kicker">Telemedicine at Sanara</span>
              <h1 className="h1">
                See your doctor, <span className="grad">from anywhere</span>
              </h1>
              <p className="lead">
                Secure video consultations with the same specialists you meet in
                clinic. Prescriptions, lab orders and follow-ups land in your
                patient portal the same day.
              </p>
              <div className="hero-btns">
                <Link className="btn btn-primary" to="/book">
                  <Video size={18} /> Book an online visit
                </Link>
                <a className="btn btn-ghost" href="#how-it-works">
                  How it works <ArrowRight size={17} />
                </a>
              </div>
              <div className="hero-proof">
                <span className="chip"><ShieldCheck size={15} /> Encrypted and private</span>
                <span className="chip sand"><Clock size={15} /> Same-day slots</span>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <Img className="split-img" sizes="(max-width: 980px) 92vw, 580px" src="/images/telemedicine-doctor.jpg" alt="Sanara doctor on a video consultation" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <SectionHead
            kicker="Doctors online"
            title={<>Available for <span className="grad">video visits</span></>}
            sub="Book online with a specialist today, or schedule ahead for a time that suits you."
          />
          <div className="grid-3">
            {DOCTORS.map((d, i) => {
              const today = d.availability.toLowerCase().includes("today");
              return (
                <Reveal key={d.slug} delay={(i % 3) * 0.08}>
                  <article className="card avail-card">
                    <div className="avail-top">
                      <Img className="avatar lg" src={d.image} alt={d.name} loading="lazy" />
                      <div className="who">
                        <h3 className="h3" style={{ fontSize: "1.12rem" }}>{d.name}</h3>
                        <p className="muted" style={{ fontSize: ".92rem" }}>{d.specialty}</p>
                        <p style={{ fontSize: ".9rem" }}>
                          <span className="stars"><Star size={14} fill="currentColor" /></span>{" "}
                          {d.rating.toFixed(1)} ({d.reviewsCount} reviews)
                        </p>
                      </div>
                    </div>
                    <div className="avail-meta">
                      <span className={`badge ${today ? "green" : "amber"}`}>
                        <span className={`online-dot ${today ? "" : "amber"}`} />
                        {today ? "Online today" : d.availability}
                      </span>
                      <span className="badge teal">Video visit ${d.fee}</span>
                    </div>
                    <Link className="btn btn-primary sm block" to={`/book?doctor=${d.slug}`}>
                      <Video size={16} /> Book online
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <SectionHead
            kicker="Inside the visit"
            title={<>A calm, private <span className="grad">video room</span></>}
            sub="Try the controls. This is exactly the room you join from your patient portal."
          />
          <div className="consult-grid">
            <Reveal>
              <div className="video-stage">
                <Img src="/images/telemedicine-doctor.jpg" alt="Dr. Amara Khan on a video call" sizes="(max-width: 980px) 92vw, 780px" />
                {!inCall && (
                  <div className="video-ended">
                    <div>
                      <h3 className="h3" style={{ marginBottom: 10 }}>Call ended</h3>
                      <p style={{ color: "rgba(255,255,255,.85)", marginBottom: 20 }}>
                        Your visit summary and any prescription will appear in your patient portal.
                      </p>
                      <button type="button" className="btn btn-primary sm" onClick={() => setInCall(true)}>
                        <Video size={16} /> Rejoin demo call
                      </button>
                    </div>
                  </div>
                )}
                <span className="video-tag glass">Dr. Amara Khan - Family Medicine</span>
                <div className="video-pip">
                  <Img src="/images/telemedicine-patient.jpg" alt="You, on camera" sizes="200px" />
                  {!cam && (
                    <div className="video-ended" style={{ fontSize: ".85rem", fontWeight: 700 }}>
                      Camera off
                    </div>
                  )}
                </div>
                <div className="video-bar">
                  <button
                    type="button"
                    className={`vid-btn ${mic ? "" : "off"}`}
                    onClick={() => setMic(!mic)}
                    aria-label={mic ? "Mute microphone" : "Unmute microphone"}
                    aria-pressed={!mic}
                  >
                    {mic ? <Mic size={21} /> : <MicOff size={21} />}
                  </button>
                  <button
                    type="button"
                    className={`vid-btn ${cam ? "" : "off"}`}
                    onClick={() => setCam(!cam)}
                    aria-label={cam ? "Turn camera off" : "Turn camera on"}
                    aria-pressed={!cam}
                  >
                    {cam ? <Video size={21} /> : <VideoOff size={21} />}
                  </button>
                  <button
                    type="button"
                    className={`vid-btn ${sharing ? "on" : ""}`}
                    onClick={() => setSharing(!sharing)}
                    aria-label={sharing ? "Stop sharing screen" : "Share screen"}
                    aria-pressed={sharing}
                  >
                    <MonitorUp size={21} />
                  </button>
                  <button
                    type="button"
                    className="vid-btn end"
                    onClick={() => setInCall(false)}
                    aria-label="End call"
                  >
                    <PhoneOff size={21} />
                  </button>
                </div>
              </div>
              <p className="muted" style={{ marginTop: 14, fontSize: ".92rem" }}>
                <ShieldCheck size={15} style={{ verticalAlign: -2 }} />{" "}
                {sharing ? "You are sharing your screen with your doctor. " : ""}
                Calls are encrypted end to end and never recorded without your consent.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="stack-24">
              <div className="card wait-card">
                <div className="panel-head" style={{ marginBottom: 8 }}>
                  <h3 className="h3">Virtual waiting room</h3>
                  <span className={`badge ${checkedIn ? "green" : "amber"}`}>
                    {checkedIn ? "Checked in" : "Not checked in"}
                  </span>
                </div>
                <div className="wait-row"><span className="muted">Next visit</span><strong>Dr. Amara Khan</strong></div>
                <div className="wait-row"><span className="muted">When</span><strong>Tuesday, 11:00 AM</strong></div>
                <div className="wait-row"><span className="muted">Queue</span><strong>{checkedIn ? "You are next" : "Check in to join"}</strong></div>
                <div className="wait-row"><span className="muted">Camera and mic</span><strong>{cam && mic ? "Ready" : "Check your settings"}</strong></div>
                <button
                  type="button"
                  className={`btn ${checkedIn ? "btn-ghost" : "btn-primary"} block`}
                  style={{ marginTop: 18 }}
                  onClick={() => setCheckedIn(!checkedIn)}
                >
                  {checkedIn ? <><Check size={17} /> Checked in - tap to undo</> : <><CalendarCheck size={17} /> Check in now</>}
                </button>
                <p className="summary-note">We will notify you the moment your doctor joins. Keep this tab open.</p>
              </div>

              <div className="card panel-pad">
                <div className="panel-head" style={{ marginBottom: 8 }}>
                  <h3 className="h3">Secure messages</h3>
                  <span className="badge teal">Dr. Amara Khan</span>
                </div>
                <div className="msg-thread">
                  {thread.map((m, i) => (
                    <div key={i} className={`msg-row ${m.from === "me" ? "me" : ""}`}>
                      {m.from !== "me" && (
                        <Img className="avatar sm" src="/images/doctor-female-1.jpg" alt="Dr. Amara Khan" />
                      )}
                      <div className="msg-bubble">
                        {m.text}
                        <span className="time">{m.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <form className="msg-form" onSubmit={sendMessage}>
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Message your care team..."
                    aria-label="Message your care team"
                  />
                  <button type="submit" className="send-btn" aria-label="Send message">
                    <Send size={18} />
                  </button>
                </form>
                <p className="summary-note">For urgent symptoms, call the clinic instead of messaging.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="grid-2">
            <Reveal>
              <div className="card panel-pad" style={{ height: "100%" }}>
                <div className="panel-head">
                  <h3 className="h3">Consultation history</h3>
                  <Link className="btn btn-ghost sm" to="/patient">Open portal</Link>
                </div>
                {HISTORY.map((h) => (
                  <div className="hist-row" key={`${h.doctor}-${h.when}`}>
                    <span className="icon-tile"><Video size={22} /></span>
                    <div className="hist-main">
                      <strong style={{ display: "block" }}>{h.service}</strong>
                      <span className="muted" style={{ fontSize: ".9rem" }}>{h.doctor} - {h.when} - {h.kind}</span>
                    </div>
                    <span className={`badge ${h.badge}`}>{h.status}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card panel-pad" style={{ height: "100%" }}>
                <div className="panel-head">
                  <h3 className="h3">Prescriptions and documents</h3>
                  <button type="button" className="btn btn-ghost sm" onClick={() => fileRef.current?.click()}>
                    <Upload size={16} /> Upload
                  </button>
                  <input ref={fileRef} type="file" hidden onChange={addDoc} aria-label="Upload a document" />
                </div>
                {docs.map((doc) => (
                  <div className="doc-row" key={doc.name}>
                    <span className="icon-tile"><doc.icon size={22} /></span>
                    <div className="doc-main">
                      <span className="doc-name">{doc.name}</span>
                      <span className="doc-sub">{doc.sub}</span>
                    </div>
                    <button type="button" className="icon-btn" aria-label={`Download ${doc.name}`}>
                      <Download size={17} />
                    </button>
                  </div>
                ))}
                <p className="summary-note">
                  Upload reports, referrals or photos before your visit so your doctor can review them in advance.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-sm" id="how-it-works">
        <div className="container">
          <SectionHead
            center
            kicker="How it works"
            title={<>Four simple <span className="grad">steps</span></>}
            sub="No downloads, no waiting rooms, no travel. Just you and your doctor."
          />
          <div className="grid-4">
            {HOW.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <article className="card feature-card" style={{ height: "100%" }}>
                  <span className="how-num">{i + 1}</span>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="cta-band" style={{ marginTop: 56 }}>
              <span className="kicker" style={{ color: "#fff" }}>Ready when you are</span>
              <h2 className="h2" style={{ margin: "14px 0" }}>Your next visit could be from your sofa.</h2>
              <p>Same-day online slots with family medicine, every morning we are open.</p>
              <div className="hero-btns" style={{ marginTop: 26 }}>
                <Link className="btn btn-dark" to="/book">
                  <Video size={18} /> Book an online consultation
                </Link>
                <Link className="btn btn-ghost" to="/doctors">Meet the doctors</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
