import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  DAYS,
  PHASES,
  WEEKS,
  getDay,
  getAllVocabCards,
  searchCurriculum,
  tokenizeSentence,
  checkSentenceBuild,
  buildWordBank,
} from '../src/data/curriculum.js';
import {
  createCardState,
  reviewCard,
  previewIntervals,
  getStudyQueue,
  getDeckStats,
} from '../src/services/srs.js';
import {
  createDefaultState,
  markDayModule,
  recordDailyActivity,
  calculateStreak,
  extractYouTubeId,
  encodeTransferCode,
  parseImportPayload,
  loadState,
  saveState,
} from '../src/services/storage.js';
import {
  evaluateSpokenMatch,
  isBlacklistedVoiceName,
  pickVoice,
  buildNeuralTtsUrl,
  normalizeSpeechKeyText,
  getStaticAudioKey,
  buildStaticAudioUrl,
} from '../src/services/speech.js';
import { resolveNeuralVoice, getCacheKey } from '../src/server/neuralTts.js';

test('Currículo completo de 90 días con estructura íntegra en los 3 pilares', () => {
  assert.equal(DAYS.length, 90);
  assert.equal(PHASES.length, 3);
  assert.equal(WEEKS.length, 12);

  const seenDays = new Set();
  const seenVocabIds = new Set();

  for (let i = 1; i <= 90; i += 1) {
    const d = getDay(i);
    assert.ok(d, `Falta el día ${i}`);
    assert.equal(d.day, i);
    assert.ok(!seenDays.has(i));
    seenDays.add(i);

    assert.ok([1, 2, 3].includes(d.month));
    assert.ok(d.week >= 1 && d.week <= 12);
    assert.ok(['A1', 'A2', 'B1'].includes(d.level));
    assert.ok(d.title.length > 4);
    assert.ok(d.focus.length > 8);
    assert.ok(d.challenge.length > 8);

    // 1. Pilar Gramática
    assert.ok(d.grammar.topic && d.grammar.rule && d.grammar.pattern);
    assert.ok(Array.isArray(d.grammar.contrast) && d.grammar.contrast.length >= 2);
    assert.ok(Array.isArray(d.grammar.exercises) && d.grammar.exercises.length === 2);

    for (const ex of d.grammar.exercises) {
      if (ex.type === 'choice') {
        assert.ok(Array.isArray(ex.options) && ex.options.length >= 3);
        assert.ok(Number.isInteger(ex.answer) && ex.answer >= 0 && ex.answer < ex.options.length);
      } else if (ex.type === 'build') {
        const tokens = tokenizeSentence(ex.targetEn);
        assert.ok(tokens.length >= 3, `Frase build muy corta en día ${i}`);
        assert.equal(checkSentenceBuild(tokens, ex.targetEn), true, `Falla checkSentenceBuild día ${i}`);
        const bank = buildWordBank(ex.targetEn, ex.distractors, i);
        assert.ok(bank.length >= tokens.length);
      } else {
        assert.fail(`Tipo de ejercicio desconocido en día ${i}: ${ex.type}`);
      }
    }

    // 2. Pilar Vocabulario
    assert.ok(Array.isArray(d.vocab) && d.vocab.length === 5, `Día ${i} debe tener 5 expresiones`);
    for (const v of d.vocab) {
      assert.ok(v.id && v.en && v.es && v.phon && v.exEn && v.exEs);
      assert.ok(!seenVocabIds.has(v.id), `ID duplicado: ${v.id}`);
      seenVocabIds.add(v.id);
    }

    // 3. Pilar Escucha mediante Vídeos
    assert.ok(d.video.title && d.video.context && d.video.settingIcon && d.video.youtubeQuery);
    assert.ok(Array.isArray(d.video.lines) && d.video.lines.length === 4, `Día ${i} video debe tener 4 líneas`);
    for (const ln of d.video.lines) {
      assert.ok(ln.spk && ln.en && ln.es);
    }
    assert.ok(Array.isArray(d.video.quiz.options) && d.video.quiz.options.length === 3);
    assert.ok(d.video.quiz.answer >= 0 && d.video.quiz.answer < 3);
  }

  assert.equal(getAllVocabCards().length, 450);
  assert.ok(searchCurriculum('farmacia').length >= 3);
});

