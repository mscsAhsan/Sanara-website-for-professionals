import { Link } from "react-router-dom";
import { Activity } from "lucide-react";

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="logo" style={light ? { color: "#fff" } : undefined} aria-label="Sanara home">
      <span className="logo-mark"><Activity size={22} strokeWidth={2.6} /></span>
      <span>sanara<span className="dot">.</span></span>
    </Link>
  );
}
