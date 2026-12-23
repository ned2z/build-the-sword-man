// Build The Sword Man — Main App Controller
import {
  MUSCLES, MUSCLE_ORDER, ZONE_LABELS, HOME_GEAR_OPTIONS, EXERCISES, EXERCISE_MAP,
  WEEKLY_SPLIT, FOOD_PRESETS, SUPPLEMENTS, MACKENYU_RESEARCH,
  RECOVERY_PROTOCOLS, NUTRIENT_TIMING
} from './data.js';
import {
  Store, generateDailyWorkout, calculateNutrition, calculateBodyFatNavy,
  calculateAdonisRatio, calculateReadiness, getSwordsmanRank, todayKey
} from './engine.js';
import { PixelDojoViewer } from './pixelDojo.js';

if (location.protocol === 'file:') {
  document.getElementById('fileWarn').hidden = false;
}

const store = new Store();
let activeTab = 'today';
let studioMode = 'anatomy'; // 'anatomy' | 'library'
let libZone = 'all';
let selectedMuscleId = 'chest_upper';
let selectedExId = 'incline_db_press_30';
let currentPlan = null;
let viewer = null;
let desktopFrameMode = false;

// Live Session state
let liveOpen = false;
let liveExIndex = 0;
let liveSetsData = []; // per exercise index: [{ kg, reps, done }]
let timerInterval = null;
let timerSeconds = 0;
let toastTimeout = null;

// Breathing state
let breathTimer = null;
let breathRunning = false;

// ---------- Helpers ----------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

function showToast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { el.hidden = true; }, 2200);
}

function playBeep(freq = 880, dur = 0.12) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    // Classic 8-bit Kunio-kun Famicom square chiptune!
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.12, ctx.currentTime + dur * 0.6);
    gain.gain.setValueAtTime(0.055, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch { /* ignore */ }
}

function physiqueLabelText(v) {
  if (v < 0.3) return 'Lean Beginner';
  if (v < 0.65) return 'Athletic Fit';
  if (v < 0.88) return 'Mackenyu S1–S2';
  return 'King of Hell (Max)';
}

function isDesktopSplitActive() {
  return window.innerWidth >= 960 && !desktopFrameMode;
}

function mount3DToActiveSlot() {
  if (!viewer) return;
  if (liveOpen) {
    viewer.mountTo($('#liveCanvasSlot'));
  } else if (isDesktopSplitActive()) {
    viewer.mountTo($('#desktopCanvasSlot'));
  } else if (activeTab === 'studio') {
    viewer.mountTo($('#mobileCanvasSlot'));
  }
}

function syncTempoUI(phase, label) {
  const text = label || 'พร้อมฝึก';
  const code = viewer?.currentExercise?.tempo?.label || '—';
  const show = Boolean(viewer?.currentExercise);

  $('#stageTempoStrip').hidden = !show;
  $('#stageTempoText').textContent = text;
  $('#stageTempoCode').textContent = code;

  $('#mobileTempoStrip').hidden = !show;
  $('#mobileTempoText').textContent = text;
  $('#mobileTempoCode').textContent = code;

  $('#liveTempoText').textContent = text;
  $('#liveTempoCode').textContent = code;
}

function updateStageHeader() {
  const ex = viewer?.currentExercise;
  if (ex) {
    $('#stageTitle').textContent = `${ex.nameTh} (${ex.nameEn})`;
    $('#stagePrimaryBadge').hidden = false;
    $('#stagePrimaryBadge').textContent = `หลัก: ${ex.primary.map(id => MUSCLES[id]?.nameTh || id).join(', ')}`;
    if (ex.secondary?.length) {
      $('#stageSecondaryBadge').hidden = false;
      $('#stageSecondaryBadge').textContent = `รอง: ${ex.secondary.map(id => MUSCLES[id]?.nameTh || id).join(', ')}`;
    } else {
      $('#stageSecondaryBadge').hidden = true;
    }
  } else {
    const m = MUSCLES[selectedMuscleId];
    $('#stageTitle').textContent = m ? `กายวิภาค Pixel • ${m.nameTh}` : 'กายวิภาค Pixel • Chibi Zoro S2';
    $('#stagePrimaryBadge').hidden = true;
    $('#stageSecondaryBadge').hidden = true;
  }
  syncTempoUI('', ex ? 'กำลังสาธิตท่าฝึก' : 'แตะที่กล้ามเนื้อเพื่อสำรวจ');
}

function syncSceneLabels() {
  const mode = store.state.preferences.locationMode === 'gym' ? 'gym' : 'home';
  const toggleBtn = $('#topModeToggle');
  if (toggleBtn) {
    toggleBtn.textContent = mode === 'gym' ? '🏋️ ยิม' : '🏠 บ้าน';
    toggleBtn.classList.toggle('gym', mode === 'gym');
  }
  const kicker = $('#stageKicker');
  if (kicker) {
    kicker.textContent = mode === 'gym'
      ? 'IRON GYM • 16-BIT HD PIXEL'
      : 'HOME DOJO • 16-BIT HD PIXEL';
  }
  const frame = $('.stage-pane');
  if (frame) frame.classList.toggle('gym-theme', mode === 'gym');
}

function renderTopHeader() {
  const rank = getSwordsmanRank(store.state.xp);
  const name = store.state.profile.name || 'Ronin ฝึกหัด';
  $('#topRankText').textContent = `${rank.badge} ${name} • Lv.${rank.level}`;
  $('#topStreak').textContent = `🔥 ${store.state.streak || 1}`;
  syncSceneLabels();
}

