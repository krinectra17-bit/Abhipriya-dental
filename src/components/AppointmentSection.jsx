import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  CLINIC_INFO,
  PREFERRED_TIME_OPTIONS,
  TREATMENTS,
  buildWhatsAppBookingMessage,
  buildWhatsAppUrl,
  getTodayLocalDateString,
  isValidIndianMobile,
} from '../data/clinicData';

const ALL_TREATMENT_OPTIONS = [
  'General Consultation / Dental Checkup',
  ...TREATMENTS.map((t) => t.name),
];

function addDaysToIso(baseIso, offsetDays) {
  const [y, m, d] = baseIso.split('-').map(Number);
  const dt = new Date(y, m - 1, d + offsetDays);
  const year = dt.getFullYear();
  const month = String(dt.getMonth() + 1).padStart(2, '0');
  const day = String(dt.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function validateField(name, value, todayStr) {
  switch (name) {
    case 'patientName': {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter the patient name.';
      if (trimmed.length < 2) return 'Patient name must be at least 2 characters.';
      if (/^\d+$/.test(trimmed)) return 'Please enter a valid patient name.';
      return '';
    }
    case 'phoneNumber': {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter a mobile phone number.';
      if (!isValidIndianMobile(trimmed)) {
        return 'Enter a valid 10-digit Indian mobile number (for example, 98765 43210 or +91 98765 43210).';
      }
      return '';
    }
    case 'treatment': {
      if (!value) return 'Please select a dental treatment or consultation.';
      return '';
    }
    case 'preferredDate': {
      if (!value) return 'Please choose a preferred appointment date.';
      if (value < todayStr) {
        return 'Appointment date cannot be in the past. Please choose today or a future date.';
      }
      return '';
    }
    case 'preferredTime': {
      if (!value) return 'Please select a preferred time window.';
      return '';
    }
    default:
      return '';
  }
}

export default function AppointmentSection({ selectedTreatment, onTreatmentChange }) {
  const todayStr = getTodayLocalDateString();
  const tomorrowStr = addDaysToIso(todayStr, 1);
  const dayAfterStr = addDaysToIso(todayStr, 2);

  const [values, setValues] = useState({
    patientName: '',
    phoneNumber: '',
    preferredDate: '',
    preferredTime: PREFERRED_TIME_OPTIONS[0],
    message: '',
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submittedRequest, setSubmittedRequest] = useState(null);
  const [redirectNote, setRedirectNote] = useState('');

  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const treatmentRef = useRef(null);
  const dateRef = useRef(null);
  const confirmPanelRef = useRef(null);
  const redirectTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const currentValues = {
    ...values,
    treatment: selectedTreatment || '',
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'treatment') {
      onTreatmentChange?.(value);
    } else {
      setValues((prev) => ({ ...prev, [name]: value }));
    }
    setSubmittedRequest(null);
    if (touched[name]) {
      const nextErr = validateField(name, value, todayStr);
      setErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleQuickDate = (dateIso) => {
    setValues((prev) => ({ ...prev, preferredDate: dateIso }));
    setTouched((prev) => ({ ...prev, preferredDate: true }));
    setErrors((prev) => ({ ...prev, preferredDate: '' }));
    setSubmittedRequest(null);
  };

  const handleQuickTime = (slot) => {
    setValues((prev) => ({ ...prev, preferredTime: slot }));
    setTouched((prev) => ({ ...prev, preferredTime: true }));
    setErrors((prev) => ({ ...prev, preferredTime: '' }));
    setSubmittedRequest(null);
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErr = validateField(name, value, todayStr);
    setErrors((prev) => ({ ...prev, [name]: nextErr }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
    }

    const requiredFields = [
      'patientName',
      'phoneNumber',
      'treatment',
      'preferredDate',
      'preferredTime',
    ];

    const newErrors = {};
    const newTouched = { ...touched };
    for (const field of requiredFields) {
      newTouched[field] = true;
      newErrors[field] = validateField(field, currentValues[field], todayStr);
    }

    setTouched(newTouched);
    setErrors(newErrors);

    const firstInvalid = requiredFields.find((field) => Boolean(newErrors[field]));
    if (firstInvalid) {
      const refMap = {
        patientName: nameRef,
        phoneNumber: phoneRef,
        treatment: treatmentRef,
        preferredDate: dateRef,
      };
      refMap[firstInvalid]?.current?.focus();
      return;
    }

    const formattedMessage = buildWhatsAppBookingMessage(currentValues);
    const whatsappUrl = buildWhatsAppUrl(formattedMessage);

    setSubmittedRequest({
      formattedMessage,
      whatsappUrl,
    });
    setRedirectNote('Opening WhatsApp with your appointment request...');

    requestAnimationFrame(() => {
      confirmPanelRef.current?.focus();
    });

    redirectTimerRef.current = setTimeout(() => {
      const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (popup) {
        setRedirectNote(
          'WhatsApp opened in a new window. Please tap Send so our desk can review and confirm your time slot.'
        );
      } else {
        setRedirectNote(
          'Automatic popup was blocked by your browser. Tap "Open WhatsApp Now" below to send your message.'
        );
      }
    }, 900);
  };

  const quickDateChoices = [
    { label: 'Today', value: todayStr },
    { label: 'Tomorrow', value: tomorrowStr },
    { label: 'In 2 days', value: dayAfterStr },
  ];

  const shortTimeLabels = {
    'Morning (10:00 AM to 1:00 PM)': 'Morning 10–1',
    'Afternoon (1:00 PM to 4:00 PM)': 'Afternoon 1–4',
    'Evening (4:00 PM to 7:30 PM)': 'Evening 4–7:30',
    'Any Convenient Time': 'Anytime',
  };

  return (
    <section id="book-appointment" className="booking-section">
      <div className="container">
        <div className="booking-section__header-mobile" data-reveal="">
          <h2 className="section-heading">Book an Appointment on WhatsApp</h2>
          <p className="booking-section__lead">
            Enter your preferred visit details below to send a structured request directly to {CLINIC_INFO.phoneDisplay}.
          </p>
        </div>

        <div className="booking-section__layout">
          <div className="booking-section__info" data-reveal="">
            <div className="booking-section__header-desktop">
              <h2 className="section-heading">Book an Appointment on WhatsApp</h2>
              <p className="booking-section__lead">
                Submit your preferred treatment and visit schedule. Your details will open cleanly in WhatsApp with our clinic desk at {CLINIC_INFO.phoneDisplay}.
              </p>
            </div>

            <dl className="booking-notes">
              <div className="booking-notes__row">
                <dt>
                  <Clock size={18} aria-hidden="true" />
                  <span>How Scheduling Works</span>
                </dt>
                <dd>
                  Submitting prepares your structured request message for WhatsApp. Appointments are finalized once our front desk confirms availability.
                </dd>
              </div>
              <div className="booking-notes__row">
                <dt>
                  <Phone size={18} aria-hidden="true" />
                  <span>Prefer Calling Directly?</span>
                </dt>
                <dd>
                  <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="booking-notes__phone num">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="booking-panel" data-reveal="" style={{ '--i': 1 }}>
            <form className="booking-form" onSubmit={handleSubmit} noValidate>
              <div className="booking-form__row">
                <div className="field">
                  <label htmlFor="patientName" className="field__label">
                    Patient Name <span className="field__req">(required)</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="patientName"
                    name="patientName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter full name"
                    value={values.patientName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-required="true"
                    aria-invalid={Boolean(errors.patientName)}
                    aria-describedby="patientName-help"
                    className="field__control"
                  />
                  <p
                    id="patientName-help"
                    className={`field__help${errors.patientName ? ' is-error' : ''}`}
                    aria-live="polite"
                  >
                    {errors.patientName ? (
                      <>
                        <AlertCircle size={15} aria-hidden="true" />
                        <span>{errors.patientName}</span>
                      </>
                    ) : (
                      ''
                    )}
                  </p>
                </div>

                <div className="field">
                  <label htmlFor="phoneNumber" className="field__label">
                    Phone Number <span className="field__req">(required)</span>
                  </label>
                  <input
                    ref={phoneRef}
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={values.phoneNumber}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-required="true"
                    aria-invalid={Boolean(errors.phoneNumber)}
                    aria-describedby="phoneNumber-help"
                    className="field__control num"
                  />
                  <p
                    id="phoneNumber-help"
                    className={`field__help${errors.phoneNumber ? ' is-error' : ''}`}
                    aria-live="polite"
                  >
                    {errors.phoneNumber ? (
                      <>
                        <AlertCircle size={15} aria-hidden="true" />
                        <span>{errors.phoneNumber}</span>
                      </>
                    ) : (
                      ''
                    )}
                  </p>
                </div>
              </div>

              <div className="field">
                <label htmlFor="treatment" className="field__label">
                  Select Treatment <span className="field__req">(required)</span>
                </label>
                <div className="field__select-wrap">
                  <select
                    ref={treatmentRef}
                    id="treatment"
                    name="treatment"
                    value={currentValues.treatment}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-required="true"
                    aria-invalid={Boolean(errors.treatment)}
                    aria-describedby="treatment-help"
                    className="field__control field__select"
                  >
                    <option value="">Choose a treatment or consultation</option>
                    {ALL_TREATMENT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={17} className="field__select-chevron" aria-hidden="true" />
                </div>
                <p
                  id="treatment-help"
                  className={`field__help${errors.treatment ? ' is-error' : ''}`}
                  aria-live="polite"
                >
                  {errors.treatment ? (
                    <>
                      <AlertCircle size={15} aria-hidden="true" />
                      <span>{errors.treatment}</span>
                    </>
                  ) : (
                    ''
                  )}
                </p>
              </div>

              <div className="field">
                <div className="field__label-row">
                  <label htmlFor="preferredDate" className="field__label">
                    Preferred Date <span className="field__req">(required)</span>
                  </label>
                  <div className="quick-chips" role="group" aria-label="Quick Date Selection">
                    {quickDateChoices.map((choice) => (
                      <button
                        key={choice.value}
                        type="button"
                        className={`quick-chip${values.preferredDate === choice.value ? ' is-active' : ''}`}
                        onClick={() => handleQuickDate(choice.value)}
                      >
                        {choice.label}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  ref={dateRef}
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  min={todayStr}
                  value={values.preferredDate}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-required="true"
                  aria-invalid={Boolean(errors.preferredDate)}
                  aria-describedby="preferredDate-help"
                  className="field__control num"
                />
                <p
                  id="preferredDate-help"
                  className={`field__help${errors.preferredDate ? ' is-error' : ''}`}
                  aria-live="polite"
                >
                  {errors.preferredDate ? (
                    <>
                      <AlertCircle size={15} aria-hidden="true" />
                      <span>{errors.preferredDate}</span>
                    </>
                  ) : (
                    ''
                  )}
                </p>
              </div>

              <div className="field">
                <label htmlFor="preferredTime" className="field__label">
                  Preferred Time <span className="field__req">(required)</span>
                </label>
                <div className="time-chip-grid" role="group" aria-label="Preferred Time Slots">
                  {PREFERRED_TIME_OPTIONS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={`time-chip${values.preferredTime === slot ? ' is-active' : ''}`}
                      onClick={() => handleQuickTime(slot)}
                      aria-pressed={values.preferredTime === slot}
                    >
                      {shortTimeLabels[slot] || slot}
                    </button>
                  ))}
                </div>
                <input
                  type="hidden"
                  id="preferredTime"
                  name="preferredTime"
                  value={values.preferredTime}
                />
                <p
                  id="preferredTime-help"
                  className={`field__help${errors.preferredTime ? ' is-error' : ''}`}
                  aria-live="polite"
                >
                  {errors.preferredTime ? (
                    <>
                      <AlertCircle size={15} aria-hidden="true" />
                      <span>{errors.preferredTime}</span>
                    </>
                  ) : (
                    ''
                  )}
                </p>
              </div>

              <div className="field">
                <label htmlFor="message" className="field__label">
                  Additional Message <span className="field__opt">(optional)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="Share symptoms, preferred doctor, or questions for our clinic desk"
                  value={values.message}
                  onChange={handleChange}
                  className="field__control field__textarea"
                />
              </div>

              <div className="booking-form__submit-wrap">
                <button type="submit" className="btn btn--primary btn--full">
                  <MessageCircle size={19} aria-hidden="true" />
                  <span>Book Appointment on WhatsApp</span>
                </button>
                <p className="booking-form__disclaimer">
                  Note: Submitting prepares your WhatsApp request. Your appointment slot is confirmed only after our clinic desk responds.
                </p>
              </div>
            </form>

            {submittedRequest && (
              <div
                ref={confirmPanelRef}
                tabIndex={-1}
                className="booking-confirmation"
                role="status"
                aria-live="polite"
              >
                <div className="booking-confirmation__head">
                  <CheckCircle2 size={20} className="booking-confirmation__icon" aria-hidden="true" />
                  <h3 className="booking-confirmation__title">
                    WhatsApp Request Prepared (Pending Clinic Confirmation)
                  </h3>
                </div>

                <p className="booking-confirmation__status">{redirectNote}</p>

                <pre className="booking-confirmation__preview">
                  {submittedRequest.formattedMessage}
                </pre>

                <div className="booking-confirmation__actions">
                  <a
                    href={submittedRequest.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                  >
                    <span>Open WhatsApp Now</span>
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="btn btn--quiet"
                    onClick={() => {
                      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
                      setSubmittedRequest(null);
                      nameRef.current?.focus();
                    }}
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
