// Build The Sword Man — HD 16-bit Arcade Pixel Dojo & Iron Gym Engine
// Virtual HD pixel canvas: 480 × 352 (P = 2 → crisp 240 × 176 sprite grid!)
// River City Girls × Kunio-kun Chibi style with 3-tone shading, Dual 3-Layer Parallax
// (Home Dojo golden sunset + Giant Sky Mackenyu  |  Iron Gym + Wall Poster + Flickering Neon Sign)
// 17 clickable muscles + 28 exercise animations + Physique Morph + Zoro Mode + X-Ray

const VW = 480;
const VH = 352;
const P = 2;          // Crisp 16-bit arcade pixel cell size (240 × 176 grid!)
const CX = 120;       // Center X on sprite grid
const FLOOR_GY = 149; // Ground footline on sprite grid (298 virtual px)

const PAL = {
  ink: '#120d14',
  inkPure: '#000000',
  // 3-tone athletic skin (warm sunlit tones)
  skinHi: '#ffd0a6',
  skin: '#f0a672',
  skinMid: '#d88250',
  skinShade: '#a65734',
  // Eyes & teeth
  white: '#ffffff',
  eyeShadow: '#cbd5e1',
  blush: '#fb7185',
  vein: '#ef4444',
  // Zoro Mode
  hairZoroHi: '#86efac',
  hairZoro: '#22c55e',
  hairZoroMid: '#16a34a',
  hairZoroShade: '#14532d',
  haramakiHi: '#4ade80',
  haramaki: '#16a34a',
  haramakiShade: '#0d4022',
  shortsHi: '#3f384f',
  shorts: '#1e1b26',
  shortsShade: '#0f0d14',
  // Classic Kunio Mode
  hairKunioHi: '#475569',
  hairKunio: '#161822',
  hairKunioShade: '#090a10',
  pantsKunioHi: '#ffffff',
  pantsKunio: '#e5e7eb',
  pantsKunioShade: '#9ca3af',
  beltKunio: '#dc2626',
  beltKunioHi: '#f87171',
  // Accents
  goldHi: '#fef08a',
  gold: '#facc15',
  goldShade: '#b45309',
  scar: '#be123c',
  scarHi: '#fb7185',
  // Muscle highlights
  primary: '#ff2e55',
  primaryHi: '#ff8da3',
  primaryShade: '#9f1239',
  secondary: '#f59e0b',
  secondaryHi: '#fde047',
  selected: '#10b981',
  selectedHi: '#6ee7b7',
  // Props
  steelHi: '#cbd5e1',
  steel: '#64748b',
  steelDark: '#334155',
  steelDeep: '#1e293b',
  padHi: '#473c4a',
  pad: '#29212c',
  padShade: '#18121a',
  woodHi: '#f59e0b',
  wood: '#b45309',
  woodShade: '#78350f',
  woodDark: '#451a03',
  matHi: '#2dd4bf',
  mat: '#0f766e',
  matShade: '#115e59',
  cable: '#4ade80',
  band: '#22c55e',
  bandHi: '#86efac',
  blade: '#f1f5f9',
  bladeShade: '#94a3b8',
  xray: '#22d3ee',
  sweat: '#38bdf8',
  burstOuter: '#c2410c',
  burstMid: '#f59e0b',
  burstCore: '#fef08a'
};

const PHASE_POPUPS = {
  ecc: 'ลงช้า!',
  pauseBottom: 'ยืดสุด!',
  con: 'ดัน!!',
  pauseTop: 'บีบค้าง!!'
};

const HOME_TAUNTS = [
  'อย่าอู้!',
  'แค่เนี๊ยะ?',
  'อีก 5 ครั้ง!',
  'เบ่งอีก!',
  'Rest-Pause ดิ!',
  'ตี 2 ยังเล่นเลย!'
];

const GYM_TAUNTS = [
  'ค่าเมมเบอร์แพงนะ อย่าอู้!',
  'มาเล่นหรือมาถ่ายรูป?',
  'วางมือถือแล้วยก!',
  'เบาะยังไม่อุ่นเลย!',
  'แค่เนี๊ยะ? เพิ่มลูกเหล็กดิ!',
  'Rest-Pause อีก 20 วิ!'
];

const MENTOR_SLOT_SEC = 5.2;
const MENTOR_SHOW_SEC = 4.55;
const MENTOR_TYPE_SEC = 0.4;
const TH_SEGMENTER = (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function')
  ? new Intl.Segmenter('th', { granularity: 'word' })
  : null;

function shuffleArray(arr) {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

function splitThaiWords(text) {
  if (!text) return [];
  if (TH_SEGMENTER) {
    return [...TH_SEGMENTER.segment(text)].map(s => s.segment);
  }
  return [...text];
}

function wrapThaiLines(ctx, text, maxWidth, maxLines = 3) {
  const tokens = splitThaiWords(text);
  const lines = [];
  let line = '';
  for (const tok of tokens) {
    const candidate = line + tok;
    if (line && ctx.measureText(candidate).width > maxWidth) {
      lines.push(line.trimEnd());
      line = tok.trimStart();
      if (lines.length === maxLines - 1) {
        // Fill final line and truncate cleanly if still overflowing
        continue;
      }
      if (lines.length >= maxLines) break;
    } else {
      line = candidate;
    }
  }
  if (line && lines.length < maxLines) {
    lines.push(line.trimEnd());
  }
  if (lines.length > maxLines) lines.length = maxLines;
  // Soft ellipsis if last line still exceeds maxWidth
  const lastIdx = lines.length - 1;
  if (lastIdx >= 0 && ctx.measureText(lines[lastIdx]).width > maxWidth) {
    let chars = [...lines[lastIdx]];
    while (chars.length > 1 && ctx.measureText(chars.join('') + '…').width > maxWidth) {
      chars.pop();
    }
    lines[lastIdx] = chars.join('') + '…';
  }
  return lines.length ? lines : [text];
}

const ALL_MUSCLES_COVER = [
  'chest_upper', 'chest_mid', 'delts_front', 'delts_side', 'delts_rear',
  'traps', 'lats', 'upper_back', 'biceps', 'triceps', 'forearms',
  'abs', 'obliques', 'quads', 'hamstrings', 'glutes', 'calves'
];

// Clean chroma key for midground/foreground layers (handles JPEG compression edges!)
function keyOutTopSky(img) {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth || img.width;
  c.height = img.naturalHeight || img.height;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const imgData = ctx.getImageData(0, 0, c.width, c.height);
  const d = imgData.data;
  const w = c.width;
  const h = c.height;

  const cr = d[0], cg = d[1], cb = d[2];
  const colorDist = (i) => Math.hypot(d[i] - cr, d[i + 1] - cg, d[i + 2] - cb);
  const isMagenta = (i) => d[i] > 140 && d[i + 2] > 125 && d[i + 1] < 135 && (d[i] - d[i + 1] > 38) && (d[i + 2] - d[i + 1] > 28);

  const visited = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) { stack.push(x); visited[x] = 1; }
  const maxFloodY = Math.floor(h * 0.88);
  for (let y = 0; y < maxFloodY; y += 2) {
    const l = y * w;
    const r = y * w + (w - 1);
    if (!visited[l] && (colorDist(l * 4) < 65 || isMagenta(l * 4))) { visited[l] = 1; stack.push(l); }
    if (!visited[r] && (colorDist(r * 4) < 65 || isMagenta(r * 4))) { visited[r] = 1; stack.push(r); }
  }

  while (stack.length > 0) {
    const idx = stack.pop();
    d[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0 && !visited[idx - 1]) {
      const ni = (idx - 1) * 4;
      if (colorDist(ni) < 62 || isMagenta(ni)) { visited[idx - 1] = 1; stack.push(idx - 1); }
    }
    if (x < w - 1 && !visited[idx + 1]) {
      const ni = (idx + 1) * 4;
      if (colorDist(ni) < 62 || isMagenta(ni)) { visited[idx + 1] = 1; stack.push(idx + 1); }
    }
    if (y > 0 && !visited[idx - w]) {
      const ni = (idx - w) * 4;
      if (colorDist(ni) < 62 || isMagenta(ni)) { visited[idx - w] = 1; stack.push(idx - w); }
    }
    if (y < h - 1 && !visited[idx + w]) {
      const ni = (idx + w) * 4;
      if (colorDist(ni) < 62 || isMagenta(ni)) { visited[idx + w] = 1; stack.push(idx + w); }
    }
  }

  // Remove isolated magenta pockets (inside squat rack / torii gate / bokken rack)
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] === 0) continue;
    if (isMagenta(i)) {
      d[i + 3] = 0;
    } else if (d[i] > 180 && d[i + 2] > 165 && d[i + 1] < 155 && (d[i] - d[i + 1] > 55)) {
      d[i + 3] = Math.min(d[i + 3], 36);
    }
  }
  ctx.putImageData(imgData, 0, 0);
  return c;
}

// Clean chroma key + optional bottom fade for Mackenyu portrait
function keyOutPortrait(img, fadeBottom = true) {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth || img.width;
  c.height = img.naturalHeight || img.height;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const imgData = ctx.getImageData(0, 0, c.width, c.height);
  const d = imgData.data;
  const w = c.width;
  const h = c.height;

  const cr = d[0], cg = d[1], cb = d[2];
  const colorDist = (i) => Math.hypot(d[i] - cr, d[i + 1] - cg, d[i + 2] - cb);
  const isMagenta = (i) => d[i] > 140 && d[i + 2] > 125 && d[i + 1] < 135 && (d[i] - d[i + 1] > 38) && (d[i + 2] - d[i + 1] > 28);

  const visited = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) {
    stack.push(x); visited[x] = 1;
    const b = (h - 1) * w + x;
    if (!visited[b] && (colorDist(b * 4) < 68 || isMagenta(b * 4))) { visited[b] = 1; stack.push(b); }
  }
  for (let y = 0; y < h; y++) {
    const l = y * w;
    const r = y * w + (w - 1);
    if (!visited[l] && (colorDist(l * 4) < 68 || isMagenta(l * 4))) { visited[l] = 1; stack.push(l); }
    if (!visited[r] && (colorDist(r * 4) < 68 || isMagenta(r * 4))) { visited[r] = 1; stack.push(r); }
  }

  while (stack.length > 0) {
    const idx = stack.pop();
    d[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0 && !visited[idx - 1]) {
      const ni = (idx - 1) * 4;
      if (colorDist(ni) < 64 || isMagenta(ni)) { visited[idx - 1] = 1; stack.push(idx - 1); }
    }
    if (x < w - 1 && !visited[idx + 1]) {
      const ni = (idx + 1) * 4;
      if (colorDist(ni) < 64 || isMagenta(ni)) { visited[idx + 1] = 1; stack.push(idx + 1); }
    }
    if (y > 0 && !visited[idx - w]) {
      const ni = (idx - w) * 4;
      if (colorDist(ni) < 64 || isMagenta(ni)) { visited[idx - w] = 1; stack.push(idx - w); }
    }
    if (y < h - 1 && !visited[idx + w]) {
      const ni = (idx + w) * 4;
      if (colorDist(ni) < 64 || isMagenta(ni)) { visited[idx + w] = 1; stack.push(idx + w); }
    }
  }

  const fadeStart = Math.floor(h * 0.78);
  for (let y = 0; y < h; y++) {
    const fadeMul = fadeBottom && y >= fadeStart ? Math.max(0, 1 - (y - fadeStart) / Math.max(1, h - fadeStart)) : 1;
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (d[i + 3] === 0) continue;
      if (isMagenta(i)) {
        d[i + 3] = 0;
      } else {
        if (d[i] > 180 && d[i + 2] > 165 && d[i + 1] < 155 && (d[i] - d[i + 1] > 55)) {
          d[i + 3] = Math.min(d[i + 3], 36);
        }
        d[i + 3] = Math.round(d[i + 3] * fadeMul);
      }
    }
  }
  ctx.putImageData(imgData, 0, 0);
  return c;
}

export class PixelDojoViewer {
  constructor(container, options = {}) {
    this.container = null;
    this.onMuscleSelect = options.onMuscleSelect || (() => {});
    this.onPhaseChange = options.onPhaseChange || null;

    this.sceneMode = options.sceneMode === 'gym' ? 'gym' : 'home';
    this.playing = true;
    this.speed = 1.0;
    this.physiqueLevel = options.physiqueLevel ?? 0.72;
    this.zoroMode = options.zoroMode ?? true;
    this.xrayMode = false;
    this.view = 'front';
    this.currentExercise = null;
    this.currentAnim = 'idle_breathing';
    this.selectedMuscleId = null;
    this.primarySet = new Set();
    this.secondarySet = new Set();

    this.animClock = 0;
    this.lastTimestamp = 0;
    this.lastPhase = '';
    this.popupText = '';
    this.popupTimer = 0;
    this.popupColor = '#fef08a';
    this.currentPhase = '';
    this.currentP = 0;
    this.hitboxes = [];
    this.bones = [];
    this.mentorDeck = [];
    this.mentorIndex = 0;
    this.mentorSlot = -1;
    this.currentMentorItem = null;
    this.disposed = false;
    this._rebuildMentorDeck();

    // Parallax state
    this.panX = 0;
    this.panY = 0;
    this.targetPanX = 0;
    this.targetPanY = 0;
    this.dragging = false;
    this.dragStart = { x: 0, y: 0, panX: 0, panY: 0 };

    // Ambient particles (Home: sakura petals | Gym: sunbeam chalk/dust motes)
    this.petals = Array.from({ length: 18 }, (_, i) => ({
      x: (i * 31) % VW,
      y: (i * 23) % VH,
      vx: -14 - (i % 5) * 4,
      vy: 10 + (i % 4) * 3,
      size: i % 3 === 0 ? 4 : 3,
      col: i % 3 === 0 ? '#fde68a' : (i % 2 === 0 ? '#fecdd3' : '#fdba74')
    }));
    this.motes = Array.from({ length: 22 }, (_, i) => ({
      x: (i * 29) % VW,
      y: (i * 19) % VH,
      vx: -4 + (i % 3) * 3,
      vy: -6 - (i % 4) * 2,
      size: i % 4 === 0 ? 3 : 2,
      alpha: 0.35 + (i % 5) * 0.12
    }));
    this.sweats = [];
    this.slashTrail = [];

    // Offscreen HD 16-bit virtual pixel canvas
    this.vCanvas = document.createElement('canvas');
    this.vCanvas.width = VW;
    this.vCanvas.height = VH;
    this.vCtx = this.vCanvas.getContext('2d');
    this.vCtx.imageSmoothingEnabled = false;

    // Visible display canvas
    this.canvas = document.createElement('canvas');
    this.canvas.style.display = 'block';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.imageRendering = 'pixelated';
    this.canvas.style.touchAction = 'none';
    this.canvas.style.cursor = 'grab';
    this.ctx = this.canvas.getContext('2d');

    this.layers = {
      // Home Dojo
      sky: null, skyMackenyu: null, mountains: null, floor: null,
      // Iron Gym
      gymWall: null, gymPoster: null, gymRacks: null, gymFloor: null
    };
    this._loadLayers();
    this._bindEvents();
    if (container) this.mountTo(container);
    this._loop(performance.now());
  }

