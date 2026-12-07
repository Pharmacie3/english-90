import { esc, ICONS } from './icons.js';
import { DAYS, PHASES, WEEKS } from '../data/curriculum.js';
import { METHODOLOGY_GUIDE } from '../data/methodology.js';
import { calculateStreak, encodeTransferCode } from '../services/storage.js';
import { getVoiceEngineInfo } from '../services/speech.js';

export function renderProgramView(appState, ui) {
  const sub = ui.programSub || 'map'; // 'map' | 'method' | 'settings'
  const streak = calculateStreak(appState.activityDates);
  const completedCount = appState.completedDays.length;
  const pct = Math.round((completedCount / 90) * 100);

  return `
    <section class="view-section">
      <div class="section-header">
        <div>
          <h1>📅 Programa 3 Meses y Perfil</h1>
          <p class="muted">${completedCount} de 90 días completados (${pct}%) · Racha actual: ${streak} ${streak === 1 ? 'día' : 'días'} 🔥</p>
        </div>
      </div>

      <div class="segmented-bar">
        <button type="button" class="${sub === 'map' ? 'active' : ''}" data-action="set-program-sub" data-sub="map">Mapa 90 días</button>
        <button type="button" class="${sub === 'method' ? 'active' : ''}" data-action="set-program-sub" data-sub="method">Método 3 Meses</button>
        <button type="button" class="${sub === 'settings' ? 'active' : ''}" data-action="set-program-sub" data-sub="settings">iPhone / iPad y Sync</button>
      </div>

      ${sub === 'map' ? renderRoadmap(appState) : ''}
      ${sub === 'method' ? renderMethodGuide() : ''}
      ${sub === 'settings' ? renderSettings(appState, ui) : ''}
    </section>
  `;
}

