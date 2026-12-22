import React, { useState, useEffect } from 'react';
import {
  X,
  Zap,
  Gauge,
  Fuel,
  Settings2,
  ShieldCheck,
  Users,
  Calendar,
  MapPin,
  Heart,
  Scale,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../utils/format';

export default function CarModal() {
  const {
    selectedCar,
    setSelectedCar,
    t,
    lang,
    currency,
    favorites,
    toggleFavorite,
    compareIds,
    toggleCompare,
    addOrder,
    addToast,
  } = useApp();

  const [activeImage, setActiveImage] = useState(0);
  const [activeSwatch, setActiveSwatch] = useState(0);
  const [bookingMode, setBookingMode] = useState(null); // null | 'test-drive' | 'reserve'
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    date: new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10),
    comment: '',
  });

  useEffect(() => {
    setActiveImage(0);
    setActiveSwatch(0);
    setBookingMode(null);
  }, [selectedCar]);

  if (!selectedCar) return null;

  const isFav = favorites.includes(selectedCar.id);
  const isCompared = compareIds.includes(selectedCar.id);
  const gallery = selectedCar.gallery?.length ? selectedCar.gallery : [selectedCar.image];
  const monthlyEstimate = Math.round((selectedCar.price * 0.7) / 48);
  const desc =
    typeof selectedCar.description === 'object'
      ? selectedCar.description[lang] || selectedCar.description.uz
      : selectedCar.description;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim()) return;
    addOrder({
      type: bookingMode || 'test-drive',
      customerName: form.fullName.trim(),
      phone: form.phone.trim(),
      carId: selectedCar.id,
      carTitle: `${selectedCar.brand} ${selectedCar.model}`,
      amount: selectedCar.price,
      date: form.date,
      note: form.comment.trim(),
    });
    addToast(t.modal.bookingSuccess, 'success');
    setBookingMode(null);
    setForm({
      fullName: '',
      phone: '',
      date: new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10),
      comment: '',
    });
  };

  const specs = [
    { icon: Settings2, label: t.modal.engine, value: selectedCar.engine },
    { icon: Zap, label: t.modal.power, value: `${selectedCar.horsepower} HP` },
    { icon: Gauge, label: t.modal.acceleration, value: `${selectedCar.acceleration} s` },
    { icon: Gauge, label: t.modal.topSpeed, value: `${selectedCar.topSpeed} km/h` },
    { icon: Fuel, label: t.modal.fuel, value: t.fuel[selectedCar.fuel] || selectedCar.fuel },
    { icon: Settings2, label: t.modal.transmission, value: t.transmission[selectedCar.transmission] || selectedCar.transmission },
    { icon: MapPin, label: t.modal.drivetrain, value: selectedCar.drivetrain || 'AWD' },
    { icon: Users, label: t.modal.seats, value: selectedCar.seats || 4 },
    { icon: Calendar, label: t.card.year, value: selectedCar.year },
    { icon: ShieldCheck, label: t.modal.warranty, value: selectedCar.warranty || '4 Years' },
  ];

  return (
    <div className="modal-backdrop" onClick={() => setSelectedCar(null)}>
      <div className="car-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button
          type="button"
          className="modal-close-btn"
          onClick={() => setSelectedCar(null)}
          aria-label={t.modal.close}
        >
          <X size={20} />
        </button>

        <div className="car-modal-grid">
          {/* Gallery Column */}
          <div className="car-modal-gallery">
            <div className="car-modal-main-img">
              <img src={gallery[activeImage] || selectedCar.image} alt={`${selectedCar.brand} ${selectedCar.model}`} />
              <div className="modal-img-badges">
                <span className={`status-chip status-${selectedCar.status}`}>
                  <span className="status-dot" />
                  {t.status[selectedCar.status] || selectedCar.status}
                </span>
                {selectedCar.badge && <span className="meta-chip">{selectedCar.badge}</span>}
              </div>
            </div>

            {gallery.length > 1 && (
              <div className="car-modal-thumbs">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`modal-thumb ${activeImage === i ? 'active' : ''}`}
                    onClick={() => setActiveImage(i)}
                  >
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            )}

            {/* Color Swatches */}
            {selectedCar.swatches?.length > 0 && (
              <div className="modal-swatch-panel">
                <span className="mini-eyebrow">{t.modal.selectColor}</span>
                <div className="swatch-row">
                  {selectedCar.swatches.map((hex, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`swatch-circle ${activeSwatch === i ? 'active' : ''}`}
                      style={{ backgroundColor: hex }}
                      onClick={() => setActiveSwatch(i)}
                      aria-label={`Color ${hex}`}
                    />
                  ))}
                  <span className="swatch-selected-name">{selectedCar.color}</span>
                </div>
              </div>
            )}

            {/* Highlights */}
            {selectedCar.highlights?.length > 0 && (
              <div className="modal-highlights">
                <span className="mini-eyebrow">{t.modal.highlights}</span>
                <ul>
                  {selectedCar.highlights.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={14} /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Info & Booking Column */}
          <div className="car-modal-info">
            <div className="modal-title-row">
              <div>
                <span className="eyebrow">{selectedCar.brand}</span>
                <h2>{selectedCar.model}</h2>
              </div>
              <div className="modal-util-icons">
                <button
                  type="button"
                  className={`icon-btn ${isFav ? 'active-fav' : ''}`}
                  onClick={() => toggleFavorite(selectedCar.id)}
                  aria-label="Favorite"
                >
                  <Heart size={18} fill={isFav ? 'currentColor' : 'none'} />
                </button>
                <button
                  type="button"
                  className={`icon-btn ${isCompared ? 'active-cmp' : ''}`}
                  onClick={() => toggleCompare(selectedCar.id)}
                  aria-label="Compare"
                >
                  <Scale size={18} />
                </button>
              </div>
            </div>

            <div className="modal-price-card">
              <div>
                <span className="modal-price-main">{formatPrice(selectedCar.price, currency)}</span>
                <p className="modal-price-sub">{selectedCar.interior}</p>
              </div>
              <div className="modal-monthly-box">
                <span>{t.modal.estimatedMonthly}</span>
                <strong>{formatPrice(monthlyEstimate, currency)}/mo</strong>
                <small>{t.modal.downPaymentNote}</small>
              </div>
            </div>

            <p className="modal-description">{desc}</p>

            {bookingMode ? (
              <form className="modal-booking-form" onSubmit={handleSubmit}>
                <div className="booking-form-head">
                  <h3>
                    <Sparkles size={16} />
                    {bookingMode === 'reserve' ? t.modal.reserveNow : t.modal.bookTestDrive}
                  </h3>
                  <button type="button" className="text-link-btn" onClick={() => setBookingMode(null)}>
                    ← {t.modal.specs}
                  </button>
                </div>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label>{t.modal.fullName}</label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Sardor Karimov"
                    />
                  </div>
                  <div className="form-field">
                    <label>{t.modal.phone}</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+998 90 123 45 67"
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label>{t.modal.preferredDate}</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label>{t.modal.comment}</label>
                  <textarea
                    rows={2}
                    value={form.comment}
                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                    placeholder="..."
                  />
                </div>

                <button type="submit" className="btn-primary full-width">
                  <span>{t.modal.submitBooking}</span>
                  <ArrowRight size={16} />
                </button>
              </form>
            ) : (
              <>
                <h3 className="modal-section-title">{t.modal.specs}</h3>
                <div className="modal-specs-grid">
                  {specs.map((spec, idx) => {
                    const Icon = spec.icon;
                    return (
                      <div key={idx} className="modal-spec-item">
                        <Icon size={14} />
                        <div>
                          <span>{spec.label}</span>
                          <strong>{spec.value}</strong>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="modal-cta-row">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setBookingMode('test-drive')}
                  >
                    <span>{t.modal.bookTestDrive}</span>
                    <ArrowRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setBookingMode('reserve')}
                  >
                    {t.modal.reserveNow}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