  _loadLayers() {
    const load = (src, key, mode) => {
      const img = new Image();
      img.onload = () => {
        try {
          if (mode === 'portraitFade') this.layers[key] = keyOutPortrait(img, true);
          else if (mode === 'portraitSolid') this.layers[key] = keyOutPortrait(img, false);
          else if (mode === 'sky') this.layers[key] = keyOutTopSky(img);
          else this.layers[key] = img;
        } catch {
          this.layers[key] = img;
        }
      };
      img.src = src;
    };
    // Home Dojo layers
    load('./assets/dojo/layer1-sky-sun.png', 'sky', 'none');
    load('./assets/dojo/layer1b-sky-mackenyu.png', 'skyMackenyu', 'portraitFade');
    load('./assets/dojo/layer1b-sky-mackenyu.png', 'gymPoster', 'portraitSolid');
    load('./assets/dojo/layer2-mountains.png', 'mountains', 'sky');
    load('./assets/dojo/layer3-dojo-floor.png', 'floor', 'sky');
    // Iron Gym layers
    load('./assets/gym/layer1-gym-wall.png', 'gymWall', 'none');
    load('./assets/gym/layer2-gym-racks.png', 'gymRacks', 'sky');
    load('./assets/gym/layer3-gym-floor.png', 'gymFloor', 'sky');
  }

  setSceneMode(mode) {
    this.sceneMode = mode === 'gym' ? 'gym' : 'home';
    this._rebuildMentorDeck();
  }

  _buildMentorPool() {
    const baseTaunts = this.sceneMode === 'gym' ? GYM_TAUNTS : HOME_TAUNTS;
    const toTaunt = (text) => ({
      type: 'taunt',
      border: '#d97706',
      bg: '#fffbeb',
      textColor: '#1c1917',
      text
    });

    const ex = this.currentExercise;
    if (!ex) {
      return shuffleArray(baseTaunts.map(toTaunt));
    }

    const pool = [];
    if (Array.isArray(ex.cuesDo)) {
      for (const cue of ex.cuesDo) {
        if (cue) pool.push({ type: 'do', border: '#16a34a', bg: '#f0fdf4', textColor: '#14532d', text: `✅ ${cue}` });
      }
    }
    if (Array.isArray(ex.cuesDont)) {
      for (const cue of ex.cuesDont) {
        if (cue) pool.push({ type: 'dont', border: '#e11d48', bg: '#fff1f2', textColor: '#881337', text: `⚠️ ${cue}` });
      }
    }
    if (ex.breathing) {
      pool.push({ type: 'breath', border: '#0284c7', bg: '#f0f9ff', textColor: '#0c4a6e', text: `💨 ${ex.breathing}` });
    }
    const pickedTaunts = shuffleArray(baseTaunts).slice(0, 2);
    for (const t of pickedTaunts) pool.push(toTaunt(t));
    return shuffleArray(pool);
  }

  _rebuildMentorDeck() {
    const prevText = this.currentMentorItem?.text || '';
    const deck = this._buildMentorPool();
    if (deck.length > 1 && deck[0].text === prevText) {
      const swap = deck[0];
      deck[0] = deck[1];
      deck[1] = swap;
    }
    this.mentorDeck = deck;
    this.mentorIndex = 0;
    this.mentorSlot = -1;
    this.currentMentorItem = deck[0] || null;
  }

  _getMentorItem(t) {
    const slot = Math.floor(t / MENTOR_SLOT_SEC);
    if (slot !== this.mentorSlot) {
      if (this.mentorSlot === -1) {
        // First line after switching exercise/scene
        if (!this.mentorDeck.length) this._rebuildMentorDeck();
        this.currentMentorItem = this.mentorDeck[0] || null;
        this.mentorIndex = 0;
      } else {
        this.mentorIndex += 1;
        if (this.mentorIndex >= this.mentorDeck.length) {
          this._rebuildMentorDeck();
        } else {
          this.currentMentorItem = this.mentorDeck[this.mentorIndex];
        }
      }
      this.mentorSlot = slot;
    }
    return this.currentMentorItem;
  }

