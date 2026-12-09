import { ExternalLink, ShieldCheck, Star } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const VERIFIED_CARE_THEMES = [
  'Unhurried consultations and clear treatment explanations',
  'Gentle root canal care and restorative dental procedures',
  'Orthodontic alignment with braces and clear aligners',
  'Clean, well-maintained clinical rooms for families and children',
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <div className="reviews-panel" data-reveal="">
          <div className="reviews-panel__score-col">
            <h2 className="section-heading">Patient Reviews on Google</h2>
            <div className="rating-monument">
              <div className="rating-monument__number num">
                {CLINIC_INFO.googleRating}
                <span className="rating-monument__denom">/{CLINIC_INFO.googleRatingOutOf}</span>
              </div>

              <div className="rating-monument__stars" aria-label="4.7 out of 5 stars on Google">
                {[0, 1, 2, 3].map((idx) => (
                  <Star
                    key={idx}
                    size={22}
                    className="rating-star rating-star--full"
                    fill="currentColor"
                    aria-hidden="true"
                  />
                ))}
                <span className="rating-star-partial" aria-hidden="true">
                  <Star size={22} className="rating-star rating-star--empty" />
                  <span className="rating-star-partial__fill">
                    <Star size={22} className="rating-star rating-star--full" fill="currentColor" />
                  </span>
                </span>
              </div>

              <p className="rating-monument__count num">
                Based on <strong>{CLINIC_INFO.reviewCount}</strong> patient reviews on Google
              </p>
            </div>
          </div>

          <div className="reviews-panel__detail-col">
            <p className="reviews-panel__intro">
              Verified clinic ratings from patients across Sikar visiting Dr. Abhishek Singh and Dr. Priyanka Singh for general, restorative, cosmetic, and orthodontic dental care.
            </p>

            <ul className="reviews-highlights">
              {VERIFIED_CARE_THEMES.map((item) => (
                <li key={item} className="reviews-highlights__item">
                  <ShieldCheck size={18} className="reviews-highlights__icon" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="reviews-panel__actions">
              <a
                href={CLINIC_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--quiet"
              >
                <span>View on Google Maps</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
