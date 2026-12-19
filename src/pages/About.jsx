import { Link } from "react-router-dom";
import {
  ArrowRight, Award, CalendarCheck, Check, HeartHandshake, Microscope,
  ShieldCheck, Star, Stethoscope, Target, Eye,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHead from "../components/SectionHead";
import { BRAND } from "../config";
import { DOCTORS, FACILITIES, GALLERY } from "../data";
import Img from "../components/Img";

function DoctorCard({ doctor, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <article className="card doc-card" style={{ height: "100%" }}>
        <div className="doc-card-img">
          <Img src={doctor.image} alt={`Portrait of ${doctor.name}, ${doctor.specialty} specialist`} loading="lazy" />
          <span className="badge green doc-avail">{doctor.availability}</span>
        </div>
        <div className="doc-card-body">
          <h3 className="h3">{doctor.name}</h3>
          <div className="doc-spec">{doctor.specialty}</div>
          <div className="doc-meta">
            <span><Star size={15} fill="currentColor" style={{ color: "#E9A05B" }} /> {doctor.rating.toFixed(1)} ({doctor.reviewsCount})</span>
            <span>{doctor.experience} yrs experience</span>
            <span className="price">${doctor.fee} <small>/ visit</small></span>
          </div>
          <div className="doc-actions">
            <Link to={`/doctors/${doctor.slug}`} className="btn btn-ghost sm">View Profile</Link>
            <Link to={`/book?doctor=${doctor.slug}`} className="btn btn-primary sm">Book</Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function About() {
  return (
    <>
      <section className="page-top">
        <div className="container">
          <Reveal className="sec-head" style={{ maxWidth: 780 }}>
            <span className="kicker">About {BRAND.name}</span>
            <h1 className="h1" style={{ margin: "16px 0 18px" }}>
              Healthcare, <span className="grad">beautifully reimagined.</span>
            </h1>
            <p className="lead">
              We started {BRAND.name} with a simple frustration: great medicine
              wrapped in a stressful experience. So we rebuilt the experience
              around the patient, from the first tap to the final follow-up.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Img
              className="about-hero-img"
              src="/images/team.jpg"
              alt="The full Sanara team of doctors and nurses in the clinic lounge"
              loading="eager"
              sizes="(max-width: 620px) 92vw, 1180px"
            />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <Reveal>
              <article className="card mv-card" style={{ height: "100%" }}>
                <span className="icon-tile"><Target size={26} /></span>
                <h2 className="h2" style={{ fontSize: "1.7rem" }}>Our mission</h2>
                <p>
                  To make expert care effortless to reach and easy to understand.
                  Same-day access, honest pricing and clear explanations should be
                  the standard, not the exception.
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.1}>
              <article className="card mv-card" style={{ height: "100%" }}>
                <span className="icon-tile"><Eye size={26} /></span>
                <h2 className="h2" style={{ fontSize: "1.7rem" }}>Our vision</h2>
                <p>
                  A world where nobody delays care because booking is hard, prices
                  are hidden or clinics feel cold. One calm system for every
                  specialty, every family, every stage of life.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="split">
            <Reveal>
              <Img
                className="split-img" sizes="(max-width: 980px) 92vw, 580px"
                src="/images/about-consult.jpg"
                alt="A Sanara doctor in an unhurried consultation with a patient"
                loading="lazy"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <span className="kicker">Our philosophy</span>
              <h2 className="h2" style={{ margin: "14px 0 16px" }}>
                Patient first, <span className="grad">always</span>
              </h2>
              <p className="muted" style={{ marginBottom: 24 }}>
                Medicine works best when people feel heard. We protect longer
                appointments, explain every option in plain language and never
                recommend treatment you do not need.
              </p>
              <ul className="checks">
                {[
                  "Unhurried appointments with time for your questions",
                  "Every option explained, including doing nothing for now",
                  "Written plans and prices before treatment begins",
                  "Follow-up messages after every visit, as standard",
                  "Your records belong to you, visible anytime in your portal",
                ].map((item) => (
                  <li key={item}>
                    <span className="ck"><Check size={14} strokeWidth={3} /></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            center
            kicker="The clinic"
            title={<>Spaces designed to <span className="grad">lower your heart rate</span></>}
            sub="Warm light, soft materials and quiet rooms. Every corner of Sanara is built to help you relax."
          />
          <div className="grid-3">
            {FACILITIES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.08}>
                <article className="card fac-card" style={{ height: "100%" }}>
                  <Img src={f.image} alt={`${f.title} at the Sanara clinic`} loading="lazy" />
                  <div className="fc-body">
                    <h3 className="h3">{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="about-duo pub-mt">
            <Reveal>
              <Img src="/images/team-2.jpg" alt="Sanara specialists reviewing a care plan together" loading="lazy" />
            </Reveal>
            <Reveal delay={0.1}>
              <Img src="/images/clinic-interior.jpg" alt="The calm, light-filled interior of the Sanara clinic" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <SectionHead center kicker="Gallery" title="A look inside" />
          <div className="gallery-grid">
            {GALLERY.map((g, i) => (
              <Reveal key={g.title} delay={(i % 4) * 0.07}>
                <figure style={{ margin: 0 }}>
                  <Img src={g.image} alt={`${g.title} inside the Sanara clinic`} loading="lazy" />
                  <figcaption className="glass">{g.title}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            center
            kicker="Standards"
            title={<>Qualified, equipped, <span className="grad">accountable</span></>}
          />
          <div className="grid-3">
            {[
              { icon: Award, title: "Certified specialists", text: "Board-certified doctors with international training and annual credential reviews." },
              { icon: Microscope, title: "Modern equipment", text: "On-site diagnostics, digital imaging and a laboratory for same-day answers." },
              { icon: ShieldCheck, title: "Safety and privacy", text: "Encrypted records, role-based access and strict clinical safety protocols." },
              { icon: Stethoscope, title: "Evidence-based care", text: "Treatment plans follow current clinical guidelines, reviewed by our medical board." },
              { icon: HeartHandshake, title: "Continuity of care", text: "Your doctor knows your history across visits, services and online follow-ups." },
              { icon: Star, title: "Measured quality", text: "Every visit is rated by patients, and we publish our 4.9 average openly." },
            ].map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.08}>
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

      <section className="section-sm">
        <div className="container">
          <div className="pub-between" style={{ marginBottom: 36 }}>
            <div>
              <span className="kicker">Our doctors</span>
              <h2 className="h2" style={{ marginTop: 12 }}>Meet a few of the team</h2>
            </div>
            <Link to="/doctors" className="btn btn-ghost">
              View all doctors <ArrowRight size={17} />
            </Link>
          </div>
          <div className="grid-3">
            {DOCTORS.slice(0, 3).map((d, i) => (
              <DoctorCard key={d.slug} doctor={d} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="cta-band">
            <span className="kicker" style={{ color: "#CDEFE4" }}>Ready when you are</span>
            <h2 className="h2" style={{ margin: "14px 0 14px" }}>Experience care without the wait</h2>
            <p>
              Book in two minutes, in person or by secure video. {BRAND.hours},
              at {BRAND.address}.
            </p>
            <div className="hero-btns pub-mt">
              <Link to="/book" className="btn btn-dark">
                <CalendarCheck size={18} /> Book an Appointment
              </Link>
              <Link to="/services" className="btn btn-ghost">
                Explore services <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