function init3D() {
  const { zoroMode, physiqueLevel, locationMode } = store.state.preferences;
  viewer = new PixelDojoViewer(isDesktopSplitActive() ? $('#desktopCanvasSlot') : $('#mobileCanvasSlot'), {
    zoroMode,
    physiqueLevel,
    sceneMode: locationMode === 'gym' ? 'gym' : 'home',
    onMuscleSelect: (muscleId) => {
      selectedMuscleId = muscleId;
      studioMode = 'anatomy';
      renderStudioPanels();
      updateStageHeader();
      showToast(`เลือกกล้ามเนื้อ: ${MUSCLES[muscleId]?.nameTh || muscleId}`);
    },
    onPhaseChange: (phase, label) => syncTempoUI(phase, label)
  });

  // Sync sliders & toggle buttons
  ['#physiqueSlider', '#mPhysiqueSlider'].forEach(sel => {
    const el = $(sel);
    el.value = physiqueLevel;
    el.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      viewer.setPhysiqueLevel(v);
      store.updatePreferences({ physiqueLevel: v });
      $('#physiqueSlider').value = v;
      $('#mPhysiqueSlider').value = v;
      const txt = physiqueLabelText(v);
      $('#physiqueLabel').textContent = txt;
      $('#mPhysiqueLabel').textContent = txt;
    });
  });
  $('#physiqueLabel').textContent = physiqueLabelText(physiqueLevel);
  $('#mPhysiqueLabel').textContent = physiqueLabelText(physiqueLevel);

  const toggleZoro = () => {
    const next = !viewer.zoroMode;
    viewer.setZoroMode(next);
    store.updatePreferences({ zoroMode: next });
    $('#zoroBtn').classList.toggle('active', next);
    $('#mZoroBtn').classList.toggle('active', next);
  };
  $('#zoroBtn').addEventListener('click', toggleZoro);
  $('#mZoroBtn').addEventListener('click', toggleZoro);

  const toggleXray = () => {
    const next = !viewer.xrayMode;
    viewer.setXrayMode(next);
    $('#xrayBtn').classList.toggle('active', next);
    $('#mXrayBtn').classList.toggle('active', next);
  };
  $('#xrayBtn').addEventListener('click', toggleXray);
  $('#mXrayBtn').addEventListener('click', toggleXray);

  const togglePlay = () => {
    const next = !viewer.playing;
    viewer.setPlaying(next);
    const ico = next ? '⏸' : '▶';
    ['#playPauseBtn', '#mPlayPauseBtn', '#livePlayBtn'].forEach(s => {
      const btn = $(s);
      btn.textContent = ico;
      btn.classList.toggle('active', next);
    });
  };
  ['#playPauseBtn', '#mPlayPauseBtn', '#livePlayBtn'].forEach(s => $(s).addEventListener('click', togglePlay));

  const cycleSpeed = () => {
    const next = viewer.speed === 1 ? 0.5 : (viewer.speed === 0.5 ? 1.5 : 1);
    viewer.setSpeed(next);
    const txt = `${next}x`;
    $('#speedBtn').textContent = txt;
    $('#mSpeedBtn').textContent = txt;
    $('#liveSpeedBtn').textContent = txt;
  };
  ['#speedBtn', '#mSpeedBtn', '#liveSpeedBtn'].forEach(s => $(s).addEventListener('click', cycleSpeed));

  $$('[data-cam], [data-live-cam]').forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.cam || btn.dataset.liveCam;
      viewer.setCameraPreset(preset);
      $$('#camButtons .chip-btn, #mobileCamButtons [data-cam]').forEach(b => {
        b.classList.toggle('active', b.dataset.cam === preset);
      });
    });
  });

  window.addEventListener('resize', () => mount3DToActiveSlot());
}

// ---------- Navigation ----------
function switchTab(tab) {
  activeTab = tab;
  $$('.tab-view').forEach(sec => sec.classList.toggle('active', sec.id === `tab-${tab}`));
  $$('#bottomNav .nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  if (tab === 'studio') {
    mount3DToActiveSlot();
    renderStudioPanels();
  } else if (tab === 'nutrition') {
    renderNutritionTab();
  } else if (tab === 'progress') {
    renderProgressTab();
  }
  $('#contentPane').scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function previewExerciseIn3D(exId, jumpToStudioOnMobile = false) {
  const ex = EXERCISE_MAP[exId];
  if (!ex) return;
  selectedExId = exId;
  studioMode = 'library';
  viewer.setExercise(ex);
  updateStageHeader();
  if (jumpToStudioOnMobile && !isDesktopSplitActive()) {
    switchTab('studio');
  } else if (activeTab === 'studio') {
    renderStudioPanels();
  }
  showToast(`กำลังดูท่า Pixel Dojo: ${ex.nameTh}`);
}

// ---------- TAB 1: TODAY ----------
function renderTodayHomeGearChips() {
  const gear = store.state.preferences.homeGear || {};
  const grid = $('#todayHomeGearGrid');
  if (!grid) return;
  grid.innerHTML = HOME_GEAR_OPTIONS.map(g => `
    <button type="button" class="gear-chip ${gear[g.id] ? 'active' : ''}" data-gear-id="${g.id}">
      <span class="gear-ico">${g.icon}</span>
      <span>${g.nameTh}</span>
    </button>
  `).join('');
  $$('#todayHomeGearGrid .gear-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.gearId;
      const nextGear = { ...(store.state.preferences.homeGear || {}), [id]: !gear[id] };
      store.updatePreferences({
        homeGear: nextGear,
        equipment: nextGear.dumbbell ? 'dumbbell' : 'bodyweight'
      });
      renderTodayTab();
      if (currentPlan?.items?.[0]) previewExerciseIn3D(currentPlan.items[0].exerciseId, false);
      showToast('อัปเดตตารางตามอุปกรณ์ที่บ้านแล้ว!');
    });
  });
}

function setLocationMode(nextMode, announce = true) {
  const mode = nextMode === 'gym' ? 'gym' : 'home';
  const gear = store.state.preferences.homeGear || {};
  store.updatePreferences({
    locationMode: mode,
    equipment: mode === 'gym' ? 'gym' : (gear.dumbbell ? 'dumbbell' : 'bodyweight')
  });
  viewer?.setSceneMode(mode);
  syncSceneLabels();
  renderTodayTab();
  if (currentPlan?.items?.[0]) {
    selectedExId = currentPlan.items[0].exerciseId;
    viewer?.setExercise(EXERCISE_MAP[selectedExId]);
    updateStageHeader();
  }
  if (announce) {
    showToast(mode === 'gym' ? '🏋️ ย้ายสู่ Iron Gym! อย่าอู้นะเว้ย!' : '🏠 ย้ายกลับ Home Dojo!');
  }
}

