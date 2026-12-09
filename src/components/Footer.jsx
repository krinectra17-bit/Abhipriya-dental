import { MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS, TREATMENTS } from '../data/clinicData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onSelectTreatmentAndBook }) {
  const featuredFooterTreatments = TREATMENTS.slice(0, 6);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <a href="#home" className="site-footer__wordmark">
              {CLINIC_INFO.brandName}
            </a>
            <p className="site-footer__summary">
              Personalized general, cosmetic, restorative, and orthodontic dental care in {CLINIC_INFO.shortCity}.
            </p>
            <div className="site-footer__cta">
              <a
                href={CLINIC_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--footer-wa"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>WhatsApp Clinic</span>
              </a>
            </div>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Navigation</h2>
            <ul className="site-footer__links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Treatments</h2>
            <ul className="site-footer__links">
              {featuredFooterTreatments.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    className="site-footer__link-btn"
                    onClick={() => onSelectTreatmentAndBook?.(t.name)}
                  >
                    {t.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Contact</h2>
            <address className="site-footer__address">
              <p>{CLINIC_INFO.brandName}</p>
              <p>{CLINIC_INFO.fullAddressLine1}</p>
              <p>{CLINIC_INFO.fullAddressLine2}</p>
              <p className="site-footer__phone-wrap">
                <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="site-footer__phone num">
                  <Phone size={15} aria-hidden="true" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copy">
            &copy; {CURRENT_YEAR} {CLINIC_INFO.brandName}, {CLINIC_INFO.shortCity}.
          </p>
          <p className="site-footer__rating num">
            {CLINIC_INFO.googleRating}/{CLINIC_INFO.googleRatingOutOf} Google Rating ({CLINIC_INFO.reviewCount} patient reviews)
          </p>
        </div>
      </div>
    </footer>
  );
}
