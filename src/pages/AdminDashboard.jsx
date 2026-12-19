import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft, Bell, CalendarDays, Check, CheckCheck, CheckCircle2, CreditCard,
  DollarSign, Download, FileText, Globe, LayoutDashboard, Menu, MessageCircle,
  Pencil, Plus, Receipt, Search, Send, Star, Trash2, TrendingUp, Users,
  Video, X, Ban, Clock, MapPin,
} from "lucide-react";
import { DOCTORS, SERVICES, TESTIMONIALS } from "../data";
import { BRAND } from "../config";
import Logo from "../components/Logo";
import Img from "../components/Img";

const NAV = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "appointments", label: "Appointments", icon: CalendarDays },
  { id: "patients", label: "Patients", icon: Users },
  { id: "calendar", label: "Calendar", icon: Clock },
  { id: "services", label: "Services", icon: FileText },
  { id: "finances", label: "Finances", icon: DollarSign },
  { id: "chat", label: "Live Chat", icon: MessageCircle },
  { id: "website", label: "Website", icon: Globe },
  { id: "notifications", label: "Notifications", icon: Bell },
];
const PATIENTS = [
  { id: 1, name: "Emma Wilson", age: 32, gender: "Female", phone: "+1 (555) 014-8820", email: "emma.wilson@example.com", plan: "Premium Family", last: "9 Dec 2026", visits: 14, image: "/images/patient-2.jpg", condition: "Vitamin D deficiency", allergy: "Penicillin", notes: ["Prefers morning appointments.", "Referred by Dr. Khan for annual screening."] },
  { id: 2, name: "Daniel Brooks", age: 47, gender: "Male", phone: "+1 (555) 014-2214", email: "daniel.brooks@example.com", plan: "Cardiac Care", last: "17 Dec 2026", visits: 9, image: "/images/patient-3.jpg", condition: "Hypertension", allergy: "None known", notes: ["Blood pressure trending down since October."] },
  { id: 3, name: "Margaret Ellis", age: 68, gender: "Female", phone: "+1 (555) 014-9032", email: "margaret.ellis@example.com", plan: "Senior Wellness", last: "18 Dec 2026", visits: 22, image: "/images/patient-4.jpg", condition: "Knee osteoarthritis", allergy: "Latex", notes: ["Physio twice a week, great progress."] },
  { id: 4, name: "Yusuf Ali", age: 29, gender: "Male", phone: "+1 (555) 014-5571", email: "yusuf.ali@example.com", plan: "Dental Plus", last: "15 Dec 2026", visits: 6, image: "", condition: "Smile design in progress", allergy: "None known", notes: ["Aligner review due in January."] },
  { id: 5, name: "Sarah Mitchell", age: 35, gender: "Female", phone: "+1 (555) 014-6648", email: "sarah.mitchell@example.com", plan: "Premium Family", last: "12 Dec 2026", visits: 11, image: "", condition: "Acne treatment program", allergy: "Sulfa drugs", notes: ["Responding well to new routine."] },
  { id: 6, name: "James Carter", age: 54, gender: "Male", phone: "+1 (555) 014-3390", email: "james.carter@example.com", plan: "Standard", last: "10 Dec 2026", visits: 4, image: "", condition: "Lower back pain", allergy: "None known", notes: ["Home exercise plan shared in portal."] },
  { id: 7, name: "Priya Nair", age: 27, gender: "Female", phone: "+1 (555) 014-7783", email: "priya.nair@example.com", plan: "Standard", last: "16 Dec 2026", visits: 3, image: "", condition: "Annual screening", allergy: "Peanuts", notes: ["All results clear, next visit June 2027."] },
  { id: 8, name: "Tom Walker", age: 41, gender: "Male", phone: "+1 (555) 014-1106", email: "tom.walker@example.com", plan: "Dental Plus", last: "5 Dec 2026", visits: 8, image: "", condition: "Implant follow-up", allergy: "None known", notes: ["Implant healed well, crown fitted."] },
];
const SEED_APPTS = [
  { id: 1, patient: "Emma Wilson", doctor: "Dr. Amara Khan", service: "Family Medicine", date: "Fri, 19 Dec", time: "2:20 PM", type: "In person", status: "Confirmed" },
  { id: 2, patient: "Daniel Brooks", doctor: "Dr. David Okafor", service: "Cardiology", date: "Fri, 19 Dec", time: "3:00 PM", type: "In person", status: "Confirmed" },
  { id: 3, patient: "Priya Nair", doctor: "Dr. Mei-Lin Chen", service: "Dermatology", date: "Fri, 19 Dec", time: "3:40 PM", type: "Online", status: "Pending" },
  { id: 4, patient: "Margaret Ellis", doctor: "Dr. Liam Carter", service: "Physiotherapy", date: "Fri, 19 Dec", time: "4:30 PM", type: "In person", status: "Pending" },
  { id: 5, patient: "Yusuf Ali", doctor: "Dr. Hana Yusuf", service: "Dental Care", date: "Sat, 20 Dec", time: "10:20 AM", type: "In person", status: "Confirmed" },
  { id: 6, patient: "Sarah Mitchell", doctor: "Dr. Mei-Lin Chen", service: "Dermatology", date: "Sat, 20 Dec", time: "11:40 AM", type: "Online", status: "Pending" },
  { id: 7, patient: "James Carter", doctor: "Dr. Liam Carter", service: "Physiotherapy", date: "Mon, 22 Dec", time: "9:00 AM", type: "In person", status: "Confirmed" },
  { id: 8, patient: "Emma Wilson", doctor: "Dr. Amara Khan", service: "Family Medicine", date: "Mon, 22 Dec", time: "10:20 AM", type: "In person", status: "Confirmed" },
  { id: 9, patient: "Tom Walker", doctor: "Dr. Hana Yusuf", service: "Dental Care", date: "Mon, 22 Dec", time: "1:40 PM", type: "In person", status: "Completed" },
  { id: 10, patient: "Daniel Brooks", doctor: "Dr. Sofia Ramirez", service: "Pediatrics", date: "Tue, 23 Dec", time: "11:00 AM", type: "Online", status: "Cancelled" },
  { id: 11, patient: "Priya Nair", doctor: "Dr. Amara Khan", service: "Women's Health", date: "Tue, 23 Dec", time: "2:20 PM", type: "In person", status: "Pending" },
  { id: 12, patient: "Margaret Ellis", doctor: "Dr. David Okafor", service: "Cardiology", date: "Wed, 24 Dec", time: "10:20 AM", type: "In person", status: "Confirmed" },
];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const REVENUE = [42, 48, 55, 51, 62, 68, 64, 72, 78, 84, 79, 92];
const FINANCE = [
  { m: "Jul", visits: 58, online: 22 }, { m: "Aug", visits: 64, online: 26 }, { m: "Sep", visits: 69, online: 30 },
  { m: "Oct", visits: 74, online: 33 }, { m: "Nov", visits: 70, online: 31 }, { m: "Dec", visits: 81, online: 38 },
];
const CAL_EVENTS = {
  1: [{ t: "9:00 Khan", c: "teal" }], 3: [{ t: "11:00 Chen", c: "sand" }], 5: [{ t: "10:20 Yusuf", c: "teal" }],
  8: [{ t: "11:00 Okafor", c: "coral" }, { t: "2:20 Khan", c: "teal" }], 10: [{ t: "9:40 Carter", c: "sand" }],
  12: [{ t: "4:30 Chen", c: "teal" }], 15: [{ t: "10:20 Yusuf", c: "sand" }], 16: [{ t: "1:00 Khan", c: "teal" }],
  17: [{ t: "3:00 Okafor", c: "coral" }], 18: [{ t: "9:00 Carter", c: "teal" }, { t: "4:30 Chen", c: "sand" }],
  19: [{ t: "2:20 Khan", c: "teal" }, { t: "3:00 Okafor", c: "coral" }, { t: "3:40 Chen", c: "sand" }],
  20: [{ t: "10:20 Yusuf", c: "teal" }, { t: "11:40 Chen", c: "sand" }],
  22: [{ t: "9:00 Carter", c: "sand" }, { t: "10:20 Khan", c: "teal" }],
  23: [{ t: "11:00 Ramirez", c: "teal" }, { t: "2:20 Khan", c: "coral" }],
  24: [{ t: "10:20 Okafor", c: "teal" }], 27: [{ t: "10:20 Khan", c: "sand" }],
  29: [{ t: "4:30 Chen", c: "teal" }], 30: [{ t: "11:00 Yusuf", c: "sand" }],
};
const DAY_SCHEDULE = {
  19: [["9:00 AM", "Emma Wilson", "Family Medicine, Dr. Khan", "Completed"], ["10:20 AM", "Sarah Mitchell", "Dermatology, Dr. Chen", "Completed"], ["2:20 PM", "Emma Wilson", "Family Medicine, Dr. Khan", "Confirmed"], ["3:00 PM", "Daniel Brooks", "Cardiology, Dr. Okafor", "Confirmed"], ["3:40 PM", "Priya Nair", "Dermatology online, Dr. Chen", "Pending"], ["4:30 PM", "Margaret Ellis", "Physiotherapy, Dr. Carter", "Pending"]],
  20: [["10:20 AM", "Yusuf Ali", "Dental Care, Dr. Yusuf", "Confirmed"], ["11:40 AM", "Sarah Mitchell", "Dermatology online, Dr. Chen", "Pending"]],
  22: [["9:00 AM", "James Carter", "Physiotherapy, Dr. Carter", "Confirmed"], ["10:20 AM", "Emma Wilson", "Family Medicine, Dr. Khan", "Confirmed"], ["1:40 PM", "Tom Walker", "Dental Care, Dr. Yusuf", "Completed"]],
};
const SEED_INVOICES = [
  { id: "INV-2841", patient: "Emma Wilson", label: "Family Medicine consultation", date: "19 Dec 2026", amount: 65, status: "Outstanding" },
  { id: "INV-2838", patient: "Daniel Brooks", label: "Cardiology screening and ECG", date: "19 Dec 2026", amount: 95, status: "Paid" },
  { id: "INV-2831", patient: "Margaret Ellis", label: "Physiotherapy session", date: "18 Dec 2026", amount: 55, status: "Paid" },
  { id: "INV-2824", patient: "Yusuf Ali", label: "Dental aligner review", date: "17 Dec 2026", amount: 70, status: "Outstanding" },
  { id: "INV-2819", patient: "Priya Nair", label: "Dermatology consultation", date: "16 Dec 2026", amount: 85, status: "Paid" },
  { id: "INV-2812", patient: "James Carter", label: "Orthopedics assessment", date: "15 Dec 2026", amount: 90, status: "Paid" },
];
const SEED_CONVS = [
  { id: 1, name: "Emma Wilson", image: "/images/patient-2.jpg", unread: 2, when: "2:41 PM", assignee: "Front desk", messages: [
    { from: "patient", text: "Hello, can I move my Monday visit to later in the day?", time: "2:38 PM" },
    { from: "patient", text: "Anything after 3 PM works for me.", time: "2:41 PM" }] },
  { id: 2, name: "Daniel Brooks", image: "/images/patient-3.jpg", unread: 1, when: "1:15 PM", assignee: "Front desk", messages: [
    { from: "patient", text: "My ECG report is in the portal, thank you. Do I need a follow-up?", time: "1:15 PM" }] },
  { id: 3, name: "Margaret Ellis", image: "/images/patient-4.jpg", unread: 0, when: "11:02 AM", assignee: "Dr. Carter", messages: [
    { from: "patient", text: "The knee exercises are working, I gardened all morning.", time: "10:58 AM" },
    { from: "desk", text: "Wonderful news, Margaret. Keep the twice-weekly sessions going.", time: "11:02 AM" }] },
  { id: 4, name: "New visitor", image: "", unread: 3, when: "10:47 AM", assignee: "Unassigned", messages: [
    { from: "patient", text: "Hi, do you accept Blue Cross insurance?", time: "10:45 AM" },
    { from: "patient", text: "And are Saturday dental slots available?", time: "10:47 AM" }] },
];
const SEED_NOTIFS = [
  { id: 1, title: "4 appointments need confirmation", text: "Pending requests for today and tomorrow are waiting in Appointments.", when: "20 min ago", read: false, tone: "coral" },
  { id: 2, title: "New live chat messages", text: "Emma Wilson and a new visitor are waiting for a reply.", when: "35 min ago", read: false, tone: "sand" },
  { id: 3, title: "Lab results received", text: "12 reports from the diagnostics suite are ready for review.", when: "1 hour ago", read: false, tone: "" },
  { id: 4, title: "December revenue milestone", text: "Revenue is up 16% on November with 12 days still to go.", when: "Yesterday", read: true, tone: "" },
  { id: 5, title: "Website review published", text: "A new 5 star review was added to the homepage testimonials.", when: "Yesterday", read: true, tone: "sand" },
];
const initials = (name) => name.split(" ").map((w) => w[0]).slice(0, 2).join("");
const money = (n) => `$${n.toLocaleString()}`;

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
  const cls = ["Confirmed", "Paid", "Completed"].includes(status) ? "green"
    : ["Pending", "Outstanding"].includes(status) ? "amber"
    : ["Cancelled", "Rejected"].includes(status) ? "red" : "grey";
  return <span className={`badge ${cls}`}>{status}</span>;
}
function Avatar({ patient, size = "" }) {
  return patient.image
    ? <Img className={`avatar ${size}`} src={patient.image} alt={patient.name} />
    : <span className="initials" aria-hidden="true">{initials(patient.name)}</span>;
}