function renderTodayTab() {
  const prefs = store.state.preferences;
  const rd = store.state.readiness;
  const mode = prefs.locationMode === 'gym' ? 'gym' : 'home';
  currentPlan = generateDailyWorkout({
    dayIndex: prefs.dayIndex,
    durationMin: prefs.durationMin,
    equipment: prefs.equipment,
    locationMode: mode,
    homeGear: prefs.homeGear,
    readinessScore: rd.score
  });

  // Readiness banner
  const banner = $('#todayReadinessBanner');
  banner.classList.toggle('low', rd.score < 55);
  banner.innerHTML = `
    <div>
      <b>Readiness วันนี้: ${rd.score}%</b>
      <div class="muted-sm">${rd.score < 55 ? 'โหมด Deload อัตโนมัติ ลดเซตเพื่อป้องกัน Overtraining' : 'พร้อมลุย! สามารถใช้ Rest-Pause เซตท้ายได้'}</div>
    </div>
    <button class="chip-btn" id="jumpReadinessBtn">ปรับค่า</button>
  `;
  $('#jumpReadinessBtn').addEventListener('click', () => switchTab('recovery'));

  // Day strip
  $('#dayStrip').innerHTML = WEEKLY_SPLIT.map(d => `
    <button class="day-btn ${d.dayIndex === prefs.dayIndex ? 'active' : ''} ${d.isRecovery ? 'recovery' : ''}" data-day="${d.dayIndex}">
      <span>${d.dayLabel.slice(0, 2)}</span>
      <b>${d.dayIndex + 1}</b>
    </button>
  `).join('');
  $$('#dayStrip .day-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      store.updatePreferences({ dayIndex: Number(btn.dataset.day) });
      renderTodayTab();
      if (currentPlan.items[0]) previewExerciseIn3D(currentPlan.items[0].exerciseId, false);
    });
  });

  // Duration & Location Mode active states
  $$('#durationStrip .seg-btn').forEach(b => b.classList.toggle('active', Number(b.dataset.min) === prefs.durationMin));
  $$('#locationStrip .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.loc === mode));
  const gearGroup = $('#homeGearControlGroup');
  if (gearGroup) gearGroup.hidden = mode !== 'home';
  if (mode === 'home') renderTodayHomeGearChips();
  $('#workoutModeBadge').textContent = currentPlan.modeLabel;

  // Summary card
  $('#workoutSummaryCard').innerHTML = `
    <div class="card-head">
      <div>
        <div class="stage-kicker">${currentPlan.shortTh} • ${currentPlan.dayLabel} • ${currentPlan.equipSummaryTh}</div>
        <h2>${currentPlan.dayTitle}</h2>
      </div>
      <span class="pill-amber">${currentPlan.durationMin} นาที</span>
    </div>
    <p class="muted-sm">${currentPlan.daySubtitle}</p>
    <div class="summary-stats">
      <div class="stat-box"><b>${currentPlan.items.length}</b><span>ท่าฝึก</span></div>
      <div class="stat-box"><b>${currentPlan.totalSets}</b><span>เซตรวม</span></div>
      <div class="stat-box"><b>~${currentPlan.estCalories}</b><span>kcal</span></div>
      <div class="stat-box"><b>${currentPlan.warmupMin + currentPlan.cooldownMin}</b><span>นาทีวอร์ม/ยืด</span></div>
    </div>
    <p class="muted-sm" style="margin-bottom:8px;">💡 ${currentPlan.strategyNote}</p>
    <div class="ex-tags">
      ${currentPlan.targetMuscles.map(m => `<span class="mini-tag gold">${m.nameTh}</span>`).join('')}
    </div>
  `;

  $('#workoutCountLabel').textContent = `${currentPlan.items.length} ท่า`;
  $('#todayExerciseList').innerHTML = currentPlan.items.map(item => `
    <div class="ex-card ${selectedExId === item.exerciseId ? 'active' : ''}" data-ex="${item.exerciseId}">
      <div class="ex-num">${item.order}</div>
      <div class="ex-info">
        <div class="ex-name">${item.exercise.nameTh}</div>
        <div class="ex-sub">${item.exercise.nameEn}</div>
        <div class="ex-tags">
          <span class="mini-tag">${item.sets} เซต × ${item.reps}</span>
          <span class="mini-tag">Tempo ${item.tempo.label}</span>
          <span class="mini-tag">พัก ${item.restSec}วิ</span>
          ${item.useRestPause ? '<span class="mini-tag rp">⚡ Rest-Pause</span>' : ''}
        </div>
      </div>
      <span class="muted-sm">3D ▸</span>
    </div>
  `).join('');

  $$('#todayExerciseList .ex-card').forEach(card => {
    card.addEventListener('click', () => previewExerciseIn3D(card.dataset.ex, true));
  });

  $('#todayWarmCool').innerHTML = `
    <div><b style="color:#fbbf24;">Warm-up (${currentPlan.warmupMin} นาที)</b><ul>${currentPlan.warmup.map(x => `<li>${x}</li>`).join('')}</ul></div>
    <div><b style="color:#4ade80;">Cooldown (${currentPlan.cooldownMin} นาที)</b><ul>${currentPlan.cooldown.map(x => `<li>${x}</li>`).join('')}</ul></div>
  `;
}

