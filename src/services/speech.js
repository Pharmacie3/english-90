/**
 * Motor de audio dual:
 * 1) Voz Neuronal HD (Kokoro en servidor local/Wi-Fi) con caché en disco y 2 voces (A/B) para diálogos.
 * 2) Respaldo inteligente en navegador que filtra voces robóticas/novedad y prioriza Siri/Natural/Google.
 */

let activeSequenceToken = 0;
let activeTimerId = null;
let sharedAudio = null;
let neuralState = { checked: false, available: false, ready: false, staticReady: false };
let staticKeys = new Set();

export function normalizeSpeechKeyText(text) {
  return String(text || '')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[—–]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getStaticAudioKey(text, role = 'a') {
  const input = `${role}|${normalizeSpeechKeyText(text)}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + ((i + 1) << 3);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return (h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0');
}

export function buildStaticAudioUrl(text, role = 'a') {
  return `./audio/${getStaticAudioKey(text, role)}.mp3`;
}

const NOVELTY_VOICE_BLOCKLIST = new Set([
  'albert', 'bad news', 'bahh', 'bells', 'boing', 'bubbles', 'cellos', 'wobble',
  'eddy', 'flo', 'fred', 'good news', 'grandma', 'grandpa', 'jester', 'junior',
  'kathy', 'organ', 'ralph', 'reed', 'rocko', 'sandy', 'shelley', 'superstar',
  'trinoids', 'whisper', 'zarvox',
]);

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function isRecorderSupported() {
  return (
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) &&
    typeof MediaRecorder !== 'undefined'
  );
}

export function isRecognitionSupported() {
  return typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function isBlacklistedVoiceName(name) {
  const clean = String(name || '').split('(')[0].toLowerCase().trim();
  return NOVELTY_VOICE_BLOCKLIST.has(clean);
}

function scoreBrowserVoice(voice, accent = 'en-GB') {
  const name = String(voice?.name || '');
  const id = String(voice?.voiceURI || voice?.identifier || '');
  const lang = String(voice?.lang || '').toLowerCase().replace('_', '-');
  const lowName = name.toLowerCase();
  const lowId = id.toLowerCase();

  if (!lang.startsWith('en')) return -999;
  if (isBlacklistedVoiceName(name)) return -500;

  let score = 0;
  const targetPrefix = accent === 'en-GB' ? 'en-gb' : 'en-us';
  if (lang.startsWith(targetPrefix)) score += 150;
  else score += 10;

  if (/natural|neural|siri|premium|enhanced|mejorada/.test(lowName) || /siri\.natural|enhanced|premium/.test(lowId)) {
    score += 120;
  }
  if (/^voz\s*\d+/i.test(name.trim())) score += 50;
  if (/google (us|uk) english/.test(lowName)) score += 90;
  if (/ava|zoe|allison|nicky|daniel|serena|martha|kate|arthur/.test(lowName)) score += 35;
  if (/samantha/.test(lowName)) score += 15;
  if (/super-compact/.test(lowId)) score -= 50;
  if (/compact/.test(lowId)) score -= 20;

  return score;
}

export function pickVoice(accent = 'en-GB', voicesList = null) {
  const voices = voicesList || (isSpeechSupported() ? window.speechSynthesis.getVoices() || [] : []);
  if (!voices.length) return null;

  let best = null;
  let bestScore = -900;
  for (const v of voices) {
    const sc = scoreBrowserVoice(v, accent);
    if (sc > bestScore) {
      bestScore = sc;
      best = v;
    }
  }
  if (best) return best;
  return voices.find((v) => String(v.lang || '').toLowerCase().startsWith('en')) || null;
}

function getSharedAudio() {
  if (typeof Audio === 'undefined') return null;
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = 'auto';
  }
  return sharedAudio;
}

function applyPlaybackRate(audio, rate) {
  const safeRate = Math.min(1.4, Math.max(0.6, Number(rate) || 1.0));
  audio.defaultPlaybackRate = safeRate;
  audio.playbackRate = safeRate;
  if ('preservesPitch' in audio) audio.preservesPitch = true;
  if ('webkitPreservesPitch' in audio) audio.webkitPreservesPitch = true;
}

export function buildNeuralTtsUrl(text, accent = 'en-GB', role = 'default') {
  const params = new URLSearchParams({
    text: String(text || '').trim(),
    accent,
    role,
  });
  return `./api/tts?${params.toString()}`;
}

export function getVoiceEngineInfo(accent = 'en-GB') {
  const staticForAccent = Boolean(neuralState.staticReady && accent === 'en-GB');
  return {
    ...neuralState,
    available: Boolean(neuralState.available || staticForAccent),
    staticForAccent,
    staticCount: staticKeys.size,
  };
}

/**
 * Descarga y guarda en CacheStorage los 1.563 MP3 británicos para uso 100 % sin internet.
 */
export async function cacheAllStaticAudioOffline(onProgress) {
  if (!staticKeys.size || typeof fetch !== 'function') {
    throw new Error('Los audios estáticos no están disponibles.');
  }
  const keys = [...staticKeys];
  const hasCacheApi = typeof caches !== 'undefined';
  const cache = hasCacheApi ? await caches.open('english90-audio-v1') : null;

  let done = 0;
  const batchSize = 12;
  for (let i = 0; i < keys.length; i += batchSize) {
    const batch = keys.slice(i, i + batchSize);
    await Promise.all(
      batch.map(async (key) => {
        const relUrl = `./audio/${key}.mp3`;
        const absUrl = new URL(relUrl, window.location.href).href;
        if (cache) {
          const already = await cache.match(absUrl);
          if (already) {
            done += 1;
            return;
          }
        }
        const resp = await fetch(absUrl);
        if (resp && resp.status === 200 && cache) {
          await cache.put(absUrl, resp.clone());
        }
        done += 1;
      })
    );
    if (onProgress) onProgress(done, keys.length);
  }
  return done;
}

/**
 * Comprueba si existen los MP3 británicos estáticos (GitHub Pages / offline)
 * y si el servidor local tiene activa la Voz Neuronal HD Kokoro.
 */
export async function checkNeuralTtsStatus() {
  if (typeof fetch !== 'function') return getVoiceEngineInfo();

  let staticReady = neuralState.staticReady;
  try {
    const mRes = await fetch('./audio/manifest.json', { cache: 'no-cache' });
    if (mRes.ok) {
      const mData = await mRes.json();
      if (Array.isArray(mData?.keys)) {
        staticKeys = new Set(mData.keys);
        staticReady = staticKeys.size > 0;
      }
    }
  } catch {
    // Sin manifiesto estático aún
  }

  let serverAvailable = false;
  let serverReady = false;
  const isStaticHost = typeof location !== 'undefined' && location.hostname.endsWith('github.io');
  if (!isStaticHost) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 1400);
      const res = await fetch('./api/tts/status', { signal: controller.signal, cache: 'no-store' });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        serverAvailable = Boolean(data.available);
        serverReady = Boolean(data.ready);
      }
    } catch {
      // Entorno estático sin servidor Node
    }
  }

  neuralState = {
    checked: true,
    available: serverAvailable,
    ready: serverReady,
    staticReady,
  };
  return getVoiceEngineInfo();
}

function resolveAudioSrc(text, accent = 'en-GB', role = 'a') {
  const staticKey = getStaticAudioKey(text, role);
  if (accent === 'en-GB' && staticKeys.has(staticKey)) {
    return `./audio/${staticKey}.mp3`;
  }
  if (neuralState.available) {
    return buildNeuralTtsUrl(text, accent, role);
  }
  return null;
}

/**
 * Precalienta en segundo plano los audios de la lección del día activo.
 */
export function prefetchDayAudio(dayObj, accent = 'en-GB') {
  if (!dayObj || typeof fetch !== 'function') return;
  const items = [];
  for (const v of dayObj.vocab || []) {
    items.push({ text: v.en, accent, role: 'a' });
    items.push({ text: v.exEn, accent, role: 'a' });
  }
  for (const c of dayObj.grammar?.contrast || []) {
    items.push({ text: c.good, accent, role: 'a' });
  }
  for (const ex of dayObj.grammar?.exercises || []) {
    if (ex.type === 'build' && ex.targetEn) items.push({ text: ex.targetEn, accent, role: 'a' });
  }
  (dayObj.video?.lines || []).forEach((ln, idx) => {
    items.push({ text: ln.en, accent, role: idx % 2 === 0 ? 'a' : 'b' });
  });

  if (accent === 'en-GB' && neuralState.staticReady) {
    for (const it of items) {
      const key = getStaticAudioKey(it.text, it.role);
      if (staticKeys.has(key)) {
        fetch(`./audio/${key}.mp3`).catch(() => {});
      }
    }
    return;
  }

  if (!neuralState.available) return;
  fetch('./api/tts/prefetch', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items }),
  }).catch(() => {});
}

export function stopSpeech() {
  activeSequenceToken += 1;
  if (activeTimerId) {
    clearTimeout(activeTimerId);
    activeTimerId = null;
  }
  if (sharedAudio) {
    try {
      sharedAudio.onended = null;
      sharedAudio.onerror = null;
      sharedAudio.onloadedmetadata = null;
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch {
      // Ignorar errores al detener audio
    }
  }
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignorar en Safari antiguos
    }
  }
}

function speakWithBrowserFallback(text, { accent = 'en-GB', rate = 0.9, pitch = 1.0, onEnd, onError } = {}) {
  if (!isSpeechSupported() || !text) {
    if (onError) onError('Audio no disponible en este navegador.');
    return false;
  }
  try {
    const utter = new SpeechSynthesisUtterance(String(text));
    utter.lang = accent;
    utter.rate = rate;
    utter.pitch = pitch;
    const voice = pickVoice(accent);
    if (voice) utter.voice = voice;
    if (onEnd) utter.onend = () => onEnd();
    if (onError) utter.onerror = (ev) => onError(ev?.error || 'speech_error');
    window.speechSynthesis.speak(utter);
    return true;
  } catch (err) {
    if (onError) onError(err?.message || 'speech_error');
    return false;
  }
}

/**
 * Reproduce una frase usando Voz Neuronal HD (si está disponible) o respaldo del navegador.
 * Se ejecuta síncronamente dentro del clic para respetar la política táctil de iOS Safari.
 */
export function speakText(text, { accent = 'en-GB', rate = 0.9, role = 'a', onEnd, onError } = {}) {
  stopSpeech();
  const cleanText = String(text || '').trim();
  if (!cleanText) return false;

  const audio = getSharedAudio();
  const src = audio ? resolveAudioSrc(cleanText, accent, role) : null;
  if (src && audio) {
    const token = activeSequenceToken;
    audio.src = src;
    applyPlaybackRate(audio, rate);
    audio.onloadedmetadata = () => applyPlaybackRate(audio, rate);
    audio.onended = () => {
      if (token === activeSequenceToken && onEnd) onEnd();
    };
    audio.onerror = () => {
      if (token !== activeSequenceToken) return;
      speakWithBrowserFallback(cleanText, { accent, rate, onEnd, onError });
    };

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (token !== activeSequenceToken) return;
        speakWithBrowserFallback(cleanText, { accent, rate, onEnd, onError });
      });
    }
    return true;
  }

  return speakWithBrowserFallback(cleanText, { accent, rate, onEnd, onError });
}

/**
 * Reproduce una secuencia de vídeo-escena alternando voz femenina (A) y masculina (B),
 * con precarga de la línea siguiente y pausa opcional para Shadowing.
 */
export function playDialogueSequence(
  lines,
  {
    startIndex = 0,
    accent = 'en-GB',
    rate = 0.9,
    shadowMode = false,
    onLineStart,
    onPauseStart,
    onComplete,
    onError,
  } = {}
) {
  stopSpeech();
  if (!Array.isArray(lines) || !lines.length) {
    if (onError) onError('No hay líneas para reproducir.');
    return () => {};
  }

  const token = activeSequenceToken;
  const audio = getSharedAudio();

  const playIndex = (idx) => {
    if (token !== activeSequenceToken) return;
    if (idx >= lines.length) {
      if (onComplete) onComplete();
      return;
    }

    const line = lines[idx];
    const role = idx % 2 === 0 ? 'a' : 'b';
    if (onLineStart) onLineStart(idx, line);

    const scheduleNext = () => {
      if (token !== activeSequenceToken) return;
      const wordCount = line.en.split(/\s+/).length;
      const pauseMs = shadowMode ? Math.min(4800, Math.max(2200, wordCount * 360)) : 380;
      if (shadowMode && onPauseStart) onPauseStart(idx, pauseMs);
      activeTimerId = setTimeout(() => {
        activeTimerId = null;
        playIndex(idx + 1);
      }, pauseMs);
    };

    const fallbackLine = () => {
      if (token !== activeSequenceToken) return;
      speakWithBrowserFallback(line.en, {
        accent,
        rate,
        pitch: idx % 2 === 0 ? 1.04 : 0.94,
        onEnd: scheduleNext,
        onError: () => {
          if (onError) onError('No se pudo reproducir el audio; comprueba el volumen o toca de nuevo.');
          else if (onComplete) onComplete();
        },
      });
    };

    const lineSrc = audio ? resolveAudioSrc(line.en, accent, role) : null;
    if (lineSrc && audio) {
      // Precarga la línea siguiente en caché del navegador mientras suena la actual
      if (idx + 1 < lines.length && typeof fetch === 'function') {
        const nextLine = lines[idx + 1];
        const nextRole = (idx + 1) % 2 === 0 ? 'a' : 'b';
        const nextSrc = resolveAudioSrc(nextLine.en, accent, nextRole);
        if (nextSrc) fetch(nextSrc).catch(() => {});
      }

      audio.src = lineSrc;
      applyPlaybackRate(audio, rate);
      audio.onloadedmetadata = () => applyPlaybackRate(audio, rate);
      audio.onended = scheduleNext;
      audio.onerror = fallbackLine;

      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(fallbackLine);
      }
      return;
    }

    fallbackLine();
  };

  playIndex(startIndex);
  return () => {
    if (token === activeSequenceToken) stopSpeech();
  };
}

/**
 * Calcula similitud por palabras entre lo dicho y la frase objetivo.
 */
export function evaluateSpokenMatch(spokenText, targetText) {
  const norm = (s) =>
    String(s || '')
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[^a-z0-9'\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);

  const targetWords = norm(targetText);
  const spokenSet = new Set(norm(spokenText));
  if (!targetWords.length) return { score: 0, matched: [], missed: [] };

  const matched = [];
  const missed = [];
  for (const w of targetWords) {
    if (spokenSet.has(w)) matched.push(w);
    else missed.push(w);
  }
  const score = Math.round((matched.length / targetWords.length) * 100);
  return { score, matched, missed };
}

/**
 * Graba audio del usuario (compatible con Safari iOS mp4/aac y Chrome webm).
 */
export async function createAudioRecorder() {
  if (!isRecorderSupported()) {
    throw new Error('Tu navegador no permite grabar audio en este modo.');
  }
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const candidates = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'];
  const mimeType = candidates.find((t) => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || '';
  const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
  const chunks = [];

  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const stop = () =>
    new Promise((resolve) => {
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/mp4' });
        const url = URL.createObjectURL(blob);
        resolve({ url, blob });
      };
      if (recorder.state !== 'inactive') recorder.stop();
      else resolve({ url: null, blob: null });
    });

  recorder.start();
  return { stop };
}

/**
 * Escucha una frase hablada usando Web Speech Recognition con límite de 8s para no bloquear la UI.
 */
export function recognizeEnglishOnce(accent = 'en-GB') {
  return new Promise((resolve, reject) => {
    if (!isRecognitionSupported()) {
      reject(new Error('El dictado automático no está disponible aquí; usa "Grabar mi voz" para escucharte.'));
      return;
    }
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new Rec();
    rec.lang = accent;
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    let settled = false;
    const finish = (fn, val) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutId);
      fn(val);
    };

    const timeoutId = setTimeout(() => {
      try { rec.abort(); } catch { /* noop */ }
      finish(reject, new Error('El dictado automático no recibió audio aquí; usa "Grabar mi voz".'));
    }, 8000);

    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      finish(resolve, transcript);
    };
    rec.onerror = (event) => {
      finish(reject, new Error(event?.error === 'not-allowed' ? 'Permiso de micrófono denegado.' : 'No se pudo captar la voz; prueba "Grabar mi voz".'));
    };
    rec.onend = () => {
      finish(reject, new Error('No se detectó voz; intenta hablar más cerca o usa "Grabar mi voz".'));
    };
    try {
      rec.start();
    } catch {
      finish(reject, new Error('No se pudo iniciar el dictado en este navegador.'));
    }
  });
}
