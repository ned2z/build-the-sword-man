// Build The Sword Man — Adaptive Workout, Sports Science & Persistence Engine
import { EXERCISES, EXERCISE_MAP, WEEKLY_SPLIT, MUSCLES } from './data.js';

export const RANKS = [
  { minXp: 0,    name: 'Ronin ฝึกหัด',             badge: '🪵', color: '#94a3b8' },
  { minXp: 250,  name: 'นักดาบดาบเดียว (Ittoryu)',  badge: '⚔️', color: '#60a5fa' },
  { minXp: 650,  name: 'นักดาบสองดาบ (Nitoryu)',    badge: '🗡️', color: '#34d399' },
  { minXp: 1200, name: 'นักล่าค่าหัวอีสต์บลู',       badge: '🧭', color: '#f59e0b' },
  { minXp: 2000, name: 'Santoryu Master (Zoro S1)', badge: '🟢', color: '#22c55e' },
  { minXp: 3200, name: 'King of Hell (Zoro S2)',    badge: '👑', color: '#eab308' }
];

export function getSwordsmanRank(xp = 0) {
  const safeXp = Math.max(0, Math.round(xp));
  let idx = 0;
  for (let i = 0; i < RANKS.length; i++) {
    if (safeXp >= RANKS[i].minXp) idx = i;
  }
  const current = RANKS[idx];
  const next = RANKS[idx + 1] || null;
  const progress = next
    ? Math.min(1, (safeXp - current.minXp) / (next.minXp - current.minXp))
    : 1;
  return {
    ...current,
    xp: safeXp,
    level: idx + 1,
    next,
    progress,
    xpToNext: next ? next.minXp - safeXp : 0
  };
}

function adaptExerciseForHomeGear(exId, gear = {}) {
  const hasDb = Boolean(gear.dumbbell);
  const hasBand = Boolean(gear.band);
  const hasBar = Boolean(gear.pullupBar);
  const hasBench = Boolean(gear.bench);
  const hasChair = Boolean(gear.chair);

  switch (exId) {
    case 'cable_chest_fly':
      if (hasBand) return EXERCISE_MAP.band_chest_fly;
      if (hasDb && hasBench) return EXERCISE_MAP.incline_db_press_30;
      if (hasDb) return EXERCISE_MAP.floor_db_press;
      return EXERCISE_MAP.decline_pushup;
    case 'incline_db_press_30':
      if (hasDb && hasBench) return EXERCISE_MAP.incline_db_press_30;
      if (hasDb) return EXERCISE_MAP.floor_db_press;
      return EXERCISE_MAP.decline_pushup;
    case 'incline_db_press_45':
      if (hasDb && hasBench) return EXERCISE_MAP.incline_db_press_45;
      return EXERCISE_MAP.decline_pushup;
    case 'weighted_dips':
      if (hasChair || hasBench) return EXERCISE_MAP.chair_dips;
      return EXERCISE_MAP.diamond_pushup;
    case 'wide_pullup':
      if (hasBar) return EXERCISE_MAP.wide_pullup;
      if (hasDb) return EXERCISE_MAP.db_row;
      if (hasBand) return EXERCISE_MAP.band_face_pull;
      return EXERCISE_MAP.towel_row;
    case 'hanging_leg_raise':
      if (hasBar) return EXERCISE_MAP.hanging_leg_raise;
      return EXERCISE_MAP.hollow_plank;
    case 'rear_delt_fly':
      if (hasBand) return EXERCISE_MAP.band_face_pull;
      if (hasDb) return EXERCISE_MAP.rear_delt_fly;
      return EXERCISE_MAP.towel_row;
    case 'db_row':
      if (hasDb) return EXERCISE_MAP.db_row;
      if (hasBand) return EXERCISE_MAP.band_face_pull;
      return EXERCISE_MAP.towel_row;
    case 'lateral_raise':
      if (hasDb) return EXERCISE_MAP.lateral_raise;
      if (hasBand) return EXERCISE_MAP.band_face_pull;
      return EXERCISE_MAP.pike_pushup;
    case 'overhead_press':
      if (hasDb) return EXERCISE_MAP.overhead_press;
      return EXERCISE_MAP.pike_pushup;
    case 'incline_bicep_curl':
      if (hasDb) return EXERCISE_MAP.incline_bicep_curl;
      if (hasBand) return EXERCISE_MAP.band_face_pull;
      return EXERCISE_MAP.towel_row;
    case 'overhead_tricep_ext':
      if (hasDb) return EXERCISE_MAP.overhead_tricep_ext;
      if (hasChair || hasBench) return EXERCISE_MAP.chair_dips;
      return EXERCISE_MAP.diamond_pushup;
    case 'goblet_squat':
      if (hasDb) return EXERCISE_MAP.goblet_squat;
      return EXERCISE_MAP.bulgarian_split_squat;
    case 'romanian_deadlift':
      if (hasDb) return EXERCISE_MAP.romanian_deadlift;
      return EXERCISE_MAP.bulgarian_split_squat;
    default: {
      const ex = EXERCISE_MAP[exId];
      if (!ex) return null;
      if (ex.equipment === 'gym') return EXERCISE_MAP[ex.swaps?.bodyweight] || ex;
      if (ex.equipment === 'dumbbell' && !hasDb && !(ex.prop === 'band' && hasBand)) {
        return EXERCISE_MAP[ex.swaps?.bodyweight] || ex;
      }
      return ex;
    }
  }
}

