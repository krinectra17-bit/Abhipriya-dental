import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustBand from './components/TrustBand';
import AboutSection from './components/AboutSection';
import DoctorsSection from './components/DoctorsSection';
import TreatmentsSection from './components/TreatmentsSection';
import WhyChooseSection from './components/WhyChooseSection';
import ReviewsSection from './components/ReviewsSection';
import AppointmentSection from './components/AppointmentSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MobileActionBar from './components/MobileActionBar';

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState('');

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollToBooking = (treatmentName = '') => {
    if (treatmentName) {
      setSelectedTreatment(treatmentName);
    }
    const el = document.getElementById('book-appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        const nameInput = document.getElementById('patientName');
        nameInput?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navbar onBookClick={() => scrollToBooking()} />

      <main id="main-content">
        <HeroSection onBookClick={() => scrollToBooking()} />
        <TrustBand />
        <AboutSection />
        <DoctorsSection onSelectTreatmentAndBook={scrollToBooking} />
        <TreatmentsSection onSelectTreatmentAndBook={scrollToBooking} />
        <WhyChooseSection />
        <ReviewsSection />
        <AppointmentSection
          selectedTreatment={selectedTreatment}
          onTreatmentChange={setSelectedTreatment}
        />
        <ContactSection />
      </main>

      <Footer onSelectTreatmentAndBook={scrollToBooking} />
      <MobileActionBar onBookClick={() => scrollToBooking()} />
    </div>
  );
}
