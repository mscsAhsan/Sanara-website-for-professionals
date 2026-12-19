import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity, ArrowLeft, Bell, CalendarDays, CheckCircle2, CreditCard, Download,
  Droplets, FileText, HeartPulse, Home, Menu, MessageCircle, Mic, MicOff,
  Moon, PhoneOff, Pill, Plus, Receipt, Settings, ShieldCheck, Upload, Video,
  VideoOff, Clock, MapPin, Send, Star,
} from "lucide-react";
import { DOCTORS } from "../data";
import { BRAND } from "../config";
import Logo from "../components/Logo";
import Img from "../components/Img";

const doc = (slug) => DOCTORS.find((d) => d.slug === slug) || DOCTORS[0];
const PATIENT = { name: "Emma Wilson", first: "Emma", id: "SAN-10482", image: "/images/patient-2.jpg", plan: "Premium Family Plan" };

const SEED_APPTS = [
  { id: 1, doctor: "amara-khan", service: "Family Medicine", date: "Mon, 22 Dec 2026", time: "10:20 AM", type: "In person", status: "Upcoming", place: "Room 4, Wellness Avenue" },
  { id: 2, doctor: "mei-lin-chen", service: "Dermatology", date: "Mon, 29 Dec 2026", time: "4:30 PM", type: "Online", status: "Upcoming", place: "Secure video call" },
  { id: 3, doctor: "liam-carter", service: "Physiotherapy", date: "Tue, 6 Jan 2027", time: "9:00 AM", type: "In person", status: "Upcoming", place: "Rehab Studio, Level 2" },
  { id: 4, doctor: "david-okafor", service: "Cardiology", date: "Mon, 8 Dec 2026", time: "11:00 AM", type: "In person", status: "Completed", place: "Heart Suite, Level 1" },
  { id: 5, doctor: "hana-yusuf", service: "Dental Care", date: "Mon, 24 Nov 2026", time: "2:20 PM", type: "In person", status: "Completed", place: "Dental Wing" },
  { id: 6, doctor: "sofia-ramirez", service: "Pediatrics", date: "Wed, 12 Nov 2026", time: "1:00 PM", type: "Online", status: "Cancelled", place: "Secure video call" },
];
const RESCHEDULE_OPTIONS = [
  { date: "Tue, 23 Dec 2026", time: "11:40 AM" },
  { date: "Sat, 27 Dec 2026", time: "10:20 AM" },
  { date: "Mon, 5 Jan 2027", time: "9:40 AM" },
  { date: "Mon, 22 Dec 2026", time: "10:20 AM" },
];
const SEED_DOCS = [
  { id: 1, title: "Full blood count and lipid panel", kind: "Lab report", doctor: "Dr. Amara Khan", date: "9 Dec 2026", size: "PDF, 412 KB" },
  { id: 2, title: "ECG tracing and cardiology summary", kind: "Lab report", doctor: "Dr. David Okafor", date: "8 Dec 2026", size: "PDF, 1.2 MB" },
  { id: 3, title: "Prescription, vitamin D and iron", kind: "Prescription", doctor: "Dr. Amara Khan", date: "9 Dec 2026", size: "PDF, 96 KB" },
  { id: 4, title: "Skin screening report", kind: "Clinical report", doctor: "Dr. Mei-Lin Chen", date: "18 Nov 2026", size: "PDF, 640 KB" },
  { id: 5, title: "Dental treatment plan and estimate", kind: "Treatment plan", doctor: "Dr. Hana Yusuf", date: "24 Nov 2026", size: "PDF, 280 KB" },
];
const SEED_RX = [
  { id: 1, name: "Vitamin D3 1000 IU", detail: "1 capsule daily with breakfast", doctor: "Dr. Amara Khan", refills: 2, status: "Active" },
  { id: 2, name: "Ferrous sulfate 200 mg", detail: "1 tablet daily, review in 6 weeks", doctor: "Dr. Amara Khan", refills: 1, status: "Active" },
  { id: 3, name: "Tretinoin cream 0.025%", detail: "Apply thinly at night, 3 times a week", doctor: "Dr. Mei-Lin Chen", refills: 0, status: "Review due" },
];
const SEED_PAYMENTS = [
  { id: "INV-2841", label: "Family Medicine consultation", doctor: "Dr. Amara Khan", date: "22 Dec 2026", amount: 65, status: "Pending" },
  { id: "INV-2790", label: "Cardiology screening and ECG", doctor: "Dr. David Okafor", date: "8 Dec 2026", amount: 95, status: "Paid" },
  { id: "INV-2733", label: "Dental check-up and hygiene", doctor: "Dr. Hana Yusuf", date: "24 Nov 2026", amount: 70, status: "Paid" },
  { id: "INV-2688", label: "Dermatology consultation", doctor: "Dr. Mei-Lin Chen", date: "18 Nov 2026", amount: 85, status: "Paid" },
  { id: "INV-2610", label: "Annual health screening", doctor: "Dr. Amara Khan", date: "3 Nov 2026", amount: 120, status: "Paid" },
];
const SEED_NOTIFS = [
  { id: 1, title: "Lab results are ready", text: "Your blood panel from 9 Dec has been reviewed by Dr. Khan.", when: "2 hours ago", read: false },
  { id: 2, title: "Appointment reminder", text: "Family Medicine with Dr. Khan on Mon, 22 Dec at 10:20 AM.", when: "Yesterday", read: false },
  { id: 3, title: "Prescription refill approved", text: "Vitamin D3 is ready to collect from the clinic pharmacy.", when: "16 Dec", read: true },
  { id: 4, title: "New message from Dr. Chen", text: "Your skin review notes and routine are in your records.", when: "15 Dec", read: true },
];
const NAV = [
  { id: "overview", label: "Overview", icon: Home },
  { id: "appointments", label: "My Appointments", icon: CalendarDays },
  { id: "records", label: "Medical Records", icon: FileText },
  { id: "consultation", label: "Online Consultation", icon: Video },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "profile", label: "Profile Settings", icon: Settings },
];