function adaptExerciseForEquipment(exId, equipment, locationMode, homeGear) {
  if (locationMode === 'home' && homeGear) {
    return adaptExerciseForHomeGear(exId, homeGear);
  }
  const ex = EXERCISE_MAP[exId];
  if (!ex) return null;
  if (equipment === 'gym' || locationMode === 'gym') return ex;
  if (equipment === 'dumbbell') {
    if (ex.equipment === 'gym') {
      return EXERCISE_MAP[ex.swaps?.dumbbell] || ex;
    }
    return ex;
  }
  if (ex.equipment !== 'bodyweight') {
    return EXERCISE_MAP[ex.swaps?.bodyweight] || ex;
  }
  return ex;
}

function buildEquipSummary(locationMode, homeGear) {
  if (locationMode === 'gym') return 'Iron Gym (เครื่องครบสูตร Lloyd Naicker)';
  if (!homeGear) return 'ที่บ้าน (มือเปล่า / บอดี้เวท)';
  const names = [];
  if (homeGear.dumbbell) names.push('ดัมเบล');
  if (homeGear.band) names.push('ยางยืด');
  if (homeGear.pullupBar) names.push('บาร์โหน');
  if (homeGear.bench) names.push('ม้านั่ง');
  if (homeGear.chair) names.push('เก้าอี้');
  return names.length ? `ที่บ้าน (${names.join(' + ')})` : 'ที่บ้าน (บอดี้เวทมือเปล่า)';
}

/**
 * Generates an adaptive daily workout based on day, available time (15/30/45/60),
 * locationMode ('home' | 'gym') + homeGear (or legacy equipment), and readiness score.
 */