function renderRoadmap(appState) {
  return `
    <div class="pillar-stack">
      <div class="phases-grid">
        ${PHASES.map((ph) => {
          const [start, end] = ph.daysRange;
          const doneInMonth = appState.completedDays.filter((d) => d >= start && d <= end).length;
          return `
            <div class="card phase-card">
              <div class="pill-row">
                <span class="pill pill-blue">${esc(ph.code)} · ${esc(ph.levelRange)}</span>
                <span class="pill pill-green">${doneInMonth} / 30 días</span>
              </div>
              <h3>${esc(ph.title)}</h3>
              <p class="muted">${esc(ph.summary)}</p>
              <ul class="goals-list">
                ${ph.weeklyGoals.map((g) => `<li>${esc(g)}</li>`).join('')}
              </ul>
            </div>
          `;
        }).join('')}
      </div>

      ${WEEKS.map((w) => {
        const weekDays = DAYS.filter((d) => d.week === w.week);
        return `
          <div class="card week-block">
            <div class="week-head">
              <strong>${esc(w.title)}</strong>
              <span class="muted">Mes ${w.month} · Días ${weekDays[0].day}–${weekDays[weekDays.length - 1].day}</span>
            </div>
            <div class="days-grid">
              ${weekDays.map((d) => {
                const isDone = appState.completedDays.includes(d.day);
                const isCurrent = d.day === appState.currentDay;
                const mods = appState.dayModules[d.day] || {};
                const partialCount = [mods.grammar, mods.vocab, mods.video].filter(Boolean).length;
                let cls = 'day-tile';
                if (isDone) cls += ' done';
                else if (isCurrent) cls += ' current';
                else if (partialCount > 0) cls += ' partial';
                return `
                  <button type="button" class="${cls}" data-action="goto-day" data-day="${d.day}">
                    <span class="dt-num">Día ${d.day}</span>
                    <span class="dt-title">${esc(d.title)}</span>
                    <span class="dt-dots">
                      <i class="${mods.grammar ? 'on' : ''}" title="Gramática">G</i>
                      <i class="${mods.vocab ? 'on' : ''}" title="Vocabulario">V</i>
                      <i class="${mods.video ? 'on' : ''}" title="Vídeo">🎬</i>
                    </span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderMethodGuide() {
  return `
    <div class="pillar-stack">
      <div class="card">
        <div class="card-kicker">🧠 Cómo aprender inglés de verdad en 3 meses</div>
        <h3 class="card-title">Qué esperar en 90 días (sin humo)</h3>
        <p class="rule-body">${esc(METHODOLOGY_GUIDE.realisticExpectation)}</p>
      </div>

      <div class="card">
        <div class="card-kicker">⏱️ Tu rutina diaria recomendada (35 min al día)</div>
        <div class="method-steps-grid">
          ${METHODOLOGY_GUIDE.dailySplit.map((b) => `
            <div class="method-step-box">
              <div class="ms-head">
                <strong>${esc(b.block)}</strong>
                <span class="pill pill-blue">${b.minutes} min · ${esc(b.when)}</span>
              </div>
              <p class="muted">${esc(b.detail)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="cards-grid">
        ${METHODOLOGY_GUIDE.fourPillars.map((p) => `
          <div class="card">
            <h3>${esc(p.title)}</h3>
            <p class="muted">${esc(p.body)}</p>
          </div>
        `).join('')}
      </div>

      <div class="card">
        <div class="card-kicker">📱 Consejos para iPhone e iPad</div>
        <ul class="goals-list">
          ${METHODOLOGY_GUIDE.iosTips.map((tip) => `<li>${esc(tip)}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

function renderSettings(appState, ui) {
  const { settings } = appState;
  const transferCode = encodeTransferCode(appState);
  const engine = getVoiceEngineInfo(settings.accent);

  return `
    <div class="pillar-grid">
      <div class="card">
        <div class="card-kicker">🔊 Voz, Acento y Apariencia</div>
        <div class="setting-row">
          <div>
            <strong>Motor de voz activo</strong>
            <div class="muted">${engine.staticForAccent
              ? 'Voz Británica Neuronal HD pregrabada (Inglaterra femenino/masculino, funciona 100 % en iPhone/iPad sin servidor).'
              : engine.available
                ? 'Voz Neuronal HD en vivo (servidor local Mac, voz femenina y masculina).'
                : 'Voz integrada del dispositivo (para voz HD sin servidor usa inglés UK).'}</div>
          </div>
          <span class="pill ${engine.available ? 'pill-green' : 'pill-blue'}">${engine.available ? '🎙️ Neuronal HD' : '🔊 Navegador'}</span>
        </div>
        <div class="setting-row">
          <div>
            <strong>Acento de pronunciación</strong>
            <div class="muted">Predeterminado: inglés de Inglaterra (UK). Puedes cambiar a EE. UU. cuando quieras.</div>
          </div>
          <div class="seg-mini">
            <button type="button" class="${settings.accent === 'en-GB' ? 'active' : ''}" data-action="set-accent" data-accent="en-GB">🇬🇧 UK (Inglaterra)</button>
            <button type="button" class="${settings.accent === 'en-US' ? 'active' : ''}" data-action="set-accent" data-accent="en-US">🇺🇸 US</button>
          </div>
        </div>

        <div class="setting-row">
          <div>
            <strong>Velocidad por defecto</strong>
            <div class="muted">Empieza en 0.9x y sube a 1.0x–1.15x en el Mes 3.</div>
          </div>
          <div class="seg-mini">
            ${[0.75, 0.9, 1.0, 1.15].map((r) => `
              <button type="button" class="${settings.rate === r ? 'active' : ''}" data-action="set-rate" data-rate="${r}">${r}x</button>
            `).join('')}
          </div>
        </div>

        <div class="setting-row">
          <div>
            <strong>Probar voz actual</strong>
            <div class="muted">Escucha cómo suena tu dispositivo con esta configuración.</div>
          </div>
          <button type="button" class="btn btn-soft" data-action="speak" data-text="Hi! Welcome to your ninety-day English program on iPhone and iPad.">
            ${ICONS.speaker} Probar
          </button>
        </div>

        <div class="setting-row">
          <div>
            <strong>Tema visual</strong>
            <div class="muted">Se adapta a iOS o fíjalo en claro/oscuro.</div>
          </div>
          <div class="seg-mini">
            <button type="button" class="${settings.theme === 'auto' ? 'active' : ''}" data-action="set-theme" data-theme="auto">Auto</button>
            <button type="button" class="${settings.theme === 'light' ? 'active' : ''}" data-action="set-theme" data-theme="light">Claro</button>
            <button type="button" class="${settings.theme === 'dark' ? 'active' : ''}" data-action="set-theme" data-theme="dark">Oscuro</button>
          </div>
        </div>

        <div class="setting-row">
          <div>
            <strong>Meta diaria</strong>
            <div class="muted">Objetivo orientativo de minutos al día.</div>
          </div>
          <div class="seg-mini">
            ${[20, 30, 45].map((m) => `
              <button type="button" class="${settings.dailyGoalMin === m ? 'active' : ''}" data-action="set-goal" data-goal="${m}">${m} min</button>
            `).join('')}
          </div>
        </div>

        ${engine.staticReady ? `
          <div class="setting-row">
            <div>
              <strong>Modo sin internet (avión / metro)</strong>
              <div class="muted">${ui.offlineAudioDone
                ? `✓ Los ${ui.offlineAudioTotal || engine.staticCount} audios británicos están guardados en este dispositivo.`
                : ui.offlineDownloading
                  ? `Descargando audios HD: ${ui.offlineAudioDoneCount || 0} / ${ui.offlineAudioTotal || engine.staticCount}...`
                  : `Descarga de una vez los ${engine.staticCount} audios (~19 MB) para usar toda la app sin conexión.`}</div>
            </div>
            <button type="button" class="btn ${ui.offlineAudioDone ? 'btn-success' : 'btn-primary'}" data-action="download-offline-audio" ${ui.offlineDownloading ? 'disabled' : ''}>
              ${ui.offlineAudioDone ? '✓ Listo offline' : ui.offlineDownloading ? 'Descargando...' : '📥 Guardar offline'}
            </button>
          </div>
        ` : ''}
      </div>

      <div class="card">
        <div class="card-kicker">☁️ Sincronizar progreso entre iPhone e iPad</div>
        <h3 class="card-title">Copia rápida por iCloud Drive o Portapapeles</h3>
        <p class="muted">Tu progreso se guarda automáticamente en este dispositivo. Para pasarlo entre iPhone y iPad en 2 toques:</p>

        <div class="sync-actions">
          <button type="button" class="btn btn-primary" data-action="export-json">
            Descargar copia (.json a Archivos / iCloud)
          </button>
          <label class="file-btn">
            <input type="file" accept="application/json,.json" data-input="import-json-file" />
            <span>Cargar archivo de copia (.json)</span>
          </label>
        </div>

        <div class="sync-code-box">
          <label class="muted">Código rápido (puedes copiarlo y pegarlo entre iPhone/iPad con el portapapeles de Apple):</label>
          <textarea class="input code-area" rows="3" readonly data-role="export-code">${esc(transferCode)}</textarea>
          <div class="build-actions">
            <button type="button" class="btn btn-soft" data-action="copy-transfer-code">Copiar código</button>
          </div>
          <textarea class="input code-area" rows="2" placeholder="Pega aquí un código ENG90:... de tu otro dispositivo" data-input="import-code-text">${esc(ui.importCodeText || '')}</textarea>
          <button type="button" class="btn btn-outline" data-action="import-transfer-code">Restaurar desde código</button>
        </div>

        <div class="install-box">
          <strong>📲 Instalar como App en iPhone e iPad:</strong>
          <ol class="goals-list">
            <li>Abre esta web en <strong>Safari</strong> (no dentro de otro navegador).</li>
            <li>Pulsa el botón <strong>Compartir</strong> (cuadrado con flecha hacia arriba).</li>
            <li>Elige <strong>“Añadir a pantalla de inicio”</strong> y pulsa <strong>Añadir</strong>.</li>
          </ol>
        </div>
      </div>
    </div>
  `;
}