// ---------- TAB 2: 3D STUDIO ----------
function renderStudioPanels() {
  $$('#studioModeSwitch .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === studioMode));
  $('#studioAnatomyPanel').hidden = studioMode !== 'anatomy';
  $('#studioLibraryPanel').hidden = studioMode !== 'library';

  if (studioMode === 'anatomy') {
    $('#muscleChipStrip').innerHTML = MUSCLE_ORDER.map(id => `
      <button class="chip-btn ${id === selectedMuscleId ? 'active' : ''}" data-muscle="${id}">${MUSCLES[id].nameTh}</button>
    `).join('');
    $$('#muscleChipStrip .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedMuscleId = btn.dataset.muscle;
        viewer.clearExercise();
        viewer.selectMuscle(selectedMuscleId);
        updateStageHeader();
        renderStudioPanels();
      });
    });

    const m = MUSCLES[selectedMuscleId] || MUSCLES.chest_upper;
    const related = EXERCISES.filter(e => e.primary.includes(m.id));
    $('#muscleDetailCard').innerHTML = `
      <div class="card-head">
        <div>
          <h2>${m.nameTh}</h2>
          <div class="muted-sm">${m.nameEn}</div>
        </div>
        <span class="pill-emerald">MAV ${m.weeklySets.mav} เซต/สัปดาห์</span>
      </div>
      <p style="font-size:12.5px; margin-bottom:8px;"><b>⚔️ บทบาทต่อหุ่น Mackenyu:</b> ${m.zoroRole}</p>
      <p class="muted-sm" style="margin-bottom:8px;"><b>หน้าที่:</b> ${m.functionTh}</p>
      <div class="summary-stats" style="grid-template-columns:repeat(3,1fr);">
        <div class="stat-box"><b>${m.weeklySets.mev}</b><span>MEV (ขั้นต่ำ)</span></div>
        <div class="stat-box"><b>${m.weeklySets.mav}</b><span>MAV (เหมาะสุด)</span></div>
        <div class="stat-box"><b>${m.weeklySets.mrv}</b><span>MRV (เพดานฟื้น)</span></div>
      </div>
      <p class="muted-sm" style="margin-bottom:10px;">💡 ${m.tips}</p>
      <div class="label-sm">ท่าฝึก 3D ที่โดนกล้ามเนื้อนี้โดยตรง</div>
      <div class="btn-row">
        ${related.map(ex => `<button class="chip-btn active" data-jump-ex="${ex.id}">▶ ${ex.nameTh}</button>`).join('')}
      </div>
    `;
    $$('[data-jump-ex]').forEach(btn => {
      btn.addEventListener('click', () => previewExerciseIn3D(btn.dataset.jumpEx, false));
    });
  } else {
    $('#zoneFilterStrip').innerHTML = Object.entries(ZONE_LABELS).map(([k, v]) => `
      <button class="chip-btn ${k === libZone ? 'active' : ''}" data-zone="${k}">${v}</button>
    `).join('');
    $$('#zoneFilterStrip .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        libZone = btn.dataset.zone;
        renderStudioPanels();
      });
    });

    const ex = EXERCISE_MAP[selectedExId] || EXERCISES[0];
    $('#selectedExDetailCard').innerHTML = `
      <div class="card-head">
        <div>
          <h2>${ex.nameTh}</h2>
          <div class="muted-sm">${ex.nameEn}</div>
        </div>
        <span class="pill-amber">Tempo ${ex.tempo.label}</span>
      </div>
      <div class="ex-tags" style="margin-bottom:8px;">
        ${ex.primary.map(id => `<span class="badge badge-primary">หลัก: ${MUSCLES[id]?.nameTh}</span>`).join('')}
        ${ex.secondary.map(id => `<span class="badge badge-secondary">รอง: ${MUSCLES[id]?.nameTh}</span>`).join('')}
      </div>
      <p style="font-size:12px; color:#fde68a; margin-bottom:8px;">⚔️ ${ex.mackenyuNote}</p>
      <div class="cues-block">
        <div class="cue-do">✅ วิธีทำที่ถูกต้อง</div>
        <ul>${ex.cuesDo.map(c => `<li>${c}</li>`).join('')}</ul>
        <div class="cue-dont">❌ ข้อควรระวัง</div>
        <ul>${ex.cuesDont.map(c => `<li>${c}</li>`).join('')}</ul>
        <div><b>🌬️ การหายใจ:</b> ${ex.breathing}</div>
      </div>
    `;

    const query = ($('#libSearch').value || '').trim().toLowerCase();
    const filtered = EXERCISES.filter(e => {
      if (libZone !== 'all' && e.category !== libZone) return false;
      if (query && !`${e.nameTh} ${e.nameEn} ${e.mackenyuNote}`.toLowerCase().includes(query)) return false;
      return true;
    });
    $('#libraryExerciseList').innerHTML = filtered.map(e => `
      <div class="ex-card ${e.id === selectedExId ? 'active' : ''}" data-lib-ex="${e.id}">
        <div class="ex-info">
          <div class="ex-name">${e.nameTh}</div>
          <div class="ex-sub">${e.nameEn} • ${e.equipment}</div>
        </div>
        <span class="mini-tag">${e.tempo.label}</span>
      </div>
    `).join('') || `<div class="muted-sm" style="text-align:center; padding:12px;">ไม่พบท่าฝึกที่ค้นหา</div>`;

    $$('#libraryExerciseList .ex-card').forEach(c => {
      c.addEventListener('click', () => {
        previewExerciseIn3D(c.dataset.libEx, false);
        $('#contentPane').scrollTop = 0;
      });
    });
  }
}

// ---------- LIVE GUIDED WORKOUT ----------
function openLiveSession() {
  if (!currentPlan || !currentPlan.items.length) return;
  liveOpen = true;
  liveExIndex = 0;
  liveSetsData = currentPlan.items.map(item =>
    Array.from({ length: item.sets }, () => ({ kg: 10, reps: 12, done: false }))
  );
  $('#liveOverlay').hidden = false;
  mount3DToActiveSlot();
  renderLiveExercise();
}

function closeLiveSession() {
  liveOpen = false;
  stopTimer();
  $('#liveOverlay').hidden = true;
  mount3DToActiveSlot();
}

