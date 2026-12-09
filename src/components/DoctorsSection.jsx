import { ArrowRight, Check } from 'lucide-react';
import { DOCTORS } from '../data/clinicData';

export default function DoctorsSection({ onSelectTreatmentAndBook }) {
  const [abhishek, priyanka] = DOCTORS;

  return (
    <section id="doctors" className="doctors-section">
      <div className="container">
        <div className="section-header" data-reveal="">
          <h2 className="section-heading">Meet Our Specialists</h2>
          <p className="section-subcopy">
            Two distinct disciplines working closely together so preventive, restorative, cosmetic, and orthodontic care stay clearly coordinated.
          </p>
        </div>

        <div className="doctors-stack">
          {/* Doctor 1: Light architectural spread */}
          <article className="doctor-spread doctor-spread--light" data-reveal="">
            <div className="doctor-spread__media doctor-spread__media--square">
              <img
                src={abhishek.image}
                width={abhishek.imageWidth}
                height={abhishek.imageHeight}
                alt={abhishek.imageAlt}
                loading="lazy"
                style={{ objectPosition: abhishek.imagePosition }}
              />
            </div>

            <div className="doctor-spread__body">
              <div className="doctor-spread__header">
                <h3 className="doctor-spread__name">{abhishek.name}</h3>
                <p className="doctor-spread__role">{abhishek.role}</p>
              </div>

              <p className="doctor-spread__summary">{abhishek.summary}</p>

              <div className="doctor-spread__specs">
                <h4 className="doctor-spread__specs-title">Clinical Specializations</h4>
                <ul className="doctor-spread__spec-list">
                  {abhishek.specializations.map((spec) => (
                    <li key={spec} className="doctor-spread__spec-item">
                      <Check size={16} className="doctor-spread__check" aria-hidden="true" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="doctor-spread__footer">
                <button
                  type="button"
                  className="btn btn--quiet"
                  onClick={() => onSelectTreatmentAndBook?.(abhishek.recommendedTreatment)}
                >
                  <span>Consult {abhishek.name}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Doctor 2: Deep Navy reversed architectural spread */}
          <article className="doctor-spread doctor-spread--navy" data-reveal="" style={{ '--i': 1 }}>
            <div className="doctor-spread__body">
              <div className="doctor-spread__header">
                <div className="doctor-spread__title-row">
                  <h3 className="doctor-spread__name">{priyanka.name}</h3>
                  {priyanka.credentials && (
                    <span className="doctor-spread__cred">{priyanka.credentials}</span>
                  )}
                </div>
                <p className="doctor-spread__role">{priyanka.role}</p>
              </div>

              <p className="doctor-spread__summary">{priyanka.summary}</p>

              <div className="doctor-spread__specs">
                <h4 className="doctor-spread__specs-title">Orthodontic Focus</h4>
                <ul className="doctor-spread__spec-list">
                  {priyanka.specializations.map((spec) => (
                    <li key={spec} className="doctor-spread__spec-item">
                      <Check size={16} className="doctor-spread__check" aria-hidden="true" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="doctor-spread__footer">
                <button
                  type="button"
                  className="btn btn--navy-outline"
                  onClick={() => onSelectTreatmentAndBook?.(priyanka.recommendedTreatment)}
                >
                  <span>Consult {priyanka.name}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="doctor-spread__media doctor-spread__media--landscape">
              <img
                src={priyanka.image}
                width={priyanka.imageWidth}
                height={priyanka.imageHeight}
                alt={priyanka.imageAlt}
                loading="lazy"
                style={{ objectPosition: priyanka.imagePosition }}
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
