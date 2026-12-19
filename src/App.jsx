import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import LiveChat from "./components/LiveChat";
import Home from "./pages/Home";
import About from "./pages/About";
import Doctors from "./pages/Doctors";
import DoctorDetail from "./pages/DoctorDetail";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Book from "./pages/Book";
import Consultation from "./pages/Consultation";
import Contact from "./pages/Contact";
import PatientDashboard from "./pages/PatientDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";
import { DOCTORS, SERVICES } from "./data";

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
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  const isDash = pathname.startsWith("/patient") || pathname.startsWith("/admin");

  return (
    <>
      {!isDash && <Navbar />}
      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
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
        </motion.main>
      </AnimatePresence>
      {!isDash && <Footer />}
      {!isDash && (
        <div className="fab-stack">
          <LiveChat />
          <Chatbot />
        </div>
      )}
    </>
  );
}
