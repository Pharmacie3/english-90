import { esc, ICONS, SCENE_META } from './icons.js';
import { DAYS, getDay, PHASES } from '../data/curriculum.js';
import { METHODOLOGY_GUIDE, VIDEO_CHANNELS } from '../data/methodology.js';
import { renderVideoStage } from './videoPlayer.js';

export function renderVideosHubView(appState, ui) {
  const sub = ui.videosSub || 'scenes'; // 'scenes' | 'external'
  const selectedDay = getDay(ui.videoHubDay || appState.currentDay) || getDay(1);

  return `
    <section class="view-section">
      <div class="section-header">
        <div>
          <h1>🎬 Escucha mediante Vídeos</h1>
          <p class="muted">Entrena el oído con las 90 vídeo-escenas interactivas, tus vídeos del iPhone/iPad y canales reales.</p>
        </div>
      </div>

      <div class="segmented-bar">
        <button type="button" class="${sub === 'scenes' ? 'active' : ''}" data-action="set-videos-sub" data-sub="scenes">
          90 Vídeo-Escenas
        </button>
        <button type="button" class="${sub === 'external' ? 'active' : ''}" data-action="set-videos-sub" data-sub="external">
          YouTube y Vídeos propios
        </button>
      </div>

      ${sub === 'scenes' ? renderScenesLibrary(selectedDay, appState, ui) : renderExternalStudio(appState, ui)}
    </section>
  `;
}

