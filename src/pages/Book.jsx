import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Building2, CalendarCheck, Check, CheckCircle2,
  ChevronRight, Clock, RefreshCw, ShieldCheck, Star, UserRound, Video,
} from "lucide-react";
import { DOCTORS, SERVICES, TIME_SLOTS } from "../data";
import { BRAND } from "../config";
import "../styles/interactive.css";

const STEPS = ["Service", "Doctor", "Date", "Time", "Your details", "Visit type", "Review", "Confirm"];
const TYPES = [
  { id: "In-person", icon: Building2, title: "In-person visit", text: "Come to our City Center clinic. Concierge check-in, no queues." },
  { id: "Online consultation", icon: Video, title: "Online consultation", text: "Secure video visit from home, with prescriptions in your portal." },
  { id: "Follow-up", icon: RefreshCw, title: "Follow-up", text: "Review progress, results or medication with your doctor." },
];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function nextDays(count) {
  const days = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < count; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}
const isoDay = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const prettyDay = (d) =>
  d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

// Deterministic "already booked" slots so the grid feels real and stable.
function slotTaken(dateIso, slot, index) {
  if (!dateIso) return false;
  let h = 0;
  const s = `${dateIso}-${slot}`;
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) % 997;
  return (h + index) % 5 === 0;
}

