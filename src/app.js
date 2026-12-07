import { esc, ICONS } from './components/icons.js';
import { getDay, getAllVocabCards } from './data/curriculum.js';
import { reviewCard } from './services/srs.js';
import {
  loadState,
  saveState,
  markDayModule,
  recordDailyActivity,
  calculateStreak,
  extractYouTubeId,
  encodeTransferCode,
  parseImportPayload,
  getLocalDateKey,
} from './services/storage.js';
import {
  speakText,
  stopSpeech,
  playDialogueSequence,
  createAudioRecorder,
  recognizeEnglishOnce,
  evaluateSpokenMatch,
  checkNeuralTtsStatus,
  prefetchDayAudio,
  getVoiceEngineInfo,
  cacheAllStaticAudioOffline,
} from './services/speech.js';
import { renderTodayView } from './components/todayView.js';
import { renderGrammarView, renderGrammarCardsList } from './components/grammarView.js';
import { renderVocabView, renderGlossaryRows } from './components/vocabView.js';
import { renderVideosHubView } from './components/videosHubView.js';
import { renderProgramView } from './components/programView.js';

let appState = loadState();
let activeRecorder = null;
let toastTimer = null;

const ui = {
  tab: 'hoy', // 'hoy' | 'gramatica' | 'vocabulario' | 'videos' | 'programa'
  activeDay: appState.currentDay,
  todayPillar: 'grammar',
  answers: {},
  builds: {},
  buildChecks: {},
  grammarSub: 'index',
  grammarQuery: '',
  grammarMonth: 0,
  vocabSub: 'srs',
  vocabQuery: '',
  vocabMonth: 0,
  srsFlipped: false,
  videosSub: 'scenes',
  videosMonth: 0,
  videosSetting: '',
  videoHubDay: appState.currentDay,
  ytUrlInput: '',
  ytTitleInput: '',
  activeYouTubeId: appState.savedVideos[0]?.youtubeId || '',
  localVideoUrl: '',
  localVideoRate: 1.0,
  programSub: 'map',
  importCodeText: '',
  offlineDownloading: false,
  offlineAudioDone: false,
  offlineAudioDoneCount: 0,
  offlineAudioTotal: 0,
  video: {
    playing: false,
    shadowing: false,
    lineIndex: 0,
    pausingForShadow: false,
    subtitleMode: 'en',
    recording: false,
    recordedUrl: '',
    dictationBusy: false,
    dictationResult: null,
  },
};