function startTimer(sec, label) {
  stopTimer();
  timerSeconds = sec;
  $('#liveTimerBox').hidden = false;
  $('#liveTimerLabel').textContent = label;
  const tick = () => {
    const m = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
    const s = String(timerSeconds % 60).padStart(2, '0');
    $('#liveTimerDigits').textContent = `${m}:${s}`;
    if (timerSeconds <= 0) {
      stopTimer();
      playBeep(980, 0.25);
      setTimeout(() => playBeep(1180, 0.25), 180);
      showToast('⏰ ครบเวลาพักแล้ว! ลุยต่อเลย!');
    }
    timerSeconds -= 1;
  };
  tick();
  timerInterval = setInterval(tick, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  $('#liveTimerBox').hidden = true;
}

function renderLiveExercise() {
  const item = currentPlan.items[liveExIndex];
  const ex = item.exercise;
  viewer.setExercise(ex);
  updateStageHeader();

  $('#liveProgressLabel').textContent = `ท่าที่ ${liveExIndex + 1} / ${currentPlan.items.length} • ${currentPlan.dayTitle}`;
  $('#liveExTitle').textContent = ex.nameTh;
  $('#liveMetaRow').innerHTML = `
    <span class="pill-emerald">${item.sets} เซต × ${item.reps}</span>
    <span class="pill-amber">Tempo ${item.tempo.label}</span>
    <span class="mini-tag">${item.rirText}</span>
  `;

  const sets = liveSetsData[liveExIndex];
  $('#liveSetsList').innerHTML = sets.map((s, idx) => `
    <div class="set-row ${s.done ? 'done' : ''}" data-sidx="${idx}">
      <b>เซต ${idx + 1}</b>
      <input type="number" class="set-kg" value="${s.kg}" step="0.5" min="0" placeholder="kg" />
      <input type="number" class="set-reps" value="${s.reps}" min="1" placeholder="reps" />
      <button class="check-btn ${s.done ? 'done' : ''}">${s.done ? '✓' : '○'}</button>
    </div>
  `).join('');

  $$('#liveSetsList .set-row').forEach(row => {
    const idx = Number(row.dataset.sidx);
    row.querySelector('.set-kg').addEventListener('change', (e) => { sets[idx].kg = Number(e.target.value) || 0; });
    row.querySelector('.set-reps').addEventListener('change', (e) => { sets[idx].reps = Number(e.target.value) || 0; });
    row.querySelector('.check-btn').addEventListener('click', () => {
      sets[idx].done = !sets[idx].done;
      playBeep(sets[idx].done ? 760 : 440, 0.1);
      if (sets[idx].done) {
        const isLast = idx === sets.length - 1;
        if (isLast && item.useRestPause) {
          startTimer(20, '⚡ Mackenyu Rest-Pause! พักสั้นแล้วต่อ 5–8 ครั้ง');
        } else {
          startTimer(item.restSec, `พักระหว่างเซต (${item.restSec} วินาที)`);
        }
      }
      renderLiveExercise();
    });
  });

  $('#liveCuesBox').innerHTML = `
    <div class="cues-block">
      <div class="cue-do">✅ โฟกัสฟอร์ม</div>
      <ul>${ex.cuesDo.map(c => `<li>${c}</li>`).join('')}</ul>
      <div><b>🌬️ ลมหายใจ:</b> ${ex.breathing}</div>
    </div>
  `;

  $('#prevExBtn').disabled = liveExIndex === 0;
  $('#nextExBtn').textContent = liveExIndex === currentPlan.items.length - 1
    ? '🏁 จบการฝึก & บันทึก XP'
    : 'ท่าถัดไป →';
}

function finishLiveWorkout() {
  let completedSets = 0;
  let totalVolume = 0;
  const exLogs = currentPlan.items.map((item, i) => {
    const doneSets = liveSetsData[i].filter(s => s.done);
    completedSets += doneSets.length;
    doneSets.forEach(s => { totalVolume += (s.kg || 0) * (s.reps || 0); });
    return { exerciseId: item.exerciseId, sets: doneSets.map(s => ({ kg: s.kg, reps: s.reps })) };
  });

  if (completedSets === 0) {
    closeLiveSession();
    return;
  }

  const res = store.logWorkout({
    dayTitle: currentPlan.dayTitle,
    durationMin: currentPlan.durationMin,
    totalVolume,
    completedSets,
    exercises: exLogs
  });
  playBeep(880, 0.15);
  setTimeout(() => playBeep(1100, 0.2), 140);
  closeLiveSession();
  renderTopHeader();
  renderProgressTab();
  showToast(`🎉 บันทึกสำเร็จ! +${res.gainedXp} XP (${completedSets} เซต)`);
}

// ---------- TAB 3: NUTRITION ----------
function ringSVG(value, target, color, label, unit) {
  const pct = Math.min(1, target > 0 ? value / target : 0);
  const r = 27;
  const c = 2 * Math.PI * r;
  const dash = c * pct;
  return `
    <div class="ring-item">
      <div class="ring-wrap">
        <svg viewBox="0 0 68 68">
          <circle cx="34" cy="34" r="${r}" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="6"/>
          <circle cx="34" cy="34" r="${r}" fill="none" stroke="${color}" stroke-width="6"
            stroke-linecap="round" stroke-dasharray="${dash} ${c}"/>
        </svg>
        <div class="ring-val">${value}<small>/${target}${unit}</small></div>
      </div>
      <div class="ring-label">${label}</div>
    </div>
  `;
}

function renderNutritionTab() {
  const p = store.state.profile;
  const target = calculateNutrition(p);
  const totals = store.getMealTotals();
  const water = store.getWater();

  $('#nutriGoalBadge').textContent = target.goalLabel;
  $('#macroRings').innerHTML = [
    ringSVG(totals.kcal, target.targetKcal, '#22c55e', 'แคลอรี่', ''),
    ringSVG(totals.protein, target.proteinG, '#ff3b5c', 'โปรตีน', 'g'),
    ringSVG(totals.carbs, target.carbsG, '#eab308', 'คาร์บ', 'g'),
    ringSVG(totals.fat, target.fatG, '#38bdf8', 'ไขมัน', 'g')
  ].join('');

  $('#waterAmountText').textContent = water.toLocaleString();
  $('#waterTargetText').textContent = target.waterMl.toLocaleString();
  $('#waterFill').style.width = `${Math.min(100, Math.round((water / target.waterMl) * 100))}%`;

  const meals = store.getMeals();
  $('#todayMealLog').innerHTML = meals.length
    ? meals.map(m => `
      <div class="meal-row">
        <div>
          <b>${m.name}</b>
          <div class="muted-sm">${m.time} • ${m.kcal} kcal • P${m.protein} C${m.carbs} F${m.fat}</div>
        </div>
        <button class="del-btn" data-del-meal="${m.id}" title="ลบ">✕</button>
      </div>
    `).join('')
    : `<div class="muted-sm">ยังไม่มีรายการวันนี้ — แตะเมนูด้านบนเพื่อบันทึกได้เลย</div>`;

  $$('[data-del-meal]').forEach(btn => {
    btn.addEventListener('click', () => {
      store.removeMeal(btn.dataset.delMeal);
      renderNutritionTab();
    });
  });

  // Calculator fields
  $('#calcWeight').value = p.weightKg;
  $('#calcHeight').value = p.heightCm;
  $('#calcAge').value = p.age;
  $('#calcSex').value = p.sex;
  $('#calcActivity').value = String(p.activity);
  $('#calcGoal').value = p.goal;
  $('#nutriCalcStats').innerHTML = `BMR: <b>${target.bmr} kcal</b> • TDEE: <b>${target.tdee} kcal</b> • เป้าวันนี้: <b>${target.targetKcal} kcal</b> (โปรตีน ${target.proteinG}g / คาร์บ ${target.carbsG}g / ไขมัน ${target.fatG}g)`;
}

function initStaticNutritionUI() {
  $('#foodPresetGrid').innerHTML = FOOD_PRESETS.map(f => `
    <button class="food-tile" data-food="${f.id}">
      <b>${f.name}</b>
      <span>${f.serving}</span>
      <div class="food-macro">${f.kcal} kcal • P${f.protein}g</div>
    </button>
  `).join('');
  $$('#foodPresetGrid .food-tile').forEach(btn => {
    btn.addEventListener('click', () => {
      const f = FOOD_PRESETS.find(x => x.id === btn.dataset.food);
      if (f) {
        store.addMeal(f);
        renderNutritionTab();
        showToast(`เพิ่ม ${f.name} (+${f.protein}g โปรตีน)`);
      }
    });
  });

  $$('[data-water]').forEach(btn => {
    btn.addEventListener('click', () => {
      store.addWater(Number(btn.dataset.water));
      renderNutritionTab();
    });
  });

  $('#customMealForm').addEventListener('submit', (e) => {
    e.preventDefault();
    store.addMeal({
      name: $('#mealName').value,
      kcal: $('#mealKcal').value,
      protein: $('#mealP').value,
      carbs: $('#mealC').value,
      fat: $('#mealF').value
    });
    e.target.reset();
    renderNutritionTab();
    showToast('บันทึกมื้ออาหารแล้ว!');
  });

  $('#nutriCalcForm').addEventListener('submit', (e) => {
    e.preventDefault();
    store.updateProfile({
      weightKg: Number($('#calcWeight').value),
      heightCm: Number($('#calcHeight').value),
      age: Number($('#calcAge').value),
      sex: $('#calcSex').value,
      activity: Number($('#calcActivity').value),
      goal: $('#calcGoal').value
    });
    renderNutritionTab();
    showToast('อัปเดตเป้าหมาย BMR/TDEE และ Macro แล้ว');
  });

  $('#nutrientTimingList').innerHTML = NUTRIENT_TIMING.map(t => `
    <div class="timeline-item"><b>${t.time}</b><strong>${t.title}</strong><span class="muted-sm">${t.desc}</span></div>
  `).join('');

  $('#supplementList').innerHTML = SUPPLEMENTS.map(s => `
    <div class="info-item">
      <h4>${s.name} <span class="mini-tag gold">${s.tier}</span></h4>
      <div><b>โดส:</b> ${s.dose}</div>
      <div class="muted-sm">${s.benefit}</div>
      <div class="muted-sm" style="margin-top:3px;">⚠️ ${s.safety}</div>
    </div>
  `).join('');
}

// ---------- TAB 4: RECOVERY & SCIENCE ----------
function initRecoveryTab() {
  const rd = store.state.readiness;
  $('#rdSleep').value = rd.sleepHours;
  $('#rdSoreness').value = rd.soreness;
  $('#rdStress').value = rd.stress;
  $('#rdHydration').value = rd.hydration;

  const updateReadiness = () => {
    const inputs = {
      sleepHours: Number($('#rdSleep').value),
      soreness: Number($('#rdSoreness').value),
      stress: Number($('#rdStress').value),
      hydration: Number($('#rdHydration').value)
    };
    $('#rdSleepVal').textContent = `${inputs.sleepHours} ชม.`;
    $('#rdSorenessVal').textContent = `${inputs.soreness} / 5`;
    $('#rdStressVal').textContent = `${inputs.stress} / 5`;
    $('#rdHydrationVal').textContent = `${inputs.hydration} / 5`;

    const res = store.updateReadiness(inputs);
    $('#readinessScorePill').textContent = `${res.score}%`;
    $('#readinessBadgeBox').textContent = res.badge;
    renderTodayTab(); // Live adapt daily workout!
  };
  ['#rdSleep', '#rdSoreness', '#rdStress', '#rdHydration'].forEach(sel => {
    $(sel).addEventListener('input', updateReadiness);
  });
  updateReadiness();

  // Box Breathing 4-4-4-4
  const phases = [
    { key: 'inhale', text: 'หายใจเข้า' },
    { key: 'hold', text: 'กลั้นลม' },
    { key: 'exhale', text: 'หายใจออก' },
    { key: 'rest', text: 'พักปอด' }
  ];
  let pIdx = 0;
  let sec = 4;
  const runBreathTick = () => {
    const ring = $('#breathRing');
    const ph = phases[pIdx];
    ring.className = `breath-ring ${ph.key}`;
    $('#breathPhase').textContent = ph.text;
    $('#breathCount').textContent = sec;
    if (sec === 4) playBeep(pIdx === 0 ? 520 : pIdx === 2 ? 380 : 460, 0.08);
    sec -= 1;
    if (sec <= 0) {
      sec = 4;
      pIdx = (pIdx + 1) % phases.length;
    }
  };
  $('#breathToggleBtn').addEventListener('click', () => {
    breathRunning = !breathRunning;
    if (breathRunning) {
      pIdx = 0; sec = 4;
      runBreathTick();
      breathTimer = setInterval(runBreathTick, 1000);
      $('#breathToggleBtn').textContent = 'หยุด Box Breathing';
    } else {
      clearInterval(breathTimer);
      $('#breathRing').className = 'breath-ring';
      $('#breathPhase').textContent = 'พร้อม';
      $('#breathCount').textContent = '4';
      $('#breathToggleBtn').textContent = 'เริ่มหายใจ Box Breathing';
    }
  });

  // Mackenyu research cards
  $('#mackenyuResearchList').innerHTML = MACKENYU_RESEARCH.map(r => `
    <div class="info-item">
      <h4>⚔️ ${r.aspect}</h4>
      <div class="compare-grid">
        <div><b style="color:#fbbf24;">Mackenyu:</b> ${r.mackenyu}</div>
        <div><b style="color:#4ade80;">ในแอปนี้:</b> ${r.adapted}</div>
        <div class="muted-sm">🔬 ${r.science}</div>
      </div>
    </div>
  `).join('');

  $('#recoveryProtocolCards').innerHTML = RECOVERY_PROTOCOLS.map(p => `
    <div class="card">
      <h3 class="mini-head">${p.icon} ${p.title}</h3>
      <ul style="margin:0; padding-left:18px; font-size:12.5px; color:var(--text-dim);">
        ${p.items.map(i => `<li style="margin-bottom:5px;">${i}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

// ---------- TAB 5: PROGRESS & RANK ----------
function renderProgressTab() {
  const rank = getSwordsmanRank(store.state.xp);
  const logs = store.state.workoutLogs;
  const totalVol = logs.reduce((s, l) => s + (l.totalVolume || 0), 0);

  $('#rankSummaryCard').innerHTML = `
    <div class="card-head">
      <div>
        <div class="stage-kicker">DOJO RANK • LV.${rank.level}</div>
        <h2>${rank.badge} ${rank.name}</h2>
      </div>
      <span class="pill-amber">${rank.xp} XP</span>
    </div>
    <div class="progress-track"><div class="progress-fill gold" style="width:${Math.round(rank.progress * 100)}%"></div></div>
    <div class="muted-sm" style="margin-top:6px;">
      ${rank.next ? `อีก ${rank.xpToNext} XP เพื่อเลื่อนสู่ "${rank.next.name}"` : '👑 คุณถึงระดับสูงสุด King of Hell (Zoro S2) แล้ว!'}
    </div>
    <div class="summary-stats" style="grid-template-columns:repeat(3,1fr); margin-bottom:0;">
      <div class="stat-box"><b>${store.state.streak || 1}</b><span>Streak (วัน)</span></div>
      <div class="stat-box"><b>${logs.length}</b><span>ครั้งที่ฝึก</span></div>
      <div class="stat-box"><b>${Math.round(totalVol / 1000 * 10) / 10}t</b><span>น้ำหนักรวม</span></div>
    </div>
  `;

  const m = store.getLatestMeasurement();
  $('#mWeight').value = m.weightKg;
  $('#mWaist').value = m.waistCm;
  $('#mShoulders').value = m.shouldersCm;
  $('#mChest').value = m.chestCm;
  $('#mArms').value = m.armsCm;
  $('#mNeck').value = m.neckCm;

  const adonis = calculateAdonisRatio({ shouldersCm: m.shouldersCm, waistCm: m.waistCm });
  const bf = calculateBodyFatNavy({
    sex: store.state.profile.sex,
    heightCm: store.state.profile.heightCm,
    waistCm: m.waistCm,
    neckCm: m.neckCm
  });

  $('#ratioMetricsBox').innerHTML = `
    <div class="metric-tile">
      <div class="muted-sm">Shoulder : Waist</div>
      <div class="val">${adonis ? adonis.ratio : '—'}</div>
      <div class="sub">${adonis ? adonis.note : 'กรอกไหล่และเอว'}</div>
    </div>
    <div class="metric-tile">
      <div class="muted-sm">US Navy Body Fat</div>
      <div class="val">${bf ? bf.percent + '%' : '—'}</div>
      <div class="sub">${bf ? bf.zone : 'กรอกเอวและคอ'}</div>
    </div>
  `;

  renderProgressChart();

  $('#workoutHistoryList').innerHTML = logs.length
    ? logs.slice(0, 10).map(l => `
      <div class="meal-row">
        <div>
          <b>${l.dayTitle}</b>
          <div class="muted-sm">${l.date} • ${l.durationMin} นาที • ${l.completedSets} เซต • ${l.totalVolume.toLocaleString()} kg</div>
        </div>
        <span class="pill-emerald">✓</span>
      </div>
    `).join('')
    : `<div class="muted-sm">ยังไม่มีประวัติการฝึก กด "เริ่มฝึกวันนี้" เพื่อเก็บ XP และสถิติแรกของคุณ!</div>`;
}

function renderProgressChart() {
  const exId = $('#progExerciseSelect').value;
  const pts = store.getExerciseHistory(exId);
  if (!pts.length) {
    $('#progChartWrap').innerHTML = `<div class="muted-sm" style="padding:24px; text-align:center;">ยังไม่มีข้อมูลน้ำหนักของท่านี้<br/>ฝึกและติ๊กบันทึกเซตในโหมด Live Guided เพื่อสร้างกราฟ</div>`;
    return;
  }
  const maxY = Math.max(...pts.map(p => p.best1RM)) * 1.1;
  const minY = Math.max(0, Math.min(...pts.map(p => p.best1RM)) * 0.8);
  const w = 320, h = 135, pad = 22;
  const coords = pts.map((p, i) => {
    const x = pts.length === 1 ? w / 2 : pad + (i / (pts.length - 1)) * (w - pad * 2);
    const y = h - pad - ((p.best1RM - minY) / Math.max(1, maxY - minY)) * (h - pad * 2);
    return { x, y, ...p };
  });
  const path = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x},${c.y}`).join(' ');
  $('#progChartWrap').innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:150px;">
      <path d="${path}" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-linejoin="round" />
      ${coords.map(c => `
        <circle cx="${c.x}" cy="${c.y}" r="4.5" fill="#eab308" />
        <text x="${c.x}" y="${c.y - 9}" fill="#f1f5f4" font-size="10" text-anchor="middle">${c.best1RM}kg</text>
        <text x="${c.x}" y="${h - 4}" fill="#70827b" font-size="9" text-anchor="middle">${c.date.slice(5)}</text>
      `).join('')}
    </svg>
  `;
}

// ---------- ONBOARDING MODAL ----------
let obMode = 'home';
let obGear = { dumbbell: true, band: true, pullupBar: false, bench: false, chair: true };

function renderObGearChips() {
  $('#obHomeGearWrap').hidden = obMode !== 'home';
  $('#obHomeGearGrid').innerHTML = HOME_GEAR_OPTIONS.map(g => `
    <button type="button" class="gear-chip ${obGear[g.id] ? 'active' : ''}" data-ob-gear="${g.id}">
      <span class="gear-ico">${g.icon}</span>
      <span>${g.nameTh}</span>
    </button>
  `).join('');
  $$('#obHomeGearGrid .gear-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.obGear;
      obGear[id] = !obGear[id];
      renderObGearChips();
    });
  });
}

