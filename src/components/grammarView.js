import { esc, ICONS } from './icons.js';
import { DAYS, PHASES } from '../data/curriculum.js';
import { IRREGULAR_VERBS, FALSE_FRIENDS } from '../data/methodology.js';

export function renderGrammarCardsList(appState, ui) {
  const query = (ui.grammarQuery || '').trim().toLowerCase();
  const monthFilter = ui.grammarMonth || 0;

  const filtered = DAYS.filter((d) => {
    if (monthFilter && d.month !== monthFilter) return false;
    if (!query) return true;
    const text = `${d.day} ${d.title} ${d.grammar.topic} ${d.grammar.rule} ${d.grammar.pattern}`.toLowerCase();
    return text.includes(query);
  });

  if (!filtered.length) {
    return `<div class="empty-soft">No hay reglas que coincidan con “${esc(ui.grammarQuery)}”.</div>`;
  }

  return `
    <div class="cards-grid">
      ${filtered.map((d) => {
        const done = Boolean(appState.dayModules[d.day]?.grammar);
        return `
          <article class="card grammar-list-card">
            <div class="gl-top">
              <span class="pill pill-blue">Día ${d.day} · ${esc(d.level)}</span>
              ${done ? `<span class="pill pill-green">✓ Hecho</span>` : ''}
            </div>
            <h3>${esc(d.grammar.topic)}</h3>
            <p class="muted">${esc(d.grammar.rule)}</p>
            <div class="pattern-mini"><code>${esc(d.grammar.pattern)}</code></div>
            <div class="gl-foot">
              <button type="button" class="btn btn-soft" data-action="open-day-pillar" data-day="${d.day}" data-pillar="grammar">
                Practicar Día ${d.day} →
              </button>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

export function renderGrammarView(appState, ui) {
  const sub = ui.grammarSub || 'index'; // 'index' | 'verbs' | 'falsefriends'
  const monthFilter = ui.grammarMonth || 0;

  return `
    <section class="view-section">
      <div class="section-header">
        <div>
          <h1>📘 Gramática de los 3 Meses</h1>
          <p class="muted">90 reglas prácticas con contrastes español ↔ inglés, verbos irregulares y falsos amigos.</p>
        </div>
      </div>

      <div class="segmented-bar">
        <button type="button" class="${sub === 'index' ? 'active' : ''}" data-action="set-grammar-sub" data-sub="index">Temario 90 días</button>
        <button type="button" class="${sub === 'verbs' ? 'active' : ''}" data-action="set-grammar-sub" data-sub="verbs">Verbos Irregulares</button>
        <button type="button" class="${sub === 'falsefriends' ? 'active' : ''}" data-action="set-grammar-sub" data-sub="falsefriends">Falsos Amigos</button>
      </div>

      ${sub === 'index' ? `
        <div class="card filter-card">
          <div class="search-row">
            <input type="search" class="input" placeholder="Buscar regla (ej. past, if, could, for, ago, farmacia...)" value="${esc(ui.grammarQuery || '')}" data-input="grammar-query" />
          </div>
          <div class="chip-filters">
            <button type="button" class="filter-chip ${monthFilter === 0 ? 'active' : ''}" data-action="set-grammar-month" data-month="0">Todos (90)</button>
            ${PHASES.map((p) => `
              <button type="button" class="filter-chip ${monthFilter === p.month ? 'active' : ''}" data-action="set-grammar-month" data-month="${p.month}">
                Mes ${p.month} (${p.levelRange})
              </button>
            `).join('')}
          </div>
        </div>

        <div id="grammar-cards-root">
          ${renderGrammarCardsList(appState, ui)}
        </div>
      ` : ''}

      ${sub === 'verbs' ? `
        <div class="card">
          <div class="card-kicker">Top 24 Verbos Irregulares (pulsa 🔊 para oír las 3 formas)</div>
          <div class="verbs-table">
            ${IRREGULAR_VERBS.map((v) => {
              const phrase = `${v.base}, ${v.past.replace(/\([^)]*\)/g, '')}, ${v.part.replace(/\([^)]*\)/g, '')}`;
              return `
                <div class="verb-row">
                  <div class="verb-forms">
                    <strong>${esc(v.base)}</strong>
                    <span>→ ${esc(v.past)}</span>
                    <span>→ ${esc(v.part)}</span>
                  </div>
                  <div class="verb-right">
                    <span class="muted">${esc(v.es)}</span>
                    <button type="button" class="mini-speak" data-action="speak" data-text="${esc(phrase)}" aria-label="Escuchar ${esc(v.base)}">${ICONS.speaker}</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}

      ${sub === 'falsefriends' ? `
        <div class="cards-grid">
          ${FALSE_FRIENDS.map((f) => `
            <div class="card ff-card">
              <div class="ff-head">
                <strong>${esc(f.en)}</strong>
                <button type="button" class="mini-speak" data-action="speak" data-text="${esc(f.en)}" aria-label="Escuchar ${esc(f.en)}">${ICONS.speaker}</button>
              </div>
              <div class="contrast-bad">❌ No significa “${esc(f.looksLike)}”</div>
              <div class="contrast-good">✅ Significa: <strong>${esc(f.realEs)}</strong></div>
              <div class="muted ff-tip">💡 ${esc(f.realEn)}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </section>
  `;
}
