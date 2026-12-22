import React, { useEffect, useState } from 'react';
import {
  Sun,
  Moon,
  Snowflake,
  Heart,
  Scale,
  Search,
  ShieldCheck,
  Menu,
  X,
  Globe,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Header({ activePage = 'home' }) {
  const {
    theme,
    toggleTheme,
    lang,
    setLang,
    t,
    snowEnabled,
    toggleSnow,
    favorites,
    compareIds,
    setFavoritesOpen,
    setCompareOpen,
    setCmdOpen,
  } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const closeMenu = () => setLangMenuOpen(false);
    if (langMenuOpen) {
      window.addEventListener('click', closeMenu);
      return () => window.removeEventListener('click', closeMenu);
    }
    return undefined;
  }, [langMenuOpen]);

  const navLinks = [
    { key: 'home', label: t.nav.home, href: 'index.html' },
    { key: 'catalog', label: t.nav.catalog, href: 'catalog.html' },
    { key: 'about', label: t.nav.about, href: 'about.html' },
    { key: 'contact', label: t.nav.contact, href: 'contact.html' },
  ];

  const langLabels = {
    uz: 'UZ',
    ru: 'RU',
    en: 'EN',
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          {/* Brand Logo */}
          <a href="index.html" className="brand-mark" aria-label="APEX MOTORS Home">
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

          {/* Primary Navigation */}
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className={`nav-link ${activePage === link.key ? 'active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Utility Controls */}
          <div className="header-actions">
            {/* Search / Command Palette Trigger */}
            <button
              type="button"
              className="icon-btn search-trigger"
              onClick={() => setCmdOpen(true)}
              aria-label="Search vehicles"
              title="Search (Ctrl+K)"
            >
              <Search size={17} />
              <span className="kbd-hint">{t.nav.searchHint}</span>
            </button>

            {/* Snow Toggle */}
            <button
              type="button"
              className={`icon-btn snow-toggle ${snowEnabled ? 'is-active' : ''}`}
              onClick={toggleSnow}
              aria-label={snowEnabled ? t.nav.snowOn : t.nav.snowOff}
              title={snowEnabled ? t.nav.snowOn : t.nav.snowOff}
            >
              <Snowflake size={17} className={snowEnabled ? 'spin-slow' : ''} />
            </button>

            {/* Language Selector */}
            <div className="lang-switcher" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="icon-btn lang-btn"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-label="Switch language"
              >
                <Globe size={15} />
                <span>{langLabels[lang]}</span>
              </button>
              {langMenuOpen && (
                <div className="lang-dropdown">
                  {[
                    { code: 'uz', name: "O'zbekcha", flag: 'UZ' },
                    { code: 'ru', name: 'Русский', flag: 'RU' },
                    { code: 'en', name: 'English', flag: 'EN' },
                  ].map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      className={`lang-option ${lang === item.code ? 'active' : ''}`}
                      onClick={() => {
                        setLang(item.code);
                        setLangMenuOpen(false);
                      }}
                    >
                      <span className="lang-flag">{item.flag}</span>
                      <span>{item.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle (with radial wave view transition!) */}
            <button
              type="button"
              className="icon-btn theme-toggle"
              onClick={(e) => toggleTheme(e)}
              aria-label={theme === 'dark' ? t.nav.lightMode : t.nav.darkMode}
              title={theme === 'dark' ? t.nav.lightMode : t.nav.darkMode}
            >
              <span className={`theme-icon-wrap ${theme}`}>
                {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              </span>
            </button>

            {/* Compare */}
            <button
              type="button"
              className="icon-btn hide-xs"
              onClick={() => setCompareOpen(true)}
              aria-label={t.nav.compare}
              title={t.nav.compare}
            >
              <Scale size={17} />
              {compareIds.length > 0 && <span className="badge-dot">{compareIds.length}</span>}
            </button>

            {/* Favorites */}
            <button
              type="button"
              className="icon-btn hide-xs"
              onClick={() => setFavoritesOpen(true)}
              aria-label={t.nav.favorites}
              title={t.nav.favorites}
            >
              <Heart size={17} />
              {favorites.length > 0 && <span className="badge-dot">{favorites.length}</span>}
            </button>

            {/* Admin Panel Link */}
            <a href="admin.html" className="admin-link-btn hide-sm">
              <ShieldCheck size={15} />
              <span>{t.nav.admin}</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div className={`mobile-drawer-backdrop ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(false)}>
        <aside className={`mobile-drawer ${mobileOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
          <div className="mobile-drawer-head">
            <a href="index.html" className="brand-mark">
              <span className="brand-text">
                <span className="brand-name">{t.brand.name}</span>
                <span className="brand-sub">{t.brand.sub}</span>
              </span>
            </a>
            <button type="button" className="icon-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X size={20} />
            </button>
          </div>

          <nav className="mobile-nav">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className={`mobile-nav-link ${activePage === link.key ? 'active' : ''}`}
              >
                <span>{link.label}</span>
                <ChevronRight size={16} />
              </a>
            ))}
            <a href="admin.html" className="mobile-nav-link accent">
              <span className="inline-flex-gap">
                <ShieldCheck size={16} /> {t.nav.admin}
              </span>
              <ChevronRight size={16} />
            </a>
          </nav>

          <div className="mobile-drawer-tools">
            <button type="button" className="pill-tool" onClick={() => { setMobileOpen(false); setFavoritesOpen(true); }}>
              <Heart size={16} /> {t.nav.favorites} ({favorites.length})
            </button>
            <button type="button" className="pill-tool" onClick={() => { setMobileOpen(false); setCompareOpen(true); }}>
              <Scale size={16} /> {t.nav.compare} ({compareIds.length})
            </button>
            <button type="button" className="pill-tool" onClick={toggleSnow}>
              <Snowflake size={16} /> {snowEnabled ? t.nav.snowOn : t.nav.snowOff}
            </button>
          </div>

          <div className="mobile-lang-row">
            {['uz', 'ru', 'en'].map((code) => (
              <button
                key={code}
                type="button"
                className={`lang-chip ${lang === code ? 'active' : ''}`}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </>
  );
}
