import { Award, Cpu, HeartHandshake, Stethoscope } from 'lucide-react';
import { ABOUT_PILLARS, CLINIC_INFO } from '../data/clinicData';

const PILLAR_ICONS = [Stethoscope, Award, Cpu, HeartHandshake];

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="container about-section__layout">
        <div className="about-section__intro" data-reveal="">
          <h2 className="section-heading">Care That Goes Beyond Your Smile.</h2>
          <p className="about-section__lead">
            Located in {CLINIC_INFO.shortCity}, {CLINIC_INFO.brandName} brings specialist dentistry and calm, methodical care together under one roof.
          </p>
          <p className="about-section__copy">
            From routine preventive checkups and tooth-saving root canal treatments to full orthodontic alignment with braces and clear aligners, we take time to listen, explain clinical findings clearly, and design care plans tailored to each patient.
          </p>
        </div>

        <div className="about-section__pillars">
          {ABOUT_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] || Stethoscope;
            return (
              <article
                key={pillar.title}
                className="about-pillar"
                data-reveal=""
                style={{ '--i': idx + 1 }}
              >
                <div className="about-pillar__top">
                  <span className="about-pillar__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.85} />
                  </span>
                  <span className="about-pillar__num num" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="about-pillar__title">{pillar.title}</h3>
                <p className="about-pillar__desc">{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