test('Motor SRS SM-2 calcula intervalos, repasos y cola de estudio', () => {
  const t0 = Date.UTC(2026, 11, 1, 9, 0, 0);
  const init = createCardState(t0);
  assert.equal(init.reps, 0);

  const g1 = reviewCard(null, 'good', t0);
  assert.equal(g1.reps, 1);
  assert.equal(g1.intervalDays, 1);

  const g2 = reviewCard(g1, 'good', t0 + 86400000);
  assert.equal(g2.reps, 2);
  assert.equal(g2.intervalDays, 3);

  const g3 = reviewCard(g2, 'good', t0 + 4 * 86400000);
  assert.equal(g3.reps, 3);
  assert.ok(g3.intervalDays >= 7);

  const reset = reviewCard(g3, 'again', t0 + 5 * 86400000);
  assert.equal(reset.reps, 0);
  assert.equal(reset.lapses, 1);
  assert.equal(reset.intervalDays, 0);

  const preview = previewIntervals(null, t0);
  assert.equal(preview.again, '10 min');
  assert.equal(preview.good, '1 día');
  assert.equal(preview.easy, '4 días');

  const cards = getAllVocabCards();
  const queueDay1 = getStudyQueue(cards, { d1_v1: g1 }, 1, t0, 15);
  // d1_v1 no vence aún en t0 (vence en t0 + 1 día), quedan 4 nuevas del día 1
  assert.equal(queueDay1.length, 4);

  const queueDue = getStudyQueue(cards, { d1_v1: g1 }, 1, t0 + 2 * 86400000, 15);
  assert.equal(queueDue[0].id, 'd1_v1');
  assert.equal(queueDue[0].isNew, false);

  const stats = getDeckStats(cards, { d1_v1: g3 }, 2, t0 + 20 * 86400000);
  assert.equal(stats.totalCurriculum, 450);
  assert.equal(stats.seen, 1);
  assert.equal(stats.mastered, 1);
  assert.equal(stats.dueCount, 1);
});

test('Progreso de módulos diarios, racha, YouTube IDs y sincronización iPhone/iPad', () => {
  let state = createDefaultState();
  state = markDayModule(state, 1, 'grammar', true);
  state = markDayModule(state, 1, 'vocab', true);
  assert.deepEqual(state.completedDays, []);
  assert.equal(state.currentDay, 1);

  state = markDayModule(state, 1, 'video', true);
  assert.deepEqual(state.completedDays, [1]);
  assert.equal(state.currentDay, 2);

  // Racha de 3 días consecutivos
  const d1 = new Date(2026, 11, 4, 10, 0, 0);
  const d2 = new Date(2026, 11, 5, 10, 0, 0);
  const d3 = new Date(2026, 11, 6, 10, 0, 0);
  state = recordDailyActivity(state, 15, d1);
  state = recordDailyActivity(state, 20, d2);
  state = recordDailyActivity(state, 10, d3);
  assert.ok(calculateStreak(state.activityDates, d3) >= 3);

  // Extracción de YouTube URLs
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeId('https://youtu.be/dQw4w9WgXcQ?t=12'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeId('https://www.youtube.com/shorts/abcdefghijk'), 'abcdefghijk');
  assert.equal(extractYouTubeId('https://example.com/nope'), null);

  // Exportación e importación con código ENG90:
  const code = encodeTransferCode(state);
  assert.ok(code.startsWith('ENG90:'));
  const restored = parseImportPayload(code);
  assert.deepEqual(restored.completedDays, [1]);
  assert.equal(restored.currentDay, 2);

  // Persistencia con adaptador mock
  const mem = new Map();
  const mockStore = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, v),
  };
  saveState(state, mockStore);
  const loaded = loadState(mockStore);
  assert.equal(loaded.currentDay, 2);

  // Por defecto inglés de Inglaterra (en-GB) y migración de sesiones previas no fijadas manualmente
  const defState = createDefaultState();
  assert.equal(defState.settings.accent, 'en-GB');

  const legacyMem = new Map([
    ['english90_state_v1', JSON.stringify({ currentDay: 3, settings: { accent: 'en-US' } })],
  ]);
  const migrated = loadState({
    getItem: (k) => legacyMem.get(k) || null,
    setItem: (k, v) => legacyMem.set(k, v),
  });
  assert.equal(migrated.settings.accent, 'en-GB');

  const manualUsMem = new Map([
    ['english90_state_v1', JSON.stringify({ currentDay: 3, settings: { accent: 'en-US', accentChosenByUser: true } })],
  ]);
  const keptManual = loadState({
    getItem: (k) => manualUsMem.get(k) || null,
    setItem: (k, v) => manualUsMem.set(k, v),
  });
  assert.equal(keptManual.settings.accent, 'en-US');

  // Evaluación de pronunciación
  const match = evaluateSpokenMatch("I'm not from Madrid I'm from Valencia", "I'm not from Madrid, I'm from Valencia.");
  assert.equal(match.score, 100);
});

