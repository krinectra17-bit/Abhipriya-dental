import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export default function MobileActionBar({ onBookClick }) {
  return (
    <div className="mobile-action-bar" role="region" aria-label="Quick Clinic Actions">
      <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="mobile-action-bar__item">
        <Phone size={18} aria-hidden="true" />
        <span>Call</span>
      </a>

      <a
        href={CLINIC_INFO.whatsappBaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-action-bar__item"
      >
        <MessageCircle size={18} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <button
        type="button"
        className="mobile-action-bar__item mobile-action-bar__item--primary"
        onClick={() => onBookClick?.()}
      >
        <CalendarCheck size={18} aria-hidden="true" />
        <span>Book Now</span>
      </button>
    </div>
  );
}
