import { Link } from "react-router-dom";
import { CalendarCheck, Home } from "lucide-react";
import Reveal from "../components/Reveal";

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <Reveal>
          <span className="chip">Page not found</span>
          <div className="big grad" style={{ marginTop: 18 }}>404</div>
          <h1 className="h2" style={{ margin: "18px 0 14px" }}>
            This page took a wrong turn
          </h1>
          <p className="muted" style={{ maxWidth: 500, margin: "0 auto 32px" }}>
            The page you are looking for does not exist or may have moved.
            Head back home, or book an appointment and we will take it from there.
          </p>
          <div className="hero-btns" style={{ justifyContent: "center" }}>
            <Link to="/" className="btn btn-primary">
              <Home size={18} /> Back to Home
            </Link>
            <Link to="/book" className="btn btn-ghost">
              <CalendarCheck size={18} /> Book an Appointment
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
