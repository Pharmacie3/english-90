/**
 * Motor de Repetición Espaciada (SM-2 adaptado a programa intensivo de 90 días).
 * Todas las funciones son puras y aceptan timestamp `now` para pruebas deterministas.
 */

const DAY_MS = 24 * 60 * 60 * 1000;
const MIN_EASE = 1.3;

export const RATINGS = ['again', 'hard', 'good', 'easy'];

/**
 * Crea el estado inicial de una tarjeta SRS.
 * @param {number} now
 */
export function createCardState(now = Date.now()) {
  return {
    reps: 0,
    intervalDays: 0,
    ease: 2.5,
    lapses: 0,
    dueAt: now,
    lastReviewedAt: null,
  };
}

/**
 * Calcula el próximo estado tras calificar una tarjeta.
 * @param {object|null} prevState
 * @param {'again'|'hard'|'good'|'easy'} rating
 * @param {number} now
 */
export function reviewCard(prevState, rating, now = Date.now()) {
  if (!RATINGS.includes(rating)) {
    throw new Error(`Calificación SRS inválida: ${rating}`);
  }

  const prev = prevState ? { ...prevState } : createCardState(now);
  let { reps, intervalDays, ease, lapses } = prev;

  if (rating === 'again') {
    reps = 0;
    intervalDays = 0;
    lapses += 1;
    ease = Math.max(MIN_EASE, ease - 0.2);
    // Vuelve a mostrarse en 10 minutos dentro de la misma sesión o después
    return {
      reps,
      intervalDays,
      ease: Number(ease.toFixed(2)),
      lapses,
      dueAt: now + 10 * 60 * 1000,
      lastReviewedAt: now,
    };
  }

  if (rating === 'hard') {
    ease = Math.max(MIN_EASE, ease - 0.14);
    intervalDays = reps === 0 ? 1 : Math.max(1, Math.round(intervalDays * 1.25));
    reps += 1;
  } else if (rating === 'good') {
    if (reps === 0) intervalDays = 1;
    else if (reps === 1) intervalDays = 3;
    else intervalDays = Math.max(4, Math.round(intervalDays * ease));
    reps += 1;
  } else if (rating === 'easy') {
    ease = Math.min(3.0, ease + 0.15);
    if (reps === 0) intervalDays = 4;
    else if (reps === 1) intervalDays = 6;
    else intervalDays = Math.max(7, Math.round(intervalDays * ease * 1.25));
    reps += 1;
  }

  return {
    reps,
    intervalDays,
    ease: Number(ease.toFixed(2)),
    lapses,
    dueAt: now + intervalDays * DAY_MS,
    lastReviewedAt: now,
  };
}

/**
 * Formatea un intervalo en días a texto breve en español.
 * @param {number} intervalDays
 * @returns {string}
 */
export function formatIntervalLabel(intervalDays) {
  if (intervalDays <= 0) return '10 min';
  if (intervalDays === 1) return '1 día';
  if (intervalDays < 14) return `${intervalDays} días`;
  if (intervalDays < 30) {
    const weeks = Math.round(intervalDays / 7);
    return weeks === 1 ? '1 sem' : `${weeks} sem`;
  }
  const months = Math.round(intervalDays / 30);
  return months === 1 ? '1 mes' : `${months} meses`;
}

/**
 * Previsualiza qué intervalo produciría cada botón para una tarjeta.
 * @param {object|null} cardState
 * @param {number} now
 */
export function previewIntervals(cardState, now = Date.now()) {
  const out = {};
  for (const r of RATINGS) {
    const next = reviewCard(cardState, r, now);
    out[r] = formatIntervalLabel(next.intervalDays);
  }
  return out;
}

/**
 * Construye la cola de repaso pendiente con tarjetas vencidas primero y tarjetas nuevas
 * del día actual o anteriores desbloqueados.
 * @param {Array<object>} allCards
 * @param {Record<string, object>} srsMap
 * @param {number} unlockedUpToDay
 * @param {number} now
 * @param {number} newLimit
 */
export function getStudyQueue(allCards, srsMap = {}, unlockedUpToDay = 1, now = Date.now(), newLimit = 15) {
  const due = [];
  const fresh = [];

  for (const card of allCards) {
    if (card.day > unlockedUpToDay) continue;
    const st = srsMap[card.id];
    if (!st) {
      fresh.push({ ...card, srs: null, isNew: true });
    } else if (st.dueAt <= now) {
      due.push({ ...card, srs: st, isNew: false });
    }
  }

  due.sort((a, b) => a.srs.dueAt - b.srs.dueAt);
  // Prioriza tarjetas nuevas de días más recientes hacia atrás para estudiar lo de hoy primero
  fresh.sort((a, b) => b.day - a.day);

  return [...due, ...fresh.slice(0, newLimit)];
}

/**
 * Calcula estadísticas globales del mazo SRS.
 * @param {Array<object>} allCards
 * @param {Record<string, object>} srsMap
 * @param {number} unlockedUpToDay
 * @param {number} now
 */
export function getDeckStats(allCards, srsMap = {}, unlockedUpToDay = 1, now = Date.now()) {
  let seen = 0;
  let mastered = 0;
  let dueCount = 0;
  let newAvailable = 0;

  for (const card of allCards) {
    const st = srsMap[card.id];
    if (st) {
      seen += 1;
      if (st.intervalDays >= 7 && st.reps >= 3) mastered += 1;
      if (st.dueAt <= now) dueCount += 1;
    } else if (card.day <= unlockedUpToDay) {
      newAvailable += 1;
    }
  }

  return {
    totalCurriculum: allCards.length,
    seen,
    mastered,
    dueCount,
    newAvailable,
  };
}
