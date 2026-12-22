import React, { useMemo, useState, useEffect } from 'react';
import {
  Search,
  LayoutGrid,
  List,
  SlidersHorizontal,
  RotateCcw,
  Scale,
  X,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import ProductCard from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../utils/format';

function CatalogContent() {
  const {
    cars,
    t,
    currency,
    compareIds,
    setCompareIds,
    setCompareOpen,
    setSelectedCar,
  } = useApp();

  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('all');
  const [category, setCategory] = useState('all');
  const [fuel, setFuel] = useState('all');
  const [status, setStatus] = useState('all');
  const [maxPrice, setMaxPrice] = useState(1000000);
  const [sortBy, setSortBy] = useState('featured');
  const [view, setView] = useState('grid');

  // Read URL params like ?category=supercar or ?car=car-1
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('category');
    const carParam = params.get('car');
    if (catParam) setCategory(catParam);
    if (carParam) {
      const target = cars.find((c) => c.id === carParam);
      if (target) setSelectedCar(target);
    }
  }, [cars, setSelectedCar]);

  const brands = useMemo(() => [...new Set(cars.map((c) => c.brand))].sort(), [cars]);
  const highestPrice = useMemo(
    () => Math.max(1000000, ...cars.map((c) => Number(c.price) || 0)),
    [cars]
  );

  const filteredCars = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = cars.filter((car) => {
      if (brand !== 'all' && car.brand !== brand) return false;
      if (category !== 'all' && car.category !== category) return false;
      if (fuel !== 'all' && car.fuel !== fuel) return false;
      if (status !== 'all' && car.status !== status) return false;
      if (car.price > maxPrice) return false;
      if (q) {
        const hay = `${car.brand} ${car.model} ${car.year} ${car.color} ${car.engine} ${car.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'power-desc') sorted.sort((a, b) => b.horsepower - a.horsepower);
    else if (sortBy === 'year-desc') sorted.sort((a, b) => b.year - a.year);
    else sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

    return sorted;
  }, [cars, search, brand, category, fuel, status, maxPrice, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setBrand('all');
    setCategory('all');
    setFuel('all');
    setStatus('all');
    setMaxPrice(highestPrice);
    setSortBy('featured');
  };

  const compareCars = cars.filter((c) => compareIds.includes(c.id));

  return (
    <div className="catalog-page">
      {/* Page Hero Banner */}
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t.catalog.eyebrow}</span>
          <h1 className="page-title">{t.catalog.title}</h1>
          <p className="page-subtitle">{t.catalog.subtitle}</p>
        </div>
      </section>

      <section className="section tight-top">
        <div className="container">
          {/* Multi-Facet Filter Bar */}
          <div className="filter-panel">
            <div className="filter-panel-top">
              <div className="search-input-box">
                <Search size={17} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.catalog.searchPlaceholder}
                />
                {search && (
                  <button type="button" className="clear-search-btn" onClick={() => setSearch('')}>
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="filter-controls-inline">
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="featured">{t.catalog.sortFeatured}</option>
                  <option value="price-asc">{t.catalog.sortPriceAsc}</option>
                  <option value="price-desc">{t.catalog.sortPriceDesc}</option>
                  <option value="power-desc">{t.catalog.sortPowerDesc}</option>
                  <option value="year-desc">{t.catalog.sortYearDesc}</option>
                </select>

                <div className="view-toggle">
                  <button
                    type="button"
                    className={view === 'grid' ? 'active' : ''}
                    onClick={() => setView('grid')}
                    title={t.catalog.gridView}
                  >
                    <LayoutGrid size={16} />
                  </button>
                  <button
                    type="button"
                    className={view === 'list' ? 'active' : ''}
                    onClick={() => setView('list')}
                    title={t.catalog.listView}
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div className="filter-select-grid">
              <select value={brand} onChange={(e) => setBrand(e.target.value)}>
                <option value="all">{t.catalog.allBrands}</option>
                {brands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>

              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="all">{t.catalog.allCategories}</option>
                {['supercar', 'sedan', 'coupe', 'suv', 'electric'].map((c) => (
                  <option key={c} value={c}>{t.categories[c]}</option>
                ))}
              </select>

              <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
                <option value="all">{t.catalog.allFuels}</option>
                {['Petrol', 'Hybrid', 'Electric', 'Diesel'].map((f) => (
                  <option key={f} value={f}>{t.fuel[f]}</option>
                ))}
              </select>

              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="all">{t.catalog.allStatus}</option>
                {['available', 'reserved', 'sold'].map((s) => (
                  <option key={s} value={s}>{t.status[s]}</option>
                ))}
              </select>

              <div className="price-range-box">
                <div className="slider-label-row">
                  <span>{t.catalog.maxPrice}</span>
                  <strong>{formatPrice(maxPrice, currency)}</strong>
                </div>
                <input
                  type="range"
                  min={150000}
                  max={highestPrice}
                  step={25000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="filter-panel-foot">
              <span className="results-count">
                <SlidersHorizontal size={14} />
                {t.catalog.showing} <strong>{filteredCars.length}</strong> {t.catalog.of} {cars.length} {t.catalog.carsCount}
              </span>
              <button type="button" className="text-link-btn" onClick={resetFilters}>
                <RotateCcw size={13} /> {t.catalog.resetFilters}
              </button>
            </div>
          </div>

          {/* Cars Display */}
          {filteredCars.length === 0 ? (
            <div className="empty-state-lg">
              <h3>{t.catalog.noResultsTitle}</h3>
              <p>{t.catalog.noResultsDesc}</p>
              <button type="button" className="btn-primary" onClick={resetFilters}>
                <RotateCcw size={15} /> {t.catalog.resetFilters}
              </button>
            </div>
          ) : (
            <div className={view === 'list' ? 'cars-list' : 'cars-grid'}>
              {filteredCars.map((car) => (
                <ProductCard key={car.id} car={car} view={view} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Sticky Compare Bar */}
      {compareCars.length > 0 && (
        <div className="compare-sticky-bar">
          <div className="container compare-bar-inner">
            <div className="compare-bar-items">
              <span className="compare-bar-label">
                <Scale size={16} /> {t.catalog.compareBarTitle} ({compareCars.length}/3)
              </span>
              <div className="compare-mini-thumbs">
                {compareCars.map((c) => (
                  <div key={c.id} className="compare-chip">
                    <img src={c.image} alt="" />
                    <span>{c.brand} {c.model.split(' ')[0]}</span>
                    <button
                      type="button"
                      onClick={() => setCompareIds((prev) => prev.filter((id) => id !== c.id))}
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="compare-bar-actions">
              <button type="button" className="text-link-btn" onClick={() => setCompareIds([])}>
                {t.catalog.clearCompare}
              </button>
              <button type="button" className="btn-primary sm" onClick={() => setCompareOpen(true)}>
                {t.catalog.compareNow}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CatalogPage() {
  return (
    <AppShell activePage="catalog">
      <CatalogContent />
    </AppShell>
  );
}
