/**
 * Persistencia local, seguimiento de módulos (Gramática · Vocabulario · Vídeos),
 * racha diaria y exportación/importación segura entre iPhone y iPad.
 */

export const STORAGE_KEY = 'english90_state_v1';

export function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultState() {
  return {
    version: 1,
    currentDay: 1,
    completedDays: [],
    dayModules: {},
    exerciseDone: {},
    srs: {},
    activityDates: {},
    savedVideos: [],
    settings: {
      accent: 'en-GB',
      accentChosenByUser: false,
      rate: 0.9,
      dailyGoalMin: 30,
      theme: 'auto',
      autoPlayAudio: true,
    },
    createdAt: new Date().toISOString(),
  };
}

function getStorageAdapter(adapter) {
  if (adapter) return adapter;
  if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
    return globalThis.localStorage;
  }
  return null;
}

export function sanitizeState(raw) {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object') return base;

  const currentDay = Number.isInteger(raw.currentDay)
    ? Math.min(90, Math.max(1, raw.currentDay))
    : 1;

  const completedDays = Array.isArray(raw.completedDays)
    ? [...new Set(raw.completedDays.filter((n) => Number.isInteger(n) && n >= 1 && n <= 90))].sort((a, b) => a - b)
    : [];

  const settings = {
    ...base.settings,
    ...(raw.settings && typeof raw.settings === 'object' ? raw.settings : {}),
  };
  if (!settings.accentChosenByUser) {
    settings.accent = 'en-GB';
  }
  if (!['en-US', 'en-GB'].includes(settings.accent)) settings.accent = 'en-GB';
  if (typeof settings.rate !== 'number' || settings.rate < 0.6 || settings.rate > 1.3) settings.rate = 0.9;
  if (![20, 30, 45].includes(settings.dailyGoalMin)) settings.dailyGoalMin = 30;
  if (!['auto', 'light', 'dark'].includes(settings.theme)) settings.theme = 'auto';

  return {
    version: 1,
    currentDay,
    completedDays,
    dayModules: raw.dayModules && typeof raw.dayModules === 'object' ? raw.dayModules : {},
    exerciseDone: raw.exerciseDone && typeof raw.exerciseDone === 'object' ? raw.exerciseDone : {},
    srs: raw.srs && typeof raw.srs === 'object' ? raw.srs : {},
    activityDates: raw.activityDates && typeof raw.activityDates === 'object' ? raw.activityDates : {},
    savedVideos: Array.isArray(raw.savedVideos) ? raw.savedVideos.slice(0, 50) : [],
    settings,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : base.createdAt,
  };
}

export function loadState(adapter = null) {
  const store = getStorageAdapter(adapter);
  if (!store) return createDefaultState();
  try {
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    return sanitizeState(JSON.parse(raw));
  } catch {
    return createDefaultState();
  }
}

export function saveState(state, adapter = null) {
  const store = getStorageAdapter(adapter);
  const clean = sanitizeState(state);
  if (store) {
    try {
      store.setItem(STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // Silencioso en caso de almacenamiento privado lleno
    }
  }
  return clean;
}

/**
 * Registra minutos o puntos de actividad en la fecha local actual.
 */
export function recordDailyActivity(state, minutes = 5, date = new Date()) {
  const key = getLocalDateKey(date);
  const prev = Number(state.activityDates[key] || 0);
  return {
    ...state,
    activityDates: {
      ...state.activityDates,
      [key]: prev + minutes,
    },
  };
}

/**
 * Marca un módulo diario ('grammar' | 'vocab' | 'video') y autocompleta el día si los 3 están listos.
 */
export function markDayModule(state, dayNum, moduleKey, done = true) {
  if (!['grammar', 'vocab', 'video'].includes(moduleKey)) return state;
  const prevMods = state.dayModules[dayNum] || { grammar: false, vocab: false, video: false };
  const nextMods = { ...prevMods, [moduleKey]: Boolean(done) };

  const nextDayModules = {
    ...state.dayModules,
    [dayNum]: nextMods,
  };

  let completedDays = [...state.completedDays];
  let currentDay = state.currentDay;
  if (nextMods.grammar && nextMods.vocab && nextMods.video) {
    if (!completedDays.includes(dayNum)) {
      completedDays = [...completedDays, dayNum].sort((a, b) => a - b);
    }
    if (dayNum === currentDay && currentDay < 90) {
      currentDay = dayNum + 1;
    }
  }

  return recordDailyActivity(
    {
      ...state,
      dayModules: nextDayModules,
      completedDays,
      currentDay,
    },
    done ? 8 : 0
  );
}

/**
 * Calcula la racha consecutiva actual en días teniendo en cuenta hoy o ayer.
 */
export function calculateStreak(activityDates = {}, today = new Date()) {
  const todayKey = getLocalDateKey(today);
  const yesterday = new Date(today.getTime() - 86400000);
  const yestKey = getLocalDateKey(yesterday);

  let cursor;
  if (Number(activityDates[todayKey] || 0) > 0) {
    cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  } else if (Number(activityDates[yestKey] || 0) > 0) {
    cursor = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());
  } else {
    return 0;
  }

  let streak = 0;
  while (true) {
    const k = getLocalDateKey(cursor);
    if (Number(activityDates[k] || 0) > 0) {
      streak += 1;
      cursor = new Date(cursor.getTime() - 86400000);
    } else {
      break;
    }
  }
  return streak;
}

/**
 * Calcula el día máximo desbloqueado para tarjetas SRS (permite avanzar sin bloqueo rígido).
 */
export function getUnlockedDayLimit(state) {
  const maxCompleted = state.completedDays.length > 0 ? Math.max(...state.completedDays) : 0;
  return Math.min(90, Math.max(state.currentDay, maxCompleted + 1));
}

/**
 * Extrae el ID de YouTube de múltiples formatos de URL (youtube.com, youtu.be, shorts, live).
 */
export function extractYouTubeId(input) {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host.endsWith('youtube.com') || host === 'youtube-nocookie.com') {
      const v = url.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(parts[0])) {
        const candidate = parts[1];
        return /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Codifica el estado como texto compacto UTF-8 seguro para copiar entre iPhone y iPad.
 */
export function encodeTransferCode(state) {
  const json = JSON.stringify(sanitizeState(state));
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return 'ENG90:' + btoa(bin);
}

/**
 * Decodifica tanto JSON directo como código compacto "ENG90:...".
 */
export function parseImportPayload(text) {
  const raw = String(text || '').trim();
  if (!raw) throw new Error('El contenido está vacío.');
  let parsed;
  try {
    if (raw.startsWith('ENG90:')) {
      const b64 = raw.slice(6).trim();
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
      parsed = JSON.parse(new TextDecoder().decode(bytes));
    } else {
      parsed = JSON.parse(raw);
    }
  } catch {
    throw new Error('El código o archivo no corresponde a una copia válida de English 90.');
  }
  if (!parsed || typeof parsed !== 'object' || !('currentDay' in parsed)) {
    throw new Error('Formato de copia no reconocido.');
  }
  return sanitizeState(parsed);
}
