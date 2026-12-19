import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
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
      <motion.div className="nav-wrap" initial={{ y: -70, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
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
          <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </header>
      </motion.div>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {links.map((l, i) => (
              <motion.div key={l.to} initial={{ x: -34, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.06 * i }}>
                <Link to={l.to} className="mm-link">{l.label}</Link>
              </motion.div>
            ))}
            <motion.div initial={{ x: -34, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }} style={{ display: "grid", gap: 12, marginTop: 18, width: "min(320px, 86vw)" }}>
              <Link to="/book" className="btn btn-primary block"><CalendarCheck size={18} /> Book Appointment</Link>
              <Link to="/patient" className="btn btn-ghost block">Patient Portal</Link>
              <a href={BRAND.phoneHref} className="btn btn-ghost block"><Phone size={17} /> {BRAND.phone}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