export function generateDailyWorkout({
  dayIndex = 0,
  durationMin = 30,
  equipment = 'gym',
  locationMode = null,
  homeGear = null,
  readinessScore = 80
} = {}) {
  const resolvedMode = locationMode || (equipment === 'gym' ? 'gym' : 'home');
  const resolvedEquip = resolvedMode === 'gym' ? 'gym' : equipment;
  const safeDay = ((dayIndex % WEEKLY_SPLIT.length) + WEEKLY_SPLIT.length) % WEEKLY_SPLIT.length;
  const day = WEEKLY_SPLIT[safeDay];
  const validDuration = [15, 30, 45, 60].includes(Number(durationMin)) ? Number(durationMin) : 30;
  const isDeload = readinessScore < 55 || day.isRecovery;

  // Map duration to structure
  const configMap = {
    15: { maxEx: 3, baseSets: 2, restSec: 45, warmupMin: 2, cooldownMin: 2, modeLabel: 'Express Rest-Pause', kcalRate: 8.8 },
    30: { maxEx: 5, baseSets: 3, restSec: 60, warmupMin: 4, cooldownMin: 4, modeLabel: 'Mackenyu Density',   kcalRate: 7.9 },
    45: { maxEx: 6, baseSets: 3, restSec: 75, warmupMin: 5, cooldownMin: 5, modeLabel: 'Hypertrophy Block',  kcalRate: 7.3 },
    60: { maxEx: 7, baseSets: 4, restSec: 90, warmupMin: 7, cooldownMin: 7, modeLabel: 'Full Lloyd Naicker', kcalRate: 6.8 }
  };
  const cfg = configMap[validDuration];

  // Collect deduplicated adapted exercises
  const picked = [];
  const seenIds = new Set();
  for (const rawId of day.exercises) {
    const adapted = adaptExerciseForEquipment(rawId, resolvedEquip, resolvedMode, homeGear);
    if (!adapted || seenIds.has(adapted.id)) continue;
    seenIds.add(adapted.id);
    picked.push(adapted);
    if (picked.length >= cfg.maxEx) break;
  }

  // Fallback fill if equipment swaps collapsed too many items on a non-recovery day
  if (!day.isRecovery && picked.length < Math.min(3, cfg.maxEx)) {
    for (const candidate of EXERCISES) {
      if (seenIds.has(candidate.id)) continue;
      if (resolvedMode === 'home') {
        if (candidate.equipment === 'gym') continue;
        if (candidate.prop === 'band' && !homeGear?.band) continue;
        if (candidate.prop === 'dumbbells' && !homeGear?.dumbbell) continue;
        if (candidate.prop === 'chair' && !homeGear?.chair && !homeGear?.bench) continue;
        if (candidate.equipment === 'dumbbell' && candidate.prop !== 'band' && !homeGear?.dumbbell) continue;
      } else if (resolvedEquip === 'bodyweight' && candidate.equipment !== 'bodyweight') {
        continue;
      }
      seenIds.add(candidate.id);
      picked.push(candidate);
      if (picked.length >= cfg.maxEx) break;
    }
  }

  const muscleSet = new Set();
  const workoutItems = picked.map((ex, idx) => {
    ex.primary.forEach(m => muscleSet.add(m));

    let sets = cfg.baseSets;
    if (validDuration === 45 && idx < 2) sets = 4; // prioritize top 2 compounds
    if (isDeload) sets = Math.max(2, sets - 1);

    const useRestPause = !isDeload && (
      (validDuration === 15 && ex.restPauseRecommended) ||
      (validDuration >= 30 && ex.restPauseRecommended && idx >= 1)
    );

    const isSupersetPartner = !isDeload && validDuration === 15 && idx > 0 && idx < picked.length;
    let repScheme = ex.reps;
    if (useRestPause) {
      repScheme = validDuration === 15
        ? '12–15 + พัก 20วิ + 5–6'
        : `${ex.reps} (เซตท้าย RP 20วิ)`;
    }

    const rirText = isDeload ? 'RIR 3–4 (เบา-คลายเส้น)' : (useRestPause ? 'RIR 0–1 (Rest-Pause)' : 'RIR 1–2 (หนักมีฟอร์ม)');

    return {
      order: idx + 1,
      exerciseId: ex.id,
      exercise: ex,
      sets,
      reps: repScheme,
      restSec: isDeload ? 75 : cfg.restSec,
      tempo: ex.tempo,
      useRestPause,
      restPauseSec: 20,
      isSupersetPartner,
      rirText
    };
  });

  const estCalories = Math.round(validDuration * cfg.kcalRate * (isDeload ? 0.65 : 1));
  const totalSets = workoutItems.reduce((sum, item) => sum + item.sets, 0);

  return {
    dayIndex: safeDay,
    dayTitle: day.titleTh,
    daySubtitle: day.subtitleTh,
    dayLabel: day.dayLabel,
    shortTh: day.shortTh,
    durationMin: validDuration,
    equipment: resolvedEquip,
    locationMode: resolvedMode,
    equipSummaryTh: buildEquipSummary(resolvedMode, homeGear),
    readinessScore,
    isDeload,
    isRecoveryDay: day.isRecovery,
    modeLabel: isDeload
      ? (day.isRecovery ? 'Dojo Active Recovery' : 'Deload อัตโนมัติ (ฟื้นฟูก่อน)')
      : cfg.modeLabel,
    strategyNote: isDeload
      ? (day.isRecovery
          ? 'วันพักเชิงรุก: ลด Cortisol และเพิ่มการไหลเวียนเลือด เพื่อให้กล้ามเนื้อเติบโตเต็มที่'
          : 'ค่า Readiness ต่ำกว่า 55% ระบบลดเซตและงด Rest-Pause เพื่อป้องกันการบาดเจ็บและ Overtraining')
      : validDuration === 15
        ? 'เวลาจำกัด 15 นาที: เน้น Compound + Rest-Pause 20 วินาทีตามสูตร Mackenyu เพื่อดึง Effective Reps สูงสุดในเวลาน้อย'
        : validDuration === 30
          ? 'โหมด 30 นาที: จัดลำดับท่า ROI สูงสุด พร้อม Rest-Pause เซตสุดท้ายเพื่อให้กล้ามแน่นและปั๊มสุด'
          : validDuration === 45
            ? 'โหมด 45 นาที: สมดุลระหว่างน้ำหนักหลัก (Progressive Overload) และมุมย่อยสำหรับความหนา 3 มิติ'
            : 'โหมด 60 นาที (เต็มรูปแบบ): ถอดสูตรหลายมุมของ Lloyd Naicker ครบทั้งท่าหลัก ท่ามุมย่อย และแกนกลาง/น่อง',
    warmupMin: cfg.warmupMin,
    cooldownMin: cfg.cooldownMin,
    warmup: day.warmup,
    cooldown: day.cooldown,
    items: workoutItems,
    totalSets,
    estCalories,
    targetMuscles: [...muscleSet].map(id => MUSCLES[id]).filter(Boolean)
  };
}