function renderScenesLibrary(selectedDay, appState, ui) {
  const monthFilter = ui.videosMonth || 0;
  const sceneFilter = ui.videosSetting || '';

  const filtered = DAYS.filter((d) => {
    if (monthFilter && d.month !== monthFilter) return false;
    if (sceneFilter && d.video.settingIcon !== sceneFilter) return false;
    return true;
  });

  return `
    <div class="pillar-stack">
      <div class="card">
        <div class="card-kicker">Escena activa · Día ${selectedDay.day} (${esc(selectedDay.level)})</div>
        <h3 class="card-title">${esc(selectedDay.video.title)}</h3>
        <p class="muted">${esc(selectedDay.video.context)}</p>
      </div>

      ${renderVideoStage(selectedDay, appState, ui.video)}

      <div class="card filter-card">
        <div class="card-kicker">Explorar las 90 vídeo-escenas por nivel o situación</div>
        <div class="chip-filters">
          <button type="button" class="filter-chip ${monthFilter === 0 ? 'active' : ''}" data-action="set-videos-month" data-month="0">Todos (90)</button>
          ${PHASES.map((p) => `
            <button type="button" class="filter-chip ${monthFilter === p.month ? 'active' : ''}" data-action="set-videos-month" data-month="${p.month}">
              Mes ${p.month} (${p.levelRange})
            </button>
          `).join('')}
        </div>
        <div class="chip-filters">
          <button type="button" class="filter-chip ${sceneFilter === '' ? 'active' : ''}" data-action="set-videos-setting" data-setting="">Todos los escenarios</button>
          ${Object.entries(SCENE_META).map(([key, meta]) => `
            <button type="button" class="filter-chip ${sceneFilter === key ? 'active' : ''}" data-action="set-videos-setting" data-setting="${key}">
              ${meta.emoji} ${esc(meta.label)}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="cards-grid">
        ${filtered.map((d) => {
          const meta = SCENE_META[d.video.settingIcon] || SCENE_META.cafe;
          const isCurrent = d.day === selectedDay.day;
          const isDone = Boolean(appState.dayModules[d.day]?.video);
          return `
            <button type="button" class="card scene-pick-card ${isCurrent ? 'active' : ''}" data-action="pick-video-day" data-day="${d.day}">
              <div class="gl-top">
                <span class="pill pill-blue">${meta.emoji} Día ${d.day} · ${esc(d.level)}</span>
                ${isDone ? `<span class="pill pill-green">✓ Visto</span>` : ''}
              </div>
              <strong>${esc(d.video.title)}</strong>
              <span class="muted">${esc(d.video.context)}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderExternalStudio(appState, ui) {
  const activeYtId = ui.activeYouTubeId || appState.savedVideos[0]?.youtubeId || '';
  const localVideoUrl = ui.localVideoUrl || '';
  const localRate = ui.localVideoRate || 1.0;

  return `
    <div class="pillar-stack">
      <div class="card">
        <div class="card-kicker">🎯 Cómo practicar listening con cualquier vídeo (Método 3 Pasadas)</div>
        <div class="method-steps-grid">
          ${METHODOLOGY_GUIDE.videoMethod.map((m) => `
            <div class="method-step-box">
              <strong>${esc(m.step)}</strong>
              <p class="muted">${esc(m.body)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="pillar-grid">
        <div class="card">
          <div class="card-kicker">📱 Vídeo de tu iPhone / iPad (100 % offline)</div>
          <h3 class="card-title">Abrir vídeo desde Fotos o Archivos</h3>
          <p class="muted">Carga cualquier episodio, vídeo o grabación guardada en tu dispositivo y ajusta la velocidad para hacer shadowing.</p>
          <label class="file-btn">
            <input type="file" accept="video/*" data-input="local-video-file" />
            <span>Elegir vídeo del dispositivo</span>
          </label>
          ${localVideoUrl ? `
            <div class="local-video-wrap">
              <video id="local-video-el" controls playsinline src="${localVideoUrl}"></video>
              <div class="seg-mini">
                ${[0.75, 0.9, 1.0, 1.25].map((r) => `
                  <button type="button" class="${localRate === r ? 'active' : ''}" data-action="set-local-video-rate" data-rate="${r}">${r}x</button>
                `).join('')}
              </div>
            </div>
          ` : `<div class="empty-soft">Ningún vídeo local cargado aún. Ideal para practicar en avión o metro.</div>`}
        </div>

        <div class="card">
          <div class="card-kicker">▶️ Tu biblioteca de vídeos YouTube</div>
          <h3 class="card-title">Pega un enlace de YouTube</h3>
          <div class="yt-form">
            <input type="url" class="input" placeholder="https://www.youtube.com/watch?v=... o youtu.be/..." value="${esc(ui.ytUrlInput || '')}" data-input="yt-url" />
            <input type="text" class="input" placeholder="Título o tema (opcional)" value="${esc(ui.ytTitleInput || '')}" data-input="yt-title" />
            <button type="button" class="btn btn-primary" data-action="add-yt-video">Guardar y reproducir</button>
          </div>

          ${activeYtId ? `
            <div class="yt-embed-box">
              <iframe
                src="https://www.youtube-nocookie.com/embed/${esc(activeYtId)}?rel=0&playsinline=1"
                title="Reproductor de YouTube"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
              </iframe>
              <a class="btn btn-outline btn-sm" href="https://www.youtube.com/watch?v=${esc(activeYtId)}" target="_blank" rel="noopener noreferrer">
                Abrir en app de YouTube ${ICONS.external}
              </a>
            </div>
          ` : ''}

          ${appState.savedVideos.length ? `
            <div class="saved-yt-list">
              ${appState.savedVideos.map((sv) => `
                <div class="saved-yt-row ${sv.youtubeId === activeYtId ? 'active' : ''}">
                  <button type="button" class="saved-yt-play" data-action="play-saved-yt" data-id="${esc(sv.youtubeId)}">
                    ▶ ${esc(sv.title)}
                  </button>
                  <button type="button" class="icon-btn-sm" data-action="remove-saved-yt" data-id="${esc(sv.youtubeId)}" aria-label="Eliminar">✕</button>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>

      <div class="card">
        <div class="card-kicker">📺 Canales recomendados para tu programa de 90 días</div>
        <div class="channels-grid">
          ${VIDEO_CHANNELS.map((ch) => `
            <div class="channel-card">
              <div class="pill-row">
                <span class="pill pill-blue">${esc(ch.level)}</span>
                <span class="pill pill-level">${esc(ch.accent)}</span>
              </div>
              <h4>${esc(ch.name)}</h4>
              <p class="muted">${esc(ch.desc)}</p>
              <a class="btn btn-soft" href="${ch.url}" target="_blank" rel="noopener noreferrer">
                Abrir canal en YouTube ${ICONS.external}
              </a>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