export default function Book() {
  const [params] = useSearchParams();
  const paramDoctor = DOCTORS.find((d) => d.slug === params.get("doctor"));
  const paramService =
    SERVICES.find((s) => s.slug === params.get("service")) ||
    (paramDoctor ? SERVICES.find((s) => s.slug === paramDoctor.serviceSlug) : null);

  const [step, setStep] = useState(paramService && paramDoctor ? 3 : paramService ? 2 : 1);
  const [serviceSlug, setServiceSlug] = useState(paramService?.slug || "");
  const [doctorSlug, setDoctorSlug] = useState(paramDoctor?.slug || "");
  const [anyDoctor, setAnyDoctor] = useState(false);
  const [dateIso, setDateIso] = useState("");
  const [time, setTime] = useState("");
  const [type, setType] = useState("");
  const [patient, setPatient] = useState({ name: "", email: "", phone: "", notes: "" });
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  const service = SERVICES.find((s) => s.slug === serviceSlug);
  const doctor = DOCTORS.find((d) => d.slug === doctorSlug);
  const serviceDoctors = useMemo(
    () => (service ? DOCTORS.filter((d) => service.doctorSlugs.includes(d.slug)) : []),
    [service]
  );
  const days = useMemo(() => nextDays(14), []);
  const chosenDate = days.find((d) => isoDay(d) === dateIso);
  const fee = doctor ? doctor.fee : service ? service.price : null;

  const patientErrors = {
    name: patient.name.trim().length < 2 ? "Please enter your full name." : "",
    email: !EMAIL_RE.test(patient.email.trim()) ? "Please enter a valid email address." : "",
    phone: patient.phone.replace(/\D/g, "").length < 7 ? "Please enter a valid phone number." : "",
  };
  const patientValid = !patientErrors.name && !patientErrors.email && !patientErrors.phone;

  const stepValid = {
    1: Boolean(service),
    2: Boolean(doctor) || anyDoctor,
    3: Boolean(dateIso),
    4: Boolean(time),
    5: patientValid,
    6: Boolean(type),
    7: true,
  }[step];

  const pickService = (slug) => {
    setServiceSlug(slug);
    const svc = SERVICES.find((s) => s.slug === slug);
    if (doctorSlug && svc && !svc.doctorSlugs.includes(doctorSlug)) {
      setDoctorSlug("");
      setAnyDoctor(false);
    }
  };
  const pickDoctor = (slug) => {
    setDoctorSlug(slug);
    setAnyDoctor(false);
  };
  const next = () => {
    if (step === 5 && !patientValid) {
      setTouched(true);
      return;
    }
    if (stepValid && step < 7) setStep(step + 1);
  };
  const back = () => step > 1 && setStep(step - 1);

  const confirm = async () => {
    setSubmitting(true);
    const payload = {
      service: service?.name || "",
      doctor: anyDoctor ? "Any available doctor" : doctor?.name || "",
      date: chosenDate ? prettyDay(chosenDate) : dateIso,
      time,
      type,
      name: patient.name.trim(),
      email: patient.email.trim(),
      phone: patient.phone.trim(),
      notes: patient.notes.trim(),
    };
    let reference = `SAN-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    let reached = false;
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.reference) {
        reference = data.reference;
        reached = true;
      }
    } catch {
      reached = false;
    }
    setSubmitting(false);
    setConfirmed({ reference, reached, ...payload });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reset = () => {
    setStep(1);
    setServiceSlug("");
    setDoctorSlug("");
    setAnyDoctor(false);
    setDateIso("");
    setTime("");
    setType("");
    setPatient({ name: "", email: "", phone: "", notes: "" });
    setTouched(false);
    setConfirmed(null);
  };

  const summaryRows = [
    ["Service", service ? service.name : "Not chosen yet"],
    ["Doctor", anyDoctor ? "Any available doctor" : doctor ? doctor.name : "Not chosen yet"],
    ["Date", chosenDate ? prettyDay(chosenDate) : "Not chosen yet"],
    ["Time", time || "Not chosen yet"],
    ["Visit type", type || "Not chosen yet"],
    ["Patient", patient.name.trim() || "Your details come later"],
  ];

  return (
    <div className="page-top">
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={15} />
            <span className="crumb-now">Book an appointment</span>
          </nav>

          <div className="book-head">
            <span className="kicker">Book in two minutes</span>
            <h1 className="h1" style={{ marginTop: 14 }}>
              Book your <span className="grad">appointment</span>
            </h1>
            <p className="lead" style={{ marginTop: 14 }}>
              Choose a service, doctor, date and time. Free rescheduling up to
              4 hours before your visit, and a confirmation in your inbox right away.
            </p>
          </div>

          <div className="step-rail" aria-label="Booking progress">
            {STEPS.map((label, i) => {
              const n = i + 1;
              const state = confirmed ? "done" : n === step ? "on" : n < step ? "done" : "";
              return (
                <span key={label} className={`step-dot ${state}`}>
                  <span className="n">{state === "done" ? <Check size={14} /> : n}</span>
                  {label}
                </span>
              );
            })}
          </div>

          <div className="book-grid">
            <div className="card book-panel">
              {confirmed ? (
                <div className="success-wrap">
                  <motion.div
                    className="success-icon"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 16 }}
                  >
                    <CheckCircle2 size={44} />
                  </motion.div>
                  <h2 className="h2">You are booked, {confirmed.name.split(" ")[0]}.</h2>
                  <p className="muted" style={{ marginTop: 12 }}>
                    {confirmed.reached
                      ? `A confirmation is on its way to ${confirmed.email}. Show this reference at check-in or keep it for your records.`
                      : `We could not reach the booking server just now, so please call us on ${BRAND.phone} to confirm this reference. Your choices are summarised below.`}
                  </p>
                  <span className="success-ref">Reference {confirmed.reference}</span>
                  <div className="success-details">
                    {[
                      ["Service", confirmed.service],
                      ["Doctor", confirmed.doctor],
                      ["Date", confirmed.date],
                      ["Time", confirmed.time],
                      ["Visit type", confirmed.type],
                      ["Fee", fee ? `$${fee}, payable at the clinic or online` : "Confirmed at check-in"],
                    ].map(([k, v]) => (
                      <div className="summary-row" key={k}>
                        <span>{k}</span>
                        <strong>{v}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="success-actions">
                    <Link className="btn btn-primary" to="/patient">
                      <CalendarCheck size={18} /> Add to patient portal
                    </Link>
                    <button type="button" className="btn btn-ghost" onClick={reset}>
                      Book another appointment
                    </button>
                  </div>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {step === 1 && (
                      <>
                        <h2 className="h3">What do you need care for?</h2>
                        <p className="step-sub">Pick a specialty. Prices are per visit and shown before you confirm.</p>
                        <div className="pick-grid">
                          {SERVICES.map((s) => (
                            <button
                              key={s.slug}
                              type="button"
                              className={`pick ${serviceSlug === s.slug ? "sel" : ""}`}
                              onClick={() => pickService(s.slug)}
                              aria-pressed={serviceSlug === s.slug}
                            >
                              <img className="avatar lg" src={s.image} alt="" loading="lazy" />
                              <span className="pick-main">
                                <span className="pick-title">{s.name}</span>
                                <span className="pick-sub">{s.tagline} - {s.duration}</span>
                              </span>
                              <span className="pick-fee">${s.price}</span>
                              <span className="pick-check">{serviceSlug === s.slug && <Check size={15} />}</span>
                            </button>
                          ))}
                        </div>
                      </>
                    )}

                    {step === 2 && (
                      <>
                        <h2 className="h3">Choose your doctor</h2>
                        <p className="step-sub">
                          {service ? `Specialists for ${service.name}.` : "Pick a service first."} Or let us match you with the earliest available doctor.
                        </p>
                        <div className="pick-grid">
                          {serviceDoctors.map((d) => (
                            <button
                              key={d.slug}
                              type="button"
                              className={`pick ${doctorSlug === d.slug ? "sel" : ""}`}
                              onClick={() => pickDoctor(d.slug)}
                              aria-pressed={doctorSlug === d.slug}
                            >
                              <img className="avatar lg" src={d.image} alt={d.name} loading="lazy" />
                              <span className="pick-main">
                                <span className="pick-title">{d.name}</span>
                                <span className="pick-sub">{d.specialty} - {d.experience} yrs experience</span>
                                <span className="pick-sub">
                                  <span className="stars"><Star size={13} fill="currentColor" /></span>{" "}
                                  {d.rating.toFixed(1)} ({d.reviewsCount} reviews) - {d.availability}
                                </span>
                              </span>
                              <span className="pick-fee">${d.fee}</span>
                              <span className="pick-check">{doctorSlug === d.slug && <Check size={15} />}</span>
                            </button>
                          ))}
                          <button
                            type="button"
                            className={`pick ${anyDoctor ? "sel" : ""}`}
                            onClick={() => { setAnyDoctor(true); setDoctorSlug(""); }}
                            aria-pressed={anyDoctor}
                          >
                            <span className="icon-tile"><UserRound size={24} /></span>
                            <span className="pick-main">
                              <span className="pick-title">Any available doctor</span>
                              <span className="pick-sub">Earliest slot, matched by our front desk</span>
                            </span>
                            <span className="pick-check">{anyDoctor && <Check size={15} />}</span>
                          </button>
                        </div>
                      </>
                    )}

                    {step === 3 && (
                      <>
                        <h2 className="h3">Pick a date</h2>
                        <p className="step-sub">We are open {BRAND.hours.toLowerCase()}. Sundays we rest, so the clinic is closed.</p>
                        <div className="date-strip">
                          {days.map((d) => {
                            const closed = d.getDay() === 0;
                            const iso = isoDay(d);
                            return (
                              <button
                                key={iso}
                                type="button"
                                disabled={closed}
                                className={`date-cell ${dateIso === iso ? "sel" : ""}`}
                                onClick={() => { setDateIso(iso); setTime(""); }}
                                aria-pressed={dateIso === iso}
                              >
                                <span className="dow">{d.toLocaleDateString("en-GB", { weekday: "short" })}</span>
                                <span className="dom">{d.getDate()}</span>
                                <span className="mon">{d.toLocaleDateString("en-GB", { month: "short" })}</span>
                                {closed && <span className="closed-tag">Closed</span>}
                              </button>
                            );
                          })}
                        </div>
                        {chosenDate && (
                          <p className="muted" style={{ marginTop: 14 }}>
                            <Clock size={15} style={{ verticalAlign: -2 }} /> {prettyDay(chosenDate)} - now choose a time.
                          </p>
                        )}
                      </>
                    )}

                    {step === 4 && (
                      <>
                        <h2 className="h3">Pick a time</h2>
                        <p className="step-sub">
                          {chosenDate ? prettyDay(chosenDate) : "Choose a date first."} Crossed-out slots are already booked.
                        </p>
                        <div className="slot-grid">
                          {TIME_SLOTS.map((slot, i) => {
                            const taken = slotTaken(dateIso, slot, i);
                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={taken}
                                className={`slot ${time === slot ? "sel" : ""}`}
                                onClick={() => setTime(slot)}
                                aria-pressed={time === slot}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}

                    {step === 5 && (
                      <>
                        <h2 className="h3">Your details</h2>
                        <p className="step-sub">We only use these for your appointment and confirmation. Nothing is shared without your consent.</p>
                        <div className="form">
                          <div className="form-grid-2">
                            <label>
                              Full name
                              <input
                                className="input"
                                value={patient.name}
                                onChange={(e) => setPatient({ ...patient, name: e.target.value })}
                                placeholder="Your full name"
                                autoComplete="name"
                              />
                              {touched && patientErrors.name && <span className="field-err">{patientErrors.name}</span>}
                            </label>
                            <label>
                              Phone
                              <input
                                className="input"
                                value={patient.phone}
                                onChange={(e) => setPatient({ ...patient, phone: e.target.value })}
                                placeholder="+1 555 000 0000"
                                autoComplete="tel"
                                inputMode="tel"
                              />
                              {touched && patientErrors.phone && <span className="field-err">{patientErrors.phone}</span>}
                            </label>
                          </div>
                          <label>
                            Email
                            <input
                              className="input"
                              type="email"
                              value={patient.email}
                              onChange={(e) => setPatient({ ...patient, email: e.target.value })}
                              placeholder="you@example.com"
                              autoComplete="email"
                            />
                            {touched && patientErrors.email && <span className="field-err">{patientErrors.email}</span>}
                          </label>
                          <label>
                            Anything we should know? <span className="muted">(optional)</span>
                            <textarea
                              className="input"
                              rows={4}
                              value={patient.notes}
                              onChange={(e) => setPatient({ ...patient, notes: e.target.value })}
                              placeholder="Reason for visit, current medication, accessibility needs..."
                            />
                          </label>
                        </div>
                      </>
                    )}

                    {step === 6 && (
                      <>
                        <h2 className="h3">How would you like to meet?</h2>
                        <p className="step-sub">In person at {BRAND.address}, or by secure video from anywhere.</p>
                        <div className="pick-grid">
                          {TYPES.map(({ id, icon: Icon, title, text }) => (
                            <button
                              key={id}
                              type="button"
                              className={`pick ${type === id ? "sel" : ""}`}
                              onClick={() => setType(id)}
                              aria-pressed={type === id}
                            >
                              <span className="icon-tile"><Icon size={24} /></span>
                              <span className="pick-main">
                                <span className="pick-title">{title}</span>
                                <span className="pick-sub">{text}</span>
                              </span>
                              <span className="pick-check">{type === id && <Check size={15} />}</span>
                            </button>
                          ))}
                        </div>
                      </>
                    )}

                    {step === 7 && (
                      <>
                        <h2 className="h3">Review and confirm</h2>
                        <p className="step-sub">Everything look right? You can go back and change any step.</p>
                        <div className="review-list">
                          {summaryRows.map(([k, v]) => (
                            <div className="summary-row" key={k}>
                              <span>{k}</span>
                              <strong>{v}</strong>
                            </div>
                          ))}
                          <div className="summary-row">
                            <span>Email</span>
                            <strong>{patient.email}</strong>
                          </div>
                          <div className="summary-row">
                            <span>Phone</span>
                            <strong>{patient.phone}</strong>
                          </div>
                          {patient.notes.trim() && (
                            <div className="summary-row">
                              <span>Notes</span>
                              <strong>{patient.notes.trim()}</strong>
                            </div>
                          )}
                        </div>
                        <p className="summary-note">
                          <ShieldCheck size={15} style={{ verticalAlign: -2 }} /> Free rescheduling or
                          cancellation up to 4 hours before your visit. Your records stay encrypted and private.
                        </p>
                      </>
                    )}

                    <div className="book-nav">
                      <button type="button" className="btn btn-ghost" onClick={back} disabled={step === 1}>
                        <ArrowLeft size={17} /> Back
                      </button>
                      {step < 7 ? (
                        <button type="button" className="btn btn-primary" onClick={next} disabled={!stepValid && step !== 5}>
                          Continue <ArrowRight size={17} />
                        </button>
                      ) : (
                        <button type="button" className="btn btn-primary" onClick={confirm} disabled={submitting}>
                          <CalendarCheck size={18} /> {submitting ? "Confirming..." : "Confirm booking"}
                        </button>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>

            <aside className="card summary-card" aria-label="Booking summary">
              <img className="summary-img" src="/images/booking-desk.jpg" alt="Sanara reception desk" loading="lazy" />
              <h3 className="h3">Your visit</h3>
              <p className="muted" style={{ fontSize: ".92rem", marginBottom: 10 }}>
                {BRAND.address} - {BRAND.hours}
              </p>
              {summaryRows.map(([k, v]) => (
                <div className="summary-row" key={k}>
                  <span>{k}</span>
                  <strong>{v}</strong>
                </div>
              ))}
              <div className="summary-fee">
                <span className="muted">Consultation fee</span>
                <span className="amount">{fee ? `$${fee}` : "-"}</span>
              </div>
              <p className="summary-note">
                Insurance verified before your visit. Pay at the clinic or online
                from your patient portal. Questions? Call{" "}
                <a href={BRAND.phoneHref} style={{ color: "var(--teal-dark)", fontWeight: 700 }}>{BRAND.phone}</a>.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
