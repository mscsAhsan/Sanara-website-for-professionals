import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarCheck, Search, SearchX, Star } from "lucide-react";
import Reveal from "../components/Reveal";
import { DOCTORS } from "../data";
import Img from "../components/Img";

export default function Doctors() {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("All");

  const specialties = useMemo(
    () => ["All", ...Array.from(new Set(DOCTORS.map((d) => d.specialty)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCTORS.filter((d) => {
      const matchesSpecialty = specialty === "All" || d.specialty === specialty;
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.specialty.toLowerCase().includes(q) ||
        d.designation.toLowerCase().includes(q);
      return matchesSpecialty && matchesQuery;
    });
  }, [query, specialty]);

  return (
    <section className="page-top" style={{ paddingBottom: 40 }}>
      <div className="container">
        <Reveal className="sec-head" style={{ maxWidth: 760 }}>
          <span className="kicker">Our doctors</span>
          <h1 className="h1" style={{ margin: "16px 0 18px" }}>
            Specialists who <span className="grad">listen first</span>
          </h1>
          <p className="lead">
            Board-certified, patient-rated and available today or tomorrow.
            Search by name or filter by specialty to find your doctor.
          </p>
        </Reveal>

        <Reveal className="pub-toolbar">
          <label className="search-box">
            <Search size={19} style={{ color: "var(--teal)", flex: "none" }} />
            <input
              type="search"
              placeholder="Search doctors or specialties"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search doctors"
            />
          </label>
          <span className="pub-count">
            {filtered.length} {filtered.length === 1 ? "doctor" : "doctors"} found
          </span>
        </Reveal>

        <Reveal className="pub-filters" style={{ marginBottom: 36 }}>
          {specialties.map((s) => (
            <button
              key={s}
              type="button"
              className={`pub-filter ${specialty === s ? "on" : ""}`}
              onClick={() => setSpecialty(s)}
              aria-pressed={specialty === s}
            >
              {s}
            </button>
          ))}
        </Reveal>

        {filtered.length === 0 ? (
          <Reveal className="card pub-empty">
            <span className="icon-tile"><SearchX size={26} /></span>
            <h2 className="h3" style={{ marginBottom: 10 }}>No doctors match your search</h2>
            <p className="muted" style={{ marginBottom: 22 }}>
              Try a different name, or clear the specialty filter to see the full team.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => { setQuery(""); setSpecialty("All"); }}
            >
              Clear search and filters
            </button>
          </Reveal>
        ) : (
          <div className="grid-3">
            {filtered.map((d, i) => (
              <Reveal key={d.slug} delay={(i % 3) * 0.08}>
                <article className="card doc-card" style={{ height: "100%" }}>
                  <div className="doc-card-img">
                    <Img
                      src={d.image}
                      alt={`Portrait of ${d.name}, ${d.specialty} specialist at Sanara`}
                      loading="lazy"
                    />
                    <span className={`badge doc-avail ${d.availability.includes("today") ? "green" : "amber"}`}>
                      {d.availability}
                    </span>
                  </div>
                  <div className="doc-card-body">
                    <h2 className="h3">{d.name}</h2>
                    <div className="doc-spec">{d.specialty}</div>
                    <div className="muted" style={{ fontSize: ".9rem" }}>{d.designation}</div>
                    <div className="doc-meta">
                      <span>
                        <Star size={15} fill="currentColor" style={{ color: "#E9A05B" }} />
                        {d.rating.toFixed(1)} ({d.reviewsCount} reviews)
                      </span>
                      <span>{d.experience} yrs experience</span>
                    </div>
                    <div className="pub-between" style={{ marginTop: 14 }}>
                      <span className="price">${d.fee} <small>/ visit</small></span>
                      <span className="muted" style={{ fontSize: ".88rem" }}>
                        {d.languages.join(", ")}
                      </span>
                    </div>
                    <div className="doc-actions">
                      <Link to={`/doctors/${d.slug}`} className="btn btn-ghost sm">View Profile</Link>
                      <Link to={`/book?doctor=${d.slug}`} className="btn btn-primary sm">
                        <CalendarCheck size={16} /> Book
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