function openOnboarding() {
  const { profile, preferences } = store.state;
  obMode = preferences.locationMode === 'gym' ? 'gym' : 'home';
  obGear = { ...(preferences.homeGear || obGear) };

  $('#obName').value = profile.name || '';
  $('#obWeight').value = profile.weightKg;
  $('#obHeight').value = profile.heightCm;
  $('#obAge').value = profile.age;
  $('#obDuration').value = String(preferences.durationMin || 30);
  $('#obGoal').value = profile.goal || 'recomp';

  $$('[data-ob-mode]').forEach(c => c.classList.toggle('active', c.dataset.obMode === obMode));
  renderObGearChips();
  $('#onboardOverlay').hidden = false;
}

function bindOnboardingEvents() {
  $$('[data-ob-mode]').forEach(card => {
    card.addEventListener('click', () => {
      obMode = card.dataset.obMode;
      $$('[data-ob-mode]').forEach(c => c.classList.toggle('active', c.dataset.obMode === obMode));
      renderObGearChips();
    });
  });

  $('#onboardForm').addEventListener('submit', (e) => {
    e.preventDefault();
    store.completeOnboarding({
      name: $('#obName').value,
      weightKg: Number($('#obWeight').value),
      heightCm: Number($('#obHeight').value),
      age: Number($('#obAge').value),
      goal: $('#obGoal').value,
      durationMin: Number($('#obDuration').value),
      locationMode: obMode,
      homeGear: obGear
    });
    $('#onboardOverlay').hidden = true;
    viewer?.setSceneMode(obMode);
    renderTopHeader();
    renderTodayTab();
    renderNutritionTab();
    renderProgressTab();
    if (currentPlan?.items?.[0]) {
      selectedExId = currentPlan.items[0].exerciseId;
      viewer?.setExercise(EXERCISE_MAP[selectedExId]);
      updateStageHeader();
    }
    playBeep(880, 0.12);
    setTimeout(() => playBeep(1180, 0.18), 130);
    showToast(obMode === 'gym' ? '🏋️ จัดตาราง Iron Gym เรียบร้อย! อย่าอู้!' : '🏠 จัดตาราง Home Dojo เรียบร้อย! ลุย!');
  });
}

