import { ArrowRight, CalendarCheck, Star } from 'lucide-react';
import drAbhishekHeroImg from '../assets/images/dr-abhishek-singh.webp';
import { CLINIC_INFO } from '../data/clinicData';

export default function HeroSection({ onBookClick }) {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <h1 className="hero__title">Your Smile Deserves Expert Care.</h1>

          <p className="hero__lead">
            Experience personalized dental care with experienced specialists, modern technology, and a commitment to healthier, more confident smiles.
          </p>

          <div className="hero__actions">
            <a
              href="#book-appointment"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                onBookClick?.();
              }}
            >
              <CalendarCheck size={18} aria-hidden="true" />
              <span>Book Appointment</span>
            </a>

            <a href="#treatments" className="btn btn--quiet">
              <span>Explore Treatments</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__proof" aria-label="Clinic Reputation">
            <a href="#reviews" className="hero__proof-item">
              <Star size={16} className="hero__star" aria-hidden="true" />
              <span className="num">
                <strong>{CLINIC_INFO.googleRating}/{CLINIC_INFO.googleRatingOutOf}</strong> Google Rating
              </span>
            </a>
            <span className="hero__proof-sep" aria-hidden="true" />
            <span className="hero__proof-item num">
              <strong>{CLINIC_INFO.reviewCount}</strong> Verified Reviews
            </span>
            <span className="hero__proof-sep" aria-hidden="true" />
            <a href="#contact" className="hero__proof-item">
              Piprali Road, Sikar
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__backdrop-card" aria-hidden="true" />
          <div className="hero__plinth">
            <figure className="hero__frame">
              <img
                src={drAbhishekHeroImg}
                width={512}
                height={512}
                alt="Dr. Abhishek Singh performing a gentle dental consultation for a patient at Abhipriya Dental Clinic"
                fetchPriority="high"
                decoding="sync"
              />
            </figure>
            <div className="hero__caption">
              <div className="hero__caption-primary">Dr. Abhishek Singh</div>
              <div className="hero__caption-secondary">General &amp; Cosmetic Dentist, Sikar</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
