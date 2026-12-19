import { Component, Suspense, lazy, useEffect, useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { DOCTORS, SERVICES } from "./data";

// Route-level code splitting: each page is its own chunk, loaded on demand
// and preloaded on idle after first paint so navigation stays instant.
// lazyRetry: if a chunk fails to load (flaky network, stale deploy), retry
// once before giving up - a failed chunk must never blank the page.
function lazyRetry(importer) {
  return lazy(() =>
    importer().catch(
      () =>
        new Promise((resolve) => setTimeout(resolve, 600)).then(() => importer())
    )
  );
}

const importers = {
  Home: () => import("./pages/Home"),
  About: () => import("./pages/About"),
  Doctors: () => import("./pages/Doctors"),
  DoctorDetail: () => import("./pages/DoctorDetail"),
  Services: () => import("./pages/Services"),
  ServiceDetail: () => import("./pages/ServiceDetail"),
  Book: () => import("./pages/Book"),
  Consultation: () => import("./pages/Consultation"),
  Contact: () => import("./pages/Contact"),
  PatientDashboard: () => import("./pages/PatientDashboard"),
  AdminDashboard: () => import("./pages/AdminDashboard"),
  NotFound: () => import("./pages/NotFound"),
  Chatbot: () => import("./components/Chatbot"),
  LiveChat: () => import("./components/LiveChat"),
};

const Home = lazyRetry(importers.Home);
const About = lazyRetry(importers.About);
const Doctors = lazyRetry(importers.Doctors);
const DoctorDetail = lazyRetry(importers.DoctorDetail);
const Services = lazyRetry(importers.Services);
const ServiceDetail = lazyRetry(importers.ServiceDetail);
const Book = lazyRetry(importers.Book);
const Consultation = lazyRetry(importers.Consultation);
const Contact = lazyRetry(importers.Contact);
const PatientDashboard = lazyRetry(importers.PatientDashboard);
const AdminDashboard = lazyRetry(importers.AdminDashboard);
const NotFound = lazyRetry(importers.NotFound);
const Chatbot = lazyRetry(importers.Chatbot);
const LiveChat = lazyRetry(importers.LiveChat);

// If a page chunk still fails after the retry, show a recoverable message
// instead of a blank screen. Keyed by pathname in App, so navigating to
// another page clears the error state.
class PageErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section className="section page-top">
        <div className="container" style={{ textAlign: "center", maxWidth: 560 }}>
          <h1 className="h2">This page could not load</h1>
          <p className="muted" style={{ margin: "16px 0 28px" }}>
            Your connection may have dropped for a moment. Reloading usually fixes it.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      </section>
    );
  }
}

const META = {
  "/": ["Sanara - Healthcare, beautifully reimagined", "Premium multi-specialty clinic. Book appointments online, consult by video, manage care in one portal."],
  "/about": ["About Us - Sanara", "Our mission, facilities, technology and patient-first philosophy."],
  "/doctors": ["Our Doctors - Sanara", "Meet the Sanara specialists across 15+ fields of care."],
  "/services": ["Services and Specialties - Sanara", "Family medicine, dental, dermatology, pediatrics, cardiology and more."],
  "/book": ["Book an Appointment - Sanara", "Book in two minutes: choose a service, doctor, date and time."],
  "/consultation": ["Online Consultation - Sanara", "Secure video consultations with Sanara doctors from anywhere."],
  "/contact": ["Contact and Location - Sanara", "128 Wellness Avenue. Mon to Sat, 8 AM to 9 PM."],
  "/patient": ["Patient Portal - Sanara", "Your appointments, records, prescriptions and payments in one place."],
  "/admin": ["Clinic Dashboard - Sanara", "Appointments, patients, calendar, finances and website management."],
};

function useSeo(pathname) {
  useEffect(() => {
    let title = "Page not found - Sanara";
    let desc = "The page you are looking for could not be found.";
    if (META[pathname]) [title, desc] = META[pathname];
    else if (pathname.startsWith("/doctors/")) {
      const d = DOCTORS.find((x) => pathname === `/doctors/${x.slug}`);
      if (d) { title = `${d.name}, ${d.specialty} - Sanara`; desc = d.bio; }
    } else if (pathname.startsWith("/services/")) {
      const s = SERVICES.find((x) => pathname === `/services/${x.slug}`);
      if (s) { title = `${s.name} - Sanara`; desc = s.description; }
    }
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", desc);
  }, [pathname]);
}

export default function App() {
  const location = useLocation();
  const { pathname } = location;
  useSeo(pathname);

  // Scroll to top before paint so the new page (and its reveal observers)
  // always measure from the top.
  useLayoutEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  // Preload every page chunk once the browser is idle, so later navigation
  // never waits on the network.
  useEffect(() => {
    const preload = () => Object.values(importers).forEach((fn) => fn().catch(() => {}));
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(preload, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(preload, 1200);
    return () => clearTimeout(t);
  }, []);

  const isDash = pathname.startsWith("/patient") || pathname.startsWith("/admin");

  return (
    <>
      {!isDash && <Navbar />}
      {/* Mount-only page transition (CSS animation, keyed by route). The new
          page renders immediately; nothing waits on an exit animation, so
          content can never be stranded invisible after navigation. */}
      <div key={pathname} className="page-enter">
        <PageErrorBoundary key={pathname}>
          <Suspense fallback={<div className="page-loading" aria-hidden="true" />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/doctors/:slug" element={<DoctorDetail />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/book" element={<Book />} />
              <Route path="/consultation" element={<Consultation />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/patient" element={<PatientDashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </PageErrorBoundary>
      </div>
      {!isDash && <Footer />}
      {!isDash && (
        <div className="fab-stack">
          <Suspense fallback={null}>
            <LiveChat />
            <Chatbot />
          </Suspense>
        </div>
      )}
    </>
  );
}
