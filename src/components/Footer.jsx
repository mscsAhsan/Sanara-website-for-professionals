import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Siren } from "lucide-react";
import Logo from "./Logo";
import { BRAND } from "../config";
import { SERVICES } from "../data";
import Img from "./Img";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="foot-grid">
          <div>
            <Logo />
            <p className="muted" style={{ margin: "18px 0", maxWidth: 340 }}>
              {BRAND.tagline} Premium multi-specialty care with online booking, video consultations and one patient portal.
            </p>
            <span className="chip">Open today until 9 PM</span>
          </div>
          <div>
            <h4>Explore</h4>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/doctors">Our Doctors</Link>
            <Link to="/book">Book Appointment</Link>
            <Link to="/consultation">Online Consultation</Link>
            <Link to="/patient">Patient Portal</Link>
          </div>
          <div>
            <h4>Popular Services</h4>
            {SERVICES.slice(0, 5).map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="foot-svc">
                <Img src={s.image} alt={s.name} sizes="48px" /> {s.name}
              </Link>
            ))}
          </div>
          <div>
            <h4>Visit Us</h4>
            <a href="/contact"><MapPin size={17} /> {BRAND.address}</a>
            <a href={BRAND.phoneHref}><Phone size={17} /> {BRAND.phone}</a>
            <a href={`mailto:${BRAND.email}`}><Mail size={17} /> {BRAND.email}</a>
            <a href="/contact"><Clock size={17} /> {BRAND.hours}</a>
            <a href={`tel:${BRAND.emergency.replace(/[^+\d]/g, "")}`}><Siren size={17} /> Emergency: {BRAND.emergency}</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Sanara Healthcare. All rights reserved.</span>
          <span>Demo template - all clinic data is fictional placeholder content.</span>
          <Link to="/admin">Clinic Admin</Link>
        </div>
      </div>
    </footer>
  );
}
