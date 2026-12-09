import { useState } from 'react';
import { CalendarCheck, ChevronDown, ChevronRight, ChevronUp } from 'lucide-react';
import { TREATMENT_CATEGORIES, TREATMENTS } from '../data/clinicData';

export default function TreatmentsSection({ onSelectTreatmentAndBook }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTreatmentId, setActiveTreatmentId] = useState(TREATMENTS[0].id);
  const [expandedMobileId, setExpandedMobileId] = useState(TREATMENTS[0].id);

  const visibleTreatments =
    activeCategory === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeCategory);

  const spotlightTreatment =
    visibleTreatments.find((item) => item.id === activeTreatmentId) ||
    visibleTreatments[0] ||
    TREATMENTS[0];

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    const matching =
      categoryId === 'all'
        ? TREATMENTS
        : TREATMENTS.filter((item) => item.category === categoryId);
    if (matching.length > 0 && !matching.some((item) => item.id === activeTreatmentId)) {
      setActiveTreatmentId(matching[0].id);
      setExpandedMobileId(matching[0].id);
    }
  };

  const handleRowInspect = (id) => {
    setActiveTreatmentId(id);
    setExpandedMobileId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="treatments" className="treatments-section">
      <div className="container">
        <div className="treatments-header" data-reveal="">
          <div>
            <h2 className="section-heading">Clinical Treatments</h2>
            <p className="section-subcopy">
              Explore our specialized dental procedures. Select any treatment to review clinical details or pre-fill your WhatsApp booking request.
            </p>
          </div>

          <div className="treatments-filter" role="tablist" aria-label="Treatment Categories">
            {TREATMENT_CATEGORIES.map((category) => {
              const count =
                category.id === 'all'
                  ? TREATMENTS.length
                  : TREATMENTS.filter((t) => t.category === category.id).length;
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`filter-tab${isSelected ? ' is-active' : ''}`}
                  onClick={() => handleCategoryChange(category.id)}
                >
                  <span>{category.label}</span>
                  <span className="filter-tab__count num">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="treatments-stage-grid">
          {/* Desktop sticky clinical spotlight */}
          <aside className="treatment-spotlight" aria-label="Selected Treatment Preview">
            <figure className="treatment-spotlight__media">
              <img
                key={spotlightTreatment.id}
                src={spotlightTreatment.image}
                width={800}
                height={600}
                alt={spotlightTreatment.imageAlt}
                loading="lazy"
              />
            </figure>

            <div className="treatment-spotlight__body">
              <div className="treatment-spotlight__meta">
                <span className="treatment-spotlight__code num">{spotlightTreatment.code}</span>
                <span className="treatment-spotlight__cat">{spotlightTreatment.categoryLabel}</span>
              </div>

              <h3 className="treatment-spotlight__title">{spotlightTreatment.name}</h3>
              <p className="treatment-spotlight__desc">{spotlightTreatment.description}</p>
              <p className="treatment-spotlight__note">{spotlightTreatment.clinicalNote}</p>

              <button
                type="button"
                className="btn btn--primary btn--full"
                onClick={() => onSelectTreatmentAndBook?.(spotlightTreatment.name)}
              >
                <CalendarCheck size={18} aria-hidden="true" />
                <span>Book {spotlightTreatment.name}</span>
              </button>
            </div>
          </aside>

          {/* Treatment ledger (all visible, inline expandable details on mobile) */}
          <div className="treatment-ledger" role="list" aria-label="Available Dental Treatments">
            {visibleTreatments.map((treatment) => {
              const isSpotlight = spotlightTreatment.id === treatment.id;
              const isMobileExpanded = expandedMobileId === treatment.id;

              return (
                <article
                  key={treatment.id}
                  role="listitem"
                  className={`treatment-row${isSpotlight ? ' is-selected' : ''}`}
                >
                  <button
                    type="button"
                    className="treatment-row__preview-trigger"
                    onClick={() => handleRowInspect(treatment.id)}
                    aria-expanded={isMobileExpanded}
                    aria-label={`Inspect ${treatment.name}`}
                  >
                    <figure className="treatment-row__thumb">
                      <img
                        src={treatment.image}
                        width={800}
                        height={600}
                        alt={treatment.imageAlt}
                        loading="lazy"
                      />
                    </figure>
                  </button>

                  <div className="treatment-row__content">
                    <div className="treatment-row__head">
                      <span className="treatment-row__code num">{treatment.code}</span>
                      <h3 className="treatment-row__title">
                        <button
                          type="button"
                          className="treatment-row__title-btn"
                          onClick={() => handleRowInspect(treatment.id)}
                        >
                          {treatment.name}
                        </button>
                      </h3>
                    </div>

                    <p className="treatment-row__desc">{treatment.description}</p>

                    {isMobileExpanded && (
                      <p className="treatment-row__mobile-note">{treatment.clinicalNote}</p>
                    )}

                    <div className="treatment-row__actions">
                      <button
                        type="button"
                        className="treatment-row__book"
                        onClick={() => onSelectTreatmentAndBook?.(treatment.name)}
                      >
                        <span>Book Appointment</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        className="treatment-row__inspect"
                        onClick={() => handleRowInspect(treatment.id)}
                      >
                        <span className="treatment-row__inspect-desktop">
                          {isSpotlight ? 'Viewing details' : 'View details'}
                        </span>
                        <span className="treatment-row__inspect-mobile">
                          {isMobileExpanded ? (
                            <>
                              <span>Hide note</span>
                              <ChevronUp size={15} aria-hidden="true" />
                            </>
                          ) : (
                            <>
                              <span>Clinical note</span>
                              <ChevronDown size={15} aria-hidden="true" />
                            </>
                          )}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