test('Selección de voz neuronal HD y filtro contra voces robóticas', () => {
  assert.equal(resolveNeuralVoice(undefined, 'a'), 'bf_emma');
  assert.equal(resolveNeuralVoice('en-US', 'a'), 'af_heart');
  assert.equal(resolveNeuralVoice('en-US', 'b'), 'am_michael');
  assert.equal(resolveNeuralVoice('en-GB', 'a'), 'bf_emma');
  assert.equal(resolveNeuralVoice('en-GB', 'b'), 'bm_george');

  assert.notEqual(getCacheKey('Hello', 'af_heart'), getCacheKey('Hello', 'am_michael'));
  assert.ok(buildNeuralTtsUrl('Hello world', 'en-GB', 'b').includes('accent=en-GB'));
  assert.equal(normalizeSpeechKeyText('I’m   ready — let’s go!'), "I'm ready , let's go!");
  assert.equal(
    getStaticAudioKey("I'm ready!", 'a'),
    getStaticAudioKey('I’m ready!', 'a')
  );
  assert.notEqual(
    getStaticAudioKey('Hello!', 'a'),
    getStaticAudioKey('Hello!', 'b')
  );
  assert.ok(buildStaticAudioUrl('Hello!', 'a').startsWith('./audio/'));

  assert.equal(isBlacklistedVoiceName('Albert'), true);
  assert.equal(isBlacklistedVoiceName('Eddy (Inglés (EE. UU.))'), true);
  assert.equal(isBlacklistedVoiceName('Voz 1'), false);

  const mockVoices = [
    { name: 'Albert', lang: 'en-US', voiceURI: 'com.apple.speech.synthesis.voice.Albert' },
    { name: 'Samantha', lang: 'en-US', voiceURI: 'com.apple.voice.super-compact.en-US.Samantha' },
    { name: 'Google US English', lang: 'en-US', voiceURI: 'Google US English' },
    { name: 'Voz 1', lang: 'en-GB', voiceURI: 'com.apple.siri.natural.Martha' },
  ];

  assert.equal(pickVoice('en-US', mockVoices)?.name, 'Google US English');
  assert.equal(pickVoice('en-GB', mockVoices)?.name, 'Voz 1');

  // Verificar que los 1563 MP3 estáticos británicos y su manifiesto estén completos en disco
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const manifestPath = path.join(rootDir, 'audio', 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.ok(Array.isArray(manifest.keys) && manifest.keys.length >= 1500);
  for (const key of manifest.keys) {
    const mp3Path = path.join(rootDir, 'audio', `${key}.mp3`);
    assert.ok(fs.existsSync(mp3Path), `Falta MP3 estático: ${key}.mp3`);
    assert.ok(fs.statSync(mp3Path).size > 500, `MP3 corrupto o vacío: ${key}.mp3`);
  }
});