export default function AdminDashboard() {
  const reduceMotion = useReducedMotion();
  const [view, setView] = useState("overview");
  const [sideOpen, setSideOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [animate, setAnimate] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [appts, setAppts] = useState(SEED_APPTS);
  const [apptTab, setApptTab] = useState("All");
  const [doctorFilter, setDoctorFilter] = useState("All doctors");
  const [serviceFilter, setServiceFilter] = useState("All services");
  const [apptSearch, setApptSearch] = useState("");
  const [patients, setPatients] = useState(PATIENTS);
  const [patientSearch, setPatientSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(PATIENTS[0]);
  const [noteDraft, setNoteDraft] = useState("");
  const [selectedDay, setSelectedDay] = useState(19);
  const [blocked, setBlocked] = useState([25, 26]);
  const [services, setServices] = useState(() => SERVICES.map((s) => ({ slug: s.slug, name: s.name, tagline: s.tagline, price: s.price, duration: s.duration, image: s.image })));
  const [editingSlug, setEditingSlug] = useState("");
  const [serviceForm, setServiceForm] = useState({ name: "", tagline: "", price: "", duration: "30 min" });
  const [invoices, setInvoices] = useState(SEED_INVOICES);
  const [invoiceForm, setInvoiceForm] = useState({ patient: "Emma Wilson", label: "", amount: "" });
  const [convs, setConvs] = useState(SEED_CONVS);
  const [activeConv, setActiveConv] = useState(1);
  const [chatDraft, setChatDraft] = useState("");
  const [notifs, setNotifs] = useState(SEED_NOTIFS);
  const [cms, setCms] = useState({
    hero: "Healthcare, beautifully reimagined.",
    heroSub: "Book same-day appointments, consult by secure video and manage your care in one calm portal.",
    clinic: `${BRAND.address} · ${BRAND.hours}`,
    faq: "How do I book my first appointment? Choose a service and doctor, pick a date and time, and confirm in about two minutes.",
  });
  const [cmsOpen, setCmsOpen] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => { const t = setTimeout(() => setAnimate(true), 120); return () => clearTimeout(t); }, []);
  useEffect(() => () => clearTimeout(toastTimer.current), []);
  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 3400);
  };
  const go = (id) => { setView(id); setSideOpen(false); window.scrollTo({ top: 0 }); };
  const unreadNotifs = notifs.filter((n) => !n.read).length;
  const unreadChats = convs.reduce((sum, c) => sum + c.unread, 0);
  const pendingCount = appts.filter((a) => a.status === "Pending").length;

  const setApptStatus = (id, status) => {
    setAppts((list) => list.map((a) => (a.id === id ? { ...a, status } : a)));
    const a = appts.find((x) => x.id === id);
    showToast(`${a.patient} appointment ${status.toLowerCase()}. The patient has been notified.`);
  };
  const rescheduleAppt = (id) => {
    setAppts((list) => list.map((a) => (a.id === id ? { ...a, date: "Sat, 27 Dec", time: "11:40 AM", status: "Confirmed" } : a)));
    showToast("Appointment moved to Sat, 27 Dec at 11:40 AM and confirmed.");
  };
  const filteredAppts = useMemo(() => appts.filter((a) =>
    (apptTab === "All" || a.status === apptTab) &&
    (doctorFilter === "All doctors" || a.doctor === doctorFilter) &&
    (serviceFilter === "All services" || a.service === serviceFilter) &&
    (`${a.patient} ${a.doctor} ${a.service}`.toLowerCase().includes(apptSearch.toLowerCase()))
  ), [appts, apptTab, doctorFilter, serviceFilter, apptSearch]);
  const filteredPatients = patients.filter((p) => `${p.name} ${p.condition} ${p.plan}`.toLowerCase().includes(patientSearch.toLowerCase()));
  const outstanding = invoices.filter((i) => i.status === "Outstanding");
  const conv = convs.find((c) => c.id === activeConv) || convs[0];

  const addNote = (e) => {
    e.preventDefault();
    if (!noteDraft.trim()) return;
    const updated = { ...selectedPatient, notes: [noteDraft.trim(), ...selectedPatient.notes] };
    setSelectedPatient(updated);
    setPatients((list) => list.map((p) => (p.id === updated.id ? updated : p)));
    setNoteDraft("");
    showToast(`Note added to ${selectedPatient.name} record.`);
  };
  const saveService = (e) => {
    e.preventDefault();
    const price = Math.max(0, Number(serviceForm.price) || 0);
    if (editingSlug) {
      setServices((list) => list.map((s) => (s.slug === editingSlug ? { ...s, ...serviceForm, price } : s)));
      showToast(`${serviceForm.name} updated on the website.`);
    } else {
      setServices((list) => [...list, { slug: `svc-${Date.now()}`, ...serviceForm, price, image: "/images/clinic-interior.jpg" }]);
      showToast(`${serviceForm.name} added to services.`);
    }
    setEditingSlug("");
    setServiceForm({ name: "", tagline: "", price: "", duration: "30 min" });
  };
  const generateInvoice = (e) => {
    e.preventDefault();
    const amount = Math.max(0, Number(invoiceForm.amount) || 0);
    const id = `INV-${2842 + invoices.length}`;
    setInvoices((list) => [{ id, patient: invoiceForm.patient, label: invoiceForm.label || "Consultation", date: "19 Dec 2026", amount, status: "Outstanding" }, ...list]);
    setInvoiceForm({ patient: "Emma Wilson", label: "", amount: "" });
    showToast(`Invoice ${id} generated and sent to ${invoiceForm.patient}.`);
  };
  const sendChat = (text) => {
    const value = (text ?? chatDraft).trim();
    if (!value) return;
    setConvs((list) => list.map((c) => (c.id === activeConv
      ? { ...c, unread: 0, when: "Now", messages: [...c.messages, { from: "desk", text: value, time: "Now" }] } : c)));
    setChatDraft("");
  };
  const openConv = (id) => {
    setActiveConv(id);
    setConvs((list) => list.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  };

  const titles = {
    overview: ["Good afternoon, Dr. Khan", "Friday, 19 December 2026 · Here is your clinic at a glance."],
    appointments: ["Appointments", `${pendingCount} requests waiting for confirmation.`],
    patients: ["Patients", "Directory, history, documents and clinical notes."],
    calendar: ["Calendar", "December 2026 · Today is Friday the 19th."],
    services: ["Services", "Prices and durations shown on the public website."],
    finances: ["Finances", "Revenue, payments and outstanding invoices."],
    chat: ["Live Chat", "Website conversations with patients and visitors."],
    website: ["Website", "Edit homepage, services, doctors, testimonials and FAQs."],
    notifications: ["Notifications", "Everything that needs your attention today."],
  };

  return (
    <div className="dash">
      {sideOpen && <button className="dash-scrim" aria-label="Close menu" onClick={() => setSideOpen(false)} />}
      <aside className={`dash-side ${sideOpen ? "open" : ""}`}>
        <Logo />
        <p className="side-label">Clinic admin</p>
        {NAV.map((n) => (
          <button key={n.id} className={`dash-link ${view === n.id ? "on" : ""}`} onClick={() => go(n.id)}>
            <n.icon size={19} /> {n.label}
            {n.id === "appointments" && pendingCount > 0 && <span className="count">{pendingCount}</span>}
            {n.id === "chat" && unreadChats > 0 && <span className="count">{unreadChats}</span>}
            {n.id === "notifications" && unreadNotifs > 0 && <span className="count">{unreadNotifs}</span>}
          </button>
        ))}
        <p className="side-label">Clinic</p>
        <Link className="dash-link" to="/"><ArrowLeft size={19} /> Back to website</Link>
        <Link className="dash-link" to="/patient"><Users size={19} /> Patient portal</Link>
        <div className="side-user">
          <Img className="avatar" src={DOCTORS[0].image} alt="Dr. Amara Khan" />
          <div><strong>Dr. Amara Khan</strong><span>Clinic director<br />Family Medicine</span></div>
        </div>
      </aside>

      <main className="dash-main">
        <div className="dash-top">
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <button className="dash-burger" aria-label="Open menu" onClick={() => setSideOpen(true)}><Menu size={20} /></button>
            <div><h1>{titles[view][0]}</h1><p className="sub">{titles[view][1]}</p></div>
          </div>
          <div className="dash-top-actions">
            <label className="search-box"><Search size={17} color="var(--mut)" />
              <input placeholder="Search patients, services..." value={globalSearch}
                onChange={(e) => { setGlobalSearch(e.target.value); setPatientSearch(e.target.value); setApptSearch(e.target.value); }}
                onFocus={() => { if (view === "overview") go("patients"); }} aria-label="Search" />
            </label>
            <button className="icon-btn bell-wrap" aria-label="Notifications" onClick={() => go("notifications")}>
              <Bell size={18} />{unreadNotifs > 0 && <span className="bell-dot">{unreadNotifs}</span>}
            </button>
            <span className="chip"><CalendarDays size={15} /> Fri, 19 Dec 2026</span>
          </div>
        </div>

        {view === "overview" && (
          <>
            <div className="stat-grid">
              {[
                { icon: CalendarDays, label: "Today's appointments", value: "18", delta: "4 still to confirm", down: false },
                { icon: Users, label: "Total patients", value: "4,820", delta: "+126 this month", down: false },
                { icon: DollarSign, label: "December revenue", value: "$92,400", delta: "+16% vs November", down: false },
                { icon: Star, label: "Patient satisfaction", value: "98%", delta: "2,400+ verified reviews", down: false },
              ].map((s, i) => (
                <motion.div key={s.label} className="card stat-card" initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : i * 0.07 }}>
                  <div className="top"><span className="lbl">{s.label}</span><span className="icon-tile" style={{ width: 44, height: 44, borderRadius: 14 }}><s.icon size={20} /></span></div>
                  <p className="num">{s.value}</p>
                  <p className={`delta ${s.down ? "down" : ""}`}><TrendingUp size={14} style={{ verticalAlign: -2 }} /> {s.delta}</p>
                </motion.div>
              ))}
            </div>
            <div className="two-col">
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Revenue, last 12 months</h2><span className="badge green">+16% in Dec</span></div>
                <div className="chart-wrap">
                  <div className="bars">
                    {REVENUE.map((v, i) => (
                      <div className="bar-col" key={MONTHS[i]} title={`${MONTHS[i]}: $${v}k`}>
                        <div className={`bar ${i === 11 ? "alt" : ""}`} style={{ height: animate ? `${(v / 100) * 100}%` : "2%" }} />
                        <span className="bar-lbl">{MONTHS[i]}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="muted" style={{ fontSize: ".9rem" }}>December is on track to be the strongest month of the year at $92.4k.</p>
              </section>
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Appointment mix</h2><span className="muted">December</span></div>
                <div className="donut-flex">
                  <div className="donut" style={{ background: "conic-gradient(var(--teal) 0 46%, var(--aqua) 46% 80%, var(--amber) 80% 100%)" }}>
                    <div className="donut-hole"><div><strong style={{ fontFamily: "var(--head)", fontSize: "1.5rem" }}>642</strong><br /><span className="muted" style={{ fontSize: ".82rem" }}>visits</span></div></div>
                  </div>
                  <ul className="legend">
                    <li><span className="sw" style={{ background: "var(--teal)" }} /> In person <span className="val">46%</span></li>
                    <li><span className="sw" style={{ background: "var(--aqua)" }} /> Online video <span className="val">34%</span></li>
                    <li><span className="sw" style={{ background: "var(--amber)" }} /> Follow-up <span className="val">20%</span></li>
                  </ul>
                </div>
              </section>
            </div>
            <div className="two-col even">
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Recent activity</h2><button className="btn btn-ghost sm" onClick={() => go("notifications")}>All notifications</button></div>
                {[
                  ["", CalendarDays, "Priya Nair booked Dermatology online", "12 minutes ago"],
                  ["sand", MessageCircle, "New live chat from Emma Wilson", "24 minutes ago"],
                  ["", CreditCard, "Invoice INV-2838 paid by Daniel Brooks", "41 minutes ago"],
                  ["coral", FileText, "12 lab reports ready for review", "1 hour ago"],
                  ["", Star, "New 5 star review for Dr. Chen", "2 hours ago"],
                ].map(([tone, Icon, text, when]) => (
                  <div className="list-row" key={text}>
                    <span className={`activity-ic ${tone}`}><Icon size={19} /></span>
                    <div style={{ flex: 1, minWidth: 0 }}><strong>{text}</strong><br /><span className="muted">{when}</span></div>
                  </div>
                ))}
              </section>
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Still to confirm today</h2><button className="btn btn-ghost sm" onClick={() => go("appointments")}>Open appointments</button></div>
                {appts.filter((a) => a.status === "Pending").slice(0, 4).map((a) => (
                  <div className="list-row" key={a.id}>
                    <span className="initials">{initials(a.patient)}</span>
                    <div style={{ flex: 1, minWidth: 0 }}><strong>{a.patient}</strong><br /><span className="muted">{a.service} · {a.date} at {a.time}</span></div>
                    <button className="btn btn-primary sm" onClick={() => setApptStatus(a.id, "Confirmed")}><Check size={15} /> Confirm</button>
                  </div>
                ))}
                {pendingCount === 0 && <p className="muted">All caught up. Every request is confirmed.</p>}
              </section>
            </div>
          </>
        )}

        {view === "appointments" && (
          <section className="card panel">
            <div className="filters">
              <div className="tabs">
                {["All", "Pending", "Confirmed", "Completed", "Cancelled"].map((t) => (
                  <button key={t} className={`tab ${apptTab === t ? "on" : ""}`} onClick={() => setApptTab(t)}>
                    {t}{t !== "All" ? ` (${appts.filter((a) => a.status === t).length})` : ""}
                  </button>
                ))}
              </div>
            </div>
            <div className="filters">
              <label className="search-box"><Search size={16} color="var(--mut)" />
                <input placeholder="Search patient, doctor, service..." value={apptSearch} onChange={(e) => setApptSearch(e.target.value)} aria-label="Search appointments" /></label>
              <select className="input" value={doctorFilter} onChange={(e) => setDoctorFilter(e.target.value)} aria-label="Filter by doctor">
                <option>All doctors</option>{DOCTORS.map((d) => <option key={d.slug}>{d.name}</option>)}
              </select>
              <select className="input" value={serviceFilter} onChange={(e) => setServiceFilter(e.target.value)} aria-label="Filter by service">
                <option>All services</option>{SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}
              </select>
            </div>
            <div className="table-wrap">
              <table className="tbl">
                <thead><tr><th>Patient</th><th>Doctor</th><th>Service</th><th>Date and time</th><th>Type</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {filteredAppts.map((a) => (
                    <tr key={a.id}>
                      <td><div className="patient-cell"><span className="initials">{initials(a.patient)}</span><strong>{a.patient}</strong></div></td>
                      <td>{a.doctor}</td><td>{a.service}</td>
                      <td>{a.date}<br /><span className="muted">{a.time}</span></td>
                      <td><span className={`badge ${a.type === "Online" ? "teal" : "grey"}`}>{a.type === "Online" ? <Video size={12} /> : <MapPin size={12} />} {a.type}</span></td>
                      <td><StatusBadge status={a.status} /></td>
                      <td>
                        <div className="row-actions">
                          {a.status === "Pending" && <>
                            <button className="btn btn-primary sm" onClick={() => setApptStatus(a.id, "Confirmed")}>Accept</button>
                            <button className="icon-btn danger" title="Reject" aria-label={`Reject ${a.patient}`} onClick={() => setApptStatus(a.id, "Rejected")}><X size={16} /></button>
                          </>}
                          {a.status === "Confirmed" && <>
                            <button className="btn btn-ghost sm" onClick={() => rescheduleAppt(a.id)}>Reschedule</button>
                            <button className="icon-btn danger" title="Cancel" aria-label={`Cancel ${a.patient}`} onClick={() => setApptStatus(a.id, "Cancelled")}><Ban size={16} /></button>
                          </>}
                          {(a.status === "Completed" || a.status === "Cancelled" || a.status === "Rejected") && <span className="muted">No actions</span>}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredAppts.length === 0 && <div className="empty" style={{ marginTop: 16 }}><strong>No appointments match</strong>Try clearing a filter or search term.</div>}
          </section>
        )}

        {view === "patients" && (
          <div className="two-col">
            <section className="card panel">
              <div className="filters">
                <label className="search-box"><Search size={16} color="var(--mut)" />
                  <input placeholder="Search patients..." value={patientSearch} onChange={(e) => setPatientSearch(e.target.value)} aria-label="Search patients" /></label>
                <span className="muted">{filteredPatients.length} patients</span>
              </div>
              <div className="table-wrap">
                <table className="tbl" style={{ minWidth: 520 }}>
                  <thead><tr><th>Patient</th><th>Plan</th><th>Last visit</th><th>Visits</th><th></th></tr></thead>
                  <tbody>
                    {filteredPatients.map((p) => (
                      <tr key={p.id} style={selectedPatient.id === p.id ? { background: "#EFF9F5" } : undefined}>
                        <td><div className="patient-cell"><Avatar patient={p} /><div><strong>{p.name}</strong><span>{p.age} yrs · {p.condition}</span></div></div></td>
                        <td>{p.plan}</td><td>{p.last}</td><td>{p.visits}</td>
                        <td><button className="btn btn-ghost sm" onClick={() => setSelectedPatient(p)}>View profile</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredPatients.length === 0 && <div className="empty" style={{ marginTop: 16 }}><strong>No patients found</strong>Try a different search.</div>}
            </section>
            <section className="card panel">
              <div className="dash-profile-hero">
                <Avatar patient={selectedPatient} size="lg" />
                <div><h2 className="h3">{selectedPatient.name}</h2><p className="muted">{selectedPatient.age} yrs · {selectedPatient.gender} · {selectedPatient.plan}</p></div>
                <span className="badge green" style={{ marginLeft: "auto" }}>Active</span>
              </div>
              <div className="kv"><span>Phone</span><strong>{selectedPatient.phone}</strong></div>
              <div className="kv"><span>Email</span><strong>{selectedPatient.email}</strong></div>
              <div className="kv"><span>Condition</span><strong>{selectedPatient.condition}</strong></div>
              <div className="kv"><span>Allergies</span><strong>{selectedPatient.allergy}</strong></div>
              <h3 className="h3" style={{ margin: "20px 0 6px" }}>Previous appointments</h3>
              {appts.filter((a) => a.patient === selectedPatient.name).length
                ? appts.filter((a) => a.patient === selectedPatient.name).map((a) => (
                  <div className="list-row" key={a.id}>
                    <div style={{ flex: 1, minWidth: 0 }}><strong>{a.service}</strong><br /><span className="muted">{a.doctor} · {a.date} at {a.time}</span></div>
                    <StatusBadge status={a.status} />
                  </div>))
                : <p className="muted">No appointments on file this month.</p>}
              <h3 className="h3" style={{ margin: "20px 0 6px" }}>Documents and prescriptions</h3>
              {[["Latest lab report", "Reviewed, 9 Dec 2026"], ["Prescription summary", "2 active medicines"], ["Insurance verification", selectedPatient.plan]].map(([t, s]) => (
                <div className="list-row" key={t}>
                  <span className="doc-ic"><FileText size={19} /></span>
                  <div style={{ flex: 1, minWidth: 0 }}><strong>{t}</strong><br /><span className="muted">{s}</span></div>
                  <button className="icon-btn" aria-label={`Download ${t}`} onClick={() => showToast(`Preparing ${t} for ${selectedPatient.name}.`)}><Download size={16} /></button>
                </div>
              ))}
              <h3 className="h3" style={{ margin: "20px 0 6px" }}>Clinical notes</h3>
              {selectedPatient.notes.map((n, i) => (
                <div className="list-row" key={i}><div style={{ flex: 1 }}><p>{n}</p><span className="muted" style={{ fontSize: ".84rem" }}>Dr. Khan · clinic note</span></div></div>
              ))}
              <form onSubmit={addNote} style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
                <input className="input" style={{ flex: 1, minWidth: 180 }} placeholder="Add a clinical note..." value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)} aria-label="Add a clinical note" />
                <button className="btn btn-primary sm" type="submit"><Plus size={15} /> Add note</button>
              </form>
            </section>
          </div>
        )}

        {view === "calendar" && (
          <div className="two-col">
            <section className="card panel">
              <div className="panel-head">
                <h2 className="h3">December 2026</h2>
                <div className="row-actions">
                  <span className="badge teal">Today, Fri 19</span>
                  <button className="btn btn-ghost sm" onClick={() => {
                    setBlocked((b) => (b.includes(selectedDay) ? b.filter((d) => d !== selectedDay) : [...b, selectedDay]));
                    showToast(blocked.includes(selectedDay) ? `December ${selectedDay} reopened for bookings.` : `December ${selectedDay} blocked. Online booking is closed that day.`);
                  }}>
                    <Ban size={15} /> {blocked.includes(selectedDay) ? `Unblock Dec ${selectedDay}` : `Block Dec ${selectedDay}`}
                  </button>
                </div>
              </div>
              <div className="cal-head">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d}>{d}</span>)}</div>
              <div className="cal-grid">
                {Array.from({ length: 35 }, (_, i) => {
                  const day = i + 1;
                  const inMonth = day <= 31;
                  const shown = inMonth ? day : day - 31;
                  return (
                    <button key={i} type="button"
                      className={`cal-cell ${!inMonth ? "dim" : ""} ${day === 19 ? "today" : ""} ${selectedDay === day && inMonth ? "sel" : ""} ${blocked.includes(day) && inMonth ? "blocked" : ""}`}
                      onClick={() => inMonth && setSelectedDay(day)} aria-label={`December ${shown}`}>
                      <span className="dnum">{shown}</span>
                      {inMonth && blocked.includes(day) && <div className="cal-ev coral">Blocked</div>}
                      {inMonth && (CAL_EVENTS[day] || []).map((ev) => <div key={ev.t} className={`cal-ev ${ev.c}`}>{ev.t}</div>)}
                    </button>
                  );
                })}
              </div>
              <ul className="legend" style={{ marginTop: 18, display: "flex", gap: 18, flexWrap: "wrap" }}>
                <li><span className="sw" style={{ background: "var(--mint)" }} /> Confirmed</li>
                <li><span className="sw" style={{ background: "var(--sand)" }} /> Online</li>
                <li><span className="sw" style={{ background: "#FBE3DC" }} /> Needs review</li>
                <li><span className="sw" style={{ background: "repeating-linear-gradient(45deg,#FBF3EC,#FBF3EC 4px,#F6E9DA 4px,#F6E9DA 8px)" }} /> Blocked</li>
              </ul>
            </section>
            <div>
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Schedule, {selectedDay} December</h2>{blocked.includes(selectedDay) && <span className="badge red">Blocked</span>}</div>
                {(DAY_SCHEDULE[selectedDay] || []).length
                  ? DAY_SCHEDULE[selectedDay].map(([time, name, what, status]) => (
                    <div className="list-row" key={time + name}>
                      <span className="chip" style={{ flex: "none" }}>{time}</span>
                      <div style={{ flex: 1, minWidth: 0 }}><strong>{name}</strong><br /><span className="muted">{what}</span></div>
                      <StatusBadge status={status} />
                    </div>))
                  : <p className="muted">{blocked.includes(selectedDay) ? "This date is blocked for bookings." : "No appointments listed for this day yet. Online booking is open."}</p>}
              </section>
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Doctor availability today</h2></div>
                {DOCTORS.map((d) => (
                  <div className="list-row" key={d.slug}>
                    <Img className="avatar sm" src={d.image} alt={d.name} />
                    <div style={{ flex: 1, minWidth: 0 }}><strong>{d.name}</strong><br /><span className="muted">{d.specialty} · {d.times[0]}</span></div>
                    <span className={`badge ${d.availability.includes("today") ? "green" : "amber"}`}>{d.availability}</span>
                  </div>
                ))}
              </section>
            </div>
          </div>
        )}

        {view === "services" && (
          <div className="two-col">
            <section className="card panel">
              <div className="panel-head"><h2 className="h3">Clinic services</h2><span className="muted">{services.length} live on website</span></div>
              <div className="table-wrap">
                <table className="tbl" style={{ minWidth: 560 }}>
                  <thead><tr><th>Service</th><th>Price</th><th>Duration</th><th>Actions</th></tr></thead>
                  <tbody>
                    {services.map((s) => (
                      <tr key={s.slug}>
                        <td><div className="patient-cell"><Img className="avatar" style={{ borderRadius: 14 }} src={s.image} alt={s.name} /><div><strong>{s.name}</strong><span>{s.tagline}</span></div></div></td>
                        <td><strong>${s.price}</strong></td><td>{s.duration}</td>
                        <td><div className="row-actions">
                          <button className="icon-btn" title="Edit" aria-label={`Edit ${s.name}`} onClick={() => { setEditingSlug(s.slug); setServiceForm({ name: s.name, tagline: s.tagline, price: String(s.price), duration: s.duration }); }}>
                            <Pencil size={16} /></button>
                          <button className="icon-btn danger" title="Remove" aria-label={`Remove ${s.name}`} onClick={() => { setServices((list) => list.filter((x) => x.slug !== s.slug)); showToast(`${s.name} removed from the website.`); }}>
                            <Trash2 size={16} /></button>
                        </div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {services.length === 0 && <div className="empty" style={{ marginTop: 16 }}><strong>No services yet</strong>Add your first service with the form.</div>}
            </section>
            <section className="card panel">
              <div className="panel-head"><h2 className="h3">{editingSlug ? "Edit service" : "Add a service"}</h2>{editingSlug && <span className="badge amber">Editing</span>}</div>
              <form className="form" onSubmit={saveService}>
                <label>Service name<input className="input" required placeholder="e.g. Nutrition Coaching" value={serviceForm.name} onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })} /></label>
                <label>Tagline<input className="input" placeholder="Short line shown on the website" value={serviceForm.tagline} onChange={(e) => setServiceForm({ ...serviceForm, tagline: e.target.value })} /></label>
                <div className="form-grid">
                  <label>Price in dollars<input className="input" type="number" min="0" required placeholder="75" value={serviceForm.price} onChange={(e) => setServiceForm({ ...serviceForm, price: e.target.value })} /></label>
                  <label>Duration
                    <select className="input" value={serviceForm.duration} onChange={(e) => setServiceForm({ ...serviceForm, duration: e.target.value })}>
                      {["20 min", "30 min", "40 min", "45 min", "50 min", "60 min"].map((d) => <option key={d}>{d}</option>)}
                    </select></label>
                </div>
                <button className="btn btn-primary" type="submit">{editingSlug ? "Save changes" : <><Plus size={16} /> Add service</>}</button>
                {editingSlug && <button className="btn btn-ghost" type="button" onClick={() => { setEditingSlug(""); setServiceForm({ name: "", tagline: "", price: "", duration: "30 min" }); }}>Cancel editing</button>}
              </form>
            </section>
          </div>
        )}

        {view === "finances" && (
          <>
            <div className="stat-grid">
              {[
                { icon: DollarSign, label: "December revenue", value: "$92,400", delta: "+16% vs November" },
                { icon: Receipt, label: "Invoices issued", value: "642", delta: "Average $144 per visit" },
                { icon: CreditCard, label: "Outstanding", value: money(outstanding.reduce((s, i) => s + i.amount, 0)), delta: `${outstanding.length} invoices awaiting payment` },
                { icon: TrendingUp, label: "Online share", value: "34%", delta: "Video visits keep growing" },
              ].map((s) => (
                <div key={s.label} className="card stat-card">
                  <div className="top"><span className="lbl">{s.label}</span><span className="icon-tile" style={{ width: 44, height: 44, borderRadius: 14 }}><s.icon size={20} /></span></div>
                  <p className="num">{s.value}</p><p className="delta">{s.delta}</p>
                </div>
              ))}
            </div>
            <div className="two-col">
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Revenue by visit type</h2>
                  <span className="muted" style={{ display: "flex", gap: 14 }}>
                    <span><span className="sw" style={{ display: "inline-block", width: 11, height: 11, borderRadius: 3, background: "var(--teal)", marginRight: 6 }} />In person</span>
                    <span><span className="sw" style={{ display: "inline-block", width: 11, height: 11, borderRadius: 3, background: "var(--amber)", marginRight: 6 }} />Online</span>
                  </span></div>
                <div className="chart-wrap">
                  <div className="bars" style={{ minWidth: 420 }}>
                    {FINANCE.map((f) => (
                      <div className="bar-col" key={f.m}>
                        <div className="bar-pair">
                          <div className="bar" title={`${f.m} in person $${f.visits}k`} style={{ height: animate ? `${f.visits}%` : "2%" }} />
                          <div className="bar alt" title={`${f.m} online $${f.online}k`} style={{ height: animate ? `${f.online}%` : "2%" }} />
                        </div>
                        <span className="bar-lbl">{f.m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
              <section className="card panel">
                <div className="panel-head"><h2 className="h3">Generate invoice</h2><Receipt size={19} color="var(--teal)" /></div>
                <form className="form" onSubmit={generateInvoice}>
                  <label>Patient
                    <select className="input" value={invoiceForm.patient} onChange={(e) => setInvoiceForm({ ...invoiceForm, patient: e.target.value })}>
                      {PATIENTS.map((p) => <option key={p.id}>{p.name}</option>)}
                    </select></label>
                  <label>Description<input className="input" required placeholder="e.g. Cardiology follow-up" value={invoiceForm.label} onChange={(e) => setInvoiceForm({ ...invoiceForm, label: e.target.value })} /></label>
                  <label>Amount in dollars<input className="input" type="number" min="1" required placeholder="95" value={invoiceForm.amount} onChange={(e) => setInvoiceForm({ ...invoiceForm, amount: e.target.value })} /></label>
                  <button className="btn btn-primary" type="submit"><Plus size={16} /> Generate and send</button>
                </form>
                <h3 className="h3" style={{ margin: "22px 0 6px" }}>Outstanding payments</h3>
                {outstanding.length ? outstanding.map((i) => (
                  <div className="list-row" key={i.id}>
                    <div style={{ flex: 1, minWidth: 0 }}><strong>{i.patient} · ${i.amount}</strong><br /><span className="muted">{i.id} · {i.label}</span></div>
                    <button className="btn btn-ghost sm" onClick={() => showToast(`Payment reminder sent to ${i.patient}.`)}>Send reminder</button>
                  </div>
                )) : <p className="muted">Nothing outstanding. Every invoice is paid.</p>}
              </section>
            </div>
            <section className="card panel">
              <div className="panel-head"><h2 className="h3">Recent payments</h2><span className="muted">Latest first</span></div>
              <div className="table-wrap">
                <table className="tbl">
                  <thead><tr><th>Invoice</th><th>Patient</th><th>Description</th><th>Date</th><th>Amount</th><th>Status</th><th></th></tr></thead>
                  <tbody>
                    {invoices.map((i) => (
                      <tr key={i.id}>
                        <td><strong>{i.id}</strong></td><td>{i.patient}</td><td>{i.label}</td><td>{i.date}</td>
                        <td><strong>${i.amount}.00</strong></td><td><StatusBadge status={i.status} /></td>
                        <td>{i.status === "Outstanding"
                          ? <button className="btn btn-primary sm" onClick={() => { setInvoices((list) => list.map((x) => (x.id === i.id ? { ...x, status: "Paid" } : x))); showToast(`${i.id} marked as paid.`); }}>Mark paid</button>
                          : <button className="icon-btn" aria-label={`Download ${i.id}`} onClick={() => showToast(`Invoice ${i.id} is downloading.`)}><Download size={16} /></button>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {view === "chat" && (
          <div className="chat-layout">
            <div className="conv-list">
              {convs.map((c) => (
                <button key={c.id} className={`conv ${activeConv === c.id ? "on" : ""}`} onClick={() => openConv(c.id)}>
                  {c.image ? <Img className="avatar" src={c.image} alt={c.name} /> : <span className="initials">{initials(c.name)}</span>}
                  <span className="grow">
                    <strong>{c.name}</strong>
                    <p>{c.messages[c.messages.length - 1].text}</p>
                    <span className="muted" style={{ fontSize: ".8rem" }}>Assigned to {c.assignee}</span>
                  </span>
                  <span style={{ display: "grid", gap: 6, justifyItems: "end" }}>
                    <span className="when">{c.when}</span>
                    {c.unread > 0 && <span className="count" style={{ background: "var(--coral)", color: "#fff", fontSize: ".72rem", fontWeight: 800, borderRadius: 999, padding: "2px 8px" }}>{c.unread}</span>}
                  </span>
                </button>
              ))}
            </div>
            <div className="thread">
              <div className="thread-head">
                {conv.image ? <Img className="avatar" src={conv.image} alt={conv.name} /> : <span className="initials">{initials(conv.name)}</span>}
                <div style={{ flex: 1, minWidth: 140 }}><strong>{conv.name}</strong><br /><span className="muted" style={{ fontSize: ".86rem" }}>Website live chat · usually replies in minutes</span></div>
                <label style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 600, fontSize: ".88rem" }}>Assign to
                  <select className="input" style={{ width: "auto", padding: "9px 12px", borderRadius: 999 }} value={conv.assignee}
                    onChange={(e) => { setConvs((list) => list.map((c) => (c.id === conv.id ? { ...c, assignee: e.target.value } : c))); showToast(`Conversation assigned to ${e.target.value}.`); }}>
                    {["Front desk", "Dr. Khan", "Dr. Chen", "Dr. Carter", "Unassigned"].map((a) => <option key={a}>{a}</option>)}
                  </select></label>
              </div>
              <div className="thread-body">
                {conv.messages.map((m, i) => (
                  <div key={i} className={`bubble ${m.from === "desk" ? "user" : "bot"}`}>{m.text}
                    <span className="time">{m.from === "desk" ? "Front desk" : conv.name} · {m.time}</span></div>
                ))}
              </div>
              <div className="quick-replies">
                {["Yes, we accept your insurance and verify cover before your visit.", "Saturday slots are open, shall I book one for you?", "Your results are in your patient portal now."].map((q) => (
                  <button key={q} onClick={() => sendChat(q)}>{q}</button>
                ))}
              </div>
              <form className="chat-input" onSubmit={(e) => { e.preventDefault(); sendChat(); }}>
                <input placeholder={`Reply to ${conv.name} as front desk...`} value={chatDraft} onChange={(e) => setChatDraft(e.target.value)} aria-label="Reply message" />
                <button className="send-btn" type="submit" aria-label="Send reply"><Send size={18} /></button>
              </form>
            </div>
          </div>
        )}

        {view === "website" && (
          <>
            <div className="cms-grid">
              {[
                { id: "hero", title: "Homepage hero", img: "/images/hero.jpg", field: "hero", text: cms.heroSub },
                { id: "services", title: "Services page", img: SERVICES[0].image, text: `${services.length} services live. Prices update here and on the public site together.`, action: () => go("services"), cta: "Manage services" },
                { id: "doctors", title: "Doctors page", img: DOCTORS[0].image, text: `${DOCTORS.length} featured specialists with ratings, fees and availability.`, action: () => showToast("Doctor profiles open in the website editor."), cta: "Edit profiles" },
                { id: "testimonials", title: "Testimonials", img: TESTIMONIALS[1].image, text: `"${TESTIMONIALS[1].text}" ${TESTIMONIALS[1].name}, ${TESTIMONIALS[1].service}.`, action: () => showToast("Testimonial moderation opened. 3 reviews awaiting approval."), cta: "Moderate reviews" },
                { id: "clinic", title: "Clinic information", img: "/images/clinic-interior.jpg", field: "clinic", text: `${BRAND.phone} · ${BRAND.email}` },
                { id: "faq", title: "FAQs", img: "/images/facility-lounge.jpg", field: "faq", text: "Booking, insurance, online consults and privacy answers." },
              ].map((card) => (
                <section key={card.id} className="card cms-card">
                  <Img src={card.img} alt={card.title} />
                  <h2 className="h3">{card.title}</h2>
                  <p>{card.id === "hero" ? cms.hero : card.text}</p>
                  {card.field && cmsOpen === card.id ? (
                    <form className="form" onSubmit={(e) => { e.preventDefault(); setCmsOpen(""); showToast(`${card.title} published to the website.`); }}>
                      <textarea className="input" rows={3} value={cms[card.field]} onChange={(e) => setCms({ ...cms, [card.field]: e.target.value })} aria-label={`Edit ${card.title}`} />
                      {card.id === "hero" && <textarea className="input" rows={3} value={cms.heroSub} onChange={(e) => setCms({ ...cms, heroSub: e.target.value })} aria-label="Edit hero subheading" />}
                      <div className="row-actions">
                        <button className="btn btn-primary sm" type="submit">Publish</button>
                        <button className="btn btn-ghost sm" type="button" onClick={() => setCmsOpen("")}>Cancel</button>
                      </div>
                    </form>
                  ) : (
                    <button className="btn btn-ghost sm" style={{ alignSelf: "flex-start" }}
                      onClick={() => (card.action ? card.action() : setCmsOpen(card.id))}>
                      <Pencil size={15} /> {card.cta || "Edit content"}
                    </button>
                  )}
                </section>
              ))}
            </div>
            <p className="muted" style={{ marginTop: 20 }}>Changes publish instantly to the public website. Every edit keeps a version history you can restore.</p>
          </>
        )}

        {view === "notifications" && (
          <section className="card panel">
            <div className="panel-head">
              <h2 className="h3">All notifications</h2>
              <button className="btn btn-primary sm" disabled={unreadNotifs === 0}
                onClick={() => { setNotifs((n) => n.map((x) => ({ ...x, read: true }))); showToast("All notifications marked as read."); }}>
                <CheckCheck size={16} /> Mark all read
              </button>
            </div>
            {notifs.map((n) => (
              <div className="list-row" key={n.id}>
                <span className={`activity-ic ${n.tone}`}><Bell size={18} /></span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <strong>{n.title}</strong>{!n.read && <span className="badge red" style={{ marginLeft: 10 }}>New</span>}
                  <p className="muted">{n.text}</p>
                </div>
                <span className="muted" style={{ fontSize: ".84rem", flex: "none" }}>{n.when}</span>
                {!n.read && (
                  <button className="btn btn-ghost sm" onClick={() => { setNotifs((list) => list.map((x) => (x.id === n.id ? { ...x, read: true } : x))); showToast("Notification marked as read."); }}>
                    Mark read
                  </button>
                )}
              </div>
            ))}
            {unreadNotifs === 0 && <div className="form-ok" style={{ marginTop: 16 }}>You are all caught up, Dr. Khan.</div>}
          </section>
        )}
      </main>
      <Toast toast={toast} />
    </div>
  );
}
