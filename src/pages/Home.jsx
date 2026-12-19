import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { animate } from "framer-motion";
import {
  ArrowRight, Award, Baby, Bone, Brain, CalendarCheck, Check, ChevronDown, Clock,
  Eye, Flower2, HeartPulse, MapPin, Phone, Quote, ShieldCheck, Sparkles, Star,
  Stethoscope, Sun, Activity, Users, Video,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHead from "../components/SectionHead";
import { BRAND } from "../config";
import { STATS, INSURANCE, DOCTORS, SERVICES, TESTIMONIALS, FAQS, VARIANTS } from "../data";
import Img from "../components/Img";

const ICONS = { Stethoscope, Sparkles, Sun, Baby, HeartPulse, Activity, Flower2, Eye, Brain, Bone };

function Stars({ rating = 5, size = 16 }) {
  return (
    <span className="stars" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} fill={i < Math.round(rating) ? "currentColor" : "none"} strokeWidth={1.8} />
      ))}
    </span>
  );
}

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let controls;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setDisplay(value);
        return;
      }
      controls = animate(0, value, {
        duration: 1.8,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (v) => setDisplay(Math.round(v)),
      });
    };
    const inView = () => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    };
    if (inView() || !("IntersectionObserver" in window)) {
      start();
      return () => controls && controls.stop();
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          start();
          io.disconnect();
        }
      },
      { threshold: 0 }
    );
    io.observe(el);
    // Safety: never leave a stat sitting at 0 while it is on screen.
    const safety = setTimeout(() => { if (inView()) start(); }, 1500);
    return () => {
      io.disconnect();
      clearTimeout(safety);
      if (controls) controls.stop();
    };
  }, [value]);
  return (
    <span ref={ref}>
      {display.toLocaleString()}{suffix}
    </span>
  );
}