function Toast({ toast }) {
  const reduceMotion = useReducedMotion();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div className="toast" role="status" initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}>
          <CheckCircle2 size={20} /><span>{toast}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
function StatusBadge({ status }) {
  const cls = status === "Upcoming" || status === "Paid" || status === "Active" ? "green"
    : status === "Cancelled" ? "red" : status === "Pending" || status === "Review due" || status === "Refill requested" ? "amber" : "grey";
  return <span className={`badge ${cls}`}>{status}</span>;
}

export default function PatientDashboard() {
  const reduceMotion = useReducedMotion();
  const [view, setView] = useState("overview");
  const [sideOpen, setSideOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [appts, setAppts] = useState(SEED_APPTS);
  const [apptTab, setApptTab] = useState("Upcoming");
  const [docs, setDocs] = useState(SEED_DOCS);
  const [rx, setRx] = useState(SEED_RX);
  const [payments, setPayments] = useState(SEED_PAYMENTS);
  const [notifs, setNotifs] = useState(SEED_NOTIFS);
  const [uploadName, setUploadName] = useState("");
  const [inCall, setInCall] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [messages, setMessages] = useState([
    { from: "doctor", text: "Hello Emma, your latest blood panel looks reassuring. Vitamin D is improving nicely.", time: "9:12 AM" },
    { from: "patient", text: "That is great news, thank you. Should I keep the same dose?", time: "9:20 AM" },
    { from: "doctor", text: "Yes, keep the same dose and we will recheck at your visit on 22 Dec. Message me here anytime.", time: "9:24 AM" },
  ]);
  const [draft, setDraft] = useState("");
  const [profile, setProfile] = useState({ name: "Emma Wilson", dob: "1994-03-14", email: "emma.wilson@example.com", phone: "+1 (555) 014-8820", address: "42 Maple Street, City Center", emergency: "James Wilson, +1 (555) 014-8821", password: "", confirm: "" });
  const [saved, setSaved] = useState(false);
  const [prefs, setPrefs] = useState({ reminders: true, results: true, messages: true, offers: false });
  const toastTimer = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 3400);
  };
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const go = (id) => { setView(id); setSideOpen(false); window.scrollTo({ top: 0 }); };
  const upcoming = appts.filter((a) => a.status === "Upcoming");
  const next = upcoming[0];
  const pending = payments.find((p) => p.status === "Pending");
  const unread = notifs.filter((n) => !n.read).length;

  const cancelAppt = (id) => {
    setAppts((list) => list.map((a) => (a.id === id ? { ...a, status: "Cancelled" } : a)));
    showToast("Appointment cancelled. We have emailed your confirmation.");
  };
  const rescheduleAppt = (id) => {
    let moved = null;
    setAppts((list) => list.map((a) => {
      if (a.id !== id) return a;
      const idx = RESCHEDULE_OPTIONS.findIndex((o) => o.date === a.date && o.time === a.time);
      moved = RESCHEDULE_OPTIONS[(idx + 1) % RESCHEDULE_OPTIONS.length];
      return { ...a, ...moved };
    }));
    showToast("Appointment rescheduled. Your new time is shown on the card.");
  };
  const payNow = (id) => {
    setPayments((list) => list.map((p) => (p.id === id ? { ...p, status: "Paid" } : p)));
    showToast("Payment complete. Your receipt is ready to download.");
  };
  const requestRefill = (id) => {
    setRx((list) => list.map((r) => (r.id === id ? { ...r, status: "Refill requested" } : r)));
    showToast("Refill requested. The clinic pharmacy will confirm shortly.");
  };
  const addDocument = (e) => {
    e.preventDefault();
    const title = uploadName.trim() || "Uploaded document";
    setDocs((list) => [{ id: Date.now(), title, kind: "Uploaded by you", doctor: "Patient upload", date: "19 Dec 2026", size: "PDF, just now" }, ...list]);
    setUploadName("");
    showToast("Document added to your medical records.");
  };
  const sendMessage = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "patient", text, time: "Now" }]);
    setDraft("");
    setTimeout(() => {
      setMessages((m) => [...m, { from: "doctor", text: "Thank you for your message, Emma. I have noted that and will follow up at your visit on 22 Dec. If anything feels urgent, call the clinic right away.", time: "Now" }]);
    }, 1100);
  };
  const saveProfile = (e) => {
    e.preventDefault();
    setSaved(true);
    showToast("Profile settings saved.");
    setTimeout(() => setSaved(false), 4000);
  };

  const apptCard = (a, actions = true) => {
    const d = doc(a.doctor);
    return (
      <motion.div key={a.id} className="card appt-card" layout={!reduceMotion} initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
        <Img className="avatar lg" src={d.image} alt={d.name} />
        <div className="appt-info">
          <h3>{d.name} <span className="muted" style={{ fontWeight: 500, fontSize: ".92rem" }}>· {d.specialty}</span></h3>
          <p className="muted">{a.service}</p>
          <div className="appt-meta">
            <span><CalendarDays size={15} /> {a.date}</span>
            <span><Clock size={15} /> {a.time}</span>
            <span><MapPin size={15} /> {a.place}</span>
          </div>
        </div>
        <span className={`badge ${a.type === "Online" ? "teal" : "grey"}`}>{a.type === "Online" ? <Video size={13} /> : <MapPin size={13} />} {a.type}</span>
        <StatusBadge status={a.status} />
        {actions && a.status === "Upcoming" && (
          <div className="row-actions">
            {a.type === "Online" && <button className="btn btn-primary sm" onClick={() => go("consultation")}><Video size={16} /> Join</button>}
            <button className="btn btn-ghost sm" onClick={() => rescheduleAppt(a.id)}>Reschedule</button>
            <button className="btn btn-ghost sm" onClick={() => cancelAppt(a.id)}>Cancel</button>
          </div>
        )}
      </motion.div>
    );
  };

  const titles = {
    overview: ["Good afternoon, Emma", "Friday, 19 December 2026 · Your care, all in one place."],
    appointments: ["My Appointments", "Reschedule or cancel free of charge up to 4 hours before your visit."],
    records: ["Medical Records", "Reports, prescriptions and your treatment history, securely stored."],
    consultation: ["Online Consultation", "Secure video visits and messaging with your care team."],
    payments: ["Payments", "Invoices, receipts and your payment history."],
    profile: ["Profile Settings", "Your details, password and notification preferences."],
  };

  return (
    <div className="dash">
      {sideOpen && <button className="dash-scrim" aria-label="Close menu" onClick={() => setSideOpen(false)} />}
      <aside className={`dash-side ${sideOpen ? "open" : ""}`}>
        <Logo />
        <p className="side-label">Patient portal</p>
        {NAV.map((n) => (
          <button key={n.id} className={`dash-link ${view === n.id ? "on" : ""}`} onClick={() => go(n.id)}>
            <n.icon size={19} /> {n.label}
            {n.id === "appointments" && upcoming.length > 0 && <span className="count">{upcoming.length}</span>}
            {n.id === "payments" && pending && <span className="count">1</span>}
          </button>
        ))}
        <p className="side-label">Clinic</p>
        <Link className="dash-link" to="/"><ArrowLeft size={19} /> Back to website</Link>
        <Link className="dash-link" to="/book"><Plus size={19} /> Book appointment</Link>
        <div className="side-user">
          <Img className="avatar" src={PATIENT.image} alt={PATIENT.name} />
          <div><strong>{PATIENT.name}</strong><span>{PATIENT.plan}<br />ID {PATIENT.id}</span></div>
        </div>
      </aside>

      <main className="dash-main">
        <div className="dash-top">
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <button className="dash-burger" aria-label="Open menu" onClick={() => setSideOpen(true)}><Menu size={20} /></button>
            <div><h1>{titles[view][0]}</h1><p className="sub">{titles[view][1]}</p></div>
          </div>
          <div className="dash-top-actions">
            <span className="chip"><ShieldCheck size={15} /> {BRAND.hoursShort}</span>
            <button className="icon-btn bell-wrap" aria-label="Notifications" onClick={() => go("overview")}>
              <Bell size={18} />{unread > 0 && <span className="bell-dot">{unread}</span>}
            </button>
            <Link className="btn btn-primary sm" to="/book"><Plus size={16} /> Book visit</Link>
          </div>
        </div>

        {view === "overview" && (
          <>
            {next ? (
              <section className="hero-appt">
                <div className="hero-appt-in">
                  <Img className="doc" src={doc(next.doctor).image} alt={doc(next.doctor).name} />
                  <div>
                    <span className="chip">Next appointment</span>
                    <h2>{doc(next.doctor).name} · {next.service}</h2>
                    <p>{doc(next.doctor).designation}. Please arrive 10 minutes early and bring your insurance card.</p>
                    <div className="meta">
                      <span><CalendarDays size={15} /> {next.date}</span>
                      <span><Clock size={15} /> {next.time}</span>
                      <span><MapPin size={15} /> {next.place}</span>
                    </div>
                  </div>
                  <div className="actions">
                    <button className="btn white sm" onClick={() => go("consultation")}><Video size={16} /> Join online</button>
                    <button className="btn outline-w sm" onClick={() => rescheduleAppt(next.id)}>Reschedule</button>
                  </div>
                </div>
              </section>
            ) : (
              <div className="empty" style={{ marginBottom: 24 }}><strong>No upcoming appointments</strong>Book your next visit in about two minutes.<br /><Link className="btn btn-primary sm" to="/book" style={{ marginTop: 14 }}>Book appointment</Link></div>
            )}

            <div className="quick-grid">
              <Link className="quick-btn" to="/book"><span className="icon-tile"><CalendarDays size={22} /></span>Book a visit<small>Same-day slots available</small></Link>
              <button className="quick-btn" onClick={() => go("consultation")}><span className="icon-tile"><MessageCircle size={22} /></span>Message doctor<small>Replies within one working day</small></button>
              <button className="quick-btn" onClick={() => go("records")}><span className="icon-tile"><FileText size={22} /></span>View records<small>{docs.length} documents on file</small></button>
              <button className="quick-btn" onClick={() => go("payments")}><span className="icon-tile"><CreditCard size={22} /></span>{pending ? `Pay $${pending.amount}` : "Payments"}<small>{pending ? `${pending.id} is pending` : "You are all paid up"}</small></button>
            </div>

            <div className="two-col">
              <div>
                <section className="card panel">
                  <div className="panel-head"><h2 className="h3">Upcoming visits</h2><button className="btn btn-ghost sm" onClick={() => go("appointments")}>View all</button></div>
                  <div className="stack">{upcoming.length ? upcoming.map((a) => apptCard(a)) : <p className="muted">Nothing scheduled yet.</p>}</div>
                </section>
                <section className="card panel">
                  <div className="panel-head"><h2 className="h3">Recent visits</h2><button className="btn btn-ghost sm" onClick={() => { setApptTab("Completed"); go("appointments"); }}>History</button></div>
                  {appts.filter((a) => a.status === "Completed").map((a) => (
                    <div className="list-row" key={a.id}>
                      <Img className="avatar sm" src={doc(a.doctor).image} alt={doc(a.doctor).name} />
                      <div style={{ flex: 1, minWidth: 0 }}><strong>{a.service}</strong><br /><span className="muted">{doc(a.doctor).name} · {a.date}</span></div>
                      <span className="stars">{[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} fill="currentColor" />)}</span>
                      <StatusBadge status={a.status} />
                    </div>
                  ))}
                </section>
              </div>
              <div>
                <section className="card panel">
                  <div className="panel-head"><h2 className="h3">Health summary</h2><span className="badge teal">Updated 9 Dec</span></div>
                  <div className="mini-stats">
                    <div className="mini-stat"><p className="l"><HeartPulse size={15} /> Blood pressure</p><p className="v">118/76</p><span className="muted">Healthy range</span></div>
                    <div className="mini-stat"><p className="l"><Activity size={15} /> Resting heart rate</p><p className="v">64 bpm</p><span className="muted">Steady this month</span></div>
                    <div className="mini-stat"><p className="l"><Droplets size={15} /> Vitamin D</p><p className="v">32 ng/mL</p><span className="muted">Improving, recheck soon</span></div>
                    <div className="mini-stat"><p className="l"><Moon size={15} /> Sleep average</p><p className="v">7.4 hrs</p><span className="muted">Last 14 nights</span></div>
                  </div>
                  <p className="muted" style={{ marginTop: 16, fontSize: ".92rem" }}>Care plan focus: keep vitamin D and iron going, daily walk after dinner, recheck labs at your 22 Dec visit.</p>
                </section>
                <section className="card panel">
                  <div className="panel-head"><h2 className="h3">Notifications</h2>
                    {unread > 0 && <button className="btn btn-ghost sm" onClick={() => { setNotifs((n) => n.map((x) => ({ ...x, read: true }))); showToast("All notifications marked as read."); }}>Mark all read</button>}
                  </div>
                  {notifs.map((n) => (
                    <div className="list-row" key={n.id}>
                      <span className={`notif-dot ${n.read ? "read" : ""}`} />
                      <div style={{ flex: 1, minWidth: 0 }}><strong>{n.title}</strong><br /><span className="muted">{n.text}</span></div>
                      <span className="muted" style={{ fontSize: ".82rem", flex: "none" }}>{n.when}</span>
                    </div>
                  ))}
                </section>
              </div>
            </div>
          </>
        )}

        {view === "appointments" && (
          <>
            <div className="panel-head">
              <div className="tabs">
                {["Upcoming", "Completed", "Cancelled"].map((t) => (
                  <button key={t} className={`tab ${apptTab === t ? "on" : ""}`} onClick={() => setApptTab(t)}>
                    {t} ({appts.filter((a) => a.status === t).length})
                  </button>
                ))}
              </div>
              <Link className="btn btn-primary sm" to="/book"><Plus size={16} /> Book new appointment</Link>
            </div>
            <div className="stack">
              {appts.filter((a) => a.status === apptTab).length
                ? appts.filter((a) => a.status === apptTab).map((a) => apptCard(a))
                : <div className="empty"><strong>No {apptTab.toLowerCase()} appointments</strong>{apptTab === "Upcoming" ? "Book a visit and it will appear here instantly." : "Nothing to show in this list yet."}</div>}
            </div>
            <p className="muted" style={{ marginTop: 18 }}>Need help changing a visit? Call us on {BRAND.phone} or message your care team from Online Consultation.</p>
          </>
        )}

        {view === "records" && (
          <div className="two-col">
            <div>
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Medical history summary</h2><span className="badge teal">Reviewed by Dr. Khan</span></div>
                <div className="kv"><span>Blood group</span><strong>O positive</strong></div>
                <div className="kv"><span>Allergies</span><strong>Penicillin (rash)</strong></div>
                <div className="kv"><span>Conditions</span><strong>Vitamin D deficiency, mild iron deficiency</strong></div>
                <div className="kv"><span>Last annual screening</span><strong>3 Nov 2026, all clear</strong></div>
                <div className="kv"><span>Vaccinations</span><strong>Flu 2026 done, tetanus up to date</strong></div>
              </section>
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Documents</h2><span className="muted">{docs.length} files</span></div>
                {docs.map((d) => (
                  <div className="list-row" key={d.id}>
                    <span className="doc-ic"><FileText size={20} /></span>
                    <div style={{ flex: 1, minWidth: 0 }}><strong>{d.title}</strong><br /><span className="muted">{d.kind} · {d.doctor} · {d.date} · {d.size}</span></div>
                    <button className="btn btn-ghost sm" onClick={() => showToast(`Preparing download: ${d.title}`)}><Download size={15} /> Download</button>
                  </div>
                ))}
                <form onSubmit={addDocument} style={{ marginTop: 18 }}>
                  <label style={{ display: "grid", gap: 7, fontWeight: 600, fontSize: ".92rem" }}>Upload a document
                    <span style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      <input className="input" style={{ flex: 1, minWidth: 180 }} placeholder="Document title, e.g. Previous lab report" value={uploadName} onChange={(e) => setUploadName(e.target.value)} />
                      <button className="btn btn-primary sm" type="submit"><Upload size={15} /> Upload</button>
                    </span>
                  </label>
                </form>
              </section>
            </div>
            <div>
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Prescriptions</h2><Pill size={20} color="var(--teal)" /></div>
                {rx.map((r) => (
                  <div className="list-row" key={r.id}>
                    <span className="doc-ic"><Pill size={20} /></span>
                    <div style={{ flex: 1, minWidth: 0 }}><strong>{r.name}</strong><br /><span className="muted">{r.detail}<br />{r.doctor} · {r.refills} refills left</span></div>
                    <div style={{ display: "grid", gap: 8, justifyItems: "end" }}>
                      <StatusBadge status={r.status} />
                      {r.status === "Active" && <button className="btn btn-ghost sm" onClick={() => requestRefill(r.id)}>Request refill</button>}
                    </div>
                  </div>
                ))}
              </section>
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Treatment history</h2></div>
                <div className="timeline">
                  {[
                    ["9 Dec 2026", "Lab review with Dr. Khan", "Vitamin D improving. Continue supplements, recheck in 6 weeks."],
                    ["8 Dec 2026", "Cardiology screening", "ECG normal. Blood pressure plan agreed with Dr. Okafor."],
                    ["24 Nov 2026", "Dental hygiene and check-up", "No treatment needed. Next hygiene in May 2027."],
                    ["18 Nov 2026", "Skin screening", "All moles benign. New evening routine from Dr. Chen."],
                    ["3 Nov 2026", "Annual health screening", "Full panel completed, personalised prevention plan created."],
                  ].map(([when, title, text]) => (
                    <div className="tl-item" key={title}><p className="when">{when}</p><strong>{title}</strong><p className="muted">{text}</p></div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {view === "consultation" && (
          <div className="two-col">
            <div>
              <section className="card panel">
                <div className="panel-head">
                  <h2 className="h3">Upcoming virtual consult</h2>
                  <span className="badge teal"><Video size={13} /> Online</span>
                </div>
                <div className="list-row" style={{ borderBottom: "none", paddingTop: 0 }}>
                  <Img className="avatar lg" src={doc("mei-lin-chen").image} alt="Dr. Mei-Lin Chen" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong>Dr. Mei-Lin Chen · Dermatology follow-up</strong>
                    <p className="muted">Mon, 29 Dec 2026 at 4:30 PM · 20 minutes · Secure video</p>
                  </div>
                  {!inCall && <button className="btn btn-primary sm" onClick={() => { setInCall(true); showToast("You joined the demo consultation room."); }}><Video size={16} /> Join call</button>}
                </div>
                {inCall && (
                  <div className="video-stage" style={{ marginTop: 14 }}>
                    <Img src="/images/telemedicine-doctor.jpg" alt="Dr. Mei-Lin Chen on video call" sizes="(max-width: 980px) 92vw, 780px" />
                    <span className="video-live"><i /> Live demo · 04:12</span>
                    <div className="video-pip">
                      {camOn ? <Img src="/images/telemedicine-patient.jpg" alt="You, Emma Wilson" sizes="200px" /> : <div style={{ height: "100%", display: "grid", placeItems: "center", background: "#123C40", color: "#fff" }}><VideoOff size={26} /></div>}
                    </div>
                    <span className="video-tag glass">Dr. Mei-Lin Chen</span>
                    <div className="video-bar">
                      <button className={`vid-btn ${micOn ? "" : "off"}`} aria-label="Toggle microphone" onClick={() => setMicOn(!micOn)}>{micOn ? <Mic size={20} /> : <MicOff size={20} />}</button>
                      <button className={`vid-btn ${camOn ? "" : "off"}`} aria-label="Toggle camera" onClick={() => setCamOn(!camOn)}>{camOn ? <Video size={20} /> : <VideoOff size={20} />}</button>
                      <button className="vid-btn end" aria-label="End call" onClick={() => { setInCall(false); showToast("Call ended. Your visit summary will appear in Medical Records."); }}><PhoneOff size={20} /></button>
                    </div>
                  </div>
                )}
                <p className="muted" style={{ marginTop: 14, fontSize: ".92rem" }}>Join from any device. Prescriptions and lab orders from the call land straight in your records.</p>
              </section>
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Consultation history</h2></div>
                {[
                  ["Dr. Amara Khan", "Family Medicine review", "2 Dec 2026", "12 min"],
                  ["Dr. Mei-Lin Chen", "Skin routine check-in", "18 Nov 2026", "15 min"],
                  ["Dr. Sofia Ramirez", "Family health questions", "28 Oct 2026", "10 min"],
                ].map(([name, what, when, len]) => (
                  <div className="list-row" key={what}>
                    <span className="doc-ic"><Video size={19} /></span>
                    <div style={{ flex: 1, minWidth: 0 }}><strong>{what}</strong><br /><span className="muted">{name} · {when} · {len}</span></div>
                    <button className="btn btn-ghost sm" onClick={() => showToast("Visit summary opened in Medical Records.")}>Summary</button>
                  </div>
                ))}
              </section>
            </div>
            <section className="card panel">
              <div className="panel-head">
                <h2 className="h3">Secure messaging</h2>
                <span className="badge green">Dr. Khan online</span>
              </div>
              <div className="msg-thread">
                {messages.map((m, i) => (
                  <div key={i} className={`bubble ${m.from === "patient" ? "user" : "bot"}`}>{m.text}<span className="time">{m.from === "patient" ? "You" : "Dr. Khan"} · {m.time}</span></div>
                ))}
              </div>
              <form className="chat-input" style={{ padding: 0, borderTop: "none" }} onSubmit={sendMessage}>
                <input placeholder="Message your care team..." value={draft} onChange={(e) => setDraft(e.target.value)} aria-label="Message your care team" />
                <button className="send-btn" type="submit" aria-label="Send message"><Send size={18} /></button>
              </form>
              <p className="muted" style={{ fontSize: ".84rem", marginTop: 12 }}>For emergencies call {BRAND.emergency}. Messages are answered within one working day.</p>
            </section>
          </div>
        )}

        {view === "payments" && (
          <>
            {pending ? (
              <section className="card panel pending-pay">
                <div className="panel-head" style={{ marginBottom: 8 }}>
                  <h2 className="h3">Pending payment</h2><span className="badge amber">Due before your visit</span>
                </div>
                <div className="list-row" style={{ borderBottom: "none" }}>
                  <span className="doc-ic"><Receipt size={20} /></span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong>{pending.label} · ${pending.amount}.00</strong>
                    <p className="muted">{pending.id} · {pending.doctor} · {pending.date}</p>
                  </div>
                  <button className="btn btn-primary sm" onClick={() => payNow(pending.id)}><CreditCard size={16} /> Pay now</button>
                </div>
              </section>
            ) : (
              <div className="form-ok" style={{ marginBottom: 24 }}>You are all paid up. Thank you, Emma.</div>
            )}
            <section className="card panel">
              <div className="panel-head"><h2 className="h3">Invoices and payment history</h2><span className="muted">Cards, Apple Pay and insurance accepted</span></div>
              <div className="table-wrap">
                <table className="tbl">
                  <thead><tr><th>Invoice</th><th>Description</th><th>Doctor</th><th>Date</th><th>Amount</th><th>Status</th><th>Receipt</th></tr></thead>
                  <tbody>
                    {payments.map((p) => (
                      <tr key={p.id}>
                        <td><strong>{p.id}</strong></td><td>{p.label}</td><td>{p.doctor}</td><td>{p.date}</td>
                        <td><strong>${p.amount}.00</strong></td><td><StatusBadge status={p.status} /></td>
                        <td>
                          {p.status === "Paid"
                            ? <button className="btn btn-ghost sm" onClick={() => showToast(`Receipt ${p.id} is downloading.`)}><Download size={15} /> Receipt</button>
                            : <button className="btn btn-primary sm" onClick={() => payNow(p.id)}>Pay now</button>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <div className="two-col even">
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Insurance</h2><span className="badge green">Verified</span></div>
                <div className="kv"><span>Plan</span><strong>{PATIENT.plan}</strong></div>
                <div className="kv"><span>Member ID</span><strong>{PATIENT.id}</strong></div>
                <div className="kv"><span>Cover used this year</span><strong>$435 of $2,000</strong></div>
                <div className="progress" style={{ marginTop: 14 }}><i style={{ width: "22%" }} /></div>
              </section>
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Saved payment method</h2></div>
                <div className="list-row" style={{ borderBottom: "none", paddingTop: 0 }}>
                  <span className="doc-ic"><CreditCard size={20} /></span>
                  <div style={{ flex: 1 }}><strong>Visa ending 4242</strong><br /><span className="muted">Expires 08/2028 · Default</span></div>
                  <button className="btn btn-ghost sm" onClick={() => showToast("Card update opens in the secure payment portal.")}>Update</button>
                </div>
              </section>
            </div>
          </>
        )}

        {view === "profile" && (
          <div className="two-col">
            <section className="card panel">
              <div className="dash-profile-hero">
                <Img className="avatar lg" src={PATIENT.image} alt={PATIENT.name} />
                <div><h2 className="h3">{profile.name}</h2><p className="muted">{PATIENT.plan} · Patient ID {PATIENT.id}</p></div>
                <button className="btn btn-ghost sm" style={{ marginLeft: "auto" }} onClick={() => showToast("Photo upload opens your device gallery in the live portal.")}>Change photo</button>
              </div>
              {saved && <div className="form-ok" style={{ marginBottom: 16 }}>Your changes have been saved.</div>}
              <form className="form" onSubmit={saveProfile}>
                <div className="form-grid">
                  <label>Full name<input className="input" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} required /></label>
                  <label>Date of birth<input className="input" type="date" value={profile.dob} onChange={(e) => setProfile({ ...profile, dob: e.target.value })} /></label>
                  <label>Email<input className="input" type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} required /></label>
                  <label>Phone<input className="input" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></label>
                  <label className="full">Home address<input className="input" value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} /></label>
                  <label className="full">Emergency contact<input className="input" value={profile.emergency} onChange={(e) => setProfile({ ...profile, emergency: e.target.value })} /></label>
                </div>
                <h3 className="h3" style={{ marginTop: 8 }}>Change password</h3>
                <div className="form-grid">
                  <label>New password<input className="input" type="password" placeholder="At least 8 characters" value={profile.password} onChange={(e) => setProfile({ ...profile, password: e.target.value })} /></label>
                  <label>Confirm password<input className="input" type="password" placeholder="Repeat new password" value={profile.confirm} onChange={(e) => setProfile({ ...profile, confirm: e.target.value })} /></label>
                </div>
                {profile.password && profile.confirm && profile.password !== profile.confirm && <div className="form-err">Passwords do not match yet.</div>}
                <button className="btn btn-primary" type="submit" disabled={!!(profile.password && profile.password !== profile.confirm)}>Save changes</button>
              </form>
            </section>
            <section className="card panel">
              <div className="panel-head"><h2 className="h3">Notification preferences</h2><Bell size={19} color="var(--teal)" /></div>
              {[
                ["reminders", "Appointment reminders", "A gentle nudge the day before each visit."],
                ["results", "Lab results", "Know the moment results are reviewed."],
                ["messages", "Doctor messages", "Alerts for new secure messages."],
                ["offers", "Health tips and offers", "Occasional wellness news from Sanara."],
              ].map(([key, label, text]) => (
                <div className="list-row" key={key}>
                  <div style={{ flex: 1, minWidth: 0 }}><strong>{label}</strong><br /><span className="muted">{text}</span></div>
                  <button type="button" role="switch" aria-checked={prefs[key]} aria-label={label} className={`switch ${prefs[key] ? "on" : ""}`}
                    onClick={() => { setPrefs({ ...prefs, [key]: !prefs[key] }); showToast(`${label} turned ${prefs[key] ? "off" : "on"}.`); }} />
                </div>
              ))}
              <div className="kv" style={{ marginTop: 14 }}><span>Clinic</span><strong>{BRAND.address}</strong></div>
              <div className="kv"><span>Opening hours</span><strong>{BRAND.hours}</strong></div>
              <div className="kv"><span>Contact</span><strong>{BRAND.phone}</strong></div>
              <Link className="btn btn-ghost block" to="/" style={{ marginTop: 18 }}><ArrowLeft size={16} /> Back to website</Link>
            </section>
          </div>
        )}
      </main>
      <Toast toast={toast} />
    </div>
  );
}
