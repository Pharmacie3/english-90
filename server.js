import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import {
  ensureNeuralModel,
  getNeuralStatus,
  getOrCreateSpeechWav,
  prefetchSpeechItems,
} from './src/server/neuralTts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '0.0.0.0';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
};

function getLanIps() {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        ips.push(net.address);
      }
    }
  }
  return ips;
}

function readJsonBody(req, maxBytes = 65536) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendAudioBuffer(req, res, buffer) {
  const total = buffer.byteLength;
  const range = req.headers.range;

  if (range && range.startsWith('bytes=')) {
    const [startStr, endStr] = range.replace('bytes=', '').split('-');
    const start = Math.max(0, Number.parseInt(startStr, 10) || 0);
    const end = endStr ? Math.min(total - 1, Number.parseInt(endStr, 10)) : total - 1;
    if (start <= end && start < total) {
      const slice = buffer.subarray(start, end + 1);
      res.writeHead(206, {
        'Content-Type': 'audio/wav',
        'Content-Range': `bytes ${start}-${end}/${total}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': slice.byteLength,
        'Cache-Control': 'public, max-age=31536000, immutable',
      });
      res.end(slice);
      return;
    }
  }

  res.writeHead(200, {
    'Content-Type': 'audio/wav',
    'Accept-Ranges': 'bytes',
    'Content-Length': total,
    'Cache-Control': 'public, max-age=31536000, immutable',
  });
  res.end(buffer);
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = decodeURIComponent(reqUrl.pathname);

    // API Voz Neuronal HD
    if (pathname === '/api/tts/status' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(getNeuralStatus()));
      return;
    }

    if (pathname === '/api/tts' && req.method === 'GET') {
      const text = reqUrl.searchParams.get('text') || '';
      const accent = reqUrl.searchParams.get('accent') || 'en-GB';
      const role = reqUrl.searchParams.get('role') || 'default';
      if (!text.trim()) {
        res.writeHead(400);
        res.end('Missing text');
        return;
      }
      const result = await getOrCreateSpeechWav(text, accent, role);
      sendAudioBuffer(req, res, result.buffer);
      return;
    }

    if (pathname === '/api/tts/prefetch' && req.method === 'POST') {
      const body = await readJsonBody(req);
      const items = Array.isArray(body.items) ? body.items.slice(0, 30) : [];
      prefetchSpeechItems(items);
      res.writeHead(202, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ queued: items.length }));
      return;
    }

    // Archivos estáticos PWA
    let relPath = pathname === '/' ? '/index.html' : pathname;
    const resolved = path.resolve(__dirname, '.' + relPath);
    if (!resolved.startsWith(__dirname) || relPath.startsWith('/audio-cache')) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    let stat;
    try {
      stat = await fs.stat(resolved);
    } catch {
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    const filePath = stat.isDirectory() ? path.join(resolved, 'index.html') : resolved;
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const data = await fs.readFile(filePath);

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache',
    });
    res.end(data);
  } catch (err) {
    res.writeHead(500);
    res.end('Internal server error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`\nEnglish 90 listo (con Voz Neuronal HD Kokoro):`);
  console.log(`  Local:   http://localhost:${PORT}`);
  for (const ip of getLanIps()) {
    console.log(`  iPhone/iPad (misma Wi-Fi): http://${ip}:${PORT}`);
  }
  console.log('');
  ensureNeuralModel()
    .then(() => console.log('  [TTS] Modelo neuronal Kokoro listo para US/UK.'))
    .catch((e) => console.warn('  [TTS] Fallback a voz del navegador:', e?.message));
});