// ---------- Boot ----------
function bindCoreEvents() {
  $$('#bottomNav .nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  $('#topModeToggle').addEventListener('click', () => {
    const next = store.state.preferences.locationMode === 'gym' ? 'home' : 'gym';
    setLocationMode(next, true);
  });

  $('#openProfileBtn').addEventListener('click', openOnboarding);

  $('#toggleFrameBtn').addEventListener('click', () => {
    desktopFrameMode = !desktopFrameMode;
    $('#appShell').classList.toggle('mobile-frame', desktopFrameMode);
    $('#toggleFrameBtn').textContent = desktopFrameMode ? '🖥️' : '📱';
    mount3DToActiveSlot();
    if (!desktopFrameMode) viewer.mountTo($('#desktopCanvasSlot'));
  });

  $$('#durationStrip .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      store.updatePreferences({ durationMin: Number(btn.dataset.min) });
      renderTodayTab();
      showToast(`ปรับตารางเป็นโหมด ${btn.dataset.min} นาที`);
    });
  });

  $$('#locationStrip .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => setLocationMode(btn.dataset.loc, true));
  });

  $('#startSessionBtn').addEventListener('click', openLiveSession);
  $('#closeLiveBtn').addEventListener('click', closeLiveSession);
  $('#prevExBtn').addEventListener('click', () => {
    if (liveExIndex > 0) { liveExIndex--; renderLiveExercise(); }
  });
  $('#nextExBtn').addEventListener('click', () => {
    if (liveExIndex < currentPlan.items.length - 1) {
      liveExIndex++;
      renderLiveExercise();
    } else {
      finishLiveWorkout();
    }
  });
  $('#startRestPauseBtn').addEventListener('click', () => {
    startTimer(20, '⚡ Mackenyu Rest-Pause! พัก 20 วิแล้วต่ออีก 5–8 ครั้ง');
  });
  $('#timerPlus15Btn').addEventListener('click', () => { timerSeconds += 15; });
  $('#timerSkipBtn').addEventListener('click', stopTimer);

  $$('#studioModeSwitch .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      studioMode = btn.dataset.mode;
      if (studioMode === 'anatomy') {
        viewer.clearExercise();
        viewer.selectMuscle(selectedMuscleId);
      } else {
        viewer.setExercise(EXERCISE_MAP[selectedExId]);
      }
      updateStageHeader();
      renderStudioPanels();
    });
  });

  $('#libSearch').addEventListener('input', () => renderStudioPanels());

  $('#measureForm').addEventListener('submit', (e) => {
    e.preventDefault();
    store.addMeasurement({
      weightKg: $('#mWeight').value,
      waistCm: $('#mWaist').value,
      shouldersCm: $('#mShoulders').value,
      chestCm: $('#mChest').value,
      armsCm: $('#mArms').value,
      neckCm: $('#mNeck').value
    });
    renderProgressTab();
    renderNutritionTab();
    showToast('บันทึกสัดส่วน & อัปเดต Adonis Index แล้ว');
  });

  $('#progExerciseSelect').innerHTML = EXERCISES.map(ex => `<option value="${ex.id}">${ex.nameTh}</option>`).join('');
  $('#progExerciseSelect').addEventListener('change', renderProgressChart);
}

renderTopHeader();
init3D();
bindCoreEvents();
bindOnboardingEvents();
initStaticNutritionUI();
initRecoveryTab();
renderTodayTab();
renderStudioPanels();
renderNutritionTab();
renderProgressTab();

if (currentPlan?.items?.[0]) {
  selectedExId = currentPlan.items[0].exerciseId;
  viewer.setExercise(EXERCISE_MAP[selectedExId]);
  updateStageHeader();
}

// Show First-Launch Profile & Mode Setup if user hasn't onboarded yet!
if (!store.state.hasOnboarded) {
  openOnboarding();
}
