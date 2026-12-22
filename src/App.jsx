import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  CreditCard,
  Wrench,
  Truck,
  Star,
  Phone,
  Sparkles,
  ChevronDown,
  Zap,
  CarFront,
  Crown,
} from 'lucide-react';
import AppShell from './components/AppShell';
import ProductCard from './components/ProductCard';
import CreditCalculator from './components/CreditCalculator';
import { useApp } from './context/AppContext';
import { REVIEWS, STUDIO_IMAGES } from './data/initialData';

function HomeContent() {
  const { cars, t, lang } = useApp();
  const [activeCategory, setActiveCategory] = useState('all');

  const featuredCars = useMemo(() => {
    const base = activeCategory === 'all'
      ? cars.filter((c) => c.featured)
      : cars.filter((c) => c.category === activeCategory);
    return (base.length ? base : cars).slice(0, 6);
  }, [cars, activeCategory]);

  const brands = ['LAMBORGHINI', 'MAYBACH', 'FERRARI', 'BMW M', 'PORSCHE', 'AMG', 'ASTON MARTIN', 'LUCID'];

  const featureIcons = [ShieldCheck, CreditCard, Wrench, Truck];
  const categoryCards = [
    { key: 'supercar', label: t.categories.supercar, count: cars.filter((c) => c.category === 'supercar').length, img: STUDIO_IMAGES.lamborghini, icon: Sparkles },
    { key: 'sedan', label: t.categories.sedan, count: cars.filter((c) => c.category === 'sedan').length, img: STUDIO_IMAGES.mercedes, icon: Crown },
    { key: 'coupe', label: t.categories.coupe, count: cars.filter((c) => c.category === 'coupe').length, img: STUDIO_IMAGES.ferrari, icon: CarFront },
    { key: 'suv', label: t.categories.suv, count: cars.filter((c) => c.category === 'suv').length, img: STUDIO_IMAGES.g63, icon: ShieldCheck },
    { key: 'electric', label: t.categories.electric, count: cars.filter((c) => c.category === 'electric').length, img: STUDIO_IMAGES.bmw, icon: Zap },
  ];

  const availableCount = cars.filter((c) => c.status === 'available').length;

  return (
    <>
      {/* ===== CINEMATIC HERO ===== */}
      <section className="hero-section">
        <div className="hero-media">
          <img src={STUDIO_IMAGES.hero} alt="APEX MOTORS Flagship Showroom" className="hero-bg-img" />
          <div className="hero-overlay" />
        </div>

        <div className="container hero-content">
          <div className="hero-badge">
            <span className="pulse-dot" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="hero-title">
            {t.hero.titleLine1}{' '}
            <span className="text-accent italic-serif">{t.hero.titleHighlight}</span>
            <br />
            {t.hero.titleLine2}
          </h1>

          <p className="hero-subtitle">{t.hero.subtitle}</p>

          <div className="hero-cta-row">
            <a href="catalog.html" className="btn-primary lg">
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight size={17} />
            </a>
            <a href="contact.html" className="btn-glass lg">
              <span>{t.hero.ctaSecondary}</span>
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="hero-stats-strip">
            <div className="hero-stat">
              <strong>{availableCount}+</strong>
              <span>{t.hero.statCars}</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>1,480+</strong>
              <span>{t.hero.statClients}</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>14</strong>
              <span>{t.hero.statBrands}</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>4.9★</strong>
              <span>{t.hero.statRating}</span>
            </div>
          </div>
        </div>

        <a href="#featured" className="hero-scroll-cue" aria-label="Scroll down">
          <span>{t.hero.scrollHint}</span>
          <ChevronDown size={16} />
        </a>
      </section>

      {/* ===== BRAND MARQUEE ===== */}
      <section className="brand-strip">
        <div className="marquee-track">
          {[...brands, ...brands].map((b, idx) => (
            <span key={idx} className="marquee-brand">
              {b}
            </span>
          ))}
        </div>
      </section>

      {/* ===== FEATURED INVENTORY ===== */}
      <section className="section" id="featured">
        <div className="container">
          <div className="section-header-split">
            <div>
              <span className="eyebrow">{t.sections.featuredEyebrow}</span>
              <h2 className="section-title">{t.sections.featuredTitle}</h2>
              <p className="section-desc">{t.sections.featuredDesc}</p>
            </div>
            <a href="catalog.html" className="btn-secondary">
              <span>{t.sections.viewAll}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Quick Filter Tabs */}
          <div className="filter-pills-bar">
            {['all', 'supercar', 'sedan', 'coupe', 'suv', 'electric'].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {t.categories[cat]}
              </button>
            ))}
          </div>

          <div className="cars-grid">
            {featuredCars.map((car) => (
              <ProductCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== BODY STYLE CATEGORIES ===== */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">{t.sections.categoriesEyebrow}</span>
            <h2 className="section-title">{t.sections.categoriesTitle}</h2>
          </div>

          <div className="category-bento">
            {categoryCards.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <a
                  key={cat.key}
                  href={`catalog.html?category=${cat.key}`}
                  className={`category-tile ${idx === 0 ? 'wide' : ''}`}
                >
                  <img src={cat.img} alt={cat.label} loading="lazy" />
                  <div className="category-tile-scrim" />
                  <div className="category-tile-content">
                    <span className="cat-icon-badge">
                      <Icon size={15} />
                    </span>
                    <div>
                      <h3>{cat.label}</h3>
                      <span>{cat.count} {t.catalog.carsCount}</span>
                    </div>
                    <ArrowUpRight size={18} className="cat-arrow" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== WHY APEX MOTORS ===== */}
      <section className="section">
        <div className="container">
          <div className="experience-layout">
            <div className="experience-visual">
              <img src={STUDIO_IMAGES.showroom} alt="APEX MOTORS Lounge" loading="lazy" />
              <div className="experience-float-card">
                <strong>2016</strong>
                <span>Est. Tashkent Flagship</span>
              </div>
            </div>

            <div className="experience-content">
              <span className="eyebrow">{t.sections.experienceEyebrow}</span>
              <h2 className="section-title">{t.sections.experienceTitle}</h2>

              <div className="features-stack">
                {t.features.map((feat, idx) => {
                  const Icon = featureIcons[idx] || ShieldCheck;
                  return (
                    <div key={idx} className="feature-row">
                      <div className="feature-icon-box">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3>{feat.title}</h3>
                        <p>{feat.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== INTERACTIVE CREDIT CALCULATOR ===== */}
      <section className="section section-alt" id="calculator">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">{t.sections.calcEyebrow}</span>
            <h2 className="section-title">{t.sections.calcTitle}</h2>
            <p className="section-desc center">{t.sections.calcDesc}</p>
          </div>
          <CreditCalculator />
        </div>
      </section>

      {/* ===== CLIENT REVIEWS ===== */}
      <section className="section">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">{t.sections.reviewsEyebrow}</span>
            <h2 className="section-title">{t.sections.reviewsTitle}</h2>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((rev) => (
              <article key={rev.id} className="review-card">
                <div className="review-stars">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="review-text">“{rev.text[lang] || rev.text.uz}”</p>
                <div className="review-author">
                  <div className="avatar-initials">
                    {rev.name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')}
                  </div>
                  <div>
                    <strong>{rev.name}</strong>
                    <span>{rev.role} · {rev.car}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA BANNER ===== */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-banner">
            <img src={STUDIO_IMAGES.g63} alt="" className="cta-bg-img" loading="lazy" />
            <div className="cta-overlay" />
            <div className="cta-content">
              <span className="eyebrow light">VIP CONCIERGE</span>
              <h2>{t.sections.ctaTitle}</h2>
              <p>{t.sections.ctaDesc}</p>
              <div className="cta-buttons">
                <a href="contact.html" className="btn-primary lg">
                  <span>{t.sections.ctaBtn}</span>
                  <ArrowRight size={17} />
                </a>
                <a href="tel:+998712007700" className="btn-glass lg">
                  <Phone size={16} />
                  <span>{t.sections.ctaCall}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <AppShell activePage="home">
      <HomeContent />
    </AppShell>
  );
}
