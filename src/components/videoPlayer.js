import { esc, ICONS, SCENE_META } from './icons.js';
import { getVoiceEngineInfo } from '../services/speech.js';

/**
 * Renderiza el reproductor interactivo 16:9 de Vídeo-Escena con método 3 pasadas,
 * avatares parlantes, subtítulos progresivos, velocidad y práctica oral.
 */
export function renderVideoStage(dayObj, appState, uiVideo) {
  const { video } = dayObj;
  const meta = SCENE_META[video.settingIcon] || SCENE_META.cafe;
  const idx = Math.max(0, Math.min(video.lines.length - 1, uiVideo.lineIndex || 0));
  const currentLine = video.lines[idx];
  const isPlaying = Boolean(uiVideo.playing);
  const subMode = uiVideo.subtitleMode || 'en'; // 'none' | 'en' | 'both'
  const progressPct = ((idx + (isPlaying ? 0.5 : 1)) / video.lines.length) * 100;
  const engine = getVoiceEngineInfo(appState.settings.accent);

  const speakers = [...new Set(video.lines.map((l) => l.spk))];
  const spkA = speakers[0] || 'Speaker 1';
  const spkB = speakers[1] || 'Speaker 2';

  const ytSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(video.youtubeQuery)}`;

  return `
    <div class="video-player-card">
      <div class="video-stage" style="background: ${meta.grad};">
        <div class="video-top-hud">
          <span class="video-badge">${meta.emoji} ${esc(meta.label)} · Día ${dayObj.day} (${esc(dayObj.level)})</span>
          <span class="video-badge video-badge-soft">${engine.available ? '🎙️ Voz HD' : '🔊'} · ${appState.settings.accent === 'en-GB' ? '🇬🇧 UK' : '🇺🇸 US'} · ${appState.settings.rate}x</span>
        </div>

        <div class="video-cast">
          <div class="avatar-box ${isPlaying && currentLine.spk === spkA ? 'speaking' : ''}">
            <div class="avatar-circle">${esc(spkA.slice(0, 2).toUpperCase())}</div>
            <span class="avatar-name">${esc(spkA)}</span>
          </div>

          <div class="wave-center ${isPlaying ? 'active' : ''} ${uiVideo.pausingForShadow ? 'shadow-wait' : ''}">
            ${uiVideo.pausingForShadow
              ? `<span class="shadow-cue">🎙️ Tu turno: repite en voz alta</span>`
              : `<div class="eq-bars"><span></span><span></span><span></span><span></span><span></span></div>`
            }
          </div>

          <div class="avatar-box ${isPlaying && currentLine.spk === spkB ? 'speaking' : ''}">
            <div class="avatar-circle avatar-alt">${esc(spkB.slice(0, 2).toUpperCase())}</div>
            <span class="avatar-name">${esc(spkB)}</span>
          </div>
        </div>

        <div class="video-subtitles">
          ${subMode === 'none'
            ? `<div class="sub-hidden-hint">🎧 Pasada 1 · Modo oído puro (subtítulos ocultos)</div>`
            : `
              <div class="sub-en"><strong>${esc(currentLine.spk)}:</strong> ${esc(currentLine.en)}</div>
              ${subMode === 'both' ? `<div class="sub-es">${esc(currentLine.es)}</div>` : ''}
            `
          }
        </div>

        <div class="video-progress-bar">
          <div class="video-progress-fill" style="width: ${Math.round(progressPct)}%"></div>
        </div>
      </div>

      <div class="video-controls">
        <div class="video-btn-row">
          <button type="button" class="btn btn-primary" data-action="video-play" data-day="${dayObj.day}" data-shadow="0">
            <span class="btn-ico">${isPlaying && !uiVideo.shadowing ? ICONS.stop : ICONS.play}</span>
            <span>${isPlaying && !uiVideo.shadowing ? 'Parar vídeo' : 'Reproducir escena'}</span>
          </button>
          <button type="button" class="btn ${isPlaying && uiVideo.shadowing ? 'btn-accent' : 'btn-soft'}" data-action="video-play" data-day="${dayObj.day}" data-shadow="1">
            <span class="btn-ico">${ICONS.mic}</span>
            <span>${isPlaying && uiVideo.shadowing ? 'Parar Shadowing' : 'Modo Shadowing'}</span>
          </button>
        </div>

        <div class="video-toggles">
          <div class="seg-mini" role="group" aria-label="Subtítulos">
            <button type="button" class="${subMode === 'none' ? 'active' : ''}" data-action="video-sub" data-mode="none">1. Sin subs</button>
            <button type="button" class="${subMode === 'en' ? 'active' : ''}" data-action="video-sub" data-mode="en">2. Subs EN</button>
            <button type="button" class="${subMode === 'both' ? 'active' : ''}" data-action="video-sub" data-mode="both">3. EN + ES</button>
          </div>
          <div class="seg-mini" role="group" aria-label="Velocidad">
            ${[0.75, 0.9, 1.0, 1.15].map((spd) => `
              <button type="button" class="${appState.settings.rate === spd ? 'active' : ''}" data-action="set-rate" data-rate="${spd}">${spd}x</button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="video-transcript">
        <div class="transcript-head">
          <span>Guion interactivo (pulsa cualquier frase para oírla)</span>
          <span class="muted">${idx + 1} / ${video.lines.length}</span>
        </div>
        ${subMode === 'none'
          ? `<div class="empty-soft">Estás en <strong>Pasada 1 (Sin subtítulos)</strong>. Escucha el vídeo primero e intenta responder el test; luego cambia a <em>Subs EN</em> para comprobar cada palabra.</div>`
          : `<div class="transcript-lines">
              ${video.lines.map((ln, i) => `
                <button type="button" class="tline ${i === idx ? 'active' : ''}" data-action="video-line" data-day="${dayObj.day}" data-idx="${i}">
                  <span class="tline-spk">${esc(ln.spk)}</span>
                  <span class="tline-text">
                    <span class="tline-en">${esc(ln.en)}</span>
                    ${subMode === 'both' ? `<span class="tline-es">${esc(ln.es)}</span>` : ''}
                  </span>
                  <span class="tline-play">${ICONS.speaker}</span>
                </button>
              `).join('')}
            </div>`
        }
      </div>

      <div class="voice-practice-bar">
        <div class="vp-head">
          <strong>🎙️ Compara tu voz con la escena</strong>
          <span class="muted">Frase activa: “${esc(currentLine.en)}”</span>
        </div>
        <div class="vp-actions">
          <button type="button" class="btn ${uiVideo.recording ? 'btn-danger' : 'btn-soft'}" data-action="toggle-record">
            <span class="btn-ico">${ICONS.mic}</span>
            <span>${uiVideo.recording ? 'Detener grabación' : 'Grabar mi voz'}</span>
          </button>
          <button type="button" class="btn btn-soft" data-action="check-dictation" data-target="${esc(currentLine.en)}" ${uiVideo.dictationBusy ? 'disabled' : ''}>
            <span>${uiVideo.dictationBusy ? 'Escuchando...' : 'Comprobar pronunciación'}</span>
          </button>
          <a class="btn btn-outline" href="${ytSearchUrl}" target="_blank" rel="noopener noreferrer">
            <span>Vídeos YouTube del tema</span>
            <span class="btn-ico">${ICONS.external}</span>
          </a>
        </div>
        ${uiVideo.recordedUrl ? `
          <div class="recorded-audio-box">
            <span>Tu grabación lista:</span>
            <audio controls playsinline src="${uiVideo.recordedUrl}"></audio>
          </div>
        ` : ''}
        ${uiVideo.dictationResult ? `
          <div class="dictation-feedback ${uiVideo.dictationResult.score >= 70 ? 'ok' : 'warn'}">
            <div><strong>Coincidencia: ${uiVideo.dictationResult.score}%</strong> · Oído: “${esc(uiVideo.dictationResult.spoken || '—')}”</div>
            ${uiVideo.dictationResult.missed.length ? `<div class="muted">Palabras por pulir: ${esc(uiVideo.dictationResult.missed.join(', '))}</div>` : ''}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}
