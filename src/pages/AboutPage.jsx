import React, { useState } from 'react';
import {
  ShieldCheck,
  Award,
  Sparkles,
  Wrench,
  CreditCard,
  Truck,
  ArrowRight,
  RefreshCcw,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import CreditCalculator from '../components/CreditCalculator';
import { useApp } from '../context/AppContext';
import { STUDIO_IMAGES, TEAM } from '../data/initialData';
import { formatPrice } from '../utils/format';

function AboutContent() {
  const { t, lang, currency, addToast } = useApp();
  const [tradeIn, setTradeIn] = useState({
    model: 'Mercedes-Benz E-Class',
    year: 2021,
    mileage: 42000,
    condition: 'good',
  });
  const [estimate, setEstimate] = useState(null);

  const handleEstimate = (e) => {
    e.preventDefault();
    const age = Math.max(0, 2026 - Number(tradeIn.year));
    const base = 95000 - age * 7800 - Number(tradeIn.mileage) * 0.18;
    const condMult =
      tradeIn.condition === 'excellent' ? 1.12 : tradeIn.condition === 'fair' ? 0.82 : 1.0;
    const finalVal = Math.max(12000, Math.round((base * condMult) / 500) * 500);
    setEstimate(finalVal);
    addToast(`${t.about.estimatedValue}: ${formatPrice(finalVal, currency)}`, 'success');
  };

  const timeline = [
    { year: '2016', title: 'Foundation', desc: 'First bespoke gallery opened in central Tashkent with 12 rare imports.' },
    { year: '2019', title: 'Official Service Hub', desc: 'Launched certified diagnostics, detailing spa, and enclosed delivery fleet.' },
    { year: '2022', title: 'Electric & Hybrid Era', desc: 'Pioneered flagship EV charging lounges and plug-in hybrid concierge delivery.' },
    { year: '2026', title: 'APEX Digital Showroom', desc: 'Full digital catalog, real-time comparison, credit tools, and live admin ecosystem.' },
  ];

  const services = [
    { icon: CreditCard, title: t.footer.svcCredit, desc: 'Instant approval in under 60 minutes with flexible down payments and zero hidden charges.' },
    { icon: RefreshCcw, title: t.footer.svcTradeIn, desc: 'Transparent on-site appraisal with same-day balance transfer toward any showroom model.' },
    { icon: Wrench, title: t.footer.svcService, desc: 'Master-certified technicians, genuine OEM parts, ceramic protection, and PPF wrapping.' },
    { icon: Truck, title: t.footer.svcDelivery, desc: 'Climate-controlled enclosed transport delivering straight to your residence or office.' },
    { icon: ShieldCheck, title: '180-Point Certification', desc: 'Comprehensive mechanical, paint-depth, battery-health, and legal provenance verification.' },
    { icon: Award, title: 'Private Sourcing', desc: 'Bespoke global allocation hunting for limited-edition supercars and collector specs.' },
  ];

  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h1 className="page-title">{t.about.title}</h1>
          <p className="page-subtitle">{t.about.subtitle}</p>
        </div>
      </section>

      {/* Philosophy Split */}
      <section className="section tight-top">
        <div className="container">
          <div className="about-story-grid">
            <div className="about-story-media">
              <img src={STUDIO_IMAGES.showroom} alt="APEX MOTORS Gallery" />
            </div>
            <div className="about-story-text">
              <span className="eyebrow">
                <Sparkles size={13} /> {t.brand.tagline}
              </span>
              <h2>{t.about.missionTitle}</h2>
              <p>{t.about.missionDesc}</p>

              <div className="about-metrics-grid">
                <div className="metric-box">
                  <strong>10+</strong>
                  <span>Years Excellence</span>
                </div>
                <div className="metric-box">
                  <strong>1,480+</strong>
                  <span>Delivered Cars</span>
                </div>
                <div className="metric-box">
                  <strong>180</strong>
                  <span>Check Points</span>
                </div>
                <div className="metric-box">
                  <strong>24/7</strong>
                  <span>VIP Concierge</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">HERITAGE</span>
            <h2 className="section-title">{t.about.timelineTitle}</h2>
          </div>
          <div className="timeline-grid">
            {timeline.map((item) => (
              <div key={item.year} className="timeline-card">
                <span className="timeline-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section" id="services">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">CONCIERGE</span>
            <h2 className="section-title">{t.about.servicesTitle}</h2>
          </div>
          <div className="services-grid">
            {services.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <article key={i} className="service-card">
                  <div className="service-icon-box">
                    <Icon size={22} />
                  </div>
                  <h3>{svc.title}</h3>
                  <p>{svc.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trade-In Estimator */}
      <section className="section section-alt" id="tradein">
        <div className="container">
          <div className="tradein-shell">
            <div className="tradein-info">
              <span className="eyebrow">{t.about.tradeInEyebrow}</span>
              <h2>{t.about.tradeInTitle}</h2>
              <p>{t.about.tradeInDesc}</p>

              {estimate !== null && (
                <div className="estimate-result-card">
                  <span>{t.about.estimatedValue}</span>
                  <strong>{formatPrice(estimate, currency)}</strong>
                  <a href="contact.html" className="text-link-btn accent">
                    {t.sections.ctaBtn} <ArrowRight size={14} />
                  </a>
                </div>
              )}
            </div>

            <form className="tradein-form" onSubmit={handleEstimate}>
              <div className="form-field">
                <label>{t.about.tradeInBrand}</label>
                <input
                  type="text"
                  required
                  value={tradeIn.model}
                  onChange={(e) => setTradeIn({ ...tradeIn, model: e.target.value })}
                />
              </div>
              <div className="form-grid-2">
                <div className="form-field">
                  <label>{t.about.tradeInYear}</label>
                  <input
                    type="number"
                    min={2010}
                    max={2026}
                    value={tradeIn.year}
                    onChange={(e) => setTradeIn({ ...tradeIn, year: Number(e.target.value) })}
                  />
                </div>
                <div className="form-field">
                  <label>{t.about.tradeInMileage}</label>
                  <input
                    type="number"
                    min={0}
                    max={300000}
                    step={1000}
                    value={tradeIn.mileage}
                    onChange={(e) => setTradeIn({ ...tradeIn, mileage: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div className="form-field">
                <label>{t.about.tradeInCondition}</label>
                <select
                  value={tradeIn.condition}
                  onChange={(e) => setTradeIn({ ...tradeIn, condition: e.target.value })}
                >
                  <option value="excellent">{t.about.condExcellent}</option>
                  <option value="good">{t.about.condGood}</option>
                  <option value="fair">{t.about.condFair}</option>
                </select>
              </div>
              <button type="submit" className="btn-primary full-width">
                <span>{t.about.estimateBtn}</span>
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Credit Calculator */}
      <section className="section" id="calculator">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">{t.sections.calcEyebrow}</span>
            <h2 className="section-title">{t.sections.calcTitle}</h2>
          </div>
          <CreditCalculator />
        </div>
      </section>

      {/* Leadership Team */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">EXPERTS</span>
            <h2 className="section-title">{t.about.teamTitle}</h2>
          </div>
          <div className="team-grid">
            {TEAM.map((member) => (
              <div key={member.name} className="team-card">
                <div className="team-avatar">{member.initials}</div>
                <h3>{member.name}</h3>
                <p>{member.role[lang] || member.role.uz}</p>
                <span className="exp-badge">{member.exp}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function AboutPage() {
  return (
    <AppShell activePage="about">
      <AboutContent />
    </AppShell>
  );
}
