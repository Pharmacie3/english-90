/**
 * Iconos SVG limpios estilo Apple SF Symbols, escenas visuales para el reproductor
 * de vídeo-escena y utilidad de escape HTML seguro.
 */

export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const ICONS = {
  today: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
  grammar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h8M8 11h6"/></svg>`,
  vocab: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/><path d="M7 10h6M7 14h4"/></svg>`,
  videos: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="14" rx="2.5"/><polygon points="10 8.5 16 11.5 10 14.5 10 8.5" fill="currentColor" stroke="none"/><path d="M8 21h8"/></svg>`,
  program: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2.5"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>`,
  speaker: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  stop: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
  mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  flame: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 2.2c.4 2.8-1 4.8-2.5 6.3-1.2 1.2-2.2 2.5-2.2 4.3 0 1.4.8 2.6 2 3.2-.5-1.1-.4-2.4.4-3.4.5-.6 1.2-1.1 1.6-1.9.7 1.2 1.8 2.1 2.2 3.4.3 1 .1 2.2-.5 3 1.9-.9 3.1-2.8 3.1-5.1 0-3.6-2.4-7-4.1-9.8zM12 22c-4.4 0-8-3.4-8-7.8 0-2.9 1.6-5.5 3.8-7.4.3 1.4 1.1 2.4 2.1 3.2-1.2 1.2-2.1 2.7-2.1 4.5 0 2.6 1.9 4.5 4.2 4.5s4.2-1.9 4.2-4.5c0-.6-.1-1.2-.3-1.7 1.4 1.2 2.1 2.9 2.1 4.7 0 2.5-1.6 4.5-6 4.5z"/></svg>`,
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
  chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>`,
};

export const SCENE_META = {
  cafe: { label: 'Cafetería', emoji: '☕', grad: 'linear-gradient(135deg, #2b1d14 0%, #5e3a22 50%, #9b643b 100%)' },
  airport: { label: 'Aeropuerto', emoji: '✈️', grad: 'linear-gradient(135deg, #0d2137 0%, #19456b 55%, #2e77a8 100%)' },
  office: { label: 'Oficina', emoji: '💼', grad: 'linear-gradient(135deg, #161e2e 0%, #2b3a55 55%, #476086 100%)' },
  health: { label: 'Farmacia y Salud', emoji: '🩺', grad: 'linear-gradient(135deg, #0f2c29 0%, #165b53 55%, #238c7f 100%)' },
  shop: { label: 'Tienda', emoji: '🛍️', grad: 'linear-gradient(135deg, #291738 0%, #4d2a69 55%, #7b439e 100%)' },
  home: { label: 'Hogar', emoji: '🏡', grad: 'linear-gradient(135deg, #23271a 0%, #444d30 55%, #697848 100%)' },
  phone: { label: 'Llamada / Audio', emoji: '📱', grad: 'linear-gradient(135deg, #121c33 0%, #243b6b 55%, #375ca6 100%)' },
  travel: { label: 'Viaje y Hotel', emoji: '🧳', grad: 'linear-gradient(135deg, #192a3e 0%, #275073 55%, #3c7ca8 100%)' },
  street: { label: 'Ciudad', emoji: '🏙️', grad: 'linear-gradient(135deg, #1b222c 0%, #344356 55%, #546d8a 100%)' },
};
