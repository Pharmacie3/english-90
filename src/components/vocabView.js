import { esc, ICONS } from './icons.js';
import { getAllVocabCards, PHASES } from '../data/curriculum.js';
import { getUnlockedDayLimit } from '../services/storage.js';
import { getDeckStats, getStudyQueue, previewIntervals } from '../services/srs.js';

export function renderVocabView(appState, ui) {
  const allCards = getAllVocabCards();
  const unlockedDay = getUnlockedDayLimit(appState);
  const now = Date.now();
  const stats = getDeckStats(allCards, appState.srs, unlockedDay, now);
  const sub = ui.vocabSub || 'srs'; // 'srs' | 'glossary'

  return `
    <section class="view-section">
      <div class="section-header">
        <div>
          <h1>🗂️ Vocabulario y Repaso Inteligente</h1>
          <p class="muted">450 expresiones esenciales con repetición espaciada (SM-2) y audio nativo.</p>
        </div>
      </div>

      <div class="stats-strip">
        <div class="stat-box">
          <span class="stat-val">${stats.dueCount}</span>
          <span class="stat-lbl">Pendientes hoy</span>
        </div>
        <div class="stat-box">
          <span class="stat-val">${stats.newAvailable}</span>
          <span class="stat-lbl">Nuevas listas</span>
        </div>
        <div class="stat-box">
          <span class="stat-val">${stats.seen} / ${stats.totalCurriculum}</span>
          <span class="stat-lbl">Vistas</span>
        </div>
        <div class="stat-box">
          <span class="stat-val">${stats.mastered}</span>
          <span class="stat-lbl">Dominadas</span>
        </div>
      </div>

      <div class="segmented-bar">
        <button type="button" class="${sub === 'srs' ? 'active' : ''}" data-action="set-vocab-sub" data-sub="srs">Repaso Flashcards (SRS)</button>
        <button type="button" class="${sub === 'glossary' ? 'active' : ''}" data-action="set-vocab-sub" data-sub="glossary">Glosario 450 palabras</button>
      </div>

      ${sub === 'srs' ? renderSrsDeck(allCards, appState, ui, unlockedDay, now) : renderGlossary(allCards, appState, ui)}
    </section>
  `;
}

