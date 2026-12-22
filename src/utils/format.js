export const USD_TO_UZS = 12850;

export function formatPrice(priceUsd, currency = 'USD') {
  const numeric = Number(priceUsd) || 0;
  if (currency === 'UZS') {
    const uzs = Math.round(numeric * USD_TO_UZS);
    return `${uzs.toLocaleString('en-US').replace(/,/g, ' ')} so'm`;
  }
  return `$${numeric.toLocaleString('en-US')}`;
}

export function formatCompactPrice(priceUsd, currency = 'USD') {
  const numeric = Number(priceUsd) || 0;
  if (currency === 'UZS') {
    const billions = (numeric * USD_TO_UZS) / 1_000_000_000;
    return `${billions.toFixed(2)} mlrd`;
  }
  if (numeric >= 1_000_000) return `$${(numeric / 1_000_000).toFixed(2)}M`;
  if (numeric >= 1_000) return `$${(numeric / 1_000).toFixed(0)}K`;
  return `$${numeric}`;
}

export function formatDate(iso, lang = 'uz') {
  try {
    const date = new Date(iso);
    const locale = lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-US' : 'uz-UZ';
    return date.toLocaleDateString(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return iso;
  }
}

export function exportToCsv(filename, rows) {
  if (!rows || !rows.length) return;
  const headers = Object.keys(rows[0]);
  const csvContent = [
    headers.join(','),
    ...rows.map((row) =>
      headers
        .map((field) => {
          const val = row[field] ?? '';
          const escaped = String(val).replace(/"/g, '""');
          return `"${escaped}"`;
        })
        .join(',')
    ),
  ].join('\n');

  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function triggerThemeTransition(nextTheme, event, applyTheme) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const x = event?.clientX ?? window.innerWidth - 80;
  const y = event?.clientY ?? 36;
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  // Add subtle wave pulse ring for extra cinematic polish
  const pulse = document.createElement('div');
  pulse.className = `theme-ripple-ring ${nextTheme}`;
  pulse.style.left = `${x}px`;
  pulse.style.top = `${y}px`;
  document.body.appendChild(pulse);
  window.setTimeout(() => pulse.remove(), 950);

  if (prefersReduced || !document.startViewTransition) {
    // Graceful fallback circular wipe overlay
    const overlay = document.createElement('div');
    overlay.className = `theme-wipe-fallback ${nextTheme}`;
    overlay.style.setProperty('--tx', `${x}px`);
    overlay.style.setProperty('--ty', `${y}px`);
    overlay.style.setProperty('--tr', `${maxRadius}px`);
    document.body.appendChild(overlay);
    window.setTimeout(() => applyTheme(nextTheme), 220);
    window.setTimeout(() => overlay.remove(), 750);
    return;
  }

  document.documentElement.classList.add('theme-transitioning');
  const transition = document.startViewTransition(() => {
    applyTheme(nextTheme);
  });

  transition.ready
    .then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${maxRadius}px at ${x}px ${y}px)`,
      ];
      document.documentElement.animate(
        { clipPath },
        {
          duration: 680,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    })
    .catch(() => {});

  transition.finished
    .finally(() => {
      document.documentElement.classList.remove('theme-transitioning');
    });
}
