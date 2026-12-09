import { WHY_CHOOSE_ITEMS } from '../data/clinicData';

export default function WhyChooseSection() {
  return (
    <section id="why-choose-us" className="why-section">
      <div className="container why-section__layout">
        <div className="why-section__intro" data-reveal="">
          <h2 className="section-heading section-heading--light">
            Why Families Trust Abhipriya Dental Clinic
          </h2>
          <p className="why-section__lead">
            Every clinical detail from sterilization standards to appointment pacing is organized around predictable healing and calm patient comfort.
          </p>
        </div>

        <ol className="why-section__list">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <li
              key={item.title}
              className="why-row"
              data-reveal=""
              style={{ '--i': idx }}
            >
              <span className="why-row__num num" aria-hidden="true">
                {item.number}
              </span>
              <div className="why-row__body">
                <h3 className="why-row__title">{item.title}</h3>
                <p className="why-row__desc">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
