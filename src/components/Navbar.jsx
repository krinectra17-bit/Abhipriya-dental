import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData';

export default function Navbar({ onBookClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handlePrimaryBook = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    onBookClick?.();
  };

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a
          href="#home"
          className="wordmark"
          aria-label="Abhipriya Dental Clinic home"
          onClick={handleLinkClick}
        >
          <svg
            className="wordmark__mark"
            width="28"
            height="28"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <rect width="64" height="64" rx="14" fill="currentColor" className="wordmark__bg" />
            <path
              d="M20 44V26C20 19.373 25.373 14 32 14C38.627 14 44 19.373 44 26V44"
              stroke="currentColor"
              className="wordmark__arch-outer"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M26 44V30C26 26.686 28.686 24 32 24C35.314 24 38 26.686 38 30V44"
              stroke="currentColor"
              className="wordmark__arch-inner"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M16 44H48"
              stroke="currentColor"
              className="wordmark__arch-outer"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
          <span className="wordmark__text">{CLINIC_INFO.brandName}</span>
        </a>

        <nav className="site-nav" aria-label="Primary Navigation">
          <ul className="site-nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a className="site-nav__link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <a
            href="#book-appointment"
            className="btn btn--nav"
            onClick={handlePrimaryBook}
          >
            Book Appointment
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <div
          className="mobile-drawer__backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
        <div className="mobile-drawer__panel">
          <div className="mobile-drawer__top">
            <span className="mobile-drawer__brand">{CLINIC_INFO.brandName}</span>
            <button
              ref={closeBtnRef}
              type="button"
              className="mobile-menu-btn"
              aria-label="Close navigation menu"
              onClick={() => {
                setMenuOpen(false);
                toggleBtnRef.current?.focus();
              }}
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Navigation Links">
            <ul className="mobile-drawer__links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="mobile-drawer__link"
                    onClick={handleLinkClick}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-drawer__footer">
            <a
              href="#book-appointment"
              className="btn btn--primary btn--full"
              onClick={handlePrimaryBook}
            >
              Book Appointment
            </a>
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="btn btn--quiet btn--full"
              onClick={handleLinkClick}
            >
              <Phone size={18} aria-hidden="true" />
              <span>Call {CLINIC_INFO.phoneDisplay}</span>
            </a>
            <p className="mobile-drawer__meta">{CLINIC_INFO.shortCity}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
