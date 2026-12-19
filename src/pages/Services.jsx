import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity, ArrowRight, Baby, Bone, Brain, Clock, Eye, Flower2, HeartPulse,
  Search, SearchX, Sparkles, Stethoscope, Sun, Video,
} from "lucide-react";
import Reveal from "../components/Reveal";
import { SERVICES } from "../data";
import Img from "../components/Img";

const ICONS = { Stethoscope, Sparkles, Sun, Baby, HeartPulse, Activity, Flower2, Eye, Brain, Bone };

export default function Services() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const matchesChip = active === "All" || s.slug === active;
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q);
      return matchesChip && matchesQuery;
    });
  }, [query, active]);

  return (
    <section className="page-top" style={{ paddingBottom: 40 }}>
      <div className="container">
        <Reveal className="sec-head" style={{ maxWidth: 760 }}>
          <span className="kicker">Services and specialties</span>
          <h1 className="h1" style={{ margin: "16px 0 18px" }}>
            Ten specialties, <span className="grad">one calm clinic</span>
          </h1>
          <p className="lead">
            Transparent prices, same-week appointments and specialists who explain
            everything. Search or filter to find the care you need.
          </p>
        </Reveal>

        <Reveal className="pub-toolbar">
          <label className="search-box">
            <Search size={19} style={{ color: "var(--teal)", flex: "none" }} />
            <input
              type="search"
              placeholder="Search services, for example dental or heart"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search services"
            />
          </label>
          <span className="pub-count">
            {filtered.length} {filtered.length === 1 ? "service" : "services"} found
          </span>
        </Reveal>

        <Reveal className="pub-filters" style={{ marginBottom: 36 }}>
          <button
            type="button"
            className={`pub-filter ${active === "All" ? "on" : ""}`}
            onClick={() => setActive("All")}
            aria-pressed={active === "All"}
          >
            All services
          </button>
          {SERVICES.map((s) => {
            const Icon = ICONS[s.icon] || Stethoscope;
            return (
              <button
                key={s.slug}
                type="button"
                className={`pub-filter ${active === s.slug ? "on" : ""}`}
                onClick={() => setActive(s.slug)}
                aria-pressed={active === s.slug}
                style={{ display: "inline-flex", alignItems: "center", gap: 7 }}
              >
                <Icon size={16} /> {s.name}
              </button>
            );
          })}
        </Reveal>

        {filtered.length === 0 ? (
          <Reveal className="card pub-empty">
            <span className="icon-tile"><SearchX size={26} /></span>
            <h2 className="h3" style={{ marginBottom: 10 }}>No services match your search</h2>
            <p className="muted" style={{ marginBottom: 22 }}>
              Try a shorter search, or browse the full list of specialties.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => { setQuery(""); setActive("All"); }}
            >
              Clear search and filters
            </button>
          </Reveal>
        ) : (
          <div className="grid-3">
            {filtered.map((s, i) => {
              const Icon = ICONS[s.icon] || Stethoscope;
              return (
                <Reveal key={s.slug} delay={(i % 3) * 0.08}>
                  <article className="card svc-card" style={{ height: "100%" }}>
                    <div className="svc-card-img">
                      <Img src={s.image} alt={`${s.name} treatment room at Sanara clinic`} loading="lazy" />
                      <span className="svc-ic glass"><Icon size={23} /></span>
                    </div>
                    <div className="svc-card-body">
                      <h2 className="h3">{s.name}</h2>
                      <p>{s.tagline}. {s.description.split(".")[0]}.</p>
                      <div className="svc-meta">
                        <span className="price">${s.price} <small>/ visit</small></span>
                        <span className="svc-dur"><Clock size={15} /> {s.duration}</span>
                      </div>
                      <div className="doc-actions">
                        <Link to={`/services/${s.slug}`} className="btn btn-ghost sm">
                          Learn more <ArrowRight size={15} />
                        </Link>
                        <Link to={`/book?service=${s.slug}`} className="btn btn-primary sm">Book</Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        <Reveal className="cta-band" style={{ marginTop: 64 }}>
          <span className="kicker" style={{ color: "#CDEFE4" }}>Not sure where to start</span>
          <h2 className="h2" style={{ margin: "14px 0 14px" }}>Talk to a doctor online first</h2>
          <p>
            A secure video consultation helps you choose the right specialty,
            with prescriptions and lab orders sent straight to your portal.
          </p>
          <div className="hero-btns pub-mt">
            <Link to="/consultation" className="btn btn-dark">
              <Video size={18} /> Online Consultation
            </Link>
            <Link to="/book" className="btn btn-ghost">
              Book in person <ArrowRight size={17} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