function showToast(message) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  root.innerHTML = `<div class="toast">${esc(message)}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    root.innerHTML = '';
  }, 3000);
}

function applyTheme() {
  const theme = appState.settings.theme || 'auto';
  const root = document.documentElement;
  if (theme === 'auto') {
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme', theme);
  }
}

function updateState(nextState) {
  appState = saveState(nextState);
  applyTheme();
}

function stopActiveAudioPlayback() {
  stopSpeech();
  ui.video.playing = false;
  ui.video.shadowing = false;
  ui.video.pausingForShadow = false;
}

function renderApp() {
  const appEl = document.getElementById('app');
  if (!appEl) return;

  const streak = calculateStreak(appState.activityDates);
  const completedCount = appState.completedDays.length;
  const todayMin = Number(appState.activityDates[getLocalDateKey()] || 0);

  const navItems = [
    { id: 'hoy', label: 'Hoy', icon: ICONS.today },
    { id: 'gramatica', label: 'Gramática', icon: ICONS.grammar },
    { id: 'vocabulario', label: 'Vocabulario', icon: ICONS.vocab },
    { id: 'videos', label: 'Vídeos', icon: ICONS.videos },
    { id: 'programa', label: 'Programa', icon: ICONS.program },
  ];

  let mainHtml = '';
  if (ui.tab === 'hoy') mainHtml = renderTodayView(appState, ui);
  else if (ui.tab === 'gramatica') mainHtml = renderGrammarView(appState, ui);
  else if (ui.tab === 'vocabulario') mainHtml = renderVocabView(appState, ui);
  else if (ui.tab === 'videos') mainHtml = renderVideosHubView(appState, ui);
  else mainHtml = renderProgramView(appState, ui);

  appEl.innerHTML = `
    <aside class="ipad-sidebar" aria-label="Navegación principal iPad">
      <div class="brand-box">
        <div class="brand-logo">EN90</div>
        <div>
          <div class="brand-title">English 90</div>
          <div class="brand-sub">Programa 3 Meses</div>
        </div>
      </div>

      <div class="sidebar-stats">
        <div class="sstat">
          <span class="sstat-ico flame">${ICONS.flame}</span>
          <div>
            <strong>${streak} ${streak === 1 ? 'día' : 'días'}</strong>
            <span>Racha</span>
          </div>
        </div>
        <div class="sstat">
          <span class="sstat-val">${completedCount}/90</span>
          <div>
            <strong>${todayMin} min</strong>
            <span>Meta ${appState.settings.dailyGoalMin}m</span>
          </div>
        </div>
      </div>

      <nav class="sidebar-nav">
        ${navItems.map((n) => `
          <button type="button" class="snav-btn ${ui.tab === n.id ? 'active' : ''}" data-action="nav" data-tab="${n.id}">
            <span class="nav-ico">${n.icon}</span>
            <span>${n.label}</span>
          </button>
        `).join('')}
      </nav>

      <div class="sidebar-foot">
        <button type="button" class="btn btn-soft btn-full" data-action="open-settings">
          ${getVoiceEngineInfo(appState.settings.accent).available ? '🎙️ Voz HD' : '🔊 Voz'} ${appState.settings.accent === 'en-GB' ? 'UK' : 'US'} · Sync iPhone/iPad
        </button>
      </div>
    </aside>

    <div class="workspace-col">
      <header class="mobile-topbar">
        <div class="mt-brand">
          <span class="brand-dot">EN90</span>
          <strong>English 90</strong>
        </div>
        <div class="mt-badges">
          <span class="top-chip flame">${ICONS.flame} ${streak}</span>
          <button type="button" class="top-chip" data-action="open-settings">${getVoiceEngineInfo(appState.settings.accent).available ? '🎙️ HD' : '🔊'} ${appState.settings.accent === 'en-GB' ? 'UK' : 'US'} · ${appState.settings.rate}x</button>
        </div>
      </header>

      <main id="main-content" class="main-content">
        ${mainHtml}
      </main>
    </div>

    <nav class="iphone-tabbar" aria-label="Barra inferior">
      ${navItems.map((n) => `
        <button type="button" class="tab-btn ${ui.tab === n.id ? 'active' : ''}" data-action="nav" data-tab="${n.id}">
          <span class="nav-ico">${n.icon}</span>
          <span class="tab-lbl">${n.label}</span>
        </button>
      `).join('')}
    </nav>
  `;
}

function handleAction(el) {
  const action = el.dataset.action;
  if (!action) return;

  const { accent, rate } = appState.settings;

  switch (action) {
    case 'nav': {
      stopActiveAudioPlayback();
      ui.tab = el.dataset.tab;
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }

    case 'open-settings': {
      stopActiveAudioPlayback();
      ui.tab = 'programa';
      ui.programSub = 'settings';
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }

    case 'goto-day': {
      const targetDay = Math.min(90, Math.max(1, Number(el.dataset.day)));
      stopActiveAudioPlayback();
      ui.tab = 'hoy';
      ui.activeDay = targetDay;
      ui.video.lineIndex = 0;
      ui.video.dictationResult = null;
      prefetchDayAudio(getDay(targetDay), appState.settings.accent);
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }

    case 'open-day-pillar': {
      const targetDay = Math.min(90, Math.max(1, Number(el.dataset.day)));
      stopActiveAudioPlayback();
      ui.tab = 'hoy';
      ui.activeDay = targetDay;
      ui.todayPillar = el.dataset.pillar || 'grammar';
      prefetchDayAudio(getDay(targetDay), appState.settings.accent);
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }

    case 'set-pillar': {
      stopActiveAudioPlayback();
      ui.todayPillar = el.dataset.pillar;
      renderApp();
      break;
    }

    case 'speak': {
      const txt = el.dataset.text || '';
      stopActiveAudioPlayback();
      const ok = speakText(txt, {
        accent,
        rate,
        onError: () => showToast('Activa el volumen del dispositivo para oír el audio.'),
      });
      if (!ok) showToast('Voz no disponible en este navegador.');
      break;
    }

    case 'answer-choice': {
      const key = el.dataset.key;
      const idx = Number(el.dataset.idx);
      const correct = Number(el.dataset.correct);
      ui.answers[key] = idx;
      if (idx === correct) {
        updateState(recordDailyActivity(appState, 2));
      }
      renderApp();
      break;
    }

    case 'build-add': {
      const key = el.dataset.key;
      const bIdx = Number(el.dataset.bankIdx);
      const arr = ui.builds[key] ? [...ui.builds[key]] : [];
      if (!arr.includes(bIdx)) arr.push(bIdx);
      ui.builds[key] = arr;
      ui.buildChecks[key] = false;
      renderApp();
      break;
    }

    case 'build-remove': {
      const key = el.dataset.key;
      const bIdx = Number(el.dataset.bankIdx);
      ui.builds[key] = (ui.builds[key] || []).filter((i) => i !== bIdx);
      ui.buildChecks[key] = false;
      renderApp();
      break;
    }

    case 'build-check': {
      const key = el.dataset.key;
      ui.buildChecks[key] = true;
      updateState(recordDailyActivity(appState, 2));
      renderApp();
      break;
    }

    case 'build-reset': {
      const key = el.dataset.key;
      ui.builds[key] = [];
      ui.buildChecks[key] = false;
      renderApp();
      break;
    }

    case 'complete-pillar': {
      const dayNum = Number(el.dataset.day);
      const pillar = el.dataset.pillar;
      const nextPillar = el.dataset.next;
      const prevCompleted = appState.completedDays.includes(dayNum);
      updateState(markDayModule(appState, dayNum, pillar, true));

      if (!prevCompleted && appState.completedDays.includes(dayNum)) {
        showToast(`🎉 ¡Día ${dayNum} completado al 100%!`);
      } else {
        showToast('✓ Bloque guardado');
      }

      if (nextPillar) {
        stopActiveAudioPlayback();
        ui.todayPillar = nextPillar;
      }
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }

    case 'video-play': {
      const dayNum = Number(el.dataset.day);
      const shadow = el.dataset.shadow === '1';
      const dayObj = getDay(dayNum);
      if (!dayObj) return;

      if (ui.video.playing && ui.video.shadowing === shadow) {
        stopActiveAudioPlayback();
        renderApp();
        return;
      }

      ui.video.playing = true;
      ui.video.shadowing = shadow;
      ui.video.pausingForShadow = false;
      ui.video.lineIndex = 0;
      renderApp();

      playDialogueSequence(dayObj.video.lines, {
        startIndex: 0,
        accent,
        rate,
        shadowMode: shadow,
        onLineStart: (idx) => {
          ui.video.lineIndex = idx;
          ui.video.pausingForShadow = false;
          renderApp();
        },
        onPauseStart: () => {
          ui.video.pausingForShadow = true;
          renderApp();
        },
        onComplete: () => {
          ui.video.playing = false;
          ui.video.shadowing = false;
          ui.video.pausingForShadow = false;
          updateState(recordDailyActivity(appState, 4));
          renderApp();
        },
        onError: (msg) => {
          ui.video.playing = false;
          showToast(msg);
          renderApp();
        },
      });
      break;
    }

    case 'video-sub': {
      ui.video.subtitleMode = el.dataset.mode || 'en';
      renderApp();
      break;
    }

    case 'video-line': {
      const dayNum = Number(el.dataset.day);
      const idx = Number(el.dataset.idx);
      const dayObj = getDay(dayNum);
      if (!dayObj) return;
      stopActiveAudioPlayback();
      ui.video.lineIndex = idx;
      renderApp();
      speakText(dayObj.video.lines[idx].en, {
        accent,
        rate,
        role: idx % 2 === 0 ? 'a' : 'b',
        onError: () => showToast('Activa el volumen o toca el botón de nuevo para oír la frase.'),
      });
      break;
    }

    case 'toggle-record': {
      if (ui.video.recording && activeRecorder) {
        activeRecorder.stop().then(({ url }) => {
          activeRecorder = null;
          ui.video.recording = false;
          if (ui.video.recordedUrl) URL.revokeObjectURL(ui.video.recordedUrl);
          ui.video.recordedUrl = url || '';
          renderApp();
          if (url) showToast('Grabación lista. ¡Escúchate!');
        });
      } else {
        stopActiveAudioPlayback();
        createAudioRecorder()
          .then((rec) => {
            activeRecorder = rec;
            ui.video.recording = true;
            renderApp();
          })
          .catch((err) => {
            showToast(err.message || 'No se pudo activar el micrófono.');
          });
      }
      break;
    }

    case 'check-dictation': {
      const target = el.dataset.target || '';
      stopActiveAudioPlayback();
      ui.video.dictationBusy = true;
      ui.video.dictationResult = null;
      renderApp();
      recognizeEnglishOnce(accent)
        .then((spoken) => {
          const match = evaluateSpokenMatch(spoken, target);
          ui.video.dictationBusy = false;
          ui.video.dictationResult = { spoken, ...match };
          updateState(recordDailyActivity(appState, 2));
          renderApp();
        })
        .catch((err) => {
          ui.video.dictationBusy = false;
          renderApp();
          showToast(err.message || 'Dictado no disponible en este navegador.');
        });
      break;
    }

    case 'set-grammar-sub': {
      ui.grammarSub = el.dataset.sub;
      renderApp();
      break;
    }

    case 'set-grammar-month': {
      ui.grammarMonth = Number(el.dataset.month);
      renderApp();
      break;
    }

    case 'set-vocab-sub': {
      ui.vocabSub = el.dataset.sub;
      ui.srsFlipped = false;
      renderApp();
      break;
    }

    case 'set-vocab-month': {
      ui.vocabMonth = Number(el.dataset.month);
      renderApp();
      break;
    }

    case 'srs-flip': {
      ui.srsFlipped = true;
      renderApp();
      break;
    }

    case 'srs-rate': {
      const id = el.dataset.id;
      const rating = el.dataset.rating;
      const nextCard = reviewCard(appState.srs[id] || null, rating);
      const nextState = recordDailyActivity(
        {
          ...appState,
          srs: { ...appState.srs, [id]: nextCard },
        },
        1
      );
      updateState(nextState);
      ui.srsFlipped = false;
      renderApp();
      break;
    }

    case 'set-videos-sub': {
      stopActiveAudioPlayback();
      ui.videosSub = el.dataset.sub;
      renderApp();
      break;
    }

    case 'set-videos-month': {
      ui.videosMonth = Number(el.dataset.month);
      renderApp();
      break;
    }

    case 'set-videos-setting': {
      ui.videosSetting = el.dataset.setting;
      renderApp();
      break;
    }

    case 'pick-video-day': {
      stopActiveAudioPlayback();
      ui.videoHubDay = Number(el.dataset.day);
      ui.video.lineIndex = 0;
      ui.video.dictationResult = null;
      prefetchDayAudio(getDay(ui.videoHubDay), appState.settings.accent);
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }

    case 'add-yt-video': {
      const ytId = extractYouTubeId(ui.ytUrlInput);
      if (!ytId) {
        showToast('Pega un enlace válido de YouTube (youtube.com o youtu.be).');
        return;
      }
      const title = (ui.ytTitleInput || '').trim() || `Vídeo YouTube (${ytId})`;
      const exists = appState.savedVideos.some((v) => v.youtubeId === ytId);
      const savedVideos = exists
        ? appState.savedVideos
        : [{ youtubeId: ytId, title, addedAt: new Date().toISOString() }, ...appState.savedVideos];
      updateState({ ...appState, savedVideos });
      ui.activeYouTubeId = ytId;
      ui.ytUrlInput = '';
      ui.ytTitleInput = '';
      showToast('Vídeo guardado en tu biblioteca');
      renderApp();
      break;
    }

    case 'play-saved-yt': {
      ui.activeYouTubeId = el.dataset.id;
      renderApp();
      break;
    }

    case 'remove-saved-yt': {
      const id = el.dataset.id;
      const savedVideos = appState.savedVideos.filter((v) => v.youtubeId !== id);
      updateState({ ...appState, savedVideos });
      if (ui.activeYouTubeId === id) {
        ui.activeYouTubeId = savedVideos[0]?.youtubeId || '';
      }
      renderApp();
      break;
    }

    case 'set-local-video-rate': {
      const r = Number(el.dataset.rate);
      ui.localVideoRate = r;
      const vid = document.getElementById('local-video-el');
      if (vid) vid.playbackRate = r;
      renderApp();
      // Restaurar playbackRate tras re-render
      const vidAfter = document.getElementById('local-video-el');
      if (vidAfter) vidAfter.playbackRate = r;
      break;
    }

    case 'set-program-sub': {
      ui.programSub = el.dataset.sub;
      renderApp();
      break;
    }

    case 'set-accent': {
      updateState({
        ...appState,
        settings: { ...appState.settings, accent: el.dataset.accent, accentChosenByUser: true },
      });
      prefetchDayAudio(getDay(ui.activeDay), appState.settings.accent);
      renderApp();
      break;
    }

    case 'set-rate': {
      updateState({
        ...appState,
        settings: { ...appState.settings, rate: Number(el.dataset.rate) },
      });
      renderApp();
      break;
    }

    case 'set-theme': {
      updateState({
        ...appState,
        settings: { ...appState.settings, theme: el.dataset.theme },
      });
      renderApp();
      break;
    }

    case 'set-goal': {
      updateState({
        ...appState,
        settings: { ...appState.settings, dailyGoalMin: Number(el.dataset.goal) },
      });
      renderApp();
      break;
    }

    case 'download-offline-audio': {
      if (ui.offlineDownloading) return;
      ui.offlineDownloading = true;
      ui.offlineAudioDone = false;
      ui.offlineAudioDoneCount = 0;
      renderApp();
      cacheAllStaticAudioOffline((done, total) => {
        ui.offlineAudioDoneCount = done;
        ui.offlineAudioTotal = total;
        renderApp();
      })
        .then((total) => {
          ui.offlineDownloading = false;
          ui.offlineAudioDone = true;
          ui.offlineAudioDoneCount = total;
          ui.offlineAudioTotal = total;
          showToast(`✓ ${total} audios guardados para usar sin internet`);
          renderApp();
        })
        .catch(() => {
          ui.offlineDownloading = false;
          showToast('No se pudieron descargar todos los audios; comprueba tu conexión.');
          renderApp();
        });
      break;
    }

    case 'export-json': {
      const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `english90-copia-${getLocalDateKey()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Copia descargada. Guárdala en Archivos / iCloud.');
      break;
    }

    case 'copy-transfer-code': {
      const code = encodeTransferCode(appState);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(code)
          .then(() => showToast('Código copiado para pegar en tu iPhone o iPad'))
          .catch(() => showToast('Selecciona y copia el texto del recuadro manualmente.'));
      } else {
        showToast('Selecciona y copia el texto del recuadro manualmente.');
      }
      break;
    }

    case 'import-transfer-code': {
      try {
        const restored = parseImportPayload(ui.importCodeText);
        updateState(restored);
        ui.activeDay = restored.currentDay;
        ui.importCodeText = '';
        showToast('✓ Progreso restaurado correctamente');
        renderApp();
      } catch (err) {
        showToast(err.message || 'Código inválido.');
      }
      break;
    }

    default:
      break;
  }
}

