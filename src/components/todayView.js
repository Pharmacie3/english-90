import { esc, ICONS } from './icons.js';
import { getDay, buildWordBank, checkSentenceBuild } from '../data/curriculum.js';
import { renderVideoStage } from './videoPlayer.js';

function getTodayVocabQuiz(dayObj) {
  // Genera una pregunta determinista usando las 5 tarjetas del día
  const targetIdx = (dayObj.day * 2) % dayObj.vocab.length;
  const target = dayObj.vocab[targetIdx];
  const distractors = dayObj.vocab.filter((_, i) => i !== targetIdx).slice(0, 2);
  const options = [target, ...distractors].sort((a, b) => a.es.localeCompare(b.es));
  const answer = options.findIndex((o) => o.id === target.id);
  return { target, options, answer };
}

export function renderTodayView(appState, ui) {
  const dayNum = ui.activeDay || appState.currentDay;
  const dayObj = getDay(dayNum) || getDay(1);
  const pillar = ui.todayPillar || 'grammar';
  const mods = appState.dayModules[dayObj.day] || { grammar: false, vocab: false, video: false };
  const doneCount = [mods.grammar, mods.vocab, mods.video].filter(Boolean).length;
  const isDayDone = appState.completedDays.includes(dayObj.day);

  return `
    <section class="view-section">
      <div class="hero-day-card">
        <div class="hero-top">
          <div>
            <div class="pill-row">
              <span class="pill pill-blue">Mes ${dayObj.month} · Sem ${dayObj.week}</span>
              <span class="pill pill-level">${esc(dayObj.level)}</span>
              ${isDayDone ? `<span class="pill pill-green">✓ Día completado</span>` : ''}
            </div>
            <h1 class="day-title">Día ${dayObj.day} <span class="day-of">/ 90</span></h1>
            <h2 class="day-subtitle">${esc(dayObj.title)}</h2>
            <p class="day-focus">${esc(dayObj.focus)}</p>
          </div>

          <div class="day-nav-arrows">
            <button type="button" class="icon-btn" data-action="goto-day" data-day="${Math.max(1, dayObj.day - 1)}" ${dayObj.day <= 1 ? 'disabled' : ''} aria-label="Día anterior">
              ${ICONS.chevronLeft}
            </button>
            <button type="button" class="icon-btn" data-action="goto-day" data-day="${Math.min(90, dayObj.day + 1)}" ${dayObj.day >= 90 ? 'disabled' : ''} aria-label="Día siguiente">
              ${ICONS.chevronRight}
            </button>
          </div>
        </div>

        <div class="day-pillars-status">
          <button type="button" class="pstat ${mods.grammar ? 'done' : ''} ${pillar === 'grammar' ? 'active' : ''}" data-action="set-pillar" data-pillar="grammar">
            <span>📘 Gramática</span>
            <span>${mods.grammar ? '✓' : '1'}</span>
          </button>
          <button type="button" class="pstat ${mods.vocab ? 'done' : ''} ${pillar === 'vocab' ? 'active' : ''}" data-action="set-pillar" data-pillar="vocab">
            <span>🗂️ Vocabulario</span>
            <span>${mods.vocab ? '✓' : '2'}</span>
          </button>
          <button type="button" class="pstat ${mods.video ? 'done' : ''} ${pillar === 'video' ? 'active' : ''}" data-action="set-pillar" data-pillar="video">
            <span>🎬 Escucha Vídeo</span>
            <span>${mods.video ? '✓' : '3'}</span>
          </button>
        </div>

        <div class="thin-progress">
          <div class="thin-progress-fill" style="width: ${Math.round((doneCount / 3) * 100)}%"></div>
        </div>
      </div>

      <div class="segmented-bar" role="tablist" aria-label="Bloques del día">
        <button type="button" class="${pillar === 'grammar' ? 'active' : ''}" data-action="set-pillar" data-pillar="grammar">
          📘 1. Gramática
        </button>
        <button type="button" class="${pillar === 'vocab' ? 'active' : ''}" data-action="set-pillar" data-pillar="vocab">
          🗂️ 2. Vocabulario
        </button>
        <button type="button" class="${pillar === 'video' ? 'active' : ''}" data-action="set-pillar" data-pillar="video">
          🎬 3. Escucha (Vídeos)
        </button>
      </div>

      ${pillar === 'grammar' ? renderGrammarPillar(dayObj, appState, ui, mods) : ''}
      ${pillar === 'vocab' ? renderVocabPillar(dayObj, appState, ui, mods) : ''}
      ${pillar === 'video' ? renderVideoPillar(dayObj, appState, ui, mods) : ''}

      <div class="card challenge-card">
        <div class="card-kicker">🎯 Reto real fuera de pantalla · Día ${dayObj.day}</div>
        <p class="challenge-text">${esc(dayObj.challenge)}</p>
        ${isDayDone && dayObj.day < 90 ? `
          <div class="day-complete-banner">
            <span>🎉 ¡Los 3 bloques del Día ${dayObj.day} están completados!</span>
            <button type="button" class="btn btn-primary" data-action="goto-day" data-day="${dayObj.day + 1}">
              Ir al Día ${dayObj.day + 1} →
            </button>
          </div>
        ` : ''}
      </div>
    </section>
  `;
}

