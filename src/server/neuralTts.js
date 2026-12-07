import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { KokoroTTS } from 'kokoro-js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CACHE_DIR = path.resolve(__dirname, '../../audio-cache');

const VOICE_MAP = {
  'en-US': { a: 'af_heart', b: 'am_michael', default: 'af_heart' },
  'en-GB': { a: 'bf_emma', b: 'bm_george', default: 'bf_emma' },
};

let ttsPromise = null;
let ttsReady = false;
let ttsFailed = null;
const inFlight = new Map();
const highQueue = [];
const lowQueue = [];
let workerRunning = false;

export function resolveNeuralVoice(accent = 'en-GB', role = 'default') {
  const group = VOICE_MAP[accent] || VOICE_MAP['en-GB'];
  return group[role] || group.default;
}

export function getCacheKey(text, voice) {
  return crypto.createHash('sha1').update(`${voice}|${text}`).digest('hex');
}

export function getCacheFilePath(text, voice) {
  return path.join(CACHE_DIR, `${getCacheKey(text, voice)}.wav`);
}

export async function ensureNeuralModel() {
  if (ttsFailed) throw ttsFailed;
  if (!ttsPromise) {
    ttsPromise = KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
      dtype: 'q8',
      device: 'cpu',
    })
      .then((instance) => {
        ttsReady = true;
        return instance;
      })
      .catch((err) => {
        ttsFailed = err;
        throw err;
      });
  }
  return ttsPromise;
}

export function getNeuralStatus() {
  return {
    available: !ttsFailed,
    ready: ttsReady,
    error: ttsFailed ? String(ttsFailed.message || ttsFailed) : null,
  };
}

async function pumpQueue() {
  if (workerRunning) return;
  workerRunning = true;
  try {
    while (highQueue.length > 0 || lowQueue.length > 0) {
      const next = highQueue.length > 0 ? highQueue.shift() : lowQueue.shift();
      try {
        const res = await next.fn();
        next.resolve(res);
      } catch (err) {
        next.reject(err);
      }
    }
  } finally {
    workerRunning = false;
  }
}

function enqueue(fn, priority = 'high') {
  return new Promise((resolve, reject) => {
    const job = { fn, resolve, reject };
    if (priority === 'low') lowQueue.push(job);
    else highQueue.push(job);
    pumpQueue();
  });
}

/**
 * Obtiene o sintetiza el audio WAV para una frase y voz concretas.
 * Deduplica peticiones simultáneas y da prioridad inmediata a clics del usuario frente al prefetch.
 */
export async function getOrCreateSpeechWav(rawText, accent = 'en-GB', role = 'default', priority = 'high') {
  const text = String(rawText || '').trim();
  if (!text || text.length > 420) {
    throw new Error('Texto inválido o demasiado largo para síntesis.');
  }

  const voice = resolveNeuralVoice(accent, role);
  const filePath = getCacheFilePath(text, voice);

  try {
    const existing = await fs.readFile(filePath);
    if (existing.byteLength > 44) {
      return { buffer: existing, filePath, voice, cached: true };
    }
  } catch {
    // No existe aún en caché
  }

  const key = `${voice}|${text}`;
  if (inFlight.has(key)) {
    return inFlight.get(key);
  }

  const task = enqueue(async () => {
    // Comprobar de nuevo por si se escribió mientras esperaba en cola
    try {
      const existing = await fs.readFile(filePath);
      if (existing.byteLength > 44) {
        return { buffer: existing, filePath, voice, cached: true };
      }
    } catch {
      // Continuar con generación
    }

    await fs.mkdir(CACHE_DIR, { recursive: true });
    const tts = await ensureNeuralModel();
    const audio = await tts.generate(text, { voice });
    const wavRaw = audio.toWav();
    const buffer = Buffer.from(wavRaw);
    await fs.writeFile(filePath, buffer);
    return { buffer, filePath, voice, cached: false };
  }, priority).finally(() => {
    inFlight.delete(key);
  });

  inFlight.set(key, task);
  return task;
}

/**
 * Precalienta en segundo plano (baja prioridad) una lista de frases sin frenar clics en directo.
 */
export function prefetchSpeechItems(items = []) {
  for (const item of items) {
    if (!item || !item.text) continue;
    getOrCreateSpeechWav(item.text, item.accent || 'en-GB', item.role || 'default', 'low').catch(() => {});
  }
}