/**
 * Mifflin-St Jeor BMR / TDEE / Macros & Hydration Calculator
 */
export function calculateNutrition(profile = {}) {
  const weightKg = Math.max(35, Math.min(200, Number(profile.weightKg) || 70));
  const heightCm = Math.max(130, Math.min(220, Number(profile.heightCm) || 176));
  const age = Math.max(14, Math.min(85, Number(profile.age) || 26));
  const sex = profile.sex === 'female' ? 'female' : 'male';
  const activity = Number(profile.activity) || 1.55;
  const goal = ['bulk', 'recomp', 'cut'].includes(profile.goal) ? profile.goal : 'recomp';

  const bmrRaw = 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === 'male' ? 5 : -161);
  const bmr = Math.round(bmrRaw);
  const tdee = Math.round(bmrRaw * activity);

  const deltaMap = { bulk: 250, recomp: 0, cut: -400 };
  const targetKcal = Math.max(sex === 'male' ? 1400 : 1200, tdee + deltaMap[goal]);

  const proteinG = Math.round(weightKg * (goal === 'cut' ? 2.2 : 2.0));
  const fatG = Math.round(weightKg * 0.9);
  const remainingKcal = Math.max(200, targetKcal - proteinG * 4 - fatG * 9);
  const carbsG = Math.round(remainingKcal / 4);

  const waterMl = Math.round((weightKg * 35 + 500) / 50) * 50;

  return {
    bmr,
    tdee,
    goal,
    goalLabel: goal === 'bulk' ? 'Lean Bulk (+250 kcal)' : goal === 'cut' ? 'Shred / ลีนคม (-400 kcal)' : 'Recomp (สร้างกล้าม+ลดไขมัน)',
    targetKcal,
    proteinG,
    carbsG,
    fatG,
    waterMl
  };
}

/**
 * US Navy Body Fat Percentage Formula (cm inputs)
 */
