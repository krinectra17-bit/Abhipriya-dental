import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-section__layout">
        <div className="contact-section__details" data-reveal="">
          <h2 className="section-heading">Visit {CLINIC_INFO.brandName}</h2>
          <p className="contact-section__intro">
            Conveniently situated in {CLINIC_INFO.shortCity}. Reach us by phone, WhatsApp, or turn-by-turn directions.
          </p>

          <dl className="contact-list">
            <div className="contact-list__item">
              <dt>
                <MapPin size={18} aria-hidden="true" />
                <span>Clinic Location</span>
              </dt>
              <dd>
                <strong>{CLINIC_INFO.brandName}</strong>
                <span>{CLINIC_INFO.fullAddressLine1}</span>
                <span>{CLINIC_INFO.fullAddressLine2}</span>
              </dd>
            </div>

            <div className="contact-list__item">
              <dt>
                <Phone size={18} aria-hidden="true" />
                <span>Phone &amp; WhatsApp</span>
              </dt>
              <dd>
                <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="contact-list__phone num">
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>

          <div className="contact-section__actions">
            <a
              href={CLINIC_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary contact-section__wa"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="btn btn--quiet">
              <Phone size={17} aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <a
              href={CLINIC_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--quiet"
            >
              <Navigation size={17} aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        <div className="contact-section__map-wrap" data-reveal="" style={{ '--i': 1 }}>
          <div className="contact-map-frame">
            <iframe
              title="Abhipriya Dental Clinic Location in Sikar, Rajasthan"
              src={CLINIC_INFO.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className="contact-section__map-caption">
            Ward Number 54, Piprali Road, Near Ganpati Plaza, Railway Station Colony, Sikar, Rajasthan 332001
          </p>
        </div>
      </div>
    </section>
  );
}
