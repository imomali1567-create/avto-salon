import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Send,
  Calendar,
  CarFront,
  ChevronDown,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { BRANCHES } from '../data/initialData';

function ContactContent() {
  const { cars, t, addOrder, addMessage, addToast } = useApp();
  const [tab, setTab] = useState('test-drive');
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const [tdForm, setTdForm] = useState({
    carId: cars[0]?.id || '',
    branch: BRANCHES[0].name,
    fullName: '',
    phone: '',
    email: '',
    date: new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10),
    message: '',
  });

  const [msgForm, setMsgForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    body: '',
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const carParam = params.get('car');
    if (carParam && cars.some((c) => c.id === carParam)) {
      setTdForm((prev) => ({ ...prev, carId: carParam }));
    }
  }, [cars]);

  const handleTestDrive = (e) => {
    e.preventDefault();
    const car = cars.find((c) => c.id === tdForm.carId);
    addOrder({
      type: 'test-drive',
      customerName: tdForm.fullName.trim(),
      phone: tdForm.phone.trim(),
      email: tdForm.email.trim(),
      carId: car?.id || '',
      carTitle: car ? `${car.brand} ${car.model}` : 'Showroom Test Drive',
      amount: car?.price || 0,
      date: tdForm.date,
      branch: tdForm.branch,
      note: tdForm.message.trim(),
    });
    addToast(t.contact.successTestDrive, 'success');
    setSubmitted(true);
    setTdForm((prev) => ({ ...prev, fullName: '', phone: '', email: '', message: '' }));
    setTimeout(() => setSubmitted(false), 4500);
  };

  const handleMessage = (e) => {
    e.preventDefault();
    addMessage({
      name: msgForm.name.trim(),
      phone: msgForm.phone.trim(),
      email: msgForm.email.trim(),
      subject: msgForm.subject.trim() || 'Inquiry',
      body: msgForm.body.trim(),
    });
    addToast(t.contact.successMessage, 'success');
    setSubmitted(true);
    setMsgForm({ name: '', phone: '', email: '', subject: 'General Inquiry', body: '' });
    setTimeout(() => setSubmitted(false), 4500);
  };

  const faqs = [
    {
      q: 'Test-drayv bepulmi va qancha davom etadi?',
      a: 'Ha, barcha avtomobillarimiz uchun VIP test-drayv mutlaqo bepul bo‘lib, o‘rtacha 30–45 daqiqa davom etadi.',
    },
    {
      q: 'Avtokredit uchun qanday hujjatlar kerak bo‘ladi?',
      a: 'Faqatgina pasport/ID karta va boshlang‘ich to‘lov. Rasmiylashtirish 1 soat ichida amalga oshiriladi.',
    },
    {
      q: 'Viloyatlarga yetkazib berish xizmati mavjudmi?',
      a: 'Albatta! O‘zbekistonning istalgan nuqtasiga sug‘urtalangan yopiq avtovozda xavfsiz yetkazib beramiz.',
    },
    {
      q: 'Admin paneldan avtomobil qo‘shsam saytda darhol ko‘rinadimi?',
      a: 'Ha! Barcha 5 ta HTML sahifa real vaqtda yagona ma’lumotlar ombori (localStorage) orqali sinxron ishlaydi.',
    },
  ];

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h1 className="page-title">{t.contact.title}</h1>
          <p className="page-subtitle">{t.contact.subtitle}</p>
        </div>
      </section>

      <section className="section tight-top">
        <div className="container">
          <div className="contact-layout">
            {/* Interactive Forms */}
            <div className="contact-form-card">
              <div className="form-tabs">
                <button
                  type="button"
                  className={tab === 'test-drive' ? 'active' : ''}
                  onClick={() => setTab('test-drive')}
                >
                  <CarFront size={16} />
                  <span>{t.contact.tabTestDrive}</span>
                </button>
                <button
                  type="button"
                  className={tab === 'message' ? 'active' : ''}
                  onClick={() => setTab('message')}
                >
                  <MessageSquare size={16} />
                  <span>{t.contact.tabMessage}</span>
                </button>
              </div>

              {submitted && (
                <div className="inline-success-banner">
                  <CheckCircle2 size={18} />
                  <span>{tab === 'test-drive' ? t.contact.successTestDrive : t.contact.successMessage}</span>
                </div>
              )}

              {tab === 'test-drive' ? (
                <form className="stacked-form" onSubmit={handleTestDrive}>
                  <div className="form-grid-2">
                    <div className="form-field">
                      <label>{t.contact.selectCar}</label>
                      <select
                        value={tdForm.carId}
                        onChange={(e) => setTdForm({ ...tdForm, carId: e.target.value })}
                      >
                        {cars.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.brand} {c.model} ({c.year})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-field">
                      <label>{t.contact.selectBranch}</label>
                      <select
                        value={tdForm.branch}
                        onChange={(e) => setTdForm({ ...tdForm, branch: e.target.value })}
                      >
                        {BRANCHES.map((b) => (
                          <option key={b.id} value={b.name}>{b.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-field">
                      <label>{t.contact.fullName}</label>
                      <input
                        type="text"
                        required
                        value={tdForm.fullName}
                        onChange={(e) => setTdForm({ ...tdForm, fullName: e.target.value })}
                        placeholder="Azizbek Tursunov"
                      />
                    </div>
                    <div className="form-field">
                      <label>{t.contact.phone}</label>
                      <input
                        type="tel"
                        required
                        value={tdForm.phone}
                        onChange={(e) => setTdForm({ ...tdForm, phone: e.target.value })}
                        placeholder="+998 90 123 45 67"
                      />
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-field">
                      <label>{t.contact.email}</label>
                      <input
                        type="email"
                        value={tdForm.email}
                        onChange={(e) => setTdForm({ ...tdForm, email: e.target.value })}
                        placeholder="client@apexmotors.uz"
                      />
                    </div>
                    <div className="form-field">
                      <label>{t.contact.date}</label>
                      <input
                        type="date"
                        value={tdForm.date}
                        onChange={(e) => setTdForm({ ...tdForm, date: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-field">
                    <label>{t.contact.message}</label>
                    <textarea
                      rows={3}
                      value={tdForm.message}
                      onChange={(e) => setTdForm({ ...tdForm, message: e.target.value })}
                      placeholder="..."
                    />
                  </div>

                  <button type="submit" className="btn-primary lg full-width">
                    <Calendar size={17} />
                    <span>{t.contact.sendTestDrive}</span>
                  </button>
                </form>
              ) : (
                <form className="stacked-form" onSubmit={handleMessage}>
                  <div className="form-grid-2">
                    <div className="form-field">
                      <label>{t.contact.fullName}</label>
                      <input
                        type="text"
                        required
                        value={msgForm.name}
                        onChange={(e) => setMsgForm({ ...msgForm, name: e.target.value })}
                        placeholder="Malika Yusupova"
                      />
                    </div>
                    <div className="form-field">
                      <label>{t.contact.phone}</label>
                      <input
                        type="tel"
                        required
                        value={msgForm.phone}
                        onChange={(e) => setMsgForm({ ...msgForm, phone: e.target.value })}
                        placeholder="+998 90 123 45 67"
                      />
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-field">
                      <label>{t.contact.email}</label>
                      <input
                        type="email"
                        value={msgForm.email}
                        onChange={(e) => setMsgForm({ ...msgForm, email: e.target.value })}
                        placeholder="name@email.com"
                      />
                    </div>
                    <div className="form-field">
                      <label>Subject</label>
                      <input
                        type="text"
                        value={msgForm.subject}
                        onChange={(e) => setMsgForm({ ...msgForm, subject: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-field">
                    <label>{t.contact.message}</label>
                    <textarea
                      rows={4}
                      required
                      value={msgForm.body}
                      onChange={(e) => setMsgForm({ ...msgForm, body: e.target.value })}
                      placeholder="..."
                    />
                  </div>

                  <button type="submit" className="btn-primary lg full-width">
                    <Send size={16} />
                    <span>{t.contact.sendMessage}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Branches Column */}
            <div className="branches-column">
              <h3>{t.contact.branchesTitle}</h3>
              {BRANCHES.map((branch) => (
                <div key={branch.id} className="branch-card">
                  <span className="meta-chip">{branch.badge}</span>
                  <h4>{branch.name}</h4>
                  <p>
                    <MapPin size={15} /> {branch.address}
                  </p>
                  <p>
                    <Phone size={15} /> {branch.phone}
                  </p>
                  <p>
                    <Clock size={15} /> {branch.hours}
                  </p>
                </div>
              ))}

              {/* Architectural Showroom Map Visual */}
              <div className="map-card">
                <div className="map-grid-lines" />
                <div className="map-pin-pulse">
                  <MapPin size={22} />
                </div>
                <div className="map-card-caption">
                  <strong>Tashkent City Flagship</strong>
                  <span>41.3145° N, 69.2504° E</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container narrow">
          <div className="section-header-center">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">{t.contact.faqTitle}</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq, idx) => (
              <div key={idx} className={`faq-item ${openFaq === idx ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                >
                  <span>{faq.q}</span>
                  <ChevronDown size={18} />
                </button>
                {openFaq === idx && <p className="faq-answer">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <AppShell activePage="contact">
      <ContactContent />
    </AppShell>
  );
}