function ServiceCard({ service, delay = 0 }) {
  const Icon = ICONS[service.icon] || Stethoscope;
  return (
    <Reveal delay={delay}>
      <article className="card svc-card" style={{ height: "100%" }}>
        <div className="svc-card-img">
          <Img src={service.image} alt={`${service.name} at Sanara clinic`} loading="lazy" />
          <span className="svc-ic glass"><Icon size={23} /></span>
        </div>
        <div className="svc-card-body">
          <h3 className="h3">{service.name}</h3>
          <p>{service.tagline}. {service.description.split(".")[0]}.</p>
          <div className="svc-meta">
            <span className="price">${service.price} <small>/ visit</small></span>
            <span className="svc-dur"><Clock size={15} /> {service.duration}</span>
          </div>
          <Link to={`/services/${service.slug}`} className="pub-link">
            Learn more <ArrowRight size={16} />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}

function FaqAccordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <Reveal key={item.q} delay={i * 0.05}>
          <div className={`faq-item ${open === i ? "open" : ""}`}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              {item.q}
              <ChevronDown size={20} />
            </button>
            {open === i && <div className="faq-a">{item.a}</div>}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <Reveal className="hero-copy">
              <span className="hero-chip glass">
                <span className="pulse" /> Same-day appointments available
              </span>
              <h1 className="h1">Expert care, <span className="grad">without the wait.</span></h1>
              <p className="lead">
                Book in two minutes, see a specialist today, and manage everything
                from results to prescriptions in one calm patient portal.
              </p>
              <div className="hero-btns">
                <Link to="/book" className="btn btn-primary">
                  <CalendarCheck size={19} /> Book an Appointment
                </Link>
                <Link to="/services" className="btn btn-ghost">
                  Explore Our Services <ArrowRight size={18} />
                </Link>
              </div>
              <div className="hero-proof">
                <div className="avatar-stack" aria-hidden="true">
                  {TESTIMONIALS.map((t) => (
                    <Img key={t.name} src={t.image} alt="" sizes="48px" />
                  ))}
                </div>
                <div>
                  <Stars rating={5} />
                  <div className="hero-proof-txt">
                    <strong>4.9</strong> from 2,400+ verified reviews
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal className="hero-visual" delay={0.15}>
              <Img
                className="hero-img"
                src="/images/hero.jpg"
                alt="A Sanara doctor welcoming a patient in a bright, modern clinic"
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 980px) 92vw, 580px"
              />
              <div className="float-card glass fc-a">
                <span className="fc-icon fc-mint"><Clock size={21} /></span>
                <span>
                  <span className="fc-title">Next available today</span>
                  <span className="fc-sub" style={{ display: "block" }}>4:30 PM with Dr. Amara Khan</span>
                </span>
              </div>
              <div className="float-card glass fc-b">
                <span className="fc-icon fc-sand"><Users size={21} /></span>
                <span>
                  <span className="fc-num">128</span>
                  <span className="fc-label" style={{ display: "block" }}>appointments this week</span>
                </span>
              </div>
              <div className="float-card glass fc-c">
                <span className="fc-icon fc-coral"><Star size={21} fill="currentColor" /></span>
                <span>
                  <span className="fc-num">4.9</span>
                  <span className="fc-label" style={{ display: "block" }}>average patient rating</span>
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal className="stats-bar glass" delay={0.1}>
            {STATS.map((s) => (
              <div className="stat" key={s.label}>
                <div className="num"><Counter value={s.value} suffix={s.suffix} /></div>
                <div className="lbl">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            center
            kicker="Specialties"
            title={<>Care for every part of <span className="grad">your health</span></>}
            sub="Ten specialist services under one roof, with transparent pricing and same-week appointments as standard."
          />
          <div className="grid-3">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.slug} service={s} delay={(i % 3) * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Why choose us ---------- */}
      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <Img
                className="split-img" sizes="(max-width: 980px) 92vw, 580px"
                src="/images/why-nurse.jpg"
                alt="A Sanara nurse preparing a treatment room with care"
                loading="lazy"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <span className="kicker">Why Sanara</span>
              <h2 className="h2" style={{ margin: "14px 0 16px" }}>
                A clinic that feels <span className="grad">calm by design</span>
              </h2>
              <p className="muted" style={{ marginBottom: 24 }}>
                No queues, no rushed visits, no surprise bills. Just thoughtful
                medicine, honest pricing and follow-up that actually follows up.
              </p>
              <ul className="checks">
                {[
                  "Same-day and next-day appointments, every day we are open",
                  "Transparent prices confirmed before your treatment begins",
                  "Results, prescriptions and reminders in your patient portal",
                  "Secure video consultations for follow-ups from anywhere",
                ].map((item) => (
                  <li key={item}>
                    <span className="ck"><Check size={14} strokeWidth={3} /></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="why-grid">
            {[
              { icon: ShieldCheck, title: "Verified specialists", text: "Every doctor is credential-checked, reviewed by real patients and rated after each visit." },
              { icon: Video, title: "Care from anywhere", text: "Start online, continue in person. Your records move with you between both." },
              { icon: Clock, title: "Respect for your time", text: "Appointments start on time, and most results land in your portal within 48 hours." },
              { icon: Award, title: "Premium, not pricey", text: "Boutique surroundings and modern equipment, with prices published up front." },
            ].map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 0.08}>
                <article className="card feature-card" style={{ height: "100%" }}>
                  <span className="icon-tile"><f.icon size={25} /></span>
                  <h3 className="h3">{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Doctors intro ---------- */}
      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <span className="kicker">Meet the team</span>
              <h2 className="h2" style={{ margin: "14px 0 16px" }}>
                Doctors who <span className="grad">listen first</span>
              </h2>
              <p className="muted" style={{ marginBottom: 28 }}>
                Forty plus specialists across fifteen fields, chosen for expertise
                and for the way they explain, reassure and follow through.
              </p>
              <div className="pub-stack">
                {DOCTORS.slice(0, 3).map((d) => (
                  <Link key={d.slug} to={`/doctors/${d.slug}`} className="card mini-doc">
                    <Img src={d.image} alt={`Portrait of ${d.name}`} sizes="72px" />
                    <span className="grow">
                      <strong style={{ fontFamily: "var(--head)", display: "block" }}>{d.name}</strong>
                      <span className="muted" style={{ fontSize: ".9rem" }}>
                        {d.specialty} - {d.experience} yrs experience
                      </span>
                    </span>
                    <span className="badge green">{d.availability}</span>
                  </Link>
                ))}
              </div>
              <Link to="/doctors" className="btn btn-ghost pub-mt">
                Meet all our doctors <ArrowRight size={17} />
              </Link>
            </Reveal>
            <Reveal delay={0.1}>
              <Img
                className="split-img" sizes="(max-width: 980px) 92vw, 580px"
                src="/images/team.jpg"
                alt="The Sanara clinical team standing together in the clinic"
                loading="lazy"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Results ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            center
            kicker="Real results"
            title={<>Visible progress, <span className="grad">honestly measured</span></>}
            sub="From skin health to smile design, we photograph, measure and review your progress at every step."
          />
          <div className="grid-2">
            <Reveal>
              <article className="card result-card" style={{ height: "100%" }}>
                <Img src="/images/result-skin.jpg" alt="Healthy, glowing skin after a Sanara dermatology program" loading="lazy" />
                <div className="rc-body">
                  <span className="chip">Dermatology</span>
                  <h3 className="h3" style={{ margin: "14px 0 8px" }}>Skin that tells a better story</h3>
                  <p className="muted">
                    Personalised acne and pigmentation programs with progress photos
                    reviewed together at each visit.
                  </p>
                  <Link to="/services/dermatology" className="pub-link pub-mt">
                    Explore dermatology <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.1}>
              <article className="card result-card" style={{ height: "100%" }}>
                <Img src="/images/result-smile.jpg" alt="A confident, natural smile after Sanara dental treatment" loading="lazy" />
                <div className="rc-body">
                  <span className="chip sand">Dental Care</span>
                  <h3 className="h3" style={{ margin: "14px 0 8px" }}>Smiles designed before we begin</h3>
                  <p className="muted">
                    Digital smile previews let you see your result first, so the
                    final smile matches the plan you approved.
                  </p>
                  <Link to="/services/dental-care" className="pub-link pub-mt">
                    Explore dental care <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            center
            kicker="Patient stories"
            title={<>Loved by <span className="grad">2,400+ patients</span></>}
            sub="Verified reviews from real visits, collected after every appointment."
          />
          <div className="grid-2">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={(i % 2) * 0.08}>
                <article className="card testi-card" style={{ height: "100%" }}>
                  <div className="pub-between">
                    <Stars rating={t.rating} />
                    <Quote size={30} className="quote-mark" fill="currentColor" strokeWidth={0} />
                  </div>
                  <p>{t.text}</p>
                  <div className="testi-head">
                    <Img className="avatar lg" src={t.image} alt={`Portrait of ${t.name}`} loading="lazy" />
                    <div className="who">
                      <strong>{t.name}</strong>
                      <span>{t.service} patient</span>
                    </div>
                    <span className="badge teal">Verified</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Insurance ---------- */}
      <section className="section-sm">
        <div className="container">
          <SectionHead center kicker="Insurance" title="We work with your cover" />
        </div>
        <div className="marquee" aria-label="Accepted insurance providers">
          <div className="marquee-track">
            {[...INSURANCE, ...INSURANCE].map((name, i) => (
              <span key={`${name}-${i}`}><ShieldCheck size={19} /> {name}</span>
            ))}
          </div>
        </div>
        <div className="container">
          <p className="insurance-note">
            We verify your cover before your visit, so there are no surprises at checkout.
          </p>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            center
            kicker="Questions"
            title={<>Everything you are <span className="grad">wondering</span></>}
            sub="Booking, insurance, online visits and privacy, answered plainly."
          />
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      {/* ---------- Location ---------- */}
      <section className="section">
        <div className="container">
          <Reveal className="card location-band">
            <div className="loc-copy">
              <span className="kicker">Visit us</span>
              <h2 className="h2" style={{ margin: "14px 0 10px" }}>In the heart of the city</h2>
              <p className="muted">Step-free access, on-site parking and a lounge you will actually enjoy.</p>
              <div className="loc-rows">
                <div className="loc-row">
                  <span className="icon-tile"><MapPin size={23} /></span>
                  <span><strong>Address</strong><span>{BRAND.address}</span></span>
                </div>
                <div className="loc-row">
                  <span className="icon-tile"><Clock size={23} /></span>
                  <span><strong>Opening hours</strong><span>{BRAND.hours}</span></span>
                </div>
                <div className="loc-row">
                  <span className="icon-tile"><Phone size={23} /></span>
                  <span>
                    <strong>Call us</strong>
                    <a href={BRAND.phoneHref}>{BRAND.phone}</a>
                  </span>
                </div>
              </div>
              <div className="hero-btns">
                <Link to="/book" className="btn btn-primary">
                  <CalendarCheck size={18} /> Book an Appointment
                </Link>
                <Link to="/contact" className="btn btn-ghost">
                  Contact and directions <ArrowRight size={17} />
                </Link>
              </div>
            </div>
            <div className="loc-img">
              <Img src="/images/facility-exterior.jpg" alt="The Sanara clinic building at 128 Wellness Avenue" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Variants ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            center
            kicker="The Sanara system"
            title={<>One system, <span className="grad">every specialty</span></>}
            sub="The same calm booking, portal and care experience, adapted beautifully for every kind of practice."
          />
          <div className="gallery-grid variants-grid">
            {VARIANTS.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) * 0.07}>
                <figure style={{ margin: 0 }}>
                  <Img src={v.image} alt={`${v.title} using the Sanara care system`} loading="lazy" />
                  <figcaption className="glass">{v.title}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="variant-note pub-center">
            Dental, veterinary, cosmetic, cardiology, children&apos;s and physiotherapy
            practices all run on the same trusted foundation.
          </p>
        </div>
      </section>
    </>
  );
}