  _bindEvents() {
    this.canvas.addEventListener('pointerdown', (e) => {
      this.dragging = true;
      this.dragStart = { x: e.clientX, y: e.clientY, panX: this.targetPanX, panY: this.targetPanY };
      this.canvas.style.cursor = 'grabbing';
    });

    window.addEventListener('pointermove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      if (this.dragging) {
        const dx = (e.clientX - this.dragStart.x) / Math.max(120, rect.width);
        const dy = (e.clientY - this.dragStart.y) / Math.max(120, rect.height);
        this.targetPanX = Math.max(-1, Math.min(1, this.dragStart.panX - dx * 2.2));
        this.targetPanY = Math.max(-0.6, Math.min(0.6, this.dragStart.panY - dy * 1.4));
      } else if (rect.width > 0 && e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
        this.targetPanX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.7;
        this.targetPanY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.22;
      }
    });

    window.addEventListener('pointerup', (e) => {
      if (!this.dragging) return;
      this.dragging = false;
      this.canvas.style.cursor = 'grab';
      const moved = Math.hypot(e.clientX - this.dragStart.x, e.clientY - this.dragStart.y);
      if (moved < 6) this._handleTap(e);
    });

    if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
      window.addEventListener('deviceorientation', (e) => {
        if (this.dragging || e.gamma === null) return;
        this.targetPanX = Math.max(-0.9, Math.min(0.9, e.gamma / 28));
      });
    }
  }

  _handleTap(event) {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const { dw, dh, ox, oy } = this._getBlitRect(rect.width, rect.height);
    const vx = ((event.clientX - rect.left) - ox) * (VW / dw);
    const vy = ((event.clientY - rect.top) - oy) * (VH / dh);

    for (let i = this.hitboxes.length - 1; i >= 0; i--) {
      const b = this.hitboxes[i];
      if (vx >= b.x - 6 && vx <= b.x + b.w + 6 && vy >= b.y - 6 && vy <= b.y + b.h + 6) {
        this.selectMuscle(b.id);
        this.onMuscleSelect(b.id);
        this.popupText = 'CHECK!';
        this.popupColor = '#4ade80';
        this.popupTimer = 0.75;
        return;
      }
    }
  }

  mountTo(containerEl) {
    if (!containerEl || this.container === containerEl) return;
    if (this._resizeObserver) this._resizeObserver.disconnect();
    this.container = containerEl;
    containerEl.innerHTML = '';
    containerEl.appendChild(this.canvas);
    this._resize();
    this._resizeObserver = new ResizeObserver(() => this._resize());
    this._resizeObserver.observe(containerEl);
  }

  _resize() {
    if (!this.container) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(120, Math.floor(this.container.clientWidth));
    const h = Math.max(160, Math.floor(this.container.clientHeight));
    this.canvas.width = Math.floor(w * dpr);
    this.canvas.height = Math.floor(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = false;
    this.displayW = w;
    this.displayH = h;
  }

  _getBlitRect(w, h) {
    const targetAspect = VW / VH;
    const aspect = w / h;
    let dw, dh, ox, oy;
    if (aspect > targetAspect) {
      dh = h;
      dw = h * targetAspect;
      ox = (w - dw) / 2;
      oy = 0;
    } else {
      dw = w;
      dh = w / targetAspect;
      ox = 0;
      oy = (h - dh) / 2;
    }
    return { dw, dh, ox, oy };
  }

  setPhysiqueLevel(level) { this.physiqueLevel = Math.max(0, Math.min(1, Number(level))); }
  setZoroMode(enabled) { this.zoroMode = Boolean(enabled); }
  setXrayMode(enabled) { this.xrayMode = Boolean(enabled); }
  setPlaying(playing) { this.playing = Boolean(playing); }
  setSpeed(speed) { this.speed = Number(speed) || 1.0; }

  setViewPreset(name) {
    if (name === 'front' || name === 'side' || name === 'back') this.view = name;
    else if (name === 'hero' || name === 'center' || name === 'reset') {
      this.view = 'front';
      this.resetParallax();
    }
  }
  setCameraPreset(name) { this.setViewPreset(name); }
  resetParallax() { this.targetPanX = 0; this.targetPanY = 0; }

  selectMuscle(muscleId) {
    this.selectedMuscleId = muscleId;
    if (['lats', 'upper_back', 'hamstrings'].includes(muscleId)) this.view = 'back';
    else if (['glutes', 'delts_rear', 'triceps'].includes(muscleId) && this.view === 'front') this.view = 'back';
    else if (['chest_upper', 'chest_mid', 'abs', 'quads', 'biceps'].includes(muscleId) && this.view === 'back') this.view = 'front';
  }

  clearExercise() {
    this.currentExercise = null;
    this.currentAnim = 'idle_breathing';
    this.primarySet.clear();
    this.secondarySet.clear();
    this.lastPhase = '';
    this.popupText = '';
    this.view = 'front';
    this._rebuildMentorDeck();
  }

  setExercise(ex) {
    if (!ex) { this.clearExercise(); return; }
    this.currentExercise = ex;
    this.currentAnim = ex.anim || 'idle_breathing';
    this.selectedMuscleId = null;
    this.primarySet = new Set(ex.primary || []);
    this.secondarySet = new Set(ex.secondary || []);
    this.animClock = 0;
    this.lastPhase = '';
    this.sweats = [];
    this.slashTrail = [];
    this._rebuildMentorDeck();

    const backAnims = new Set(['wide_pullup', 'towel_row', 'rear_delt_fly', 'band_face_pull']);
    const sideAnims = new Set([
      'decline_pushup', 'diamond_pushup', 'pike_pushup', 'db_row',
      'romanian_deadlift', 'bulgarian_split_squat', 'hollow_plank',
      'kyokushin_sprawl', 'incline_db_press_30', 'incline_db_press_45',
      'goblet_squat', 'floor_db_press', 'chair_dips'
    ]);
    if (backAnims.has(this.currentAnim)) this.view = 'back';
    else if (sideAnims.has(this.currentAnim)) this.view = 'side';
    else this.view = 'front';
  }

  _evalTempo(tSec) {
    const tempo = this.currentExercise?.tempo || { ecc: 2.2, pauseBottom: 0.4, con: 1.2, pauseTop: 0.5 };
    const ecc = Math.max(0.5, Math.min(3.6, Number(tempo.ecc) || 2));
    const pb = Math.max(0, Math.min(1.6, Number(tempo.pauseBottom) || 0.3));
    const con = Math.max(0.5, Math.min(2.6, Number(tempo.con) || 1.2));
    const pt = Math.max(0, Math.min(2.4, Number(tempo.pauseTop) || 0.4));
    const total = ecc + pb + con + pt;
    const u = tSec % total;
    const ease = (x) => x * x * (3 - 2 * x);
    if (u < ecc) return { p: 1 - ease(u / ecc), phase: 'ecc', label: 'ลงช้า (Eccentric)' };
    if (u < ecc + pb) return { p: 0, phase: 'pauseBottom', label: 'ค้างยืด (Stretch)' };
    if (u < ecc + pb + con) return { p: ease((u - ecc - pb) / con), phase: 'con', label: 'ออกแรง! (Concentric)' };
    return { p: 1, phase: 'pauseTop', label: 'บีบค้าง! (Peak Hold)' };
  }

  _muscleColor(id, pulse) {
    if (this.selectedMuscleId === id) return pulse > 0.5 ? PAL.selectedHi : PAL.selected;
    if (this.primarySet.has(id)) return pulse > 0.62 ? PAL.primaryHi : PAL.primary;
    if (this.secondarySet.has(id)) return pulse > 0.65 ? PAL.secondaryHi : PAL.secondary;
    return null;
  }

  // ---- HD 16-bit Sprite Grid Primitives (P = 2) ----
  _box(ctx, gx, gy, w, h, fill, outline = true, muscleId = null, hi = null, shade = null) {
    const x = Math.round(gx) * P;
    const y = Math.round(gy) * P;
    const pw = Math.max(1, Math.round(w)) * P;
    const ph = Math.max(1, Math.round(h)) * P;
    if (outline) {
      ctx.fillStyle = PAL.ink;
      ctx.fillRect(x - P, y - P, pw + P * 2, ph + P * 2);
    }
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, pw, ph);
    if (hi) {
      ctx.fillStyle = hi;
      ctx.fillRect(x, y, pw, Math.min(P, ph));
      ctx.fillRect(x, y, Math.min(P, pw), Math.max(P, ph - P));
    }
    if (shade) {
      ctx.fillStyle = shade;
      ctx.fillRect(x, y + ph - P, pw, P);
      ctx.fillRect(x + pw - P, y, P, ph);
    }
    if (muscleId) this.hitboxes.push({ id: muscleId, x, y, w: pw, h: ph });
  }

  _seg(ctx, x0, y0, x1, y1, fill, thickCells = 4, outline = true, hi = null, shade = null, muscleId = null) {
    let ix0 = Math.round(x0), iy0 = Math.round(y0);
    const ix1 = Math.round(x1), iy1 = Math.round(y1);
    const dx = Math.abs(ix1 - ix0), dy = Math.abs(iy1 - iy0);
    const sx = ix0 < ix1 ? 1 : -1, sy = iy0 < iy1 ? 1 : -1;
    let err = dx - dy;
    const pts = [];
    for (let guard = 0; guard < 180; guard++) {
      pts.push([ix0, iy0]);
      if (ix0 === ix1 && iy0 === iy1) break;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; ix0 += sx; }
      if (e2 < dx) { err += dx; iy0 += sy; }
    }
    const off = Math.floor(thickCells / 2);
    if (outline) {
      ctx.fillStyle = PAL.ink;
      for (const [px, py] of pts) {
        ctx.fillRect((px - off - 1) * P, (py - off - 1) * P, (thickCells + 2) * P, (thickCells + 2) * P);
      }
    }
    ctx.fillStyle = fill;
    for (const [px, py] of pts) {
      ctx.fillRect((px - off) * P, (py - off) * P, thickCells * P, thickCells * P);
    }
    if (hi) {
      ctx.fillStyle = hi;
      for (const [px, py] of pts) {
        ctx.fillRect((px - off) * P, (py - off) * P, P, P);
      }
    }
    if (shade) {
      ctx.fillStyle = shade;
      for (const [px, py] of pts) {
        ctx.fillRect((px - off + thickCells - 1) * P, (py - off + thickCells - 1) * P, P, P);
      }
    }
    if (muscleId) {
      const minX = (Math.min(x0, x1) - off) * P;
      const minY = (Math.min(y0, y1) - off) * P;
      const maxX = (Math.max(x0, x1) - off + thickCells) * P;
      const maxY = (Math.max(y0, y1) - off + thickCells) * P;
      this.hitboxes.push({ id: muscleId, x: minX, y: minY, w: maxX - minX, h: maxY - minY });
    }
  }

  // Tiny semi-transparent soul wisp escaping mouth during grueling peak holds!
  _drawTinySoul(ctx, mouthGx, mouthGy, progress, dirX = 1) {
    const bobX = Math.sin(progress * Math.PI * 2) * 1.4;
    const rise = Math.sin(progress * Math.PI) * 10;
    const sx = Math.round(mouthGx + dirX * (4 + rise * 0.45) + bobX);
    const sy = Math.round(mouthGy - rise);
    const ox = sx * P;
    const oy = sy * P;

    ctx.save();
    ctx.globalAlpha = 0.84;
    // Outer ink outline
    ctx.fillStyle = PAL.inkPure;
    ctx.fillRect(ox - P, oy - P, 7 * P, 8 * P);
    ctx.fillRect(ox, oy + 7 * P, 5 * P, 2 * P);
    // White ghostly wisp body
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(ox, oy, 5 * P, 6 * P);
    ctx.fillRect(ox + P, oy + 6 * P, 3 * P, 2 * P);
    // Soft cyan tint bottom
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(ox + P, oy + 5 * P, 3 * P, P);
    // Tiny cute soul eyes
    ctx.fillStyle = PAL.inkPure;
    ctx.fillRect(ox + P, oy + 2 * P, P, P);
    ctx.fillRect(ox + 3 * P, oy + 2 * P, P, P);
    ctx.restore();
  }

  // Feature 4: Cute Corner Mascot Cat (Home Dojo loafer / Iron Gym headband cat!)
  _drawCornerMascot(ctx, t) {
    const isGym = this.sceneMode === 'gym';
    const gx = isGym
      ? 182 - Math.round(this.panX * 21)
      : 186 - Math.round(this.panX * 22);
    const gy = FLOOR_GY;
    const wag = Math.round(Math.sin(t * (isGym ? 4.4 : 2.8)) * 2);
    const blink = (t % 4.0) > 3.72;

    // Ground contact shadow
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect((gx - 2) * P, gy * P, 18 * P, 2 * P);

    if (!isGym) {
      // Home Dojo: Lazy orange tabby cat loafing on the wooden veranda!
      // Wagging tail
      this._seg(ctx, gx + 12, gy - 3, gx + 16, gy - 7 + wag, '#f97316', 2, true, '#fdba74', '#9a3412');
      // Loaf body
      this._box(ctx, gx, gy - 6, 13, 6, '#f97316', true, null, '#fdba74', '#c2410c');
      // Tabby back stripes
      ctx.fillStyle = '#9a3412';
      ctx.fillRect((gx + 5) * P, (gy - 6) * P, P, 3 * P);
      ctx.fillRect((gx + 8) * P, (gy - 6) * P, P, 3 * P);
      // Cream chest tuck
      ctx.fillStyle = '#ffedd5';
      ctx.fillRect((gx + 1) * P, (gy - 3) * P, 3 * P, 2 * P);
      // Little head + ears
      this._box(ctx, gx - 2, gy - 11, 7, 6, '#f97316', true, null, '#fdba74', '#c2410c');
      this._box(ctx, gx - 2, gy - 13, 2, 2, '#f97316', true);
      this._box(ctx, gx + 3, gy - 13, 2, 2, '#f97316', true);
      // Eyes (sleepy blink)
      ctx.fillStyle = PAL.inkPure;
      if (blink) {
        ctx.fillRect((gx - 1) * P, (gy - 8) * P, 2 * P, P);
        ctx.fillRect((gx + 2) * P, (gy - 8) * P, 2 * P, P);
      } else {
        ctx.fillRect((gx - 1) * P, (gy - 9) * P, P, 2 * P);
        ctx.fillRect((gx + 3) * P, (gy - 9) * P, P, 2 * P);
      }
      // Tiny floating pixel 'z'
      const zRise = Math.round((t * 8) % 14);
      const zx = (gx - 5) * P;
      const zy = (gy - 15 - zRise * 0.5) * P;
      ctx.fillStyle = 'rgba(254, 240, 138, 0.85)';
      ctx.fillRect(zx, zy, 5, 1.5);
      ctx.fillRect(zx + 2, zy + 2, 2, 1.5);
      ctx.fillRect(zx, zy + 4, 5, 1.5);
    } else {
      // Iron Gym: Sitting orange cat wearing a green Zoro headband lifting a mini 1kg dumbbell!
      const curl = Math.round((Math.sin(t * 4.0) * 0.5 + 0.5) * 4);
      // Flicking tail
      this._seg(ctx, gx + 8, gy - 3, gx + 13, gy - 8 + wag, '#f97316', 2, true, '#fdba74', '#9a3412');
      // Sitting body
      this._box(ctx, gx, gy - 9, 9, 9, '#f97316', true, null, '#fdba74', '#c2410c');
      ctx.fillStyle = '#ffedd5';
      ctx.fillRect((gx + 2) * P, (gy - 6) * P, 5 * P, 5 * P);
      // Head + ears
      this._box(ctx, gx, gy - 16, 9, 7, '#f97316', true, null, '#fdba74', '#c2410c');
      this._box(ctx, gx, gy - 18, 2, 2, '#f97316', true);
      this._box(ctx, gx + 7, gy - 18, 2, 2, '#f97316', true);
      // Iconic green Zoro headband!
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(gx * P, (gy - 15) * P, 9 * P, 2 * P);
      ctx.fillStyle = '#14532d';
      ctx.fillRect((gx + 9) * P, (gy - 15) * P, 2 * P, 2 * P);
      ctx.fillRect((gx + 10) * P, (gy - 14) * P, 2 * P, P);
      // Determined cat eyes
      ctx.fillStyle = PAL.inkPure;
      ctx.fillRect((gx + 2) * P, (gy - 12) * P, P, blink ? P : 2 * P);
      ctx.fillRect((gx + 6) * P, (gy - 12) * P, P, blink ? P : 2 * P);
      // Mini curling paw + 1kg pixel dumbbell!
      const px = gx - 3;
      const py = gy - 5 - curl;
      this._box(ctx, px, py, 3, 3, '#ffedd5', true);
      this._box(ctx, px - 3, py - 1, 2, 4, '#334155', true);
      this._box(ctx, px + 2, py - 1, 2, 4, '#334155', true);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect((px - 1) * P, py * P, 3 * P, P);
    }
  }

  // Detailed 16-bit Chunky Kunio Fist with knuckles & thumb!
  _drawFist(ctx, gx, gy, muscleId = null) {
    this._box(ctx, gx - 5, gy - 5, 10, 9, PAL.skin, true, muscleId, PAL.skinHi, PAL.skinShade);
    // Knuckle crease lines
    ctx.fillStyle = PAL.skinShade;
    ctx.fillRect(Math.round(gx - 3) * P, Math.round(gy - 1) * P, P, 3 * P);
    ctx.fillRect(Math.round(gx) * P, Math.round(gy - 1) * P, P, 3 * P);
    ctx.fillRect(Math.round(gx + 3) * P, Math.round(gy - 1) * P, P, 3 * P);
    // Thumb bump
    this._box(ctx, gx - 4, gy + 2, 5, 3, PAL.skinMid, true, null, PAL.skin, null);
  }

  // Detailed 16-bit Hex Dumbbell with emerald accent stripe
  _drawDumbbell(ctx, gx, gy, vertical = false) {
    if (vertical) {
      this._box(ctx, gx - 2, gy - 8, 4, 16, PAL.steel, true, null, PAL.steelHi, PAL.steelDark);
      this._box(ctx, gx - 6, gy - 12, 12, 6, PAL.steelDeep, true, null, PAL.steel, PAL.inkPure);
      this._box(ctx, gx - 6, gy + 6, 12, 6, PAL.steelDeep, true, null, PAL.steel, PAL.inkPure);
      ctx.fillStyle = PAL.cable;
      ctx.fillRect(Math.round(gx - 5) * P, Math.round(gy - 10) * P, 10 * P, P);
      ctx.fillRect(Math.round(gx - 5) * P, Math.round(gy + 8) * P, 10 * P, P);
    } else {
      this._box(ctx, gx - 8, gy - 2, 16, 4, PAL.steel, true, null, PAL.steelHi, PAL.steelDark);
      this._box(ctx, gx - 12, gy - 6, 5, 12, PAL.steelDeep, true, null, PAL.steel, PAL.inkPure);
      this._box(ctx, gx + 7, gy - 6, 5, 12, PAL.steelDeep, true, null, PAL.steel, PAL.inkPure);
      ctx.fillStyle = PAL.cable;
      ctx.fillRect(Math.round(gx - 11) * P, Math.round(gy - 4) * P, P, 8 * P);
      ctx.fillRect(Math.round(gx + 10) * P, Math.round(gy - 4) * P, P, 8 * P);
    }
  }

  // Detailed 16-bit Katana with gold Tsuba & sparkling blade!
  _drawKatana(ctx, gx, gy, angleRad) {
    const len = 34;
    const bx = gx + Math.cos(angleRad) * len;
    const by = gy + Math.sin(angleRad) * len;
    const hx = gx - Math.cos(angleRad) * 9;
    const hy = gy - Math.sin(angleRad) * 9;
    this._seg(ctx, hx, hy, gx, gy, PAL.haramakiShade, 3, true, PAL.haramaki, null);
    this._seg(ctx, gx, gy, bx, by, PAL.blade, 2, true, PAL.white, PAL.bladeShade);
    this._box(ctx, gx - 3, gy - 3, 6, 6, PAL.gold, true, null, PAL.goldHi, PAL.goldShade);
    return { bx: bx * P, by: by * P };
  }

  // Detailed 16-bit Retro High-Top Sneakers
  _drawShoe(ctx, gx, gy, flip = false) {
    this._box(ctx, gx, gy, 13, 6, PAL.shorts, true, null, PAL.shortsHi, PAL.inkPure);
    ctx.fillStyle = PAL.white;
    ctx.fillRect(Math.round(gx) * P, Math.round(gy + 5) * P, 13 * P, P);
    ctx.fillStyle = PAL.gold;
    const tx = flip ? gx + 2 : gx + 8;
    ctx.fillRect(Math.round(tx) * P, Math.round(gy + 2) * P, 3 * P, 2 * P);
  }

  // ---- High-Detail 16-Bit Chibi Kunio-Zoro Head (River City Girls style!) ----
  _drawHead(ctx, gx, gy, expr, view, t) {
    const w = 28;
    const h = 24;
    const x = Math.round(gx - w / 2);
    const y = Math.round(gy - h);

    // 3-Tone Hair palettes
    const hHi = this.zoroMode ? PAL.hairZoroHi : PAL.hairKunioHi;
    const hMain = this.zoroMode ? PAL.hairZoro : PAL.hairKunio;
    const hMid = this.zoroMode ? PAL.hairZoroMid : PAL.hairKunio;
    const hSh = this.zoroMode ? PAL.hairZoroShade : PAL.hairKunioShade;

    // Face shape with rounded 16-bit jaw & bold ink outline
    this._box(ctx, x, y, w, h, PAL.skin, true, null, PAL.skinHi, PAL.skinShade);
    // Warm golden rim on top forehead & cheek curve
    ctx.fillStyle = PAL.skinHi;
    ctx.fillRect((x + 3) * P, (y + 1) * P, (w - 6) * P, 2 * P);
    // Ear(s)
    if (view === 'front') {
      this._box(ctx, x - 3, y + 10, 3, 6, PAL.skinMid, true, null, PAL.skin, PAL.skinShade);
      this._box(ctx, x + w, y + 10, 3, 6, PAL.skinMid, true, null, PAL.skin, PAL.skinShade);
    } else if (view === 'side') {
      this._box(ctx, x + 2, y + 10, 4, 6, PAL.skinMid, true, null, PAL.skin, PAL.skinShade);
    }

    // Back View — Full spiky hair / glossy pompadour!
    if (view === 'back') {
      this._box(ctx, x - 2, y - 6, w + 4, h + 1, hMain, true, null, hHi, hSh);
      ctx.fillStyle = hSh;
      ctx.fillRect((x - 1) * P, (y + h - 7) * P, (w + 2) * P, 5 * P);
      if (this.zoroMode) {
        [[-4, -8, 8, 8], [5, -13, 8, 10], [15, -12, 8, 10], [23, -7, 8, 8]].forEach(([ox, oy, sw, sh]) => {
          this._box(ctx, x + ox, y + oy, sw, sh, hMain, true, null, hHi, hSh);
        });
      }
      // Subtle nape
      this._box(ctx, x + 6, y + h - 3, w - 12, 4, PAL.skinMid, false);
      return;
    }

    // Hair Cap + Classic Spikes (Zoro) OR Glossy Pompadour (Kunio!)
    if (this.zoroMode) {
      this._box(ctx, x - 2, y - 6, w + 4, 12, hMain, true, null, hHi, hSh);
      const spikes = view === 'side'
        ? [[-5, -7, 8, 8], [2, -13, 9, 10], [11, -12, 9, 9], [19, -9, 9, 8]]
        : [[-5, -8, 8, 8], [2, -14, 9, 11], [10, -15, 10, 12], [19, -11, 9, 9], [25, -6, 7, 7]];
      spikes.forEach(([ox, oy, sw, sh]) => {
        this._box(ctx, x + ox, y + oy, sw, sh, hMain, true, null, hHi, hSh);
      });
      // Spiky hair shadow bangs across forehead
      ctx.fillStyle = hMid;
      ctx.fillRect((x + 2) * P, (y + 5) * P, 5 * P, 3 * P);
      ctx.fillRect((x + 11) * P, (y + 5) * P, 6 * P, 2 * P);
      ctx.fillRect((x + 21) * P, (y + 5) * P, 5 * P, 3 * P);
      // 3 Detailed Gold Earrings on left ear!
      const ex = view === 'side' ? x + 2 : x - 3;
      [15, 18, 21].forEach(ey => {
        this._box(ctx, ex, y + ey, 2, 2, PAL.gold, true, null, PAL.goldHi, PAL.goldShade);
      });
    } else {
      // Iconic Glossy Black Kunio Pompadour (Ref 1 & 2!)
      const pxOff = view === 'side' ? 4 : -1;
      this._box(ctx, x - 3, y - 8, w + 4 + (view === 'side' ? 3 : 0), 14, hMain, true, null, hHi, hSh);
      this._box(ctx, x + pxOff, y - 10, view === 'side' ? 28 : 18, 9, hMain, true, null, hHi, null);
      // Crisp 16-bit hair sheen highlight strip
      ctx.fillStyle = hHi;
      ctx.fillRect((x + 2) * P, (y - 6) * P, 12 * P, 2 * P);
      // Sideburn strip
      this._box(ctx, x - 1, y + 4, 4, 9, hSh, false);
      if (view === 'front') this._box(ctx, x + w - 3, y + 4, 4, 9, hSh, false);
    }

    // Cheeky 16-bit Face Expressions!
    const isEffort = expr === 'grit' || expr === 'roar';
    const blink = expr === 'blink';

    if (view === 'front') {
      const eyeY = y + 9;
      if (blink) {
        ctx.fillStyle = PAL.ink;
        ctx.fillRect((x + 4) * P, (eyeY + 3) * P, 8 * P, 2 * P);
        ctx.fillRect((x + 16) * P, (eyeY + 3) * P, 8 * P, 2 * P);
      } else {
        // Big crisp white Kunio eyes with black frame
        this._box(ctx, x + 3, eyeY, 9, 6, PAL.white, true);
        this._box(ctx, x + 16, eyeY, 9, 6, PAL.white, true);
        // Subtle lower sclera shading
        ctx.fillStyle = PAL.eyeShadow;
        ctx.fillRect((x + 3) * P, (eyeY + 5) * P, 9 * P, P);
        ctx.fillRect((x + 16) * P, (eyeY + 5) * P, 9 * P, P);
        // Fierce square pupils + white sparkle catchlight
        ctx.fillStyle = PAL.inkPure;
        ctx.fillRect((x + 8) * P, (eyeY + 1) * P, 4 * P, 4 * P);
        ctx.fillRect((x + 16) * P, (eyeY + 1) * P, 4 * P, 4 * P);
        ctx.fillStyle = PAL.white;
        ctx.fillRect((x + 8) * P, (eyeY + 1) * P, P, P);
        ctx.fillRect((x + 16) * P, (eyeY + 1) * P, P, P);
      }

      // Iconic bold slanted Kunio V-brows!
      const drop = isEffort ? 3 : 1;
      this._seg(ctx, x + 2, eyeY - 2, x + 12, eyeY + drop, PAL.inkPure, 2, false);
      this._seg(ctx, x + 26, eyeY - 2, x + 16, eyeY + drop, PAL.inkPure, 2, false);

      // Cute anime battle vein (💢) on forehead during peak effort!
      if (isEffort) {
        ctx.fillStyle = PAL.vein;
        ctx.fillRect((x + 21) * P, (y + 3) * P, 2 * P, 2 * P);
        ctx.fillRect((x + 24) * P, (y + 3) * P, 2 * P, 2 * P);
        ctx.fillRect((x + 22) * P, (y + 5) * P, 3 * P, P);
        // Rosy battle cheeks
        ctx.fillStyle = PAL.blush;
        ctx.fillRect((x + 2) * P, (y + 16) * P, 4 * P, 2 * P);
        ctx.fillRect((x + 22) * P, (y + 16) * P, 4 * P, 2 * P);
      }

      // Mouth: iconic Kunio [■  ■] grit / wide up-taunt roar / cool smirk
      if (expr === 'roar') {
        this._box(ctx, x + 6, y + 16, 16, 7, PAL.white, true);
        ctx.fillStyle = '#991b1b';
        ctx.fillRect((x + 8) * P, (y + 18) * P, 12 * P, 3 * P);
        ctx.fillStyle = PAL.blush;
        ctx.fillRect((x + 10) * P, (y + 20) * P, 8 * P, P);
      } else if (expr === 'grit') {
        this._box(ctx, x + 6, y + 16, 16, 6, PAL.white, true);
        ctx.fillStyle = PAL.inkPure;
        ctx.fillRect((x + 6) * P, (y + 19) * P, 16 * P, P);
        ctx.fillRect((x + 10) * P, (y + 16) * P, P, 6 * P);
        ctx.fillRect((x + 14) * P, (y + 16) * P, P, 6 * P);
        ctx.fillRect((x + 18) * P, (y + 16) * P, P, 6 * P);
      } else {
        // Confident smirk + tiny nose line
        ctx.fillStyle = PAL.skinShade;
        ctx.fillRect((x + 13) * P, (y + 14) * P, 2 * P, 2 * P);
        ctx.fillStyle = PAL.inkPure;
        ctx.fillRect((x + 9) * P, (y + 19) * P, 10 * P, P);
        ctx.fillRect((x + 19) * P, (y + 18) * P, 2 * P, P);
      }

      // Subtle Zoro eye scar
      if (this.zoroMode) {
        ctx.fillStyle = PAL.scar;
        ctx.fillRect((x + 6) * P, (y + 7) * P, P, 10 * P);
      }
    } else {
      // Side profile (facing RIGHT)
      const ex = x + 16;
      const eyeY = y + 9;
      this._box(ctx, ex, eyeY, 9, 6, PAL.white, true);
      ctx.fillStyle = PAL.inkPure;
      ctx.fillRect((ex + 5) * P, (eyeY + 1) * P, 4 * P, 4 * P);
      ctx.fillStyle = PAL.white;
      ctx.fillRect((ex + 5) * P, (eyeY + 1) * P, P, P);
      this._seg(ctx, ex - 2, eyeY - 2, ex + 9, eyeY + (isEffort ? 2 : 0), PAL.inkPure, 2, false);
      if (isEffort) {
        this._box(ctx, x + 17, y + 16, 10, 6, PAL.white, true);
        ctx.fillStyle = PAL.inkPure;
        ctx.fillRect((x + 17) * P, (y + 19) * P, 10 * P, P);
        ctx.fillRect((x + 21) * P, (y + 16) * P, P, 6 * P);
      } else {
        ctx.fillStyle = PAL.inkPure;
        ctx.fillRect((x + 19) * P, (y + 19) * P, 8 * P, P);
        ctx.fillRect((x + 26) * P, (y + 18) * P, P, P);
      }
    }

    // ---- Feature 1 & 3: Clean Compact Manga Emotes (💢 / 💧 / nose steam / 👻 tiny soul) ----
    if (this.currentExercise) {
      const ph = this.currentPhase;
      if (ph === 'con') {
        // Compact floating 💢 pixel cross-vein beside top-right of head
        const vp = Math.sin(t * 24) > 0 ? -1 : 0;
        const vx = (x + w + 2) * P;
        const vy = (y - 4 + vp) * P;
        ctx.fillStyle = PAL.inkPure;
        ctx.fillRect(vx - 1, vy - 1, 7 * P + 2, 7 * P + 2);
        ctx.fillStyle = '#fff1f2';
        ctx.fillRect(vx, vy, 7 * P, 7 * P);
        ctx.fillStyle = PAL.vein;
        ctx.fillRect(vx + P, vy + P, 2 * P, 2 * P);
        ctx.fillRect(vx + 4 * P, vy + P, 2 * P, 2 * P);
        ctx.fillRect(vx + P, vy + 4 * P, 2 * P, 2 * P);
        ctx.fillRect(vx + 4 * P, vy + 4 * P, 2 * P, 2 * P);
        ctx.fillRect(vx + 2 * P, vy + 2 * P, 3 * P, 3 * P);

        // Two tiny white steam puffs drifting from nose/mouth (ฟู่~)
        const puffT = (t * 2.8) % 1;
        const pfDist = Math.round(puffT * 8);
        const pfY = y + 14 - Math.round(puffT * 3);
        ctx.save();
        ctx.globalAlpha = Math.max(0.15, 1 - puffT * 0.85);
        ctx.fillStyle = PAL.white;
        if (view === 'side') {
          ctx.fillRect((x + w + 2 + pfDist) * P, pfY * P, 3 * P, 2 * P);
          ctx.fillRect((x + w + 5 + pfDist) * P, (pfY - 2) * P, 2 * P, 2 * P);
        } else if (view === 'front') {
          ctx.fillRect((x - 4 - pfDist) * P, pfY * P, 3 * P, 2 * P);
          ctx.fillRect((x + w + 1 + pfDist) * P, pfY * P, 3 * P, 2 * P);
        }
        ctx.restore();
      } else if (ph === 'pauseBottom') {
        // Classic anime oversized blue sweat drop sliding down temple (💧)
        const slide = Math.round((t * 6) % 5);
        const sx = (x + w - 3) * P;
        const sy = (y + 3 + slide) * P;
        ctx.fillStyle = PAL.inkPure;
        ctx.fillRect(sx - 1, sy - 1, 4 * P + 2, 6 * P + 2);
        ctx.fillStyle = PAL.sweat;
        ctx.fillRect(sx + P, sy, 2 * P, 2 * P);
        ctx.fillRect(sx, sy + 2 * P, 4 * P, 3 * P);
        ctx.fillRect(sx + P, sy + 5 * P, 2 * P, P);
        ctx.fillStyle = PAL.white;
        ctx.fillRect(sx + P, sy + 2 * P, P, 2 * P);
      }

      // Feature 3: Tiny Soul Slip escaping mouth on grueling peak holds!
      const isHoldStress = ph === 'pauseTop'
        || this.currentAnim === 'hollow_plank'
        || (this.currentAnim === 'mackenyu_calf_raise' && this.currentP > 0.78);
      if (isHoldStress && view !== 'back') {
        const soulProg = (t * 1.15) % 1;
        const mx = view === 'side' ? x + w : x + Math.floor(w / 2) + 2;
        const my = y + 17;
        this._drawTinySoul(ctx, mx, my, soulProg, view === 'side' ? 1 : 1);
      }
    }
  }

  // ---- Cheeky Flickering Neon Sign for Iron Gym! ----
  _drawFlickeringNeonSign(ctx, x, y, t) {
    // Realistic erratic buzz/flicker pattern
    const p1 = Math.sin(t * 23) * Math.sin(t * 7.3);
    const mainDropout = (t % 7.5) > 6.5 && (t % 7.5) < 7.25;
    const brandOn = !mainDropout && (p1 > -0.68 || Math.sin(t * 53) > 0.2);

    const bw = 178;
    const bh = 36;
    // Steel mounting box + top chains
    ctx.fillStyle = '#090b10';
    ctx.fillRect(x - 4, y - 4, bw + 8, bh + 8);
    ctx.fillStyle = '#334155';
    ctx.fillRect(x - 2, y - 2, bw + 4, bh + 4);
    ctx.fillStyle = '#120f17';
    ctx.fillRect(x + 2, y + 2, bw - 4, bh - 4);
    ctx.fillStyle = '#475569';
    ctx.fillRect(x + 22, y - 20, 3, 18);
    ctx.fillRect(x + bw - 25, y - 20, 3, 18);

    // Outer neon border tube
    const borderCol = brandOn ? '#4ade80' : '#14532d';
    if (brandOn) {
      ctx.save();
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(x - 6, y - 6, bw + 12, bh + 12);
      ctx.restore();
    }
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 4, y + 4, bw - 8, bh - 8);

    // Centered buzzing neon text: "IRON DOJO GYM"
    ctx.save();
    ctx.font = 'bold 17px monospace';
    ctx.textAlign = 'center';
    if (brandOn) {
      ctx.fillStyle = 'rgba(74, 222, 128, 0.35)';
      ctx.fillText('IRON DOJO GYM', x + bw / 2, y + 25);
      ctx.fillStyle = '#86efac';
      ctx.fillText('IRON DOJO GYM', x + bw / 2, y + 24);
    } else {
      ctx.fillStyle = '#1f2937';
      ctx.fillText('IRON DOJO GYM', x + bw / 2, y + 24);
    }
    ctx.restore();

    // Occasional electric spark pixel when flickering off!
    if (!brandOn && Math.sin(t * 97) > 0.65) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 18, y + 16, 4, 4);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(x + 14, y + 20, 3, 3);
      ctx.fillRect(x + 23, y + 19, 3, 3);
    }
  }

  // ---- Crisp HD Auto-Wrapping Color-Coded RPG Mentor Speech Bubble ----
  _drawMentorBubble(ctx, x, y, t) {
    const item = this._getMentorItem(t);
    if (!item || !item.text) return;
    const localT = t % MENTOR_SLOT_SEC;
    if (localT > MENTOR_SHOW_SEC) return;

    ctx.save();
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'left';

    const maxTextW = 248;
    const lineH = 16;
    const padX = 10;
    const padY = 7;
    const lines = wrapThaiLines(ctx, item.text, maxTextW, 3);
    const widest = lines.reduce((m, l) => Math.max(m, ctx.measureText(l).width), 0);
    const bw = Math.max(76, Math.ceil(widest) + padX * 2);
    const bh = lines.length * lineH + padY * 2;
    const bx = Math.min(VW - bw - 8, Math.max(8, Math.round(x)));
    const by = Math.min(144 - bh, Math.max(6, Math.round(y)));

    // Crisp outer #000 border + inner colored accent border + tinted fill
    ctx.fillStyle = '#000000';
    ctx.fillRect(bx - 3, by - 3, bw + 6, bh + 6);
    ctx.fillStyle = item.border;
    ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
    ctx.fillStyle = item.bg;
    ctx.fillRect(bx + 1, by + 1, bw - 2, bh - 2);

    // Crisp pixel tail pointing down-left toward Zoro/Mackenyu
    ctx.fillStyle = '#000000';
    ctx.fillRect(bx + 8, by + bh + 1, 10, 5);
    ctx.fillRect(bx + 4, by + bh + 4, 6, 4);
    ctx.fillStyle = item.border;
    ctx.fillRect(bx + 9, by + bh - 1, 8, 5);
    ctx.fillStyle = item.bg;
    ctx.fillRect(bx + 10, by + bh - 2, 6, 4);

    // Smooth RPG typewriter reveal over the first 0.4s (box stays fixed so no jitter!)
    const fullChars = lines.reduce((sum, l) => sum + [...l].length, 0);
    let remaining = localT < MENTOR_TYPE_SEC
      ? Math.max(2, Math.floor(fullChars * (localT / MENTOR_TYPE_SEC)))
      : fullChars;

    ctx.fillStyle = item.textColor;
    for (let i = 0; i < lines.length; i++) {
      if (remaining <= 0) break;
      const chars = [...lines[i]];
      const showCount = Math.min(chars.length, remaining);
      ctx.fillText(chars.slice(0, showCount).join(''), bx + padX, by + padY + 11.5 + i * lineH);
      remaining -= chars.length;
    }
    ctx.restore();
  }

  // ---- Dual 3-Layer Parallax Background Renderer ----
  _drawBackground(ctx, t) {
    const drawParallax = (img, multX, multY, bleedX = 48, bleedY = 12) => {
      if (!img) return;
      const dx = -bleedX - this.panX * multX;
      const dy = -bleedY - this.panY * multY;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, Math.round(dx), Math.round(dy), VW + bleedX * 2, VH + bleedY * 2);
    };

    if (this.sceneMode === 'gym') {
      // Iron Gym fallback gradient
      ctx.fillStyle = '#18141a';
      ctx.fillRect(0, 0, VW, VH);

      // Layer 1: Industrial Brick Wall + Golden Sunset Windows (0.15x)
      drawParallax(this.layers.gymWall, 10, 4, 32, 8);

      // Flickering Cheeky Neon Sign on upper-center-right brick wall!
      this._drawFlickeringNeonSign(ctx, Math.round(215 - this.panX * 10), Math.round(18 - this.panY * 4), t);

      // Giant Framed Mackenyu Vinyl Poster mounted on Top-Left Brick Wall!
      const px = Math.round(14 - this.panX * 10);
      const py = Math.round(16 - this.panY * 4);
      const pSize = 152;
      // Overhead spotlight warm glow cone
      ctx.save();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.14)';
      ctx.beginPath();
      ctx.moveTo(px + pSize / 2 - 12, py - 8);
      ctx.lineTo(px + pSize / 2 + 12, py - 8);
      ctx.lineTo(px + pSize + 18, py + pSize + 16);
      ctx.lineTo(px - 18, py + pSize + 16);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      // Heavy steel & gold poster frame
      ctx.fillStyle = '#090b10';
      ctx.fillRect(px - 6, py - 6, pSize + 12, pSize + 12);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(px - 3, py - 3, pSize + 6, pSize + 6);
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(px, py, pSize, pSize);
      // Spotlight lamp fixture at top
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(px + pSize / 2 - 14, py - 12, 28, 7);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(px + pSize / 2 - 10, py - 6, 20, 3);
      // Poster graphic inside frame
      if (this.layers.gymPoster) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(this.layers.gymPoster, px + 2, py + 2, pSize - 4, pSize - 4);
      }
      // Corner rivets
      ctx.fillStyle = '#facc15';
      [[px - 1, py - 1], [px + pSize - 2, py - 1], [px - 1, py + pSize - 2], [px + pSize - 2, py + pSize - 2]]
        .forEach(([rx, ry]) => ctx.fillRect(rx, ry, 3, 3));
      // Cocky sparkle glint on poster Mackenyu!
      const spCycle = t % 3.4;
      if (spCycle < 0.45) {
        const sx = px + 88, sy = py + 47;
        const arm = spCycle < 0.22 ? 7 : 4;
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(sx - arm, sy, arm * 2 + 1, 2);
        ctx.fillRect(sx, sy - arm, 2, arm * 2 + 1);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sx, sy, 2, 2);
      }
      // Cheeky Gym Mentor bubble!
      this._drawMentorBubble(ctx, px + 112, py + 58, t);

      // Layer 2: Power Rack & Hex Dumbbell Row (0.45x)
      if (this.layers.gymRacks) drawParallax(this.layers.gymRacks, 24, 6, 44, 8);

      // Layer 3: Rubber Gym Floor, Steel Columns & Emerald Shaker (1.0x)
      if (this.layers.gymFloor) drawParallax(this.layers.gymFloor, 42, 8, 56, 8);
      else {
        ctx.fillStyle = '#1e1f24';
        ctx.fillRect(0, 268, VW, VH - 268);
        ctx.fillStyle = '#eab308';
        ctx.fillRect(0, 280, VW, 4);
      }
    } else {
      // ---- HOME MODE: Golden-Orange Outdoor Sunset Dojo ----
      const bands = ['#7c2d12', '#9a3412', '#c2410c', '#ea580c', '#f59e0b', '#fbbf24', '#fde68a'];
      const bandH = Math.ceil(VH / bands.length);
      for (let i = 0; i < bands.length; i++) {
        ctx.fillStyle = bands[i];
        ctx.fillRect(0, i * bandH, VW, bandH + 1);
      }

      // Layer 1: Golden-Orange Sky & Sun (0.15x)
      drawParallax(this.layers.sky, 10, 4, 32, 8);

      // Layer 1B: Giant Cheeky Sky Mackenyu-Zoro looming top-left!
      if (this.layers.skyMackenyu) {
        const bob = Math.round(Math.sin(t * 1.45) * 4);
        const mx = Math.round(-10 - this.panX * 18);
        const my = Math.round(4 - this.panY * 4 + bob);
        const mSize = 212;
        ctx.save();
        ctx.globalAlpha = 0.89;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(this.layers.skyMackenyu, mx, my, mSize, mSize);
        ctx.restore();

        const spCycle = t % 3.2;
        if (spCycle < 0.45) {
          const sx = mx + 123, sy = my + 65;
          const arm = spCycle < 0.22 ? 8 : 4;
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(sx - arm, sy, arm * 2 + 1, 2);
          ctx.fillRect(sx, sy - arm, 2, arm * 2 + 1);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(sx, sy, 2, 2);
        }
        this._drawMentorBubble(ctx, mx + 144, my + 16, t);
      }

      // Layer 2: Mount Fuji & Samurai Ridges (0.45x)
      if (this.layers.mountains) drawParallax(this.layers.mountains, 26, 6, 44, 8);

      // Layer 3: Wooden Dojo Veranda Deck & Bokken Rack (1.0x)
      if (this.layers.floor) drawParallax(this.layers.floor, 44, 8, 56, 8);
      else {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(0, 268, VW, VH - 268);
      }
    }
  }

  _drawAmbientParticles(ctx, dt) {
    if (this.sceneMode === 'gym') {
      // Golden sunlight chalk & dust motes floating in gym shafts
      for (const m of this.motes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < -4) { m.y = VH + 4; m.x = Math.random() * VW; }
        if (m.x < -4) m.x = VW + 4;
        if (m.x > VW + 4) m.x = -4;
        ctx.fillStyle = `rgba(254, 240, 138, ${m.alpha})`;
        ctx.fillRect(Math.round(m.x), Math.round(m.y), m.size, m.size);
      }
    } else {
      // Sakura petals & golden embers drifting across Sunset Dojo
      for (const p of this.petals) {
        p.x += p.vx * dt;
        p.y += p.vy * dt + Math.sin(this.animClock * 3 + p.x * 0.05) * 0.24;
        if (p.x < -8) p.x = VW + 8;
        if (p.y > VH + 6) { p.y = -6; p.x = Math.random() * VW; }
        ctx.fillStyle = p.col;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, Math.max(2, p.size - 1));
      }
    }
  }

  _drawPropsBehind(ctx, anim) {
    if (anim === 'cable_chest_fly') {
      this._box(ctx, CX - 56, FLOOR_GY - 84, 7, 84, PAL.steelDark, true, null, PAL.steel, PAL.steelDeep);
      this._box(ctx, CX + 49, FLOOR_GY - 84, 7, 84, PAL.steelDark, true, null, PAL.steel, PAL.steelDeep);
      this._box(ctx, CX - 58, FLOOR_GY - 88, 116, 6, PAL.steel, true, null, PAL.steelHi, PAL.steelDeep);
      this._box(ctx, CX - 51, FLOOR_GY - 78, 5, 5, PAL.cable, true);
      this._box(ctx, CX + 46, FLOOR_GY - 78, 5, 5, PAL.cable, true);
    } else if (anim === 'band_chest_fly' || anim === 'band_face_pull') {
      // Doorframe / home anchor post for resistance bands!
      this._box(ctx, CX - 56, FLOOR_GY - 72, 6, 72, PAL.wood, true, null, PAL.woodHi, PAL.woodDark);
      this._box(ctx, CX - 52, FLOOR_GY - 48, 5, 5, PAL.band, true);
      if (anim === 'band_chest_fly') {
        this._box(ctx, CX + 50, FLOOR_GY - 72, 6, 72, PAL.wood, true, null, PAL.woodHi, PAL.woodDark);
        this._box(ctx, CX + 47, FLOOR_GY - 48, 5, 5, PAL.band, true);
      }
    } else if (anim === 'wide_pullup' || anim === 'hanging_leg_raise' || anim === 'towel_row') {
      const barY = anim === 'towel_row' ? FLOOR_GY - 40 : FLOOR_GY - 94;
      this._box(ctx, CX - 34, barY, 5, FLOOR_GY - barY, PAL.steelDark, true, null, PAL.steel, PAL.steelDeep);
      this._box(ctx, CX + 29, barY, 5, FLOOR_GY - barY, PAL.steelDark, true, null, PAL.steel, PAL.steelDeep);
      this._box(ctx, CX - 38, barY - 3, 76, 5, PAL.steelHi, true, null, PAL.white, PAL.steelDark);
      ctx.fillStyle = PAL.cable;
      ctx.fillRect((CX - 28) * P, (barY - 2) * P, 56 * P, P * 2);
    } else if (anim === 'weighted_dips') {
      this._box(ctx, CX - 28, FLOOR_GY - 42, 5, 42, PAL.steelDark, true, null, PAL.steel, PAL.steelDeep);
      this._box(ctx, CX + 23, FLOOR_GY - 42, 5, 42, PAL.steelDark, true, null, PAL.steel, PAL.steelDeep);
      this._box(ctx, CX - 32, FLOOR_GY - 45, 11, 5, PAL.steelHi, true, null, PAL.white, PAL.steel);
      this._box(ctx, CX + 21, FLOOR_GY - 45, 11, 5, PAL.steelHi, true, null, PAL.white, PAL.steel);
    } else if (anim === 'chair_dips') {
      // Sturdy wooden home chair!
      this._box(ctx, CX - 36, FLOOR_GY - 24, 24, 4, PAL.wood, true, null, PAL.woodHi, PAL.woodDark);
      this._box(ctx, CX - 36, FLOOR_GY - 52, 4, 28, PAL.wood, true, null, PAL.woodHi, PAL.woodDark);
      this._box(ctx, CX - 34, FLOOR_GY - 20, 4, 20, PAL.woodShade, true);
      this._box(ctx, CX - 16, FLOOR_GY - 20, 4, 20, PAL.woodShade, true);
    } else if (anim === 'incline_db_press_30' || anim === 'incline_db_press_45') {
      const is45 = anim === 'incline_db_press_45';
      this._box(ctx, CX - 30, FLOOR_GY - 12, 56, 5, PAL.steelDeep, true, null, PAL.steel, null);
      this._box(ctx, CX - 22, FLOOR_GY - 18, 5, 18, PAL.steelDark, true);
      this._box(ctx, CX + 14, FLOOR_GY - 18, 5, 18, PAL.steelDark, true);
      this._box(ctx, CX + 2, FLOOR_GY - 22, 22, 5, PAL.pad, true, null, PAL.padHi, PAL.padShade);
      this._seg(ctx, CX + 1, FLOOR_GY - 20, CX - 26, FLOOR_GY - (is45 ? 46 : 36), PAL.pad, 6, true, PAL.padHi, PAL.padShade);
    } else if (['decline_pushup', 'diamond_pushup', 'pike_pushup', 'hollow_plank', 'kyokushin_sprawl', 'floor_db_press'].includes(anim)) {
      this._box(ctx, CX - 48, FLOOR_GY - 3, 96, 5, PAL.mat, true, null, PAL.matHi, PAL.matShade);
      if (anim === 'decline_pushup') {
        this._box(ctx, CX - 52, FLOOR_GY - 18, 18, 16, PAL.wood, true, null, PAL.woodHi, PAL.woodDark);
      }
    } else if (anim === 'bulgarian_split_squat') {
      this._box(ctx, CX - 44, FLOOR_GY - 20, 18, 20, PAL.wood, true, null, PAL.woodHi, PAL.woodDark);
    }
  }

  _drawXray(ctx) {
    if (!this.xrayMode) return;
    for (const [x0, y0, x1, y1] of this.bones) {
      this._seg(ctx, x0, y0, x1, y1, PAL.xray, 2, false);
      ctx.fillStyle = PAL.white;
      ctx.fillRect(Math.round(x0 - 1) * P, Math.round(y0 - 1) * P, 3 * P, 3 * P);
      ctx.fillRect(Math.round(x1 - 1) * P, Math.round(y1 - 1) * P, 3 * P, 3 * P);
    }
  }

  _drawSelectionBracket(ctx) {
    if (!this.selectedMuscleId) return;
    const hit = this.hitboxes.find(b => b.id === this.selectedMuscleId);
    if (!hit) return;
    ctx.fillStyle = Math.sin(this.animClock * 12) > 0 ? '#6ee7b7' : '#ffffff';
    const x1 = hit.x - 4, y1 = hit.y - 4, x2 = hit.x + hit.w + 2, y2 = hit.y + hit.h + 2;
    ctx.fillRect(x1, y1, 8, 3); ctx.fillRect(x1, y1, 3, 8);
    ctx.fillRect(x2 - 5, y1, 8, 3); ctx.fillRect(x2, y1, 3, 8);
    ctx.fillRect(x1, y2, 8, 3); ctx.fillRect(x1, y2 - 5, 3, 8);
    ctx.fillRect(x2 - 5, y2, 8, 3); ctx.fillRect(x2, y2 - 5, 3, 8);
  }

  _drawActionPopup(ctx, gx, gy) {
    if (this.popupTimer <= 0 || !this.popupText) return;
    const px = Math.round(gx * P);
    const py = Math.round((gy - 40 - (1 - this.popupTimer) * 10) * P);
    ctx.save();
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 5;
    ctx.strokeStyle = PAL.inkPure;
    ctx.strokeText(this.popupText, px, py);
    ctx.fillStyle = this.popupColor;
    ctx.fillText(this.popupText, px, py);
    ctx.restore();
  }

  _spawnSweat(gx, gy) {
    if (this.sweats.length > 8) return;
    this.sweats.push({
      x: gx * P + (Math.random() > 0.5 ? 36 : -36),
      y: gy * P,
      vx: (Math.random() > 0.5 ? 1 : -1) * (36 + Math.random() * 28),
      vy: -48 - Math.random() * 24,
      life: 0.55
    });
  }

  _drawFX(ctx, dt) {
    for (let i = this.sweats.length - 1; i >= 0; i--) {
      const s = this.sweats[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 170 * dt;
      s.life -= dt;
      if (s.life <= 0) { this.sweats.splice(i, 1); continue; }
      ctx.fillStyle = PAL.inkPure;
      ctx.fillRect(Math.round(s.x) - 2, Math.round(s.y) - 2, 7, 7);
      ctx.fillStyle = PAL.sweat;
      ctx.fillRect(Math.round(s.x), Math.round(s.y), 4, 4);
    }
    for (let i = this.slashTrail.length - 1; i >= 0; i--) {
      const st = this.slashTrail[i];
      st.life -= dt;
      if (st.life <= 0) { this.slashTrail.splice(i, 1); continue; }
      ctx.fillStyle = st.life > 0.14 ? PAL.goldHi : PAL.cable;
      ctx.fillRect(Math.round(st.x / P) * P, Math.round(st.y / P) * P, 6, 6);
    }
  }

  // ---- Main 16-bit Chibi Kunio-Zoro Character Renderer ----
  _drawCharacter(ctx, dt) {
    this.hitboxes = [];
    this.bones = [];
    const t = this.animClock;
    const { p, phase, label } = this._evalTempo(t);
    this.currentPhase = phase;
    this.currentP = p;
    const isEffort = phase === 'con' || phase === 'pauseTop';

    if (this.onPhaseChange && phase !== this.lastPhase && this.currentExercise) {
      this.lastPhase = phase;
      this.onPhaseChange(phase, label, p);
      this.popupText = this.currentAnim === 'katana_woodchop' && phase === 'con'
        ? 'ฟัน!!'
        : (this.currentAnim === 'mackenyu_calf_raise' && phase === 'pauseTop' ? '5 วิ!!' : (PHASE_POPUPS[phase] || ''));
      this.popupColor = phase === 'con' ? '#ff8da3' : (phase === 'pauseTop' ? '#fef08a' : '#86efac');
      this.popupTimer = 0.85;
      if (isEffort) {
        this._spawnSweat(CX, FLOOR_GY - 60);
      }
    }

    const pulse = isEffort ? 0.9 : 0.35 + p * 0.35;
    const anim = this.currentAnim;
    const m = this.physiqueLevel;
    const torsoW = 24 + Math.round(m * 8); // 24..32 grid cells!
    const shortsCol = this.zoroMode ? PAL.shorts : PAL.pantsKunio;
    const shortsHi = this.zoroMode ? PAL.shortsHi : PAL.pantsKunioHi;
    const shortsSh = this.zoroMode ? PAL.shortsShade : PAL.pantsKunioShade;
    const beltCol = this.zoroMode ? PAL.haramaki : PAL.beltKunio;
    const beltHi = this.zoroMode ? PAL.haramakiHi : PAL.beltKunioHi;
    const blink = (t % 3.4) > 3.24 && !isEffort;
    const expr = isEffort ? (phase === 'pauseTop' && this.currentExercise ? 'roar' : 'grit') : (blink ? 'blink' : 'cool');

    // Contact shadow
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath();
    ctx.ellipse(CX * P, FLOOR_GY * P + 2, (28 + m * 8) * P, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    this._drawPropsBehind(ctx, anim);

    // Feature 2: Heavy Muscle Tremble (±1 sprite cell quiver during peak exertion!)
    const shouldTremble = Boolean(this.currentExercise) && (
      phase === 'pauseTop'
      || (phase === 'con' && p > 0.72)
      || anim === 'hollow_plank'
      || (anim === 'mackenyu_calf_raise' && p > 0.8)
    );
    ctx.save();
    if (shouldTremble) {
      ctx.translate((Math.floor(t * 30) % 2 === 0 ? 1 : -1) * P, 0);
    }
    try {

    // ================= SPECIALIZED FULL-BODY 16-BIT POSES =================
    switch (anim) {
      case 'incline_db_press_30':
      case 'incline_db_press_45': {
        const is45 = anim === 'incline_db_press_45';
        const by = FLOOR_GY - (is45 ? 40 : 32);
        // Legs planted
        this._box(ctx, CX + 4, FLOOR_GY - 22, 13, 9, shortsCol, true, null, shortsHi, shortsSh);
        this._box(ctx, CX + 13, FLOOR_GY - 15, 7, 13, this._muscleColor('quads', pulse) || PAL.skin, true, 'quads', PAL.skinHi, PAL.skinShade);
        this._drawShoe(ctx, CX + 11, FLOOR_GY - 5, false);
        // Leaning muscular torso
        this._seg(ctx, CX + 5, FLOOR_GY - 22, CX - 14, by, PAL.skin, 11, true, PAL.skinHi, PAL.skinShade);
        const cCol = this._muscleColor(is45 ? 'chest_upper' : 'chest_mid', pulse) || PAL.skinMid;
        this._box(ctx, CX - 12, by - 3, 12, 11, cCol, true, is45 ? 'chest_upper' : 'chest_mid', PAL.skinHi, PAL.skinShade);
        if (this.zoroMode) this._box(ctx, CX - 4, FLOOR_GY - 26, 12, 6, beltCol, true, null, beltHi, PAL.haramakiShade);
        // Head resting on backrest
        this._drawHead(ctx, CX - 22, by + 5, expr, 'side', t);
        // Pressing Arm + Dumbbell straight up!
        const pressY = by - 12 - Math.round(p * 26);
        const shX = CX - 6, shY = by;
        const triCol = this._muscleColor('triceps', pulse) || PAL.skin;
        this._seg(ctx, shX, shY, shX + 7 - p * 4, pressY + 6, triCol, 6, true, PAL.skinHi, PAL.skinShade, 'triceps');
        this._box(ctx, shX - 4, shY - 4, 8, 8, this._muscleColor('delts_front', pulse) || PAL.skin, true, 'delts_front', PAL.skinHi, PAL.skinShade);
        this._drawFist(ctx, shX, pressY, 'triceps');
        this._drawDumbbell(ctx, shX, pressY - 5, false);
        this.bones.push([shX, shY, shX, pressY]);
        this._drawXray(ctx);
        this._drawActionPopup(ctx, CX - 14, by - 16);
        return;
      }

      case 'floor_db_press': {
        // Lying on exercise mat pressing dumbbells up!
        this._box(ctx, CX - 26, FLOOR_GY - 11, 20, 9, shortsCol, true, null, shortsHi, shortsSh);
        this._seg(ctx, CX + 14, FLOOR_GY - 11, CX + 22, FLOOR_GY - 20, PAL.skin, 6, true);
        this._seg(ctx, CX + 22, FLOOR_GY - 20, CX + 29, FLOOR_GY - 5, PAL.skin, 6, true);
        this._drawShoe(ctx, CX + 26, FLOOR_GY - 6, false);
        this._box(ctx, CX - 14, FLOOR_GY - 13, 28, 10, this._muscleColor('chest_mid', pulse) || PAL.skin, true, 'chest_mid', PAL.skinHi, PAL.skinShade);
        if (this.zoroMode) this._box(ctx, CX + 6, FLOOR_GY - 14, 7, 11, beltCol, true, null, beltHi, PAL.haramakiShade);
        this._drawHead(ctx, CX - 24, FLOOR_GY - 4, expr, 'side', t);
        const py = FLOOR_GY - 22 - Math.round(p * 22);
        this._seg(ctx, CX - 4, FLOOR_GY - 12, CX - 4, py + 4, this._muscleColor('triceps', pulse) || PAL.skin, 6, true, PAL.skinHi, PAL.skinShade, 'triceps');
        this._drawFist(ctx, CX - 4, py, 'triceps');
        this._drawDumbbell(ctx, CX - 4, py - 5, false);
        this._drawActionPopup(ctx, CX - 6, FLOOR_GY - 26);
        return;
      }

      case 'chair_dips': {
        const drop = Math.round((1 - p) * 10);
        const hy = FLOOR_GY - 28 + drop;
        // Extended legs forward
        this._seg(ctx, CX - 4, hy + 10, CX + 26, FLOOR_GY - 5, this._muscleColor('quads', pulse) || PAL.skin, 7, true, PAL.skinHi, PAL.skinShade, 'quads');
        this._drawShoe(ctx, CX + 24, FLOOR_GY - 6, false);
        // Upright torso near chair edge
        this._box(ctx, CX - 11, hy - 12, 13, 20, this._muscleColor('chest_mid', pulse) || PAL.skin, true, 'chest_mid', PAL.skinHi, PAL.skinShade);
        this._box(ctx, CX - 11, hy + 5, 14, 8, shortsCol, true, null, shortsHi, shortsSh);
        if (this.zoroMode) this._box(ctx, CX - 12, hy + 1, 14, 5, beltCol, true, null, beltHi, PAL.haramakiShade);
        // Arm behind gripping chair seat!
        this._seg(ctx, CX - 9, hy - 10, CX - 19, hy - 4, this._muscleColor('triceps', pulse) || PAL.skin, 6, true, PAL.skinHi, PAL.skinShade, 'triceps');
        this._seg(ctx, CX - 19, hy - 4, CX - 18, FLOOR_GY - 24, PAL.skin, 5, true);
        this._drawFist(ctx, CX - 18, FLOOR_GY - 24, 'triceps');
        this._drawHead(ctx, CX - 4, hy - 12, expr, 'side', t);
        this._drawActionPopup(ctx, CX - 2, hy - 22);
        return;
      }

      case 'decline_pushup':
      case 'diamond_pushup':
      case 'hollow_plank': {
        const isDecline = anim === 'decline_pushup';
        const isPlank = anim === 'hollow_plank';
        const drop = isPlank ? 0 : Math.round((1 - p) * 10);
        const fy = isDecline ? FLOOR_GY - 20 : FLOOR_GY - 7;
        const sy = isPlank ? FLOOR_GY - 17 : FLOOR_GY - 25 + drop;
        const fx = CX - 34, sx = CX + 14;
        this._seg(ctx, fx, fy, sx, sy, this._muscleColor('abs', pulse) || PAL.skin, 10, true, PAL.skinHi, PAL.skinShade, 'abs');
        this._box(ctx, fx + 8, fy - 5, 13, 9, shortsCol, true, null, shortsHi, shortsSh);
        if (this.zoroMode) this._box(ctx, CX - 10, sy + 2, 10, 9, beltCol, true, null, beltHi, PAL.haramakiShade);
        this._drawShoe(ctx, fx - 6, fy - 5, true);
        // Arms
        this._seg(ctx, sx, sy + 2, sx + 2, FLOOR_GY - 5, this._muscleColor('triceps', pulse) || PAL.skin, 6, true, PAL.skinHi, PAL.skinShade, 'triceps');
        this._drawFist(ctx, sx + 2, FLOOR_GY - 3, 'triceps');
        this.hitboxes.push({ id: 'chest_upper', x: (sx - 10) * P, y: (sy - 3) * P, w: 12 * P, h: 10 * P });
        this._drawHead(ctx, sx + 21, sy + 14, expr, 'side', t);
        this.bones.push([fx, fy, sx, sy], [sx, sy, sx + 2, FLOOR_GY - 5]);
        this._drawXray(ctx);
        this._drawActionPopup(ctx, sx + 18, sy - 6);
        return;
      }

      case 'pike_pushup': {
        const drop = Math.round((1 - p) * 10);
        const hx = CX, hy = FLOOR_GY - 44;
        this._seg(ctx, CX - 30, FLOOR_GY - 6, hx, hy, shortsCol, 8, true, shortsHi, shortsSh);
        this._seg(ctx, hx, hy, CX + 20, FLOOR_GY - 22 + drop, this._muscleColor('delts_front', pulse) || PAL.skin, 10, true, PAL.skinHi, PAL.skinShade, 'delts_front');
        this._seg(ctx, CX + 20, FLOOR_GY - 22 + drop, CX + 22, FLOOR_GY - 5, PAL.skin, 6, true);
        this._drawFist(ctx, CX + 22, FLOOR_GY - 3, 'delts_side');
        this._drawHead(ctx, CX + 34, FLOOR_GY - 10 + drop, expr, 'side', t);
        this._drawActionPopup(ctx, CX, hy - 8);
        return;
      }

      case 'wide_pullup':
      case 'hanging_leg_raise': {
        const isLeg = anim === 'hanging_leg_raise';
        const barY = FLOOR_GY - 94;
        const rise = isLeg ? 0 : Math.round(p * 26);
        const ty = barY + 28 - rise;
        this._seg(ctx, CX - 24, barY, CX - 12, ty + 2, this._muscleColor('forearms', pulse) || PAL.skin, 6, true, PAL.skinHi, PAL.skinShade, 'forearms');
        this._seg(ctx, CX + 24, barY, CX + 12, ty + 2, this._muscleColor('forearms', pulse) || PAL.skin, 6, true, PAL.skinHi, PAL.skinShade, 'forearms');
        this._drawFist(ctx, CX - 24, barY, 'forearms');
        this._drawFist(ctx, CX + 24, barY, 'forearms');
        const tCol = isLeg ? (this._muscleColor('abs', pulse) || PAL.skin) : (this._muscleColor('lats', pulse) || PAL.skin);
        this._box(ctx, CX - torsoW / 2, ty, torsoW, 24, tCol, true, isLeg ? 'abs' : 'lats', PAL.skinHi, PAL.skinShade);
        if (this.zoroMode) this._box(ctx, CX - torsoW / 2, ty + 18, torsoW, 6, beltCol, true, null, beltHi, PAL.haramakiShade);
        this._box(ctx, CX - torsoW / 2, ty + 24, torsoW, 10, shortsCol, true, null, shortsHi, shortsSh);
        const lyOff = isLeg ? Math.round(-p * 26) : 0;
        const lxOff = isLeg ? Math.round(p * 14) : 0;
        this._box(ctx, CX - 11 + lxOff, ty + 34 + lyOff * 0.5, 9, 19 + lyOff * 0.35, PAL.skin, true, 'quads', PAL.skinHi, PAL.skinShade);
        this._box(ctx, CX + 2 + lxOff, ty + 34 + lyOff * 0.5, 9, 19 + lyOff * 0.35, PAL.skin, true, 'quads', PAL.skinHi, PAL.skinShade);
        this._drawHead(ctx, CX, ty + 2, expr, isLeg ? 'front' : 'back', t);
        this._drawActionPopup(ctx, CX, ty - 14);
        return;
      }

      case 'towel_row': {
        const barY = FLOOR_GY - 40;
        const pull = Math.round(p * 14);
        this._seg(ctx, CX - 32, FLOOR_GY - 6, CX + 12, barY + 22 - pull, this._muscleColor('upper_back', pulse) || PAL.skin, 10, true, PAL.skinHi, PAL.skinShade, 'upper_back');
        this._seg(ctx, CX + 5, barY + 14 - pull, CX + 5, barY, PAL.skin, 5, true);
        this._drawFist(ctx, CX + 5, barY, 'forearms');
        this._drawHead(ctx, CX + 22, barY + 28 - pull, expr, 'side', t);
        this._drawActionPopup(ctx, CX + 18, barY);
        return;
      }

      case 'weighted_dips': {
        const barY = FLOOR_GY - 45;
        const shY = barY - 12 - Math.round(p * 20);
        this._box(ctx, CX - torsoW / 2, shY, torsoW, 24, this._muscleColor('chest_mid', pulse) || PAL.skin, true, 'chest_mid', PAL.skinHi, PAL.skinShade);
        if (this.zoroMode) this._box(ctx, CX - torsoW / 2, shY + 18, torsoW, 6, beltCol, true, null, beltHi, PAL.haramakiShade);
        this._box(ctx, CX - torsoW / 2, shY + 24, torsoW, 10, shortsCol, true, null, shortsHi, shortsSh);
        this._box(ctx, CX - 11, shY + 34, 9, 13, PAL.skin, true, null, PAL.skinHi, PAL.skinShade);
        this._box(ctx, CX + 2, shY + 34, 9, 13, PAL.skin, true, null, PAL.skinHi, PAL.skinShade);
        this._seg(ctx, CX - torsoW / 2 - 2, shY + 5, CX - 26, barY, this._muscleColor('triceps', pulse) || PAL.skin, 6, true, PAL.skinHi, PAL.skinShade, 'triceps');
        this._seg(ctx, CX + torsoW / 2 + 2, shY + 5, CX + 26, barY, this._muscleColor('triceps', pulse) || PAL.skin, 6, true, PAL.skinHi, PAL.skinShade, 'triceps');
        this._drawFist(ctx, CX - 26, barY, 'triceps');
        this._drawFist(ctx, CX + 26, barY, 'triceps');
        this._drawHead(ctx, CX, shY, expr, 'front', t);
        this._drawActionPopup(ctx, CX, shY - 16);
        return;
      }

      case 'kyokushin_sprawl': {
        const cyc = (t * 0.95) % 1;
        if (cyc < 0.5) {
          this._seg(ctx, CX - 34, FLOOR_GY - 8, CX + 14, FLOOR_GY - 15, this._muscleColor('abs', pulse) || PAL.skin, 10, true, PAL.skinHi, PAL.skinShade, 'abs');
          this._drawFist(ctx, CX + 14, FLOOR_GY - 3, 'abs');
          this._drawHead(ctx, CX + 26, FLOOR_GY - 3, 'grit', 'side', t);
          this.popupText = 'SPRAWL!';
          this.popupTimer = 0.25;
          this._drawActionPopup(ctx, CX + 14, FLOOR_GY - 22);
          return;
        }
        break;
      }

      default:
        break;
    }

    // ================= STANDING 16-BIT CHIBI KUNIO-ZORO (Front / Side / Back) =================
    const view = this.view;
    const isIdle = anim === 'idle_breathing';
    const idleBob = isIdle ? (Math.sin(t * 4.2) > 0 ? 2 : 0) : 0;
    const squat = (anim === 'goblet_squat' || anim === 'bulgarian_split_squat') ? Math.round((1 - p) * 16) : 0;
    const calfLift = anim === 'mackenyu_calf_raise' ? Math.round(p * 10) : 0;
    const sprawlHop = anim === 'kyokushin_sprawl' ? Math.round(Math.sin(t * Math.PI * 2) * 8) : 0;
    const hinge = anim === 'romanian_deadlift' ? Math.round((1 - p) * 12) : ((anim === 'db_row' || anim === 'rear_delt_fly') ? 10 : 0);

    const footY = FLOOR_GY - calfLift - sprawlHop;
    const legH = 20 - Math.round(squat * 0.45);
    const hipY = footY - legH;
    const torsoH = 25;
    const torsoY = hipY - torsoH + idleBob + Math.round(hinge * 0.45);
    const tw = view === 'side' ? 18 + Math.round(m * 4) : torsoW;
    const tx = CX - Math.floor(tw / 2) + (view === 'side' ? Math.round(hinge * 0.45) : 0);

    // Legs & Detailed Retro High-Tops
    if (view === 'side') {
      const split = anim === 'bulgarian_split_squat' ? 16 : 0;
      const qCol = this._muscleColor('quads', pulse) || PAL.skin;
      const hCol = this._muscleColor('hamstrings', pulse) || PAL.skinMid;
      const cCol = this._muscleColor('calves', pulse) || PAL.skin;
      this._box(ctx, CX - 9 - split, hipY, 9, legH - 2, hCol, true, 'hamstrings', PAL.skin, PAL.skinShade);
      this._box(ctx, CX - 9 - split, footY - 10, 9, 6, cCol, false, 'calves');
      this._drawShoe(ctx, CX - 10 - split, footY - 5, false);

      this._box(ctx, CX + 2 + split * 0.6, hipY, 9, legH - 2, qCol, true, 'quads', PAL.skinHi, PAL.skinShade);
      this._box(ctx, CX + 2 + split * 0.6, footY - 10, 9, 6, cCol, false, 'calves');
      this._drawShoe(ctx, CX + 2 + split * 0.6, footY - 5, false);
    } else {
      const stance = (anim === 'cable_chest_fly' || anim === 'band_chest_fly') ? 10 : 8;
      const legCol = view === 'back'
        ? (this._muscleColor('hamstrings', pulse) || PAL.skin)
        : (this._muscleColor('quads', pulse) || PAL.skin);
      const calfCol = this._muscleColor('calves', pulse) || PAL.skin;
      [-1, 1].forEach(side => {
        const lx = CX + side * stance - 5;
        this._box(ctx, lx, hipY, 9, legH - 2, legCol, true, view === 'back' ? 'hamstrings' : 'quads', PAL.skinHi, PAL.skinShade);
        // Sculpted quad/calf highlight crease
        ctx.fillStyle = PAL.skinShade;
        ctx.fillRect((lx + 4) * P, (hipY + 2) * P, P, 6 * P);
        this._box(ctx, lx, footY - 10, 9, 6, calfCol, false, 'calves');
        this._drawShoe(ctx, lx + (side < 0 ? -3 : 0), footY - 5, side < 0);
      });
    }

    // Shorts / Kunio Pants + Glutes
    this._box(ctx, tx, hipY - 5, tw, 10, shortsCol, true, null, shortsHi, shortsSh);
    if (view === 'back') {
      const gCol = this._muscleColor('glutes', pulse);
      if (gCol) this._box(ctx, tx + 2, hipY - 4, tw - 4, 8, gCol, false, 'glutes');
      else this.hitboxes.push({ id: 'glutes', x: tx * P, y: (hipY - 5) * P, w: tw * P, h: 10 * P });
    } else if (view === 'side') {
      this.hitboxes.push({ id: 'glutes', x: (tx - 2) * P, y: (hipY - 5) * P, w: 9 * P, h: 10 * P });
    }

    // 3-Tone Sculpted Muscular Torso!
    this._box(ctx, tx, torsoY, tw, torsoH, PAL.skin, true, null, PAL.skinHi, PAL.skinShade);

    // Waist Sash (Zoro Emerald Haramaki / Kunio Crimson Belt)
    this._box(ctx, tx, torsoY + torsoH - 7, tw, 7, beltCol, true, null, beltHi, this.zoroMode ? PAL.haramakiShade : '#7f1d1d');
    if (this.zoroMode) {
      ctx.fillStyle = PAL.haramakiShade;
      ctx.fillRect((tx + 2) * P, (torsoY + torsoH - 4) * P, (tw - 4) * P, P);
    }

    // Sculpted Muscle Anatomy & Hitboxes
    if (view === 'front') {
      const midX = tx + Math.floor(tw / 2);
      // Traps yoke
      const trCol = this._muscleColor('traps', pulse) || PAL.skinMid;
      this._box(ctx, midX - 10, torsoY - 3, 20, 4, trCol, true, 'traps', PAL.skinHi, PAL.skinShade);
      // Upper Chest (clavicular)
      const cuCol = this._muscleColor('chest_upper', pulse) || PAL.skin;
      this._box(ctx, tx + 2, torsoY + 1, tw - 4, 4, cuCol, false, 'chest_upper', PAL.skinHi, null);
      // Mid/Lower Pecs with sharp cleavage & under-pec shadow!
      const cmCol = this._muscleColor('chest_mid', pulse) || PAL.skin;
      this._box(ctx, tx + 2, torsoY + 5, tw / 2 - 2, 6, cmCol, false, 'chest_mid', PAL.skinHi, PAL.skinShade);
      this._box(ctx, midX + 1, torsoY + 5, tw / 2 - 3, 6, cmCol, false, 'chest_mid', PAL.skinHi, PAL.skinShade);
      ctx.fillStyle = PAL.ink;
      ctx.fillRect((tx + 2) * P, (torsoY + 10) * P, (tw - 4) * P, P);
      ctx.fillRect(midX * P, (torsoY + 4) * P, P, 7 * P);
      // 6-Pack Abs!
      const abCol = this._muscleColor('abs', pulse);
      if (abCol) this._box(ctx, midX - 5, torsoY + 11, 10, 7, abCol, false, 'abs');
      else this.hitboxes.push({ id: 'abs', x: (midX - 5) * P, y: (torsoY + 11) * P, w: 10 * P, h: 7 * P });
      ctx.fillStyle = PAL.skinShade;
      ctx.fillRect(midX * P, (torsoY + 11) * P, P, 7 * P);
      ctx.fillRect((midX - 4) * P, (torsoY + 14) * P, 9 * P, P);
      // Obliques / Serratus
      const obCol = this._muscleColor('obliques', pulse);
      if (obCol) {
        this._box(ctx, tx + 1, torsoY + 11, 4, 7, obCol, false, 'obliques');
        this._box(ctx, tx + tw - 5, torsoY + 11, 4, 7, obCol, false, 'obliques');
      } else {
        this.hitboxes.push({ id: 'obliques', x: tx * P, y: (torsoY + 11) * P, w: 6 * P, h: 7 * P });
        this.hitboxes.push({ id: 'obliques', x: (tx + tw - 6) * P, y: (torsoY + 11) * P, w: 6 * P, h: 7 * P });
      }
      // Zoro Diagonal Chest Scar!
      if (this.zoroMode) {
        this._seg(ctx, tx + 3, torsoY + 2, tx + tw - 5, torsoY + 15, PAL.scar, 1, false, PAL.scarHi, null);
      }
    } else if (view === 'back') {
      const midX = tx + Math.floor(tw / 2);
      this._box(ctx, midX - 10, torsoY - 3, 20, 5, this._muscleColor('traps', pulse) || PAL.skinMid, true, 'traps', PAL.skinHi, PAL.skinShade);
      // Wide V-Taper Lats!
      const latCol = this._muscleColor('lats', pulse) || PAL.skinMid;
      this._box(ctx, tx - 4 - Math.round(m * 2), torsoY + 2, 7 + Math.round(m * 2), 14, latCol, true, 'lats', PAL.skin, PAL.skinShade);
      this._box(ctx, tx + tw - 3, torsoY + 2, 7 + Math.round(m * 2), 14, latCol, true, 'lats', PAL.skin, PAL.skinShade);
      // Thick Upper Back!
      this._box(ctx, tx + 4, torsoY + 2, tw - 8, 12, this._muscleColor('upper_back', pulse) || PAL.skin, true, 'upper_back', PAL.skinHi, PAL.skinShade);
      ctx.fillStyle = PAL.skinShade;
      ctx.fillRect(midX * P, (torsoY + 2) * P, P, 14 * P);
    } else {
      const cuCol = this._muscleColor('chest_upper', pulse);
      const cmCol = this._muscleColor('chest_mid', pulse);
      const obCol = this._muscleColor('obliques', pulse);
      if (cuCol) this._box(ctx, tx + tw - 7, torsoY + 1, 6, 4, cuCol, false, 'chest_upper');
      else this.hitboxes.push({ id: 'chest_upper', x: (tx + tw - 7) * P, y: (torsoY + 1) * P, w: 6 * P, h: 4 * P });
      if (cmCol) this._box(ctx, tx + tw - 7, torsoY + 5, 7, 6, cmCol, false, 'chest_mid');
      else this.hitboxes.push({ id: 'chest_mid', x: (tx + tw - 7) * P, y: (torsoY + 5) * P, w: 7 * P, h: 6 * P });
      if (obCol) this._box(ctx, tx + 3, torsoY + 10, 9, 7, obCol, false, 'obliques');
      else this.hitboxes.push({ id: 'obliques', x: (tx + 3) * P, y: (torsoY + 10) * P, w: 9 * P, h: 7 * P });
    }

    // ---- 16-bit Sculpted Arms & Props (28 exercises!) ----
    this._drawStandingArms(ctx, tx, torsoY, tw, p, phase, anim, m, pulse, t);

    // ---- Big Expressive 16-Bit Chibi Head ----
    const headX = CX + (view === 'side' ? Math.round(hinge * 0.75) : 0);
    const headY = torsoY - 2;
    this._drawHead(ctx, headX, headY, expr, view, t);

    this._drawXray(ctx);
    this._drawSelectionBracket(ctx);
    this._drawActionPopup(ctx, headX, headY);
    } finally {
      ctx.restore();
    }
  }

  _drawStandingArms(ctx, tx, ty, tw, p, phase, anim, m, pulse, t) {
    const view = this.view;
    const shY = ty + 4;
    const shL = tx - 3;
    const shR = tx + tw + 3;
    const dCol = this._muscleColor('delts_side', pulse)
      || this._muscleColor(view === 'back' ? 'delts_rear' : 'delts_front', pulse)
      || PAL.skin;
    const upCol = view === 'back'
      ? (this._muscleColor('triceps', pulse) || PAL.skin)
      : (this._muscleColor('biceps', pulse) || this._muscleColor('triceps', pulse) || PAL.skin);
    const upId = view === 'back' ? 'triceps' : 'biceps';
    const dSize = 8 + Math.round(m * 2);

    const drawArm = (sx, sy, hx, hy, fistId = 'forearms') => {
      this._box(ctx, sx - dSize / 2, sy - dSize / 2, dSize, dSize, dCol, true, 'delts_side', PAL.skinHi, PAL.skinShade);
      this._seg(ctx, sx, sy, hx, hy, upCol, 6, true, PAL.skinHi, PAL.skinShade, upId);
      this._drawFist(ctx, hx, hy, fistId);
      this.bones.push([sx, sy, hx, hy]);
    };

    if (anim === 'cable_chest_fly') {
      const hug = Math.round(p * 26);
      const lhx = shL - 32 + hug, rhx = shR + 32 - hug, hy = shY + 11;
      this._seg(ctx, CX - 49, FLOOR_GY - 76, lhx, hy, PAL.cable, 2, false);
      this._seg(ctx, CX + 49, FLOOR_GY - 76, rhx, hy, PAL.cable, 2, false);
      drawArm(shL, shY, lhx, hy, 'chest_mid');
      drawArm(shR, shY, rhx, hy, 'chest_mid');
      return;
    }

    if (anim === 'band_chest_fly') {
      const hug = Math.round(p * 24);
      const lhx = shL - 28 + hug, rhx = shR + 28 - hug, hy = shY + 10;
      const vib = phase === 'con' ? (Math.sin(t * 48) > 0 ? 1 : -1) : 0;
      this._seg(ctx, CX - 50, FLOOR_GY - 46 + vib, lhx, hy, PAL.bandHi, 3, true);
      this._seg(ctx, CX + 50, FLOOR_GY - 46 - vib, rhx, hy, PAL.bandHi, 3, true);
      drawArm(shL, shY, lhx, hy, 'chest_mid');
      drawArm(shR, shY, rhx, hy, 'chest_mid');
      return;
    }

    if (anim === 'band_face_pull') {
      const pull = Math.round(p * 18);
      const lhx = shL - 24 + pull, rhx = shR + 24 - pull, hy = shY - 2;
      this._seg(ctx, CX - 50, FLOOR_GY - 46, lhx, hy, PAL.bandHi, 3, true);
      this._seg(ctx, CX - 50, FLOOR_GY - 46, rhx, hy, PAL.bandHi, 2, false);
      drawArm(shL, shY, lhx, hy, 'delts_rear');
      drawArm(shR, shY, rhx, hy, 'delts_rear');
      return;
    }

    if (anim === 'lateral_raise') {
      const spread = 12 + Math.round(p * 22);
      const lift = Math.round(-p * 16);
      drawArm(shL, shY, shL - spread, shY + 14 + lift, 'delts_side');
      drawArm(shR, shY, shR + spread, shY + 14 + lift, 'delts_side');
      this._drawDumbbell(ctx, shL - spread - 3, shY + 14 + lift, true);
      this._drawDumbbell(ctx, shR + spread + 3, shY + 14 + lift, true);
      return;
    }

    if (anim === 'rear_delt_fly') {
      const spread = 12 + Math.round(p * 22);
      const lift = Math.round(-p * 12);
      drawArm(shL, shY, shL - spread, shY + 12 + lift, 'delts_rear');
      drawArm(shR, shY, shR + spread, shY + 12 + lift, 'delts_rear');
      this._drawDumbbell(ctx, shL - spread, shY + 12 + lift, false);
      this._drawDumbbell(ctx, shR + spread, shY + 12 + lift, false);
      return;
    }

    if (anim === 'overhead_press') {
      const hy = shY - 12 - Math.round(p * 26);
      drawArm(shL, shY, shL - 8, hy, 'delts_front');
      drawArm(shR, shY, shR + 8, hy, 'delts_front');
      this._drawDumbbell(ctx, shL - 8, hy - 5, false);
      this._drawDumbbell(ctx, shR + 8, hy - 5, false);
      return;
    }

    if (anim === 'incline_bicep_curl') {
      const hy = shY + 18 - Math.round(p * 20);
      drawArm(shL, shY, shL - 8, hy, 'biceps');
      drawArm(shR, shY, shR + 8, hy, 'biceps');
      this._drawDumbbell(ctx, shL - 8, hy - 3, false);
      this._drawDumbbell(ctx, shR + 8, hy - 3, false);
      return;
    }

    if (anim === 'overhead_tricep_ext') {
      const hy = shY - 28 - Math.round(p * 12);
      const midX = tx + Math.floor(tw / 2);
      drawArm(shL, shY, midX - 5, hy, 'triceps');
      drawArm(shR, shY, midX + 5, hy, 'triceps');
      this._drawDumbbell(ctx, midX, hy - 5, false);
      return;
    }

    if (anim === 'sword_forearm_twist') {
      const swing = Math.sin(t * 3.8) * 1.1;
      drawArm(shL, shY, shL - 5, shY + 10, 'biceps');
      drawArm(shR, shY, shR + 12, shY + 8, 'forearms');
      this._drawKatana(ctx, shR + 12, shY + 8, -Math.PI / 2 + swing);
      return;
    }

    if (anim === 'katana_woodchop') {
      const sw = p * 2 - 1;
      const hx = tx + Math.floor(tw / 2) + Math.round(sw * 14);
      const hy = shY + 4 + Math.round((1 - p) * 12);
      const ang = -2.2 + (1 - p) * 2.5;
      drawArm(shL, shY, hx - 3, hy, 'obliques');
      drawArm(shR, shY, hx + 3, hy, 'obliques');
      const tip = this._drawKatana(ctx, hx, hy, ang);
      if (phase === 'con' || phase === 'pauseTop') {
        this.slashTrail.push({ x: tip.bx, y: tip.by, life: 0.28 });
      }
      return;
    }

    if (anim === 'db_row') {
      const pull = Math.round(p * 12);
      drawArm(tx + 8, shY + 2, tx + 10, shY + 22 - pull, 'upper_back');
      this._drawDumbbell(ctx, tx + 10, shY + 24 - pull, false);
      return;
    }

    if (anim === 'romanian_deadlift') {
      const hx = tx + tw + 3;
      const hy = shY + 22 + Math.round((1 - p) * 10);
      drawArm(tx + tw - 2, shY + 2, hx, hy, 'hamstrings');
      this._drawDumbbell(ctx, hx, hy + 2, false);
      return;
    }

    if (anim === 'goblet_squat') {
      const hx = tx + tw + 5;
      drawArm(tx + tw - 2, shY + 2, hx, shY + 8, 'quads');
      this._drawDumbbell(ctx, hx, shY + 8, true);
      return;
    }

    // Classic Kunio Idle Guard Stance!
    const bob = Math.sin(t * 4.2) > 0 ? -2 : 0;
    if (view === 'side') {
      drawArm(tx + 7, shY, tx + tw + 6, shY + 7 + bob, 'forearms');
    } else {
      drawArm(shL, shY, shL - 7, shY + 3 + bob, 'biceps');
      drawArm(shR, shY, shR + 6, shY + 12 - bob, 'forearms');
    }
  }

  _loop(now) {
    if (this.disposed) return;
    requestAnimationFrame((t) => this._loop(t));

    const dt = Math.min(0.05, (now - (this.lastTimestamp || now)) / 1000);
    this.lastTimestamp = now;
    if (this.playing) this.animClock += dt * this.speed;
    if (this.popupTimer > 0) this.popupTimer = Math.max(0, this.popupTimer - dt);

    this.panX += (this.targetPanX - this.panX) * 0.1;
    this.panY += (this.targetPanY - this.panY) * 0.1;

    const vCtx = this.vCtx;
    vCtx.imageSmoothingEnabled = false;
    vCtx.clearRect(0, 0, VW, VH);

    this._drawBackground(vCtx, this.animClock);
    this._drawAmbientParticles(vCtx, dt);
    this._drawCornerMascot(vCtx, this.animClock);
    this._drawCharacter(vCtx, dt);
    this._drawFX(vCtx, dt);

    if (this.displayW && this.displayH) {
      const ctx = this.ctx;
      ctx.fillStyle = this.sceneMode === 'gym' ? '#121014' : '#1b0f0a';
      ctx.fillRect(0, 0, this.displayW, this.displayH);
      ctx.imageSmoothingEnabled = false;
      const { dw, dh, ox, oy } = this._getBlitRect(this.displayW, this.displayH);
      ctx.drawImage(this.vCanvas, Math.round(ox), Math.round(oy), Math.round(dw), Math.round(dh));
    }
  }

  dispose() {
    this.disposed = true;
    if (this._resizeObserver) this._resizeObserver.disconnect();
  }
}

export const SUPPORTED_MUSCLE_IDS = ALL_MUSCLES_COVER;
