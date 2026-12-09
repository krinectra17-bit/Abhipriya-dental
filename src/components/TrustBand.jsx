import { TRUST_ITEMS } from '../data/clinicData';

export default function TrustBand() {
  return (
    <section className="trust-band" aria-label="Clinic Trust Highlights">
      <div className="container">
        <dl className="trust-band__grid">
          {TRUST_ITEMS.map((item, idx) => (
            <div
              key={item.label}
              className="trust-band__item"
              data-reveal=""
              style={{ '--i': idx }}
            >
              <dt className="trust-band__value num">{item.value}</dt>
              <dd className="trust-band__meta">
                <span className="trust-band__label">{item.label}</span>
                <span className="trust-band__detail">{item.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
