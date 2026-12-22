import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Snowflake,
  Sun,
  Moon,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { t, settings, theme, toggleTheme, snowEnabled, toggleSnow, lang, setLang, addToast } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setEmail('');
    addToast(t.footer.subscribed, 'success');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <a href="index.html" className="brand-mark footer-logo">
              <span className="brand-emblem">
                <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 3L31 28H24.5L18 15.2L11.5 28H5L18 3Z" fill="currentColor" />
                  <path d="M12.5 28L18 18.5L23.5 28H12.5Z" fill="var(--accent)" />
                </svg>
              </span>
              <span className="brand-text">
                <span className="brand-name">{t.brand.name}</span>
                <span className="brand-sub">{t.brand.sub}</span>
              </span>
            </a>
            <p className="footer-desc">{t.footer.desc}</p>
            <div className="footer-contact-list">
              <a href={`tel:${settings.salonPhone}`} className="footer-contact-item">
                <Phone size={15} /> {settings.salonPhone}
              </a>
              <a href={`mailto:${settings.salonEmail}`} className="footer-contact-item">
                <Mail size={15} /> {settings.salonEmail}
              </a>
              <span className="footer-contact-item">
                <MapPin size={15} /> {settings.salonAddress}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-col">
            <h4>{t.footer.quickLinks}</h4>
            <ul>
              <li><a href="index.html">{t.nav.home}</a></li>
              <li><a href="catalog.html">{t.nav.catalog}</a></li>
              <li><a href="about.html">{t.nav.about}</a></li>
              <li><a href="contact.html">{t.nav.contact}</a></li>
              <li>
                <a href="admin.html" className="footer-admin-link">
                  <ShieldCheck size={14} /> {t.nav.admin} <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4>{t.footer.services}</h4>
            <ul>
              <li><a href="about.html#calculator">{t.footer.svcCredit}</a></li>
              <li><a href="about.html#tradein">{t.footer.svcTradeIn}</a></li>
              <li><a href="about.html#services">{t.footer.svcService}</a></li>
              <li><a href="contact.html">{t.footer.svcDelivery}</a></li>
            </ul>
          </div>

          {/* Newsletter & Quick Controls */}
          <div className="footer-col">
            <h4>{t.footer.newsletterTitle}</h4>
            <p className="footer-news-desc">{t.footer.newsletterDesc}</p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.footer.newsletterPlaceholder}
                required
              />
              <button type="submit" aria-label={t.footer.subscribe}>
                <Send size={15} />
              </button>
            </form>

            <div className="footer-quick-toggles">
              <button type="button" className="mini-pill" onClick={(e) => toggleTheme(e)}>
                {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
                {theme === 'dark' ? 'Light' : 'Dark'}
              </button>
              <button
                type="button"
                className={`mini-pill ${snowEnabled ? 'active' : ''}`}
                onClick={toggleSnow}
              >
                <Snowflake size={13} />
                {snowEnabled ? t.nav.snowOn : t.nav.snowOff}
              </button>
              <div className="mini-lang-group">
                {['uz', 'ru', 'en'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={lang === code ? 'active' : ''}
                    onClick={() => setLang(code)}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {settings.salonName}. {t.footer.rights}
          </p>
          <p className="footer-signature">{t.footer.madeFor} · 5-Page React Architecture</p>
        </div>
      </div>
    </footer>
  );
}
