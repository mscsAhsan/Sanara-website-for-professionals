import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, CalendarCheck } from "lucide-react";
import Logo from "./Logo";
import { BRAND } from "../config";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/doctors", label: "Doctors" },
  { to: "/consultation", label: "Online Care" },
  { to: "/contact", label: "Contact" },
];

// CSS animations only (nav-in / menu-in / mm-in in index.css): keeps
// framer-motion out of the initial bundle so first paint stays light.
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open ]);

  return (
    <>
      <div className="nav-wrap">
        <header className="nav">
          <Logo />
          <nav className="nav-links" aria-label="Main">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === "/"} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-cta">
            <a className="nav-phone" href={BRAND.phoneHref}><Phone size={17} /> {BRAND.phone}</a>
            <Link to="/patient" className="btn btn-ghost sm">Patient Portal</Link>
            <Link to="/book" className="btn btn-primary sm"><CalendarCheck size={17} /> Book Appointment</Link>
          </div>
          <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </header>
      </div>
      {open && (
        <div className="mobile-menu">
          {links.map((l, i) => (
            <div key={l.to} className="mm-item" style={{ animationDelay: `${0.06 * i}s` }}>
              <Link to={l.to} className="mm-link">{l.label}</Link>
            </div>
          ))}
          <div className="mm-item" style={{ display: "grid", gap: 12, marginTop: 18, width: "min(320px, 86vw)", animationDelay: "0.4s" }}>
            <Link to="/book" className="btn btn-primary block"><CalendarCheck size={18} /> Book Appointment</Link>
            <Link to="/patient" className="btn btn-ghost block">Patient Portal</Link>
            <a href={BRAND.phoneHref} className="btn btn-ghost block"><Phone size={17} /> {BRAND.phone}</a>
          </div>
        </div>
      )}
    </>
  );
}
