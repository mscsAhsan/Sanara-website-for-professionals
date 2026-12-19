import { Link, useParams } from "react-router-dom";
import {
  ArrowRight, Award, CalendarCheck, Check, ChevronRight, Clock, Home,
  Languages, Star, Stethoscope,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHead from "../components/SectionHead";
import { DOCTORS, SERVICES } from "../data";
import Img from "../components/Img";

function Stars({ rating = 5, size = 16 }) {
  return (
    <span className="stars" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} fill={i < Math.round(rating) ? "currentColor" : "none"} strokeWidth={1.8} />
      ))}
    </span>
  );
}

export default function DoctorDetail() {
  const { slug } = useParams();
  const doctor = DOCTORS.find((d) => d.slug === slug);

  if (!doctor) {
    return (
      <section className="notfound">
        <div className="container">
          <div className="big grad">404</div>
          <h1 className="h2" style={{ margin: "18px 0 14px" }}>We could not find that doctor</h1>
          <p className="muted" style={{ maxWidth: 480, margin: "0 auto 30px" }}>
            The profile you are looking for may have moved. Browse the full team
            to find the right specialist.
          </p>
          <div className="hero-btns" style={{ justifyContent: "center" }}>
            <Link to="/doctors" className="btn btn-primary">View all doctors</Link>
            <Link to="/" className="btn btn-ghost"><Home size={17} /> Back home</Link>
          </div>
        </div>
      </section>
    );
  }

  const service = SERVICES.find((s) => s.slug === doctor.serviceSlug);
  const related = DOCTORS.filter((d) => d.slug !== doctor.slug).slice(0, 3);

  return (
    <section className="page-top" style={{ paddingBottom: 40 }}>
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={15} />
          <Link to="/doctors">Doctors</Link>
          <ChevronRight size={15} />
          <span className="crumb-now">{doctor.name}</span>
        </nav>

        <div className="profile-hero">
          <Reveal>
            <Img
              className="profile-photo"
              sizes="(max-width: 760px) 92vw, 340px"
              src={doctor.image}
              alt={`Portrait of ${doctor.name}, ${doctor.designation} at Sanara`}
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <span className={`badge ${doctor.availability.includes("today") ? "green" : "amber"}`}>
              {doctor.availability}
            </span>
            <h1 className="h1" style={{ fontSize: "clamp(2.2rem,4.4vw,3.4rem)", margin: "16px 0 8px" }}>
              {doctor.name}
            </h1>
            <p className="lead" style={{ fontSize: "1.05rem" }}>
              {doctor.designation} - {doctor.specialty}
            </p>
            <div className="pub-row pub-mt">
              <Stars rating={doctor.rating} size={18} />
              <strong>{doctor.rating.toFixed(1)}</strong>
              <span className="muted">from {doctor.reviewsCount} verified reviews</span>
            </div>
            <div className="profile-facts">
              <span className="fact"><Award size={18} /> {doctor.experience} years experience</span>
              <span className="fact"><Languages size={18} /> {doctor.languages.join(", ")}</span>
              <span className="fact"><Stethoscope size={18} /> {doctor.specialty}</span>
              {service && (
                <Link to={`/services/${service.slug}`} className="fact">
                  <ArrowRight size={18} /> {service.name} service
                </Link>
              )}
            </div>
            <p className="muted" style={{ maxWidth: 620 }}>{doctor.bio}</p>
          </Reveal>
        </div>

        <div className="detail-grid">
          <div>
            <Reveal className="detail-block">
              <h2 className="h3">Qualifications</h2>
              <ul className="checks">
                {doctor.qualifications.map((q) => (
                  <li key={q}>
                    <span className="ck"><Check size={14} strokeWidth={3} /></span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="detail-block">
              <h2 className="h3">Areas of specialisation</h2>
              <div className="chip-row">
                {doctor.specializations.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
            </Reveal>

            <Reveal className="detail-block">
              <h2 className="h3">Consultation times</h2>
              <div className="pub-stack">
                {doctor.times.map((t) => (
                  <div key={t} className="fact" style={{ justifyContent: "flex-start" }}>
                    <Clock size={18} /> {t}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="detail-block">
              <h2 className="h3">Patient reviews</h2>
              <div className="grid-2">
                {doctor.reviews.map((r) => (
                  <article key={r.name} className="card review-card">
                    <Stars rating={r.rating} />
                    <p>{r.text}</p>
                    <div className="pub-between">
                      <strong style={{ fontFamily: "var(--head)" }}>{r.name}</strong>
                      <span className="badge teal">Verified patient</span>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <aside className="card book-card">
              <div>
                <div className="muted" style={{ fontSize: ".9rem", fontWeight: 600 }}>Consultation fee</div>
                <div className="fee">${doctor.fee} <small>/ visit</small></div>
              </div>
              <span className={`badge ${doctor.availability.includes("today") ? "green" : "amber"}`} style={{ justifySelf: "start" }}>
                {doctor.availability}
              </span>
              <ul className="checks">
                {[
                  "Free reschedule up to 4 hours before",
                  "Results in your portal within 48 hours",
                  "In person or secure video follow-up",
                ].map((item) => (
                  <li key={item}>
                    <span className="ck"><Check size={14} strokeWidth={3} /></span>
                    <span style={{ fontSize: ".94rem" }}>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to={`/book?doctor=${doctor.slug}`} className="btn btn-primary block">
                <CalendarCheck size={18} /> Book Appointment
              </Link>
              <Link to="/consultation" className="btn btn-ghost block">
                Online consultation instead
              </Link>
              <p className="muted" style={{ fontSize: ".86rem", textAlign: "center" }}>
                Insurance cover verified before your visit.
              </p>
            </aside>
          </Reveal>
        </div>

        <section className="section-sm">
          <SectionHead kicker="More specialists" title="You may also like" />
          <div className="grid-3">
            {related.map((d, i) => (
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
                      <Link to={`/book?doctor=${d.slug}`} className="btn btn-primary sm">Book</Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