export function calculateBodyFatNavy({ sex = 'male', heightCm, waistCm, neckCm, hipCm = 0 } = {}) {
  const h = Number(heightCm);
  const w = Number(waistCm);
  const n = Number(neckCm);
  const hip = Number(hipCm);
  if (!h || !w || !n || h < 120 || w <= n) return null;

  let bf;
  if (sex === 'female') {
    if (!hip || w + hip <= n) return null;
    bf = 163.205 * Math.log10(w + hip - n) - 97.684 * Math.log10(h) - 78.387;
  } else {
    bf = 86.010 * Math.log10(w - n) - 70.041 * Math.log10(h) + 36.76;
  }
  if (!Number.isFinite(bf)) return null;
  const clamped = Math.max(4, Math.min(48, Math.round(bf * 10) / 10));
  let zone = 'สุขภาพดี';
  if (sex === 'male') {
    if (clamped <= 12) zone = 'คมระดับนักดาบ (Mackenyu Zone 10–12%)';
    else if (clamped <= 16) zone = 'หุ่นนักกีฬา (Athletic)';
    else if (clamped <= 21) zone = 'ฟิตเนสทั่วไป (Fitness)';
    else zone = 'แนะนำ Recomp / Shred ค่อยเป็นค่อยไป';
  } else {
    if (clamped <= 20) zone = 'หุ่นนักกีฬา (Athletic)';
    else if (clamped <= 26) zone = 'ฟิตเนสสุขภาพดี (Fitness)';
    else zone = 'แนะนำ Recomp ค่อยเป็นค่อยไป';
  }
  return { percent: clamped, zone };
}

/**
 * Golden / Adonis Shoulder-to-Waist Ratio (Target ~1.618)
 */
export function calculateAdonisRatio({ shouldersCm, waistCm } = {}) {
  const s = Number(shouldersCm);
  const w = Number(waistCm);
  if (!s || !w || w <= 0) return null;
  const ratio = Math.round((s / w) * 100) / 100;
  let note = 'กำลังปั้น V-Taper';
  if (ratio >= 1.58 && ratio <= 1.66) note = '🔥 เข้าเขต Golden Ratio (Zoro S2 V-Taper!)';
  else if (ratio > 1.66) note = '⚡ ไหล่กว้างทรงพลังระดับเทพ!';
  else if (ratio >= 1.48) note = 'ดีมาก! เน้นปีกหลัง+ไหล่ข้างอีกนิดจะแตะ 1.618';
  else note = 'โฟกัสกางไหล่ข้าง ดึงข้อปีกหลัง และคุมรอบเอว';
  return { ratio, target: 1.618, diff: Math.round((ratio - 1.618) * 100) / 100, note };
}

/**
 * Epley Estimated 1RM
 */
export function calculate1RM(weightKg, reps) {
  const w = Number(weightKg);
  const r = Number(reps);
  if (!Number.isFinite(w) || !Number.isFinite(r) || w <= 0 || r <= 0) return 0;
  if (r === 1) return Math.round(w * 10) / 10;
  return Math.round(w * (1 + r / 30) * 10) / 10;
}

/**
 * Readiness Score (0–100) from Sleep, DOMS Soreness, Stress & Hydration
 */
export function calculateReadiness({ sleepHours = 7.5, soreness = 2, stress = 2, hydration = 4 } = {}) {
  const sleepScore = Math.min(1, Math.max(0, (Number(sleepHours) - 4) / 4)) * 40; // 4h=0, 8h=40
  const sorenessScore = ((5 - Math.min(5, Math.max(1, Number(soreness)))) / 4) * 25; // 1=best
  const stressScore = ((5 - Math.min(5, Math.max(1, Number(stress)))) / 4) * 20;     // 1=best
  const hydScore = (Math.min(5, Math.max(1, Number(hydration))) / 5) * 15;          // 5=best

  const score = Math.round(Math.min(100, Math.max(10, sleepScore + sorenessScore + stressScore + hydScore)));
  let level = 'optimal';
  let badge = '🔥 พร้อมลุยเต็มพิกัด (Rest-Pause ได้)';
  if (score < 55) {
    level = 'low';
    badge = '🛡️ โหมดฟื้นฟู (ระบบลดเซตอัตโนมัติ)';
  } else if (score < 75) {
    level = 'moderate';
    badge = '⚡ พร้อมระดับกลาง (เน้นฟอร์มคม ไม่ฝืน Failure)';
  }
  return { score, level, badge };
}

