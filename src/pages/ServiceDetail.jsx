import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Activity, ArrowRight, Baby, Bone, Brain, CalendarCheck, Check, ChevronDown,
  ChevronRight, Clock, Eye, Flower2, HeartPulse, Home, Sparkles, Star,
  Stethoscope, Sun,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHead from "../components/SectionHead";
import { DOCTORS, SERVICES } from "../data";
import Img from "../components/Img";

const ICONS = { Stethoscope, Sparkles, Sun, Baby, HeartPulse, Activity, Flower2, Eye, Brain, Bone };

const RESULTS = {
  "dental-care": {
    image: "/images/result-smile.jpg",
    alt: "A confident, natural smile after Sanara dental treatment",
    title: "Smiles designed before we begin",
    text: "Digital previews, gentle techniques and transparent estimates, so your final smile matches the plan you approved.",
  },
  dermatology: {
    image: "/images/result-skin.jpg",
    alt: "Healthy, glowing skin after a Sanara dermatology program",
    title: "Progress you can see and measure",
    text: "Progress photos reviewed together at each visit, with honest advice and no upselling along the way.",
  },
};

function FaqAccordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list" style={{ margin: 0, maxWidth: "none" }}>
      {items.map((item, i) => (
        <div key={item.q} className={`faq-item ${open === i ? "open" : ""}`}>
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
      ))}
    </div>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="notfound">
        <div className="container">
          <div className="big grad">404</div>
          <h1 className="h2" style={{ margin: "18px 0 14px" }}>We could not find that service</h1>
          <p className="muted" style={{ maxWidth: 480, margin: "0 auto 30px" }}>
            The service you are looking for may have moved. Browse all our
            specialties to find the care you need.
          </p>
          <div className="hero-btns" style={{ justifyContent: "center" }}>
            <Link to="/services" className="btn btn-primary">View all services</Link>
            <Link to="/" className="btn btn-ghost"><Home size={17} /> Back home</Link>
          </div>
        </div>
      </section>
    );
  }

  const Icon = ICONS[service.icon] || Stethoscope;
  const doctors = DOCTORS.filter((d) => service.doctorSlugs.includes(d.slug));
  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  const result = RESULTS[service.slug];

  return (
    <section className="page-top" style={{ paddingBottom: 40 }}>
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={15} />
          <Link to="/services">Services</Link>
          <ChevronRight size={15} />
          <span className="crumb-now">{service.name}</span>
        </nav>

        <div className="svc-hero">
          <Reveal>
            <span className="chip"><Icon size={16} /> {service.tagline}</span>
            <h1 className="h1" style={{ fontSize: "clamp(2.3rem,4.6vw,3.6rem)", margin: "18px 0 16px" }}>
              {service.name}
            </h1>
            <p className="lead">{service.description}</p>
            <div className="profile-facts">
              <span className="fact">
                <span className="price" style={{ fontSize: "1.15rem" }}>${service.price}</span> per visit
              </span>
              <span className="fact"><Clock size={18} /> {service.duration} appointment</span>
              <span className="fact"><CalendarCheck size={18} /> Same-week slots</span>
            </div>
            <div className="hero-btns">
              <Link to={`/book?service=${service.slug}`} className="btn btn-primary">
                <CalendarCheck size={18} /> Book {service.name}
              </Link>
              <Link to="/consultation" className="btn btn-ghost">Start online instead</Link>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <Img
              className="svc-hero-img"
              sizes="(max-width: 980px) 92vw, 560px"
              src={service.image}
              alt={`${service.name} care at the Sanara clinic`}
              loading="lazy"
            />
          </Reveal>
        </div>

        <div className="detail-grid">
          <div>
            <Reveal className="detail-block">
              <h2 className="h3">What is included</h2>
              <ul className="checks">
                {service.benefits.map((b) => (
                  <li key={b}>
                    <span className="ck"><Check size={14} strokeWidth={3} /></span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {result && (
              <Reveal className="detail-block">
                <h2 className="h3">Results at Sanara</h2>
                <article className="card results-banner">
                  <Img src={result.image} alt={result.alt} loading="lazy" />
                  <div className="rc-body">
                    <h3 className="h3" style={{ marginBottom: 8 }}>{result.title}</h3>
                    <p className="muted">{result.text}</p>
                  </div>
                </article>
              </Reveal>
            )}

            <Reveal className="detail-block">
              <h2 className="h3">Common questions</h2>
              <FaqAccordion items={service.faqs} />
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <aside className="card book-card">
              <div>
                <div className="muted" style={{ fontSize: ".9rem", fontWeight: 600 }}>{service.name} visit</div>
                <div className="fee">${service.price} <small>/ {service.duration}</small></div>
              </div>
              <ul className="checks">
                {[
                  "Price confirmed before treatment",
                  "Insurance cover verified in advance",
                  "Free reschedule up to 4 hours before",
                ].map((item) => (
                  <li key={item}>
                    <span className="ck"><Check size={14} strokeWidth={3} /></span>
                    <span style={{ fontSize: ".94rem" }}>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to={`/book?service=${service.slug}`} className="btn btn-primary block">
                <CalendarCheck size={18} /> Book Appointment
              </Link>
              <Link to="/doctors" className="btn btn-ghost block">Choose a doctor first</Link>
            </aside>
          </Reveal>
        </div>

        <section className="section-sm">
          <SectionHead
            kicker="How it works"
            title={<>Your visit, <span className="grad">step by step</span></>}
          />
          <div className="process-grid">
            {service.process.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <article className="card step-card" style={{ height: "100%" }}>
                  <div className="step-num">{i + 1}</div>
                  <h3 className="h3">{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {doctors.length > 0 && (
          <section className="section-sm">
            <SectionHead
              kicker="Your specialists"
              title={`Doctors for ${service.name}`}
            />
            <div className="grid-3">
              {doctors.map((d, i) => (
                <Reveal key={d.slug} delay={i * 0.08}>
                  <article className="card doc-card" style={{ height: "100%" }}>
                    <div className="doc-card-img">
                      <Img src={d.image} alt={`Portrait of ${d.name}, ${d.specialty} specialist`} loading="lazy" />
                      <span className={`badge doc-avail ${d.availability.includes("today") ? "green" : "amber"}`}>
                        {d.availability}
                      </span>
                    </div>
                    <div className="doc-card-body">
                      <h3 className="h3">{d.name}</h3>
                      <div className="doc-spec">{d.specialty}</div>
                      <div className="doc-meta">
                        <span>
                          <Star size={15} fill="currentColor" style={{ color: "#E9A05B" }} />
                          {d.rating.toFixed(1)} ({d.reviewsCount})
                        </span>
                        <span>{d.experience} yrs experience</span>
                        <span className="price">${d.fee} <small>/ visit</small></span>
                      </div>
                      <div className="doc-actions">
                        <Link to={`/doctors/${d.slug}`} className="btn btn-ghost sm">View Profile</Link>
                        <Link to={`/book?doctor=${d.slug}&service=${service.slug}`} className="btn btn-primary sm">Book</Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <section className="section-sm">
          <div className="pub-between" style={{ marginBottom: 36 }}>
            <div>
              <span className="kicker">Keep exploring</span>
              <h2 className="h2" style={{ marginTop: 12 }}>Related services</h2>
            </div>
            <Link to="/services" className="btn btn-ghost">
              All services <ArrowRight size={17} />
            </Link>
          </div>
          <div className="grid-3">
            {related.map((s, i) => {
              const RelIcon = ICONS[s.icon] || Stethoscope;
              return (
                <Reveal key={s.slug} delay={i * 0.08}>
                  <article className="card svc-card" style={{ height: "100%" }}>
                    <div className="svc-card-img">
                      <Img src={s.image} alt={`${s.name} treatment room at Sanara clinic`} loading="lazy" />
                      <span className="svc-ic glass"><RelIcon size={23} /></span>
                    </div>
                    <div className="svc-card-body">
                      <h3 className="h3">{s.name}</h3>
                      <p>{s.tagline}. {s.description.split(".")[0]}.</p>
                      <div className="svc-meta">
                        <span className="price">${s.price} <small>/ visit</small></span>
                        <span className="svc-dur"><Clock size={15} /> {s.duration}</span>
                      </div>
                      <Link to={`/services/${s.slug}`} className="pub-link">
                        Learn more <ArrowRight size={16} />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>
      </div>
    </section>
  );
}