function renderSrsDeck(allCards, appState, ui, unlockedDay, now) {
  const queue = getStudyQueue(allCards, appState.srs, unlockedDay, now, 15);
  if (!queue.length) {
    return `
      <div class="card empty-srs-card">
        <div class="empty-emoji">🎉</div>
        <h3>¡Mazo al día hasta el Día ${unlockedDay}!</h3>
        <p class="muted">No tienes tarjetas vencidas ni nuevas pendientes ahora mismo. Avanza a otro día en Hoy o explora el glosario.</p>
        <div class="build-actions center">
          <button type="button" class="btn btn-primary" data-action="nav" data-tab="hoy">Ir a la sesión de Hoy</button>
          <button type="button" class="btn btn-soft" data-action="set-vocab-sub" data-sub="glossary">Explorar Glosario</button>
        </div>
      </div>
    `;
  }

  const card = queue[0];
  const cardState = appState.srs[card.id] || null;
  const flipped = Boolean(ui.srsFlipped);
  const intervals = previewIntervals(cardState, now);

  return `
    <div class="srs-stage">
      <div class="srs-meta-row">
        <span class="pill ${card.isNew ? 'pill-blue' : 'pill-warn'}">${card.isNew ? '✨ Nueva' : '🔁 Repaso'} · Día ${card.day}</span>
        <span class="muted">Quedan ${queue.length} en esta ronda</span>
      </div>

      <div class="flashcard ${flipped ? 'flipped' : ''}">
        <div class="flashcard-front">
          <button type="button" class="speak-circle-lg" data-action="speak" data-text="${esc(card.en)}" aria-label="Escuchar tarjeta">
            ${ICONS.speaker}
          </button>
          <div class="fc-en">${esc(card.en)}</div>
          <div class="fc-phon">/${esc(card.phon)}/</div>
          ${!flipped ? `
            <button type="button" class="btn btn-primary fc-flip-btn" data-action="srs-flip">
              Ver traducción y ejemplo
            </button>
          ` : ''}
        </div>

        ${flipped ? `
          <div class="flashcard-back">
            <div class="fc-es">${esc(card.es)}</div>
            <div class="fc-ex">
              <div>
                <div class="ex-en">“${esc(card.exEn)}”</div>
                <div class="ex-es">${esc(card.exEs)}</div>
              </div>
              <button type="button" class="mini-speak" data-action="speak" data-text="${esc(card.exEn)}" aria-label="Escuchar ejemplo">${ICONS.speaker}</button>
            </div>

            <div class="srs-rate-grid">
              <button type="button" class="rate-btn r-again" data-action="srs-rate" data-id="${card.id}" data-rating="again">
                <strong>Otra vez</strong><span>${esc(intervals.again)}</span>
              </button>
              <button type="button" class="rate-btn r-hard" data-action="srs-rate" data-id="${card.id}" data-rating="hard">
                <strong>Difícil</strong><span>${esc(intervals.hard)}</span>
              </button>
              <button type="button" class="rate-btn r-good" data-action="srs-rate" data-id="${card.id}" data-rating="good">
                <strong>Bien</strong><span>${esc(intervals.good)}</span>
              </button>
              <button type="button" class="rate-btn r-easy" data-action="srs-rate" data-id="${card.id}" data-rating="easy">
                <strong>Fácil</strong><span>${esc(intervals.easy)}</span>
              </button>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

export function renderGlossaryRows(allCards, appState, ui) {
  const query = (ui.vocabQuery || '').trim().toLowerCase();
  const monthFilter = ui.vocabMonth || 0;

  const list = allCards.filter((c) => {
    if (monthFilter && c.month !== monthFilter) return false;
    if (!query) return true;
    return `${c.en} ${c.es} ${c.exEn} dia ${c.day}`.toLowerCase().includes(query);
  });

  if (!list.length) {
    return `<div class="empty-soft">No hay palabras que coincidan con “${esc(ui.vocabQuery)}”.</div>`;
  }

  return `
    <div class="glossary-list">
      ${list.slice(0, 120).map((c) => {
        const srs = appState.srs[c.id];
        return `
          <div class="glossary-row">
            <div class="gl-main">
              <div class="gl-en-line">
                <strong>${esc(c.en)}</strong>
                <span class="muted">· Día ${c.day}</span>
                ${srs ? `<span class="srs-dot">✓</span>` : ''}
              </div>
              <div class="gl-es-line">${esc(c.es)}</div>
              <div class="muted gl-ex">“${esc(c.exEn)}”</div>
            </div>
            <button type="button" class="speak-pill" data-action="speak" data-text="${esc(c.en)}" aria-label="Escuchar ${esc(c.en)}">
              ${ICONS.speaker}
            </button>
          </div>
        `;
      }).join('')}
      ${list.length > 120 ? `<div class="muted center-note">Mostrando 120 de ${list.length} resultados. Usa el buscador o filtra por Mes.</div>` : ''}
    </div>
  `;
}

function renderGlossary(allCards, appState, ui) {
  const monthFilter = ui.vocabMonth || 0;

  return `
    <div class="card filter-card">
      <div class="search-row">
        <input type="search" class="input" placeholder="Buscar expresión en inglés o español..." value="${esc(ui.vocabQuery || '')}" data-input="vocab-query" />
      </div>
      <div class="chip-filters">
        <button type="button" class="filter-chip ${monthFilter === 0 ? 'active' : ''}" data-action="set-vocab-month" data-month="0">Todas (450)</button>
        ${PHASES.map((p) => `
          <button type="button" class="filter-chip ${monthFilter === p.month ? 'active' : ''}" data-action="set-vocab-month" data-month="${p.month}">
            Mes ${p.month} (150)
          </button>
        `).join('')}
      </div>
    </div>

    <div id="vocab-glossary-root">
      ${renderGlossaryRows(allCards, appState, ui)}
    </div>
  `;
}
