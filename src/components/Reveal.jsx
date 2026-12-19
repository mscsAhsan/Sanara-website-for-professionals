import { useEffect, useRef, useState } from "react";

// Scroll-reveal wrapper with one reliable visibility mechanism:
// - content already in view on mount shows immediately (route changes included)
// - content below the fold shows when scrolled into view (IntersectionObserver)
// - a safety timer forces anything in view to show, so content can never be
//   stranded at opacity 0 waiting on a trigger that did not fire
// - prefers-reduced-motion shows everything at once, no transform
export default function Reveal({ children, className, delay = 0, style }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setShown(true);
      return;
    }
    const inView = () => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight - 40 && r.bottom > 0;
    };
    if (inView()) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0 }
    );
    io.observe(el);
    const safety = setTimeout(() => {
      if (inView()) setShown(true);
    }, 1500);
    return () => {
      io.disconnect();
      clearTimeout(safety);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(28px)",
        transition: `opacity .65s cubic-bezier(.22,1,.36,1) ${delay}s, transform .65s cubic-bezier(.22,1,.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