export function todayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getDefaultDayIndex() {
  // JS getDay(): 0=Sun..6=Sat → map to 0=Mon..6=Sun
  return (new Date().getDay() + 6) % 7;
}

const STORAGE_KEY = 'btsm_state_v1';

function createInitialState() {
  return {
    hasOnboarded: false,
    profile: {
      name: 'นักดาบฝึกหัด',
      weightKg: 70,
      heightCm: 176,
      age: 26,
      sex: 'male',
      activity: 1.55,
      goal: 'recomp'
    },
    preferences: {
      dayIndex: getDefaultDayIndex(),
      durationMin: 30,
      equipment: 'dumbbell',
      locationMode: 'home',
      homeGear: {
        dumbbell: true,
        band: true,
        pullupBar: false,
        bench: false,
        chair: true
      },
      zoroMode: true,
      physiqueLevel: 0.72
    },
    readiness: {
      sleepHours: 7.5,
      soreness: 2,
      stress: 2,
      hydration: 4,
      score: 80
    },
    xp: 320, // Start slightly motivated
    streak: 1,
    lastWorkoutDate: null,
    mealsByDate: {},
    waterByDate: {},
    workoutLogs: [],
    measurements: [
      { date: todayKey(), weightKg: 70, waistCm: 79, shouldersCm: 118, chestCm: 99, armsCm: 34, neckCm: 38 }
    ]
  };
}

export class Store {
  constructor() {
    this.state = this.load();
  }