function renderGrammarPillar(dayObj, appState, ui, mods) {
  const { grammar } = dayObj;
  const ex0 = grammar.exercises[0];
  const ex1 = grammar.exercises[1];

  const choiceKey = `d${dayObj.day}_g0`;
  const choicePicked = ui.answers[choiceKey];
  const choiceCorrect = choicePicked === ex0.answer;

  const buildKey = `d${dayObj.day}_g1`;
  const bank = buildWordBank(ex1.targetEn, ex1.distractors, dayObj.day);
  const selectedIdx = ui.builds[buildKey] || [];
  const selectedWords = selectedIdx.map((i) => bank[i]);
  const buildChecked = ui.buildChecks[buildKey];
  const buildIsCorrect = buildChecked ? checkSentenceBuild(selectedWords, ex1.targetEn) : false;

  return `
    <div class="pillar-grid">
      <div class="card">
        <div class="card-kicker">📘 Bloque 1 · Gramática práctica</div>
        <h3 class="card-title">${esc(grammar.topic)}</h3>
        <p class="rule-body">${esc(grammar.rule)}</p>
        <div class="pattern-box">
          <span class="pattern-label">Estructura clave:</span>
          <code>${esc(grammar.pattern)}</code>
        </div>

        <h4 class="subhead">⚠️ Errores típicos español → inglés</h4>
        <div class="contrast-list">
          ${grammar.contrast.map((c) => `
            <div class="contrast-item">
              <div class="contrast-bad">❌ ${esc(c.bad)}</div>
              <div class="contrast-good">
                <span>✅ ${esc(c.good)}</span>
                <button type="button" class="mini-speak" data-action="speak" data-text="${esc(c.good)}" aria-label="Escuchar ejemplo correcto">${ICONS.speaker}</button>
              </div>
              <div class="contrast-note">${esc(c.note)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-kicker">✍️ Práctica de Gramática</div>

        <div class="exercise-block">
          <div class="ex-title">1. Detecta la forma correcta</div>
          <p class="ex-q">${esc(ex0.question)}</p>
          <div class="options-stack">
            ${ex0.options.map((opt, idx) => {
              let cls = 'opt-btn';
              if (choicePicked !== undefined) {
                if (idx === ex0.answer) cls += ' correct';
                else if (idx === choicePicked) cls += ' wrong';
              }
              return `
                <button type="button" class="${cls}" data-action="answer-choice" data-key="${choiceKey}" data-idx="${idx}" data-correct="${ex0.answer}">
                  <span>${esc(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${choicePicked !== undefined ? `
            <div class="ex-feedback ${choiceCorrect ? 'ok' : 'warn'}">
              ${choiceCorrect ? '✓ ¡Exacto! ' : '💡 Fíjate: '}${esc(ex0.explain)}
            </div>
          ` : ''}
        </div>

        <div class="exercise-block">
          <div class="ex-title">2. Construye la frase en inglés</div>
          <p class="ex-q">${esc(ex1.promptEs)}</p>

          <div class="build-tray ${buildChecked ? (buildIsCorrect ? 'ok' : 'warn') : ''}">
            ${selectedWords.length
              ? selectedIdx.map((bankIdx) => `
                  <button type="button" class="word-chip picked" data-action="build-remove" data-key="${buildKey}" data-bank-idx="${bankIdx}">
                    ${esc(bank[bankIdx])}
                  </button>
                `).join('')
              : `<span class="tray-placeholder">Toca las palabras abajo en orden...</span>`
            }
          </div>

          <div class="word-bank">
            ${bank.map((w, i) => {
              const used = selectedIdx.includes(i);
              return `
                <button type="button" class="word-chip ${used ? 'used' : ''}" data-action="build-add" data-key="${buildKey}" data-bank-idx="${i}" ${used ? 'disabled' : ''}>
                  ${esc(w)}
                </button>
              `;
            }).join('')}
          </div>

          <div class="build-actions">
            <button type="button" class="btn btn-primary" data-action="build-check" data-key="${buildKey}" ${selectedIdx.length ? '' : 'disabled'}>
              Comprobar frase
            </button>
            <button type="button" class="btn btn-soft" data-action="build-reset" data-key="${buildKey}">
              Reiniciar
            </button>
            ${buildChecked && buildIsCorrect ? `
              <button type="button" class="btn btn-outline" data-action="speak" data-text="${esc(ex1.targetEn)}">
                ${ICONS.speaker} Escuchar
              </button>
            ` : ''}
          </div>

          ${buildChecked ? `
            <div class="ex-feedback ${buildIsCorrect ? 'ok' : 'warn'}">
              ${buildIsCorrect
                ? `✓ ¡Perfecto! “${esc(ex1.targetEn)}” — ${esc(ex1.explain)}`
                : `💡 Aún no coincide. Pista: ${esc(ex1.explain)} (Objetivo: “${esc(ex1.targetEn)}”)`
              }
            </div>
          ` : ''}
        </div>

        <div class="pillar-footer">
          <button type="button" class="btn ${mods.grammar ? 'btn-success' : 'btn-primary'} btn-full" data-action="complete-pillar" data-day="${dayObj.day}" data-pillar="grammar" data-next="vocab">
            ${mods.grammar ? '✓ Gramática completada · Ir a Vocabulario →' : 'Marcar Gramática lista e ir a Vocabulario →'}
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderVocabPillar(dayObj, appState, ui, mods) {
  const quiz = getTodayVocabQuiz(dayObj);
  const vKey = `d${dayObj.day}_vq`;
  const picked = ui.answers[vKey];

  return `
    <div class="pillar-grid">
      <div class="card">
        <div class="card-kicker">🗂️ Bloque 2 · Vocabulario y Chunks de hoy</div>
        <h3 class="card-title">5 expresiones de alto impacto</h3>
        <p class="muted">Escucha cada expresión y su frase real. Todas entran en tu repaso inteligente (SRS).</p>

        <div class="vocab-cards-list">
          ${dayObj.vocab.map((v) => {
            const srs = appState.srs[v.id];
            const statusLabel = !srs
              ? 'Nueva'
              : srs.intervalDays >= 7 && srs.reps >= 3
                ? 'Dominada'
                : `En repaso (${srs.intervalDays}d)`;
            return `
              <div class="vocab-item-card">
                <div class="vocab-item-top">
                  <div>
                    <div class="vocab-en">${esc(v.en)}</div>
                    <div class="vocab-phon">/${esc(v.phon)}/</div>
                  </div>
                  <div class="vocab-item-right">
                    <span class="srs-tag ${srs ? 'active' : ''}">${esc(statusLabel)}</span>
                    <button type="button" class="speak-pill" data-action="speak" data-text="${esc(v.en)}" aria-label="Escuchar expresión">
                      ${ICONS.speaker}
                    </button>
                  </div>
                </div>
                <div class="vocab-es">${esc(v.es)}</div>
                <div class="vocab-example">
                  <div>
                    <div class="ex-en">“${esc(v.exEn)}”</div>
                    <div class="ex-es">${esc(v.exEs)}</div>
                  </div>
                  <button type="button" class="mini-speak" data-action="speak" data-text="${esc(v.exEn)}" aria-label="Escuchar frase de ejemplo">${ICONS.speaker}</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-kicker">🎧 Test rápido de vocabulario</div>
        <h3 class="card-title">Escucha y reconoce el significado</h3>
        <p class="muted">Pulsa el botón para oír la expresión inglesa sin traducir palabra a palabra:</p>

        <div class="listen-prompt-box">
          <button type="button" class="btn btn-primary" data-action="speak" data-text="${esc(quiz.target.en)}">
            <span class="btn-ico">${ICONS.speaker}</span>
            <span>Escuchar expresión</span>
          </button>
          <span class="listen-text-reveal">${picked !== undefined ? esc(quiz.target.en) : 'Pulsa para oír y elige abajo'}</span>
        </div>

        <div class="options-stack">
          ${quiz.options.map((opt, idx) => {
            let cls = 'opt-btn';
            if (picked !== undefined) {
              if (idx === quiz.answer) cls += ' correct';
              else if (idx === picked) cls += ' wrong';
            }
            return `
              <button type="button" class="${cls}" data-action="answer-choice" data-key="${vKey}" data-idx="${idx}" data-correct="${quiz.answer}">
                <span>${esc(opt.es)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${picked !== undefined ? `
          <div class="ex-feedback ${picked === quiz.answer ? 'ok' : 'warn'}">
            ${picked === quiz.answer ? '✓ ¡Bien oído! ' : '💡 Significa: '}
            <strong>${esc(quiz.target.en)}</strong> = ${esc(quiz.target.es)}
          </div>
        ` : ''}

        <div class="srs-shortcut-box">
          <div>
            <strong>¿Quieres fijar estas palabras a largo plazo?</strong>
            <p class="muted">Practica tarjetas volteables en el mazo inteligente de Vocabulario.</p>
          </div>
          <button type="button" class="btn btn-soft" data-action="nav" data-tab="vocabulario">
            Abrir Repaso SRS
          </button>
        </div>

        <div class="pillar-footer">
          <button type="button" class="btn ${mods.vocab ? 'btn-success' : 'btn-primary'} btn-full" data-action="complete-pillar" data-day="${dayObj.day}" data-pillar="vocab" data-next="video">
            ${mods.vocab ? '✓ Vocabulario completado · Ir a Vídeos →' : 'Marcar Vocabulario listo e ir a Escucha (Vídeos) →'}
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderVideoPillar(dayObj, appState, ui, mods) {
  const { video } = dayObj;
  const qKey = `d${dayObj.day}_vid`;
  const picked = ui.answers[qKey];

  return `
    <div class="pillar-stack">
      <div class="card method-strip">
        <div class="card-kicker">🎬 Bloque 3 · Escucha mediante Vídeos (Método 3 Pasadas)</div>
        <h3 class="card-title">${esc(video.title)}</h3>
        <p class="muted">${esc(video.context)}</p>
        <div class="three-pass-pills">
          <span>1️⃣ Sin subtítulos (oído)</span>
          <span>2️⃣ Subs EN (sonido-texto)</span>
          <span>3️⃣ EN+ES + Shadowing</span>
        </div>
      </div>

      ${renderVideoStage(dayObj, appState, ui.video)}

      <div class="card">
        <div class="card-kicker">🧠 Comprensión del vídeo</div>
        <p class="ex-q">${esc(video.quiz.questionEs)}</p>
        <div class="options-stack">
          ${video.quiz.options.map((opt, idx) => {
            let cls = 'opt-btn';
            if (picked !== undefined) {
              if (idx === video.quiz.answer) cls += ' correct';
              else if (idx === picked) cls += ' wrong';
            }
            return `
              <button type="button" class="${cls}" data-action="answer-choice" data-key="${qKey}" data-idx="${idx}" data-correct="${video.quiz.answer}">
                <span>${esc(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${picked !== undefined ? `
          <div class="ex-feedback ${picked === video.quiz.answer ? 'ok' : 'warn'}">
            ${picked === video.quiz.answer ? '✓ ¡Oído afinado! ' : '💡 Pista: '}${esc(video.quiz.explain)}
          </div>
        ` : ''}

        <div class="pillar-footer">
          <button type="button" class="btn ${mods.video ? 'btn-success' : 'btn-primary'} btn-full" data-action="complete-pillar" data-day="${dayObj.day}" data-pillar="video" data-next="">
            ${mods.video ? '✓ Escucha con Vídeos completada' : 'Completar Escucha con Vídeos ✓'}
          </button>
        </div>
      </div>
    </div>
  `;
}
