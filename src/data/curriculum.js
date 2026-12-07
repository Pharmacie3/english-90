import { PHASES, WEEKS } from './methodology.js';
import { DAYS_M1 } from './curriculum-m1.js';
import { DAYS_M2 } from './curriculum-m2.js';
import { DAYS_M3 } from './curriculum-m3.js';

export { PHASES, WEEKS };

export const DAYS = [...DAYS_M1, ...DAYS_M2, ...DAYS_M3];

const DAY_BY_NUM = new Map(DAYS.map((d) => [d.day, d]));

/**
 * Obtiene los datos completos de un día concreto (1..90).
 * @param {number} dayNumber
 * @returns {object|null}
 */
export function getDay(dayNumber) {
  return DAY_BY_NUM.get(Number(dayNumber)) || null;
}

/**
 * Normaliza apóstrofos tipográficos a rectos y extrae palabras limpias para
 * el constructor táctil de frases (ignorando puntuación externa).
 * @param {string} sentence
 * @returns {string[]}
 */
export function tokenizeSentence(sentence) {
  if (!sentence || typeof sentence !== 'string') return [];
  return sentence
    .replace(/[’‘]/g, "'")
    .trim()
    .split(/\s+/)
    .map((tok) => tok.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''))
    .filter(Boolean);
}

/**
 * Compara la lista de fichas elegidas con la frase objetivo (case-insensitive).
 * @param {string[]} selectedWords
 * @param {string} targetEn
 * @returns {boolean}
 */
export function checkSentenceBuild(selectedWords, targetEn) {
  const expected = tokenizeSentence(targetEn).join(' ').toLowerCase();
  const actual = (selectedWords || [])
    .map((w) => String(w).replace(/[’‘]/g, "'").trim())
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return expected.length > 0 && actual === expected;
}

/**
 * Devuelve las fichas mezcladas determinísticamente para un día/ejercicio,
 * combinando las palabras objetivo con los distractores.
 * @param {string} targetEn
 * @param {string[]} distractors
 * @param {number} seed
 * @returns {string[]}
 */
export function buildWordBank(targetEn, distractors = [], seed = 1) {
  const targetTokens = tokenizeSentence(targetEn);
  const cleanDistractors = (distractors || [])
    .map((d) => String(d).replace(/[’‘]/g, "'").trim())
    .filter(Boolean);

  const combined = [...targetTokens, ...cleanDistractors];
  // Barajado determinista tipo Fisher-Yates con LCG simple para evitar saltos al re-renderizar
  let s = (seed * 9301 + 49297) % 233280;
  for (let i = combined.length - 1; i > 0; i -= 1) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    [combined[i], combined[j]] = [combined[j], combined[i]];
  }
  return combined;
}

/**
 * Devuelve todas las tarjetas de vocabulario del currículo (450 en total),
 * enriquecidas con su día, mes, semana y nivel.
 * @returns {Array<object>}
 */
export function getAllVocabCards() {
  const list = [];
  for (const d of DAYS) {
    for (const v of d.vocab) {
      list.push({
        ...v,
        day: d.day,
        month: d.month,
        week: d.week,
        level: d.level,
        dayTitle: d.title,
      });
    }
  }
  return list;
}

/**
 * Busca días por título, gramática, vocabulario o tema de vídeo.
 * @param {string} query
 * @returns {Array<object>}
 */
export function searchCurriculum(query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return DAYS;
  return DAYS.filter((d) => {
    const haystack = [
      `dia ${d.day}`,
      `día ${d.day}`,
      d.title,
      d.focus,
      d.level,
      d.grammar.topic,
      d.grammar.rule,
      d.video.title,
      ...d.vocab.flatMap((v) => [v.en, v.es]),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
