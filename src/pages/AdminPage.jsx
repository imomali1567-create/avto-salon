import React, { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  CarFront,
  ClipboardList,
  Users,
  MessageSquare,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Plus,
  Search,
  Pencil,
  Trash2,
  Star,
  Check,
  XCircle,
  CheckCircle2,
  Sun,
  Moon,
  Snowflake,
  Globe,
  ExternalLink,
  Download,
  RotateCcw,
  ShieldCheck,
  Eye,
  EyeOff,
  Lock,
  User,
  TrendingUp,
  DollarSign,
  CalendarClock,
  Printer,
  ChevronLeft,
  ChevronRight,
  Mail,
} from 'lucide-react';
import { AppProvider, useApp } from '../context/AppContext';
import SnowCanvas from '../components/SnowCanvas';
import { ToastStack } from '../components/DrawersAndModals';
import { MONTHLY_REVENUE, STUDIO_IMAGES } from '../data/initialData';
import { formatPrice, formatCompactPrice, formatDate, exportToCsv } from '../utils/format';

const AUTH_KEY = 'apex_admin_auth';

function AdminLogin({ onLogin }) {
  const { settings, t, theme, toggleTheme, snowEnabled, toggleSnow, lang, setLang, addToast } = useApp();
  const [login, setLogin] = useState('');
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const validLogin = settings.adminLogin || '0000';
    const validCode = settings.adminCode || 'salom';

    if (login.trim() === validLogin && code === validCode) {
      setError('');
      try {
        if (remember) localStorage.setItem(AUTH_KEY, 'true');
        else sessionStorage.setItem(AUTH_KEY, 'true');
      } catch {}
      addToast(t.admin.loginSuccess, 'success');
      onLogin();
    } else {
      setError(t.admin.loginError);
      setShake(true);
      setTimeout(() => setShake(false), 550);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-bg">
        <img src={STUDIO_IMAGES.showroom} alt="" />
        <div className="admin-login-scrim" />
      </div>

      {/* Top quick controls */}
      <div className="login-top-bar">
        <a href="index.html" className="btn-glass sm">
          ← {t.admin.backToSite}
        </a>
        <div className="login-top-tools">
          <button
            type="button"
            className={`icon-btn ${snowEnabled ? 'is-active' : ''}`}
            onClick={toggleSnow}
            title="Snow"
          >
            <Snowflake size={16} />
          </button>
          <div className="mini-lang-group glass">
            {['uz', 'ru', 'en'].map((c) => (
              <button key={c} type="button" className={lang === c ? 'active' : ''} onClick={() => setLang(c)}>
                {c.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" className="icon-btn" onClick={(e) => toggleTheme(e)} title="Theme">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>

      <div className={`admin-login-card ${shake ? 'shake' : ''}`}>
        <div className="login-brand-head">
          <div className="login-shield">
            <ShieldCheck size={28} />
          </div>
          <span className="eyebrow">{t.admin.loginBadge}</span>
          <h1>{t.admin.loginTitle}</h1>
          <p>{t.admin.loginSubtitle}</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label>{t.admin.loginLabel}</label>
            <div className="input-with-icon">
              <User size={16} />
              <input
                type="text"
                autoFocus
                required
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                placeholder={t.admin.loginPlaceholder}
              />
            </div>
          </div>

          <div className="form-field">
            <label>{t.admin.passwordLabel}</label>
            <div className="input-with-icon">
              <Lock size={16} />
              <input
                type={showCode ? 'text' : 'password'}
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={t.admin.passwordPlaceholder}
              />
              <button
                type="button"
                className="input-eye-btn"
                onClick={() => setShowCode((s) => !s)}
                aria-label="Toggle code visibility"
              >
                {showCode ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="login-options-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>{t.admin.rememberMe}</span>
            </label>
          </div>

          {error && <div className="login-error-box">{error}</div>}

          <button type="submit" className="btn-primary lg full-width">
            <ShieldCheck size={17} />
            <span>{t.admin.loginBtn}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

/* ===== CUSTOM SVG REVENUE CHART ===== */
function RevenueChart({ currency }) {
  const [hoverIdx, setHoverIdx] = useState(MONTHLY_REVENUE.length - 1);
  const maxVal = Math.max(...MONTHLY_REVENUE.map((d) => d.value));
  const width = 620;
  const height = 220;
  const padX = 40;
  const padY = 26;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const points = MONTHLY_REVENUE.map((d, i) => {
    const x = padX + (plotW / (MONTHLY_REVENUE.length - 1)) * i;
    const y = padY + plotH - (d.value / maxVal) * plotH;
    return { x, y, ...d };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padY} L ${points[0].x} ${height - padY} Z`;
  const active = points[hoverIdx];

  return (
    <div className="svg-chart-wrap">
      {active && (
        <div className="chart-active-stat">
          <span>{active.month} 2026 · {active.units} units</span>
          <strong>{formatPrice(active.value, currency)}</strong>
        </div>
      )}
      <svg viewBox={`0 0 ${width} ${height}`} className="revenue-svg" preserveAspectRatio="none">
        <defs>
          <linearGradient id="revAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.38" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75, 1].map((g) => {
          const gy = padY + plotH - g * plotH;
          return (
            <line
              key={g}
              x1={padX}
              x2={width - padX}
              y1={gy}
              y2={gy}
              stroke="var(--border)"
              strokeDasharray="4 4"
            />
          );
        })}

        <path d={areaPath} fill="url(#revAreaGrad)" />
        <path d={linePath} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {points.map((p, i) => (
          <g key={p.month} onMouseEnter={() => setHoverIdx(i)} style={{ cursor: 'pointer' }}>
            <circle cx={p.x} cy={p.y} r="14" fill="transparent" />
            <circle
              cx={p.x}
              cy={p.y}
              r={hoverIdx === i ? 6 : 4}
              fill="var(--surface)"
              stroke="var(--accent)"
              strokeWidth="2.5"
            />
            <text x={p.x} y={height - 6} textAnchor="middle" fill="var(--text-muted)" fontSize="11">
              {p.month}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ===== CATEGORY DONUT CHART ===== */
function CategoryDonut({ cars, t }) {
  const categories = ['supercar', 'sedan', 'coupe', 'suv', 'electric'];
  const colors = ['#d4af37', '#5a8dee', '#e05a6d', '#34c38f', '#9b72f2'];
  const counts = categories.map((key, i) => ({
    key,
    label: t.categories[key],
    count: cars.filter((c) => c.category === key).length,
    color: colors[i],
  }));
  const total = Math.max(1, cars.length);
  const radius = 58;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;

  return (
    <div className="donut-layout">
      <div className="donut-svg-wrap">
        <svg viewBox="0 0 150 150" className="donut-svg">
          <circle cx="75" cy="75" r={radius} fill="none" stroke="var(--border)" strokeWidth="14" />
          {counts.map((item) => {
            if (!item.count) return null;
            const dash = (item.count / total) * circumference;
            const currentOffset = offset;
            offset += dash;
            return (
              <circle
                key={item.key}
                cx="75"
                cy="75"
                r={radius}
                fill="none"
                stroke={item.color}
                strokeWidth="14"
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={-currentOffset}
                transform="rotate(-90 75 75)"
                strokeLinecap="butt"
              />
            );
          })}
        </svg>
        <div className="donut-center">
          <strong>{cars.length}</strong>
          <span>Total</span>
        </div>
      </div>

      <div className="donut-legend">
        {counts.map((item) => (
          <div key={item.key} className="legend-row">
            <span className="legend-dot" style={{ backgroundColor: item.color }} />
            <span className="legend-name">{item.label}</span>
            <strong>{item.count}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===== CAR CRUD MODAL ===== */
function CarFormModal({ car, onClose, onSave }) {
  const { t } = useApp();
  const isEdit = Boolean(car?.id);

  const [form, setForm] = useState({
    id: car?.id || null,
    brand: car?.brand || '',
    model: car?.model || '',
    category: car?.category || 'sedan',
    price: car?.price || 220000,
    year: car?.year || 2025,
    horsepower: car?.horsepower || 600,
    acceleration: car?.acceleration || 3.5,
    topSpeed: car?.topSpeed || 300,
    engine: car?.engine || '4.0L V8 Biturbo',
    fuel: car?.fuel || 'Petrol',
    transmission: car?.transmission || 'Automatic',
    color: car?.color || 'Obsidian Black',
    status: car?.status || 'available',
    featured: car?.featured ?? true,
    image: car?.image || STUDIO_IMAGES.mercedes,
    badge: car?.badge || 'New',
    description:
      typeof car?.description === 'object'
        ? car.description.uz || car.description.en
        : car?.description || '',
  });

  const presets = [
    { label: 'Hypercar', url: STUDIO_IMAGES.hero },
    { label: 'Lambo Gold', url: STUDIO_IMAGES.lamborghini },
    { label: 'Maybach', url: STUDIO_IMAGES.mercedes },
    { label: 'BMW M8', url: STUDIO_IMAGES.bmw },
    { label: 'Ferrari', url: STUDIO_IMAGES.ferrari },
    { label: 'AMG G63', url: STUDIO_IMAGES.g63 },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      price: Number(form.price),
      year: Number(form.year),
      horsepower: Number(form.horsepower),
      acceleration: Number(form.acceleration),
      topSpeed: Number(form.topSpeed),
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="admin-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h3>{isEdit ? t.admin.cars.editTitle : t.admin.cars.newTitle}</h3>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form className="admin-car-form" onSubmit={handleSubmit}>
          <div className="car-form-preview">
            <img src={form.image} alt="Preview" />
            <div className="preset-row">
              {presets.map((p) => (
                <button
                  key={p.url}
                  type="button"
                  className={`preset-chip ${form.image === p.url ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, image: p.url })}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="form-grid-3">
            <div className="form-field">
              <label>{t.admin.cars.form.brand}</label>
              <input required value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} placeholder="Porsche" />
            </div>
            <div className="form-field">
              <label>{t.admin.cars.form.model}</label>
              <input required value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} placeholder="911 Turbo S" />
            </div>
            <div className="form-field">
              <label>{t.admin.cars.form.category}</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {['supercar', 'sedan', 'coupe', 'suv', 'electric'].map((c) => (
                  <option key={c} value={c}>{t.categories[c]}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-grid-4">
            <div className="form-field">
              <label>{t.admin.cars.form.price}</label>
              <input type="number" required min={1000} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </div>
            <div className="form-field">
              <label>{t.admin.cars.form.year}</label>
              <input type="number" required min={2000} max={2027} value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} />
            </div>
            <div className="form-field">
              <label>{t.admin.cars.form.horsepower}</label>
              <input type="number" required min={50} value={form.horsepower} onChange={(e) => setForm({ ...form, horsepower: e.target.value })} />
            </div>
            <div className="form-field">
              <label>{t.admin.cars.form.acceleration}</label>
              <input type="number" step="0.1" required value={form.acceleration} onChange={(e) => setForm({ ...form, acceleration: e.target.value })} />
            </div>
          </div>

          <div className="form-grid-3">
            <div className="form-field">
              <label>{t.admin.cars.form.engine}</label>
              <input value={form.engine} onChange={(e) => setForm({ ...form, engine: e.target.value })} />
            </div>
            <div className="form-field">
              <label>{t.admin.cars.form.fuel}</label>
              <select value={form.fuel} onChange={(e) => setForm({ ...form, fuel: e.target.value })}>
                {['Petrol', 'Hybrid', 'Electric', 'Diesel'].map((f) => (
                  <option key={f} value={f}>{t.fuel[f]}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label>{t.admin.cars.form.status}</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                {['available', 'reserved', 'sold'].map((s) => (
                  <option key={s} value={s}>{t.status[s]}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-field">
              <label>{t.admin.cars.form.color}</label>
              <input value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} />
            </div>
            <div className="form-field">
              <label>{t.admin.cars.form.image}</label>
              <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            </div>
          </div>

          <div className="form-field">
            <label>{t.admin.cars.form.description}</label>
            <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>

          <div className="modal-foot-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              <span>{t.admin.cars.featured}</span>
            </label>
            <div className="inline-flex-gap">
              <button type="button" className="btn-secondary" onClick={onClose}>
                {t.admin.cars.cancelBtn}
              </button>
              <button type="submit" className="btn-primary">
                <Check size={16} />
                <span>{t.admin.cars.saveBtn}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ===== MAIN ADMIN SHELL WITH SIDEBAR ===== */
function AdminWorkspace({ onLogout }) {
  const {
    cars,
    addOrUpdateCar,
    deleteCar,
    orders,
    addOrder,
    updateOrderStatus,
    deleteOrder,
    customers,
    setCustomers,
    messages,
    setMessages,
    activity,
    settings,
    setSettings,
    currency,
    theme,
    toggleTheme,
    snowEnabled,
    toggleSnow,
    lang,
    setLang,
    t,
    addToast,
    resetDemoData,
  } = useApp();

  const [section, setSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebar, setMobileSidebar] = useState(false);

  // Cars state
  const [carSearch, setCarSearch] = useState('');
  const [carCatFilter, setCarCatFilter] = useState('all');
  const [editingCar, setEditingCar] = useState(null); // null | {} | car

  // Orders state
  const [orderFilter, setOrderFilter] = useState('all');
  const [manualOrderOpen, setManualOrderOpen] = useState(false);
  const [newOrderForm, setNewOrderForm] = useState({
    customerName: '',
    phone: '',
    carId: cars[0]?.id || '',
    type: 'reserve',
    date: new Date().toISOString().slice(0, 10),
  });

  // Customers state
  const [customerSearch, setCustomerSearch] = useState('');
  const [newCustOpen, setNewCustOpen] = useState(false);
  const [newCust, setNewCust] = useState({ name: '', phone: '', email: '', tier: 'regular' });

  // Settings draft
  const [settingsDraft, setSettingsDraft] = useState(settings);

  const unreadCount = messages.filter((m) => !m.read).length;
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;

  const totalRevenue = useMemo(
    () =>
      MONTHLY_REVENUE.reduce((acc, m) => acc + m.value, 0) +
      orders.filter((o) => o.status === 'completed').reduce((acc, o) => acc + (Number(o.amount) || 0), 0),
    [orders]
  );

  const filteredCars = useMemo(() => {
    const q = carSearch.trim().toLowerCase();
    return cars.filter((c) => {
      if (carCatFilter !== 'all' && c.category !== carCatFilter) return false;
      if (q && !`${c.brand} ${c.model} ${c.year} ${c.color}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [cars, carSearch, carCatFilter]);

  const filteredOrders = useMemo(
    () => orders.filter((o) => orderFilter === 'all' || o.status === orderFilter),
    [orders, orderFilter]
  );

  const filteredCustomers = useMemo(() => {
    const q = customerSearch.trim().toLowerCase();
    return customers.filter((c) => !q || `${c.name} ${c.phone} ${c.email}`.toLowerCase().includes(q));
  }, [customers, customerSearch]);

  const brandValuation = useMemo(() => {
    const map = {};
    cars.forEach((c) => {
      map[c.brand] = (map[c.brand] || 0) + Number(c.price || 0);
    });
    return Object.entries(map)
      .map(([brand, value]) => ({ brand, value }))
      .sort((a, b) => b.value - a.value);
  }, [cars]);

  const navItems = [
    { id: 'dashboard', label: t.admin.nav.dashboard, icon: LayoutDashboard },
    { id: 'cars', label: t.admin.nav.cars, icon: CarFront, badge: cars.length },
    { id: 'orders', label: t.admin.nav.orders, icon: ClipboardList, badge: pendingOrders || null, warn: true },
    { id: 'customers', label: t.admin.nav.customers, icon: Users },
    { id: 'messages', label: t.admin.nav.messages, icon: MessageSquare, badge: unreadCount || null, warn: true },
    { id: 'analytics', label: t.admin.nav.analytics, icon: BarChart3 },
    { id: 'settings', label: t.admin.nav.settings, icon: Settings },
  ];

  const handleSaveCar = (carData) => {
    addOrUpdateCar(carData);
    setEditingCar(null);
    addToast(carData.id ? 'Vehicle updated!' : 'New vehicle added to catalog!', 'success');
  };

  const handleSaveManualOrder = (e) => {
    e.preventDefault();
    const car = cars.find((c) => c.id === newOrderForm.carId);
    addOrder({
      ...newOrderForm,
      carTitle: car ? `${car.brand} ${car.model}` : 'Custom Order',
      amount: car?.price || 0,
      status: 'approved',
    });
    setManualOrderOpen(false);
    setNewOrderForm({ customerName: '', phone: '', carId: cars[0]?.id || '', type: 'reserve', date: new Date().toISOString().slice(0, 10) });
    addToast('Order created!', 'success');
  };

  const handleSaveCustomer = (e) => {
    e.preventDefault();
    setCustomers((prev) => [
      {
        id: `CUS-${Date.now().toString().slice(-4)}`,
        ...newCust,
        totalSpend: 0,
        visits: 1,
        joined: new Date().toISOString().slice(0, 10),
        favoriteCar: '—',
      },
      ...prev,
    ]);
    setNewCustOpen(false);
    setNewCust({ name: '', phone: '', email: '', tier: 'regular' });
    addToast('Client added!', 'success');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify({ cars, orders, customers, messages, settings }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apex-motors-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('JSON Backup downloaded!', 'success');
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setSettings(settingsDraft);
    addToast(t.admin.settings.saved, 'success');
  };

  return (
    <div className={`admin-layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Mobile Sidebar Backdrop */}
      {mobileSidebar && <div className="drawer-backdrop" onClick={() => setMobileSidebar(false)} />}

      {/* ===== COLLAPSIBLE SIDEBAR ===== */}
      <aside className={`admin-sidebar ${mobileSidebar ? 'mobile-open' : ''}`}>
        <div className="admin-sidebar-head">
          <a href="index.html" className="brand-mark">
            <span className="brand-emblem">
              <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 3L31 28H24.5L18 15.2L11.5 28H5L18 3Z" fill="currentColor" />
                <path d="M12.5 28L18 18.5L23.5 28H12.5Z" fill="var(--accent)" />
              </svg>
            </span>
            {!sidebarCollapsed && (
              <span className="brand-text">
                <span className="brand-name">{t.brand.name}</span>
                <span className="brand-sub">ADMIN</span>
              </span>
            )}
          </a>
          <button
            type="button"
            className="sidebar-collapse-btn hide-mobile"
            onClick={() => setSidebarCollapsed((c) => !c)}
            title="Toggle Sidebar"
          >
            {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
          <button type="button" className="icon-btn show-mobile" onClick={() => setMobileSidebar(false)}>
            <X size={18} />
          </button>
        </div>

        <nav className="admin-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`admin-nav-item ${section === item.id ? 'active' : ''}`}
                onClick={() => {
                  setSection(item.id);
                  setMobileSidebar(false);
                }}
                title={item.label}
              >
                <Icon size={18} />
                {!sidebarCollapsed && <span className="admin-nav-label">{item.label}</span>}
                {!sidebarCollapsed && item.badge ? (
                  <span className={`admin-nav-badge ${item.warn ? 'warn' : ''}`}>{item.badge}</span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar-foot">
          <a href="index.html" className="admin-nav-item muted" title={t.admin.backToSite}>
            <ExternalLink size={17} />
            {!sidebarCollapsed && <span className="admin-nav-label">{t.admin.backToSite}</span>}
          </a>

          <div className="admin-profile-card">
            <div className="admin-avatar">A</div>
            {!sidebarCollapsed && (
              <div className="admin-profile-info">
                <strong>Admin ({settings.adminLogin})</strong>
                <span className="online-status">
                  <span className="status-dot" /> {t.admin.online}
                </span>
              </div>
            )}
          </div>

          <button type="button" className="admin-nav-item logout" onClick={onLogout} title={t.admin.logout}>
            <LogOut size={17} />
            {!sidebarCollapsed && <span className="admin-nav-label">{t.admin.logout}</span>}
          </button>
        </div>
      </aside>

      {/* ===== MAIN CONTENT AREA ===== */}
      <div className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button type="button" className="icon-btn show-mobile" onClick={() => setMobileSidebar(true)}>
              <Menu size={20} />
            </button>
            <div>
              <h2>{t.admin.nav[section]}</h2>
            </div>
          </div>

          <div className="admin-topbar-right">
            <button
              type="button"
              className={`icon-btn ${snowEnabled ? 'is-active' : ''}`}
              onClick={toggleSnow}
              title={snowEnabled ? t.nav.snowOn : t.nav.snowOff}
            >
              <Snowflake size={16} className={snowEnabled ? 'spin-slow' : ''} />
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

            <button
              type="button"
              className="icon-btn theme-toggle"
              onClick={(e) => toggleTheme(e)}
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button type="button" className="btn-primary sm" onClick={() => setEditingCar({})}>
              <Plus size={15} />
              <span className="hide-xs">{t.admin.dashboard.quickAddCar}</span>
            </button>
          </div>
        </header>

        {/* ===== VIEW SWITCHER ===== */}
        <div className="admin-content">
          {/* 1. DASHBOARD */}
          {section === 'dashboard' && (
            <div className="admin-section-stack">
              <div className="admin-page-head">
                <div>
                  <h1>{t.admin.dashboard.title}</h1>
                  <p>{t.admin.dashboard.subtitle}</p>
                </div>
                <button
                  type="button"
                  className="btn-secondary sm"
                  onClick={() =>
                    exportToCsv(
                      'apex-motors-cars.csv',
                      cars.map((c) => ({
                        Brand: c.brand,
                        Model: c.model,
                        Year: c.year,
                        PriceUSD: c.price,
                        HP: c.horsepower,
                        Status: c.status,
                      }))
                    )
                  }
                >
                  <Download size={15} /> {t.admin.dashboard.exportCsv}
                </button>
              </div>

              <div className="kpi-grid">
                <div className="kpi-card">
                  <div className="kpi-icon gold"><DollarSign size={20} /></div>
                  <div className="kpi-data">
                    <span>{t.admin.kpi.revenue}</span>
                    <strong>{formatCompactPrice(totalRevenue, currency)}</strong>
                    <small className="trend-up"><TrendingUp size={12} /> +24.8% this month</small>
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-icon blue"><CarFront size={20} /></div>
                  <div className="kpi-data">
                    <span>{t.admin.kpi.stock}</span>
                    <strong>{cars.length}</strong>
                    <small>{cars.filter((c) => c.status === 'available').length} {t.status.available}</small>
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-icon amber"><CalendarClock size={20} /></div>
                  <div className="kpi-data">
                    <span>{t.admin.kpi.bookings}</span>
                    <strong>{orders.length}</strong>
                    <small className="trend-warn">{pendingOrders} {t.admin.orders.pending}</small>
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-icon green"><Users size={20} /></div>
                  <div className="kpi-data">
                    <span>{t.admin.kpi.customers}</span>
                    <strong>{customers.length}</strong>
                    <small>{customers.filter((c) => c.tier === 'vip').length} VIP</small>
                  </div>
                </div>
              </div>

              <div className="charts-grid">
                <div className="admin-card">
                  <div className="admin-card-head">
                    <h3>{t.admin.dashboard.revenueChart}</h3>
                  </div>
                  <RevenueChart currency={currency} />
                </div>
                <div className="admin-card">
                  <div className="admin-card-head">
                    <h3>{t.admin.dashboard.categoryChart}</h3>
                  </div>
                  <CategoryDonut cars={cars} t={t} />
                </div>
              </div>

              <div className="charts-grid asymmetric">
                <div className="admin-card">
                  <div className="admin-card-head">
                    <h3>{t.admin.dashboard.recentBookings}</h3>
                    <button type="button" className="text-link-btn" onClick={() => setSection('orders')}>
                      {t.sections.viewAll} →
                    </button>
                  </div>
                  <div className="table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Client</th>
                          <th>Vehicle</th>
                          <th>Date</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map((o) => (
                          <tr key={o.id}>
                            <td><code>{o.id}</code></td>
                            <td><strong>{o.customerName}</strong></td>
                            <td>{o.carTitle}</td>
                            <td>{formatDate(o.date, lang)}</td>
                            <td>
                              <span className={`pill-status ${o.status}`}>
                                {t.admin.orders[o.status] || o.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="admin-card">
                  <div className="admin-card-head">
                    <h3>{t.admin.dashboard.activityLog}</h3>
                  </div>
                  <ul className="activity-list">
                    {activity.slice(0, 6).map((act) => (
                      <li key={act.id} className="activity-item">
                        <span className={`act-dot ${act.type}`} />
                        <div>
                          <p>{act.text}</p>
                          <small>{act.time}</small>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* 2. CARS CRUD */}
          {section === 'cars' && (
            <div className="admin-section-stack">
              <div className="admin-page-head">
                <div>
                  <h1>{t.admin.cars.title}</h1>
                  <p>{t.admin.cars.subtitle}</p>
                </div>
                <button type="button" className="btn-primary" onClick={() => setEditingCar({})}>
                  <Plus size={16} /> {t.admin.cars.addBtn}
                </button>
              </div>

              <div className="admin-toolbar">
                <div className="search-input-box">
                  <Search size={16} />
                  <input
                    value={carSearch}
                    onChange={(e) => setCarSearch(e.target.value)}
                    placeholder={t.admin.cars.searchPlaceholder}
                  />
                </div>
                <select value={carCatFilter} onChange={(e) => setCarCatFilter(e.target.value)}>
                  <option value="all">{t.catalog.allCategories}</option>
                  {['supercar', 'sedan', 'coupe', 'suv', 'electric'].map((c) => (
                    <option key={c} value={c}>{t.categories[c]}</option>
                  ))}
                </select>
              </div>

              <div className="admin-card no-pad">
                <div className="table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>{t.admin.cars.cols.car}</th>
                        <th>{t.admin.cars.cols.category}</th>
                        <th>{t.admin.cars.cols.price}</th>
                        <th>{t.admin.cars.cols.year}</th>
                        <th>{t.admin.cars.cols.power}</th>
                        <th>{t.admin.cars.cols.status}</th>
                        <th>{t.admin.cars.cols.actions}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCars.map((car) => (
                        <tr key={car.id}>
                          <td>
                            <div className="table-car-cell">
                              <img src={car.image} alt={car.model} />
                              <div>
                                <strong>{car.brand} {car.model}</strong>
                                <small>{car.color}</small>
                              </div>
                            </div>
                          </td>
                          <td>{t.categories[car.category]}</td>
                          <td><strong>{formatPrice(car.price, currency)}</strong></td>
                          <td>{car.year}</td>
                          <td>{car.horsepower} HP</td>
                          <td>
                            <select
                              className={`status-select ${car.status}`}
                              value={car.status}
                              onChange={(e) =>
                                addOrUpdateCar({ ...car, status: e.target.value })
                              }
                            >
                              <option value="available">{t.status.available}</option>
                              <option value="reserved">{t.status.reserved}</option>
                              <option value="sold">{t.status.sold}</option>
                            </select>
                          </td>
                          <td>
                            <div className="table-actions">
                              <button
                                type="button"
                                className={`icon-btn sm ${car.featured ? 'active-star' : ''}`}
                                onClick={() => addOrUpdateCar({ ...car, featured: !car.featured })}
                                title={t.admin.cars.featured}
                              >
                                <Star size={14} fill={car.featured ? 'currentColor' : 'none'} />
                              </button>
                              <button
                                type="button"
                                className="icon-btn sm"
                                onClick={() => setEditingCar(car)}
                                title="Edit"
                              >
                                <Pencil size={14} />
                              </button>
                              <button
                                type="button"
                                className="icon-btn sm danger"
                                onClick={() => {
                                  if (window.confirm(t.admin.cars.deleteConfirm)) {
                                    deleteCar(car.id);
                                    addToast('Vehicle removed', 'info');
                                  }
                                }}
                                title="Delete"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 3. ORDERS & TEST DRIVES */}
          {section === 'orders' && (
            <div className="admin-section-stack">
              <div className="admin-page-head">
                <div>
                  <h1>{t.admin.orders.title}</h1>
                  <p>{t.admin.orders.subtitle}</p>
                </div>
                <button type="button" className="btn-primary" onClick={() => setManualOrderOpen(true)}>
                  <Plus size={16} /> {t.admin.orders.addManual}
                </button>
              </div>

              <div className="filter-pills-bar">
                {['all', 'pending', 'approved', 'completed', 'cancelled'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`filter-pill ${orderFilter === st ? 'active' : ''}`}
                    onClick={() => setOrderFilter(st)}
                  >
                    {t.admin.orders[st]}
                  </button>
                ))}
              </div>

              <div className="admin-card no-pad">
                <div className="table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Type</th>
                        <th>Client</th>
                        <th>Vehicle</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="empty-cell">{t.admin.orders.empty}</td>
                        </tr>
                      ) : (
                        filteredOrders.map((o) => (
                          <tr key={o.id}>
                            <td><code>{o.id}</code></td>
                            <td>
                              <span className="meta-chip">
                                {o.type === 'reserve' ? t.admin.orders.typeReserve : t.admin.orders.typeTestDrive}
                              </span>
                            </td>
                            <td>
                              <strong>{o.customerName}</strong>
                              <small className="block-sub">{o.phone}</small>
                            </td>
                            <td>{o.carTitle}</td>
                            <td>{formatDate(o.date, lang)}</td>
                            <td><strong>{o.amount ? formatPrice(o.amount, currency) : '—'}</strong></td>
                            <td>
                              <span className={`pill-status ${o.status}`}>
                                {t.admin.orders[o.status] || o.status}
                              </span>
                            </td>
                            <td>
                              <div className="table-actions">
                                {o.status === 'pending' && (
                                  <button
                                    type="button"
                                    className="icon-btn sm success"
                                    title={t.admin.orders.approve}
                                    onClick={() => {
                                      updateOrderStatus(o.id, 'approved');
                                      addToast('Order approved!', 'success');
                                    }}
                                  >
                                    <Check size={14} />
                                  </button>
                                )}
                                {o.status !== 'completed' && (
                                  <button
                                    type="button"
                                    className="icon-btn sm"
                                    title={t.admin.orders.complete}
                                    onClick={() => {
                                      updateOrderStatus(o.id, 'completed');
                                      addToast('Order completed!', 'success');
                                    }}
                                  >
                                    <CheckCircle2 size={14} />
                                  </button>
                                )}
                                {o.status !== 'cancelled' && (
                                  <button
                                    type="button"
                                    className="icon-btn sm danger"
                                    title={t.admin.orders.cancel}
                                    onClick={() => updateOrderStatus(o.id, 'cancelled')}
                                  >
                                    <XCircle size={14} />
                                  </button>
                                )}
                                <button
                                  type="button"
                                  className="icon-btn sm danger"
                                  onClick={() => deleteOrder(o.id)}
                                  title="Delete"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {manualOrderOpen && (
                <div className="modal-backdrop" onClick={() => setManualOrderOpen(false)}>
                  <div className="admin-small-modal" onClick={(e) => e.stopPropagation()}>
                    <div className="drawer-head">
                      <h3>{t.admin.orders.addManual}</h3>
                      <button type="button" className="icon-btn" onClick={() => setManualOrderOpen(false)}>
                        <X size={18} />
                      </button>
                    </div>
                    <form className="stacked-form" onSubmit={handleSaveManualOrder}>
                      <div className="form-field">
                        <label>{t.modal.fullName}</label>
                        <input required value={newOrderForm.customerName} onChange={(e) => setNewOrderForm({ ...newOrderForm, customerName: e.target.value })} />
                      </div>
                      <div className="form-field">
                        <label>{t.modal.phone}</label>
                        <input required value={newOrderForm.phone} onChange={(e) => setNewOrderForm({ ...newOrderForm, phone: e.target.value })} />
                      </div>
                      <div className="form-field">
                        <label>{t.contact.selectCar}</label>
                        <select value={newOrderForm.carId} onChange={(e) => setNewOrderForm({ ...newOrderForm, carId: e.target.value })}>
                          {cars.map((c) => (
                            <option key={c.id} value={c.id}>{c.brand} {c.model}</option>
                          ))}
                        </select>
                      </div>
                      <div className="form-grid-2">
                        <div className="form-field">
                          <label>Type</label>
                          <select value={newOrderForm.type} onChange={(e) => setNewOrderForm({ ...newOrderForm, type: e.target.value })}>
                            <option value="reserve">{t.admin.orders.typeReserve}</option>
                            <option value="test-drive">{t.admin.orders.typeTestDrive}</option>
                          </select>
                        </div>
                        <div className="form-field">
                          <label>{t.contact.date}</label>
                          <input type="date" value={newOrderForm.date} onChange={(e) => setNewOrderForm({ ...newOrderForm, date: e.target.value })} />
                        </div>
                      </div>
                      <button type="submit" className="btn-primary full-width">
                        {t.admin.cars.saveBtn}
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 4. CUSTOMERS CRM */}
          {section === 'customers' && (
            <div className="admin-section-stack">
              <div className="admin-page-head">
                <div>
                  <h1>{t.admin.customers.title}</h1>
                  <p>{t.admin.customers.subtitle}</p>
                </div>
                <button type="button" className="btn-primary" onClick={() => setNewCustOpen(true)}>
                  <Plus size={16} /> {t.admin.customers.addCustomer}
                </button>
              </div>

              <div className="admin-toolbar">
                <div className="search-input-box">
                  <Search size={16} />
                  <input
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    placeholder="Search client..."
                  />
                </div>
              </div>

              <div className="admin-card no-pad">
                <div className="table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Client</th>
                        <th>Phone / Email</th>
                        <th>Tier</th>
                        <th>{t.admin.customers.totalSpend}</th>
                        <th>{t.admin.customers.visits}</th>
                        <th>Interest</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCustomers.map((c) => (
                        <tr key={c.id}>
                          <td>
                            <div className="table-car-cell">
                              <div className="avatar-initials sm">
                                {c.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                              </div>
                              <div>
                                <strong>{c.name}</strong>
                                <small>{c.joined}</small>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span>{c.phone}</span>
                            <small className="block-sub">{c.email}</small>
                          </td>
                          <td>
                            <span className={`pill-status tier-${c.tier}`}>
                              {t.admin.customers[c.tier] || c.tier}
                            </span>
                          </td>
                          <td><strong>{formatPrice(c.totalSpend, currency)}</strong></td>
                          <td>{c.visits}</td>
                          <td>{c.favoriteCar}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {newCustOpen && (
                <div className="modal-backdrop" onClick={() => setNewCustOpen(false)}>
                  <div className="admin-small-modal" onClick={(e) => e.stopPropagation()}>
                    <div className="drawer-head">
                      <h3>{t.admin.customers.addCustomer}</h3>
                      <button type="button" className="icon-btn" onClick={() => setNewCustOpen(false)}>
                        <X size={18} />
                      </button>
                    </div>
                    <form className="stacked-form" onSubmit={handleSaveCustomer}>
                      <div className="form-field">
                        <label>{t.modal.fullName}</label>
                        <input required value={newCust.name} onChange={(e) => setNewCust({ ...newCust, name: e.target.value })} />
                      </div>
                      <div className="form-field">
                        <label>{t.modal.phone}</label>
                        <input required value={newCust.phone} onChange={(e) => setNewCust({ ...newCust, phone: e.target.value })} />
                      </div>
                      <div className="form-field">
                        <label>Email</label>
                        <input type="email" value={newCust.email} onChange={(e) => setNewCust({ ...newCust, email: e.target.value })} />
                      </div>
                      <div className="form-field">
                        <label>Tier</label>
                        <select value={newCust.tier} onChange={(e) => setNewCust({ ...newCust, tier: e.target.value })}>
                          <option value="vip">{t.admin.customers.vip}</option>
                          <option value="regular">{t.admin.customers.regular}</option>
                          <option value="lead">{t.admin.customers.lead}</option>
                        </select>
                      </div>
                      <button type="submit" className="btn-primary full-width">{t.admin.cars.saveBtn}</button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 5. MESSAGES */}
          {section === 'messages' && (
            <div className="admin-section-stack">
              <div className="admin-page-head">
                <div>
                  <h1>{t.admin.messages.title}</h1>
                  <p>{t.admin.messages.subtitle}</p>
                </div>
              </div>

              {messages.length === 0 ? (
                <div className="admin-card empty-state-lg">
                  <p>{t.admin.messages.empty}</p>
                </div>
              ) : (
                <div className="messages-stack">
                  {messages.map((m) => (
                    <article key={m.id} className={`message-card ${m.read ? 'is-read' : 'is-unread'}`}>
                      <div className="message-card-head">
                        <div className="inline-flex-gap">
                          <div className="avatar-initials sm">
                            <Mail size={15} />
                          </div>
                          <div>
                            <strong>{m.name}</strong>
                            <small className="block-sub">{m.phone} · {m.email}</small>
                          </div>
                        </div>
                        <div className="inline-flex-gap">
                          <span className={`pill-status ${m.read ? 'completed' : 'pending'}`}>
                            {m.read ? t.admin.messages.read : t.admin.messages.unread}
                          </span>
                          <small className="muted-date">{formatDate(m.createdAt, lang)}</small>
                        </div>
                      </div>
                      <h4>{m.subject}</h4>
                      <p>{m.body}</p>
                      <div className="message-actions">
                        {!m.read && (
                          <button
                            type="button"
                            className="btn-secondary sm"
                            onClick={() =>
                              setMessages((prev) =>
                                prev.map((x) => (x.id === m.id ? { ...x, read: true } : x))
                              )
                            }
                          >
                            <Check size={14} /> {t.admin.messages.markRead}
                          </button>
                        )}
                        <a href={`mailto:${m.email}?subject=Re: ${m.subject}`} className="btn-primary sm">
                          {t.admin.messages.reply}
                        </a>
                        <button
                          type="button"
                          className="icon-btn sm danger"
                          onClick={() => setMessages((prev) => prev.filter((x) => x.id !== m.id))}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 6. ANALYTICS */}
          {section === 'analytics' && (
            <div className="admin-section-stack">
              <div className="admin-page-head">
                <div>
                  <h1>{t.admin.analytics.title}</h1>
                  <p>{t.admin.analytics.subtitle}</p>
                </div>
                <div className="inline-flex-gap wrap">
                  <button
                    type="button"
                    className="btn-secondary sm"
                    onClick={() => exportToCsv('apex-cars-report.csv', cars.map((c) => ({ Brand: c.brand, Model: c.model, Price: c.price, Status: c.status, HP: c.horsepower })))}
                  >
                    <Download size={14} /> {t.admin.analytics.exportCars}
                  </button>
                  <button
                    type="button"
                    className="btn-secondary sm"
                    onClick={() => exportToCsv('apex-orders-report.csv', orders.map((o) => ({ ID: o.id, Client: o.customerName, Car: o.carTitle, Amount: o.amount, Status: o.status })))}
                  >
                    <Download size={14} /> {t.admin.analytics.exportOrders}
                  </button>
                  <button type="button" className="btn-primary sm" onClick={() => window.print()}>
                    <Printer size={14} /> {t.admin.analytics.printReport}
                  </button>
                </div>
              </div>

              <div className="charts-grid">
                <div className="admin-card">
                  <h3>{t.admin.analytics.brandPerf}</h3>
                  <div className="bar-chart-list">
                    {brandValuation.map((item) => {
                      const max = brandValuation[0]?.value || 1;
                      const pct = Math.max(8, Math.round((item.value / max) * 100));
                      return (
                        <div key={item.brand} className="hbar-row">
                          <div className="hbar-label">
                            <span>{item.brand}</span>
                            <strong>{formatPrice(item.value, currency)}</strong>
                          </div>
                          <div className="hbar-track">
                            <div className="hbar-fill" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="admin-card">
                  <h3>{t.admin.analytics.conversionTitle}</h3>
                  <div className="funnel-list">
                    {[
                      { label: t.admin.analytics.views, count: 4820, pct: 100 },
                      { label: t.admin.analytics.favoritesAdded, count: 640, pct: 68 },
                      { label: t.admin.analytics.inquiries, count: orders.length + 112, pct: 42 },
                      { label: t.admin.analytics.deals, count: 31, pct: 22 },
                    ].map((step) => (
                      <div key={step.label} className="funnel-step">
                        <div className="funnel-bar" style={{ width: `${step.pct}%` }}>
                          <span>{step.label}</span>
                          <strong>{step.count.toLocaleString()}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 7. SETTINGS */}
          {section === 'settings' && (
            <div className="admin-section-stack">
              <div className="admin-page-head">
                <div>
                  <h1>{t.admin.settings.title}</h1>
                  <p>{t.admin.settings.subtitle}</p>
                </div>
              </div>

              <div className="settings-grid">
                <form className="admin-card stacked-form" onSubmit={handleSaveSettings}>
                  <h3>{t.admin.settings.general}</h3>
                  <div className="form-field">
                    <label>{t.admin.settings.salonName}</label>
                    <input
                      value={settingsDraft.salonName}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, salonName: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label>{t.admin.settings.salonPhone}</label>
                    <input
                      value={settingsDraft.salonPhone}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, salonPhone: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label>{t.admin.settings.salonAddress}</label>
                    <input
                      value={settingsDraft.salonAddress}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, salonAddress: e.target.value })}
                    />
                  </div>

                  <h3 className="mt-section">{t.admin.settings.security}</h3>
                  <div className="form-grid-2">
                    <div className="form-field">
                      <label>{t.admin.settings.newLogin}</label>
                      <input
                        value={settingsDraft.adminLogin}
                        onChange={(e) => setSettingsDraft({ ...settingsDraft, adminLogin: e.target.value })}
                      />
                    </div>
                    <div className="form-field">
                      <label>{t.admin.settings.newCode}</label>
                      <input
                        value={settingsDraft.adminCode}
                        onChange={(e) => setSettingsDraft({ ...settingsDraft, adminCode: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-field">
                    <label>{t.admin.settings.currency}</label>
                    <select
                      value={settingsDraft.currency}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, currency: e.target.value })}
                    >
                      <option value="USD">USD ($)</option>
                      <option value="UZS">UZS (so'm)</option>
                    </select>
                  </div>

                  <button type="submit" className="btn-primary">
                    <Check size={16} /> {t.admin.settings.saveSettings}
                  </button>
                </form>

                <div className="admin-section-stack">
                  <div className="admin-card stacked-form">
                    <h3>{t.admin.settings.appearance}</h3>
                    <div className="setting-toggle-row">
                      <span>{t.admin.settings.themeMode}</span>
                      <button type="button" className="btn-secondary sm" onClick={(e) => toggleTheme(e)}>
                        {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
                        {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
                      </button>
                    </div>
                    <div className="setting-toggle-row">
                      <span>{t.admin.settings.snowEffect}</span>
                      <button
                        type="button"
                        className={`btn-secondary sm ${snowEnabled ? 'accent-border' : ''}`}
                        onClick={toggleSnow}
                      >
                        <Snowflake size={15} />
                        {snowEnabled ? t.nav.snowOn : t.nav.snowOff}
                      </button>
                    </div>
                    <div className="setting-toggle-row">
                      <span><Globe size={14} /> Language</span>
                      <div className="mini-lang-group">
                        {['uz', 'ru', 'en'].map((c) => (
                          <button key={c} type="button" className={lang === c ? 'active' : ''} onClick={() => setLang(c)}>
                            {c.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="admin-card stacked-form">
                    <h3>{t.admin.settings.backup}</h3>
                    <button type="button" className="btn-secondary full-width" onClick={handleExportJson}>
                      <Download size={15} /> {t.admin.settings.exportJson}
                    </button>
                    <button
                      type="button"
                      className="btn-danger full-width"
                      onClick={() => {
                        if (window.confirm(t.admin.settings.resetConfirm)) resetDemoData();
                      }}
                    >
                      <RotateCcw size={15} /> {t.admin.settings.resetDb}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Car Modal */}
      {editingCar !== null && (
        <CarFormModal
          car={editingCar.id ? editingCar : null}
          onClose={() => setEditingCar(null)}
          onSave={handleSaveCar}
        />
      )}
    </div>
  );
}

function AdminApp() {
  const [authed, setAuthed] = useState(() => {
    try {
      return localStorage.getItem(AUTH_KEY) === 'true' || sessionStorage.getItem(AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const handleLogout = () => {
    try {
      localStorage.removeItem(AUTH_KEY);
      sessionStorage.removeItem(AUTH_KEY);
    } catch {}
    setAuthed(false);
  };

  return (
    <div className="admin-root">
      <SnowCanvas />
      {authed ? (
        <AdminWorkspace onLogout={handleLogout} />
      ) : (
        <AdminLogin onLogin={() => setAuthed(true)} />
      )}
      <ToastStack />
    </div>
  );
}

export default function AdminPage() {
  return (
    <AppProvider>
      <AdminApp />
    </AppProvider>
  );
}