  load() {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      const base = createInitialState();
      return {
        ...base,
        ...parsed,
        hasOnboarded: Boolean(parsed.hasOnboarded),
        profile: { ...base.profile, ...(parsed.profile || {}) },
        preferences: {
          ...base.preferences,
          ...(parsed.preferences || {}),
          homeGear: {
            ...base.preferences.homeGear,
            ...((parsed.preferences && parsed.preferences.homeGear) || {})
          }
        },
        readiness: { ...base.readiness, ...(parsed.readiness || {}) }
      };
    } catch {
      return createInitialState();
    }
  }

  save() {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore quota / privacy mode errors
    }
  }

  updatePreferences(patch) {
    this.state.preferences = { ...this.state.preferences, ...patch };
    this.save();
  }

  completeOnboarding({ name, weightKg, heightCm, age, goal, durationMin, locationMode, homeGear }) {
    this.state.hasOnboarded = true;
    this.state.profile = {
      ...this.state.profile,
      name: String(name || 'นักดาบฝึกหัด').trim() || 'นักดาบฝึกหัด',
      weightKg: Number(weightKg) || this.state.profile.weightKg,
      heightCm: Number(heightCm) || this.state.profile.heightCm,
      age: Number(age) || this.state.profile.age,
      goal: ['bulk', 'recomp', 'cut'].includes(goal) ? goal : this.state.profile.goal
    };
    const nextMode = locationMode === 'gym' ? 'gym' : 'home';
    const nextGear = {
      dumbbell: Boolean(homeGear?.dumbbell),
      band: Boolean(homeGear?.band),
      pullupBar: Boolean(homeGear?.pullupBar),
      bench: Boolean(homeGear?.bench),
      chair: Boolean(homeGear?.chair)
    };
    this.state.preferences = {
      ...this.state.preferences,
      locationMode: nextMode,
      equipment: nextMode === 'gym' ? 'gym' : (nextGear.dumbbell ? 'dumbbell' : 'bodyweight'),
      homeGear: nextGear,
      durationMin: [15, 30, 45, 60].includes(Number(durationMin)) ? Number(durationMin) : 30
    };
    this.save();
  }

  updateProfile(patch) {
    this.state.profile = { ...this.state.profile, ...patch };
    this.save();
  }

  updateReadiness(inputs) {
    const res = calculateReadiness(inputs);
    this.state.readiness = { ...inputs, score: res.score };
    this.save();
    return res;
  }

  getMeals(dateStr = todayKey()) {
    return this.state.mealsByDate[dateStr] || [];
  }

  addMeal(meal, dateStr = todayKey()) {
    const list = this.getMeals(dateStr).slice();
    list.push({
      id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: String(meal.name || 'มื้ออาหาร'),
      kcal: Math.max(0, Math.round(Number(meal.kcal) || 0)),
      protein: Math.max(0, Math.round(Number(meal.protein) || 0)),
      carbs: Math.max(0, Math.round(Number(meal.carbs) || 0)),
      fat: Math.max(0, Math.round(Number(meal.fat) || 0)),
      tag: meal.tag || 'Main',
      time: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
    });
    this.state.mealsByDate[dateStr] = list;
    this.save();
    return list;
  }

  removeMeal(mealId, dateStr = todayKey()) {
    this.state.mealsByDate[dateStr] = this.getMeals(dateStr).filter(m => m.id !== mealId);
    this.save();
  }

  getMealTotals(dateStr = todayKey()) {
    return this.getMeals(dateStr).reduce(
      (acc, m) => ({
        kcal: acc.kcal + m.kcal,
        protein: acc.protein + m.protein,
        carbs: acc.carbs + m.carbs,
        fat: acc.fat + m.fat
      }),
      { kcal: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }

  getWater(dateStr = todayKey()) {
    return Number(this.state.waterByDate[dateStr]) || 0;
  }

  addWater(ml, dateStr = todayKey()) {
    const next = Math.max(0, this.getWater(dateStr) + Number(ml));
    this.state.waterByDate[dateStr] = next;
    this.save();
    return next;
  }

  logWorkout(entry) {
    const today = todayKey();
    const record = {
      id: `w_${Date.now()}`,
      date: today,
      dayTitle: entry.dayTitle,
      durationMin: entry.durationMin,
      totalVolume: Math.round(Number(entry.totalVolume) || 0),
      completedSets: Number(entry.completedSets) || 0,
      exercises: entry.exercises || [] // [{ exerciseId, sets: [{ kg, reps }] }]
    };
    this.state.workoutLogs.unshift(record);

    // XP & Streak calculation
    const gainedXp = 60 + record.completedSets * 12 + (entry.durationMin >= 45 ? 35 : 0);
    this.state.xp += gainedXp;

    if (this.state.lastWorkoutDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
      this.state.streak = this.state.lastWorkoutDate === yKey ? (this.state.streak || 0) + 1 : 1;
      this.state.lastWorkoutDate = today;
    }

    this.save();
    return { record, gainedXp, rank: getSwordsmanRank(this.state.xp) };
  }

  addMeasurement(entry) {
    const clean = {
      date: todayKey(),
      weightKg: Number(entry.weightKg) || this.state.profile.weightKg,
      waistCm: Number(entry.waistCm) || 0,
      shouldersCm: Number(entry.shouldersCm) || 0,
      chestCm: Number(entry.chestCm) || 0,
      armsCm: Number(entry.armsCm) || 0,
      neckCm: Number(entry.neckCm) || 0
    };
    this.state.measurements.push(clean);
    if (clean.weightKg >= 35) this.state.profile.weightKg = clean.weightKg;
    this.save();
    return clean;
  }

  getLatestMeasurement() {
    return this.state.measurements[this.state.measurements.length - 1] || {
      date: todayKey(), weightKg: 70, waistCm: 79, shouldersCm: 118, chestCm: 99, armsCm: 34, neckCm: 38
    };
  }

  getExerciseHistory(exerciseId) {
    const points = [];
    for (let i = this.state.workoutLogs.length - 1; i >= 0; i--) {
      const log = this.state.workoutLogs[i];
      const match = (log.exercises || []).find(e => e.exerciseId === exerciseId);
      if (!match || !match.sets?.length) continue;
      let best1RM = 0;
      let volume = 0;
      for (const s of match.sets) {
        const kg = Number(s.kg) || 0;
        const reps = Number(s.reps) || 0;
        if (kg > 0 && reps > 0) {
          volume += kg * reps;
          best1RM = Math.max(best1RM, calculate1RM(kg, reps));
        }
      }
      if (best1RM > 0) points.push({ date: log.date, best1RM, volume });
    }
    return points;
  }
}