document.addEventListener('click', (event) => {
  const actionEl = event.target.closest('[data-action]');
  if (actionEl) {
    handleAction(actionEl);
  }
});

document.addEventListener('input', (event) => {
  const target = event.target;
  const kind = target?.dataset?.input;
  if (!kind) return;

  if (kind === 'grammar-query') {
    ui.grammarQuery = target.value;
    const root = document.getElementById('grammar-cards-root');
    if (root) root.innerHTML = renderGrammarCardsList(appState, ui);
  } else if (kind === 'vocab-query') {
    ui.vocabQuery = target.value;
    const root = document.getElementById('vocab-glossary-root');
    if (root) root.innerHTML = renderGlossaryRows(getAllVocabCards(), appState, ui);
  } else if (kind === 'yt-url') {
    ui.ytUrlInput = target.value;
  } else if (kind === 'yt-title') {
    ui.ytTitleInput = target.value;
  } else if (kind === 'import-code-text') {
    ui.importCodeText = target.value;
  }
});

document.addEventListener('change', (event) => {
  const target = event.target;
  const kind = target?.dataset?.input;
  if (!kind || !target.files || !target.files[0]) return;

  const file = target.files[0];
  if (kind === 'local-video-file') {
    if (ui.localVideoUrl) URL.revokeObjectURL(ui.localVideoUrl);
    ui.localVideoUrl = URL.createObjectURL(file);
    showToast(`Vídeo cargado: ${file.name}`);
    renderApp();
  } else if (kind === 'import-json-file') {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const restored = parseImportPayload(String(reader.result || ''));
        updateState(restored);
        ui.activeDay = restored.currentDay;
        showToast('✓ Copia restaurada correctamente');
        renderApp();
      } catch (err) {
        showToast(err.message || 'El archivo no es una copia válida de English 90.');
      }
    };
    reader.readAsText(file);
  }
});

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

if (
  typeof navigator !== 'undefined' &&
  'serviceWorker' in navigator &&
  (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Registro silencioso en modo HTTP LAN sin TLS
    });
  });
}

applyTheme();
renderApp();

checkNeuralTtsStatus().then((st) => {
  if (st.available) {
    prefetchDayAudio(getDay(ui.activeDay), appState.settings.accent);
    renderApp();
  }
});
