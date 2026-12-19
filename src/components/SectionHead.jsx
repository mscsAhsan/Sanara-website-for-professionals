import Reveal from "./Reveal";

export default function SectionHead({ kicker, title, sub, center = false }) {
  return (
    <Reveal className={`sec-head ${center ? "center" : ""}`}>
      {kicker && <span className="kicker">{kicker}</span>}
      <h2 className="h2" style={{ marginTop: 14 }}>{title}</h2>
      {sub && <p>{sub}</p>}
    </Reveal>
  );
}
