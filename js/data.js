// Build The Sword Man — Sports Science, Mackenyu Research & Exercise Database
// All IDs in MUSCLES match userData.muscleId in body3d.js

export const MUSCLES = {
  chest_upper: {
    id: 'chest_upper',
    nameTh: 'อกบน',
    nameEn: 'Clavicular Pectoralis (Upper Chest)',
    zone: 'upper_push',
    zoroRole: 'สร้างความหนาช่วงใต้ไหปลาร้า ทำให้หน้าอกดูพุ่งเต็มแบบ Mackenyu ภาค 2',
    functionTh: 'หุบแขนเฉียงขึ้น (Shoulder Flexion + Horizontal Adduction)',
    weeklySets: { mev: 6, mav: 12, mrv: 18 },
    tips: 'ใช้มุมม้านั่ง 30°–45° ตามสูตร Lloyd Naicker และบีบอกค้างบนสุด 1 วินาทีโดยไม่ล็อกข้อศอก'
  },
  chest_mid: {
    id: 'chest_mid',
    nameTh: 'อกกลาง-ล่าง',
    nameEn: 'Sternal & Costal Pectoralis',
    zone: 'upper_push',
    zoroRole: 'สร้างร่องอกคมชัดและกรอบอกทรงสี่เหลี่ยมแข็งแกร่งเวลาถอดเสื้อ',
    functionTh: 'หุบแขนเข้าแนวลำตัวและกดแขนลงด้านหน้า',
    weeklySets: { mev: 8, mav: 14, mrv: 20 },
    tips: 'ใช้ท่า High Cable Fly และ Chest-Lean Dips โดยเน้นการยืดเต็มช่วง (Stretch-Mediated Hypertrophy)'
  },
  delts_front: {
    id: 'delts_front',
    nameTh: 'ไหล่หน้า',
    nameEn: 'Anterior Deltoid',
    zone: 'upper_push',
    zoroRole: 'เชื่อมรอยต่อระหว่างอกบนกับต้นแขน ให้ท่อนบนดูหนาและทรงพลัง',
    functionTh: 'ยกแขนไปด้านหน้าและช่วยดันท่า Overhead / Incline Press',
    weeklySets: { mev: 4, mav: 8, mrv: 14 },
    tips: 'ได้งานทางอ้อมเยอะจากท่า Incline Press แล้ว เน้นโฟกัสฟอร์มเพื่อป้องกันไหล่บาดเจ็บ'
  },
  delts_side: {
    id: 'delts_side',
    nameTh: 'ไหล่ข้าง',
    nameEn: 'Lateral Deltoid',
    zone: 'upper_push',
    zoroRole: 'หัวใจของ V-Taper! ทำให้หัวไหล่กลมมน 3 มิติ (Capped Delts) กว้างขึ้นทันที',
    functionTh: 'กางแขนออกด้านข้าง (Shoulder Abduction)',
    weeklySets: { mev: 8, mav: 16, mrv: 22 },
    tips: 'เอนตัวไปหน้าเล็กน้อย กางออกแนว Scapular Plane (เฉียงหน้า ~30°) คุมลงช้า 3 วินาที'
  },
  delts_rear: {
    id: 'delts_rear',
    nameTh: 'ไหล่หลัง',
    nameEn: 'Posterior Deltoid',
    zone: 'upper_pull',
    zoroRole: 'ปิดกรอบไหล่ให้กลมครบ 3 มิติ ดึงหัวไหล่ไม่ให้ห่องุ้ม ป้องกันบาดเจ็บตอนเหวี่ยงดาบ',
    functionTh: 'กางแขนไปด้านหลังและหมุนหัวไหล่ออกนอก',
    weeklySets: { mev: 6, mav: 14, mrv: 20 },
    tips: 'จินตนาการว่าดึงมือออกไปด้านข้างให้ไกล ไม่ใช่แค่บีบสะบัก'
  },
  traps: {
    id: 'traps',
    nameTh: 'บ่าบน',
    nameEn: 'Upper Trapezius',
    zone: 'upper_pull',
    zoroRole: 'สร้างความดุดันช่วงคอและบ่าแบบนักรบซามูไรตามภาพ Mackenyu ชัดมาก',
    functionTh: 'ยกและประคองกระดูกสะบัก (Scapular Elevation)',
    weeklySets: { mev: 4, mav: 10, mrv: 16 },
    tips: 'ฝึกผ่านท่า RDL, Row, Overhead Press และยักบ่าค้าง 2 วินาที'
  },
  lats: {
    id: 'lats',
    nameTh: 'ปีกหลัง',
    nameEn: 'Latissimus Dorsi',
    zone: 'upper_pull',
    zoroRole: 'ตัวกำหนดอัตราส่วน V-Taper (ไหล่ 1.618 : เอว 1) ทำให้เอวดูเล็กลงทันที',
    functionTh: 'ดึงแขนลงและเฉียงเข้าหาสะโพก (Shoulder Extension & Adduction)',
    weeklySets: { mev: 10, mav: 16, mrv: 22 },
    tips: 'คิดถึงการดึงข้อศอกลงหากระเป๋ากางเกงด้านหลัง ไม่ใช่ดึงด้วยแขนอย่างเดียว'
  },
  upper_back: {
    id: 'upper_back',
    nameTh: 'หลังกลาง-หนา',
    nameEn: 'Rhomboids & Mid/Lower Traps',
    zone: 'upper_pull',
    zoroRole: 'สร้างความหนาและมิติแผ่นหลังเมื่อยืนหันข้างหรือหันหลัง',
    functionTh: 'บีบสะบักเข้าหากันและกดสะบักลงเพื่อความมั่นคงของแกนบน',
    weeklySets: { mev: 8, mav: 14, mrv: 20 },
    tips: 'บีบสะบักค้างไว้ 1 วินาทีทุกครั้งที่ดึงถึงจุดสูงสุด'
  },
  biceps: {
    id: 'biceps',
    nameTh: 'หน้าแขน',
    nameEn: 'Biceps Brachii & Brachialis',
    zone: 'arms',
    zoroRole: 'สร้างลูกแขนคมแน่นเวลาไขว้อกแบบรูปที่ 1 และแรงดึงด้ามดาบ',
    functionTh: 'งอข้อศอกและหงายข้อมือ (Forearm Supination)',
    weeklySets: { mev: 6, mav: 12, mrv: 18 },
    tips: 'ล็อกข้อศอกนิ่งข้างลำตัว เน้นจังหวะยืดลงสุดช้าๆ 3 วินาที'
  },
  triceps: {
    id: 'triceps',
    nameTh: 'หลังแขน',
    nameEn: 'Triceps Brachii (Long/Lat/Medial)',
    zone: 'arms',
    zoroRole: 'กินพื้นที่ถึง 2/3 ของขนาดต้นแขน! สร้างทรงเกือกม้า (Horseshoe) ชัดๆ',
    functionTh: 'เหยียดข้อศอก (Elbow Extension)',
    weeklySets: { mev: 6, mav: 12, mrv: 18 },
    tips: 'เน้นท่า Overhead Extension เพื่อยืด Long Head ซึ่งให้มวลแขนใหญ่สุด'
  },
  forearms: {
    id: 'forearms',
    nameTh: 'ปลายแขน',
    nameEn: 'Forearm Flexors/Extensors & Brachioradialis',
    zone: 'arms',
    zoroRole: 'เอกลักษณ์ "นักดาบ"! ปลายแขนแน่นมีเส้นเลือดช่วยส่งพลังจับดาบและแรงกริป',
    functionTh: 'กำมือ งอ-เหยียด และหมุนข้อมือ (Pronation/Supination)',
    weeklySets: { mev: 4, mav: 10, mrv: 16 },
    tips: 'หมุนข้อมือกับดัมเบล/ดาบไม้ (Bokken) และแขวนตัว Pull-Up ไม่ใช้สายรัด'
  },
  abs: {
    id: 'abs',
    nameTh: 'หน้าท้อง',
    nameEn: 'Rectus Abdominis',
    zone: 'core',
    zoroRole: 'ซิกซ์แพ็กคมหนาเมื่อเปอร์เซ็นต์ไขมันอยู่ที่ 10–12%',
    functionTh: 'งอกระดูกสันหลัง (Spinal Flexion) และต้านการแอ่นของหลังล่าง',
    weeklySets: { mev: 6, mav: 12, mrv: 18 },
    tips: 'ต้องม้วนกระดูกเชิงกรานขึ้น (Posterior Pelvic Tilt) ไม่ใช่แค่แกว่งขา'
  },
  obliques: {
    id: 'obliques',
    nameTh: 'ท้องข้าง-เซอราตัส',
    nameEn: 'Obliques & Serratus Anterior',
    zone: 'core',
    zoroRole: 'จุดเด่นจากการฝึกคาราเต้เคียวคุชินของ Mackenyu สร้างแรงบิดหมุนฟันดาบ',
    functionTh: 'บิดลำตัว ถ่ายเทแรงจากสะโพกสู่หัวไหล่ และต้านการหมุน (Anti-Rotation)',
    weeklySets: { mev: 6, mav: 12, mrv: 16 },
    tips: 'ฝึกท่าฟันดาบเฉียง (Woodchop) ใช้แกนกลางบิดไม่ใช่เหวี่ยงแค่แขน'
  },
  quads: {
    id: 'quads',
    nameTh: 'ต้นขาหน้า',
    nameEn: 'Quadriceps Femoris',
    zone: 'lower',
    zoroRole: 'ฐานความมั่นคงและกระตุ้นฮอร์โมน Testosterone/GH ตามธรรมชาติ',
    functionTh: 'เหยียดข้อเข่าและงอสะโพก (ต้นขาด้านหน้า)',
    weeklySets: { mev: 8, mav: 14, mrv: 20 },
    tips: 'ลงลึกเต็มช่วง (Full ROM) เข่าดันตามแนวปลายเท้าอย่างมั่นคง'
  },
  hamstrings: {
    id: 'hamstrings',
    nameTh: 'ต้นขาหลัง',
    nameEn: 'Hamstrings (Posterior Chain)',
    zone: 'lower',
    zoroRole: 'สร้างพลังกระโดด พุ่งตัว และป้องกันอาการบาดเจ็บเอ็นหลังเข่าในฉากแอ็กชัน',
    functionTh: 'เหยียดสะโพกและงอเข่า (Hip Hinge & Knee Flexion)',
    weeklySets: { mev: 6, mav: 12, mrv: 18 },
    tips: 'ดันสะโพกไปหลังสุดโดยหลังตรงเป๊ะ รู้สึกตึงที่ต้นขาหลังก่อนดึงกลับ'
  },
  glutes: {
    id: 'glutes',
    nameTh: 'สะโพก-ก้น',
    nameEn: 'Gluteus Maximus & Medius',
    zone: 'lower',
    zoroRole: 'แหล่งพลังงานหลักในการบิดสะโพกฟันดาบและการเคลื่อนไหวอย่างรวดเร็ว',
    functionTh: 'เหยียดสะโพกและรักษาสมดุลเชิงกรานเวลาลงน้ำหนักขาเดียว',
    weeklySets: { mev: 6, mav: 12, mrv: 18 },
    tips: 'ขมิบสะโพกเบาๆ ที่จุดสูงสุดโดยไม่แอ่นหลังล่าง'
  },
  calves: {
    id: 'calves',
    nameTh: 'น่อง',
    nameEn: 'Gastrocnemius & Soleus',
    zone: 'lower',
    zoroRole: 'ความว่องไวของฟุตเวิร์กนักดาบ ฝึกตามสูตร Lloyd Naicker เปลี่ยนมุมปลายเท้า',
    functionTh: 'กระดกส้นเท้าขึ้น (Plantarflexion)',
    weeklySets: { mev: 6, mav: 14, mrv: 20 },
    tips: 'สูตร Mackenyu: เน้นกดนิ้วโป้ง (น่องใน) สลับนิ้วก้อย (น่องนอก) + ค้างบนสุด 5 วินาที'
  }
};

export const MUSCLE_ORDER = Object.keys(MUSCLES);

export const HOME_GEAR_OPTIONS = [
  { id: 'dumbbell',  nameTh: 'ดัมเบล',            icon: '🏋️', desc: 'ดัมเบลคู่หรือปรับน้ำหนัก' },
  { id: 'band',      nameTh: 'ยางยืดออกกำลังกาย', icon: '🟢', desc: 'Resistance Band ดึงแทนเคเบิล' },
  { id: 'pullupBar', nameTh: 'บาร์โหนติดประตู',    icon: '🚪', desc: 'ดึงข้อสร้างปีกหลัง V-Taper' },
  { id: 'bench',     nameTh: 'ม้านั่งพับปรับระดับ', icon: '🛋️', desc: 'ปรับมุมดันอกบน 30°/45°' },
  { id: 'chair',     nameTh: 'เก้าอี้มั่นคง / ขอบเตียง', icon: '🪑', desc: 'ใช้ทำ Dips, วิดพื้นยกเท้า, Split Squat' }
];

export const ZONE_LABELS = {
  all: 'ทั้งหมด',
  upper_push: 'อก & ไหล่',
  upper_pull: 'หลัง & บ่า',
  arms: 'แขน & กริป',
  core: 'แกนกลาง',
  lower: 'ขา & น่อง'
};

export const EXERCISES = [
  {
    id: 'incline_db_press_30',
    nameTh: 'อกบนดัมเบล 30°',
    nameEn: '30° Incline Dumbbell Press',
    category: 'upper_push',
    equipment: 'dumbbell',
    anim: 'incline_db_press_30',
    prop: 'bench_incline_30',
    primary: ['chest_upper', 'chest_mid'],
    secondary: ['delts_front', 'triceps'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 0, label: '3-1-1-0' },
    reps: '10-12',
    restPauseRecommended: true,
    mackenyuNote: 'ท่าหลักอันดับ 1 จากโปรแกรมอกของ Lloyd Naicker สำหรับ Mackenyu เพื่อปั้นอกกลางบนหนาและได้รูปทรงสมมาตร',
    cuesDo: [
      'บีบสะบักลงและเก็บเข้าหากันตลอดเซตเพื่อล็อกไหล่ให้ปลอดภัย',
      'กางข้อศอกทำมุมประมาณ 45–60° จากลำตัว (ไม่กาง 90°)',
      'ลดดัมเบลลงช้า 3 วินาทีจนรู้สึกตึงอก แล้วดันขึ้นแนวโค้งเข้าหากัน'
    ],
    cuesDont: [
      'อย่าล็อกข้อศอกกระแทกแรงที่จุดบนสุด รักษาความตึงกล้ามเนื้อไว้',
      'อย่าเด้งหลังล่างหรือยกก้นขึ้นจากม้านั่ง'
    ],
    breathing: 'หายใจเข้าลึกตอนลดดัมเบลลง • หายใจออกแรงตอนดันขึ้น',
    swaps: { dumbbell: 'incline_db_press_30', bodyweight: 'decline_pushup' }
  },
  {
    id: 'incline_db_press_45',
    nameTh: 'อกบนดัมเบล 45°',
    nameEn: '45° High-Incline Dumbbell Press',
    category: 'upper_push',
    equipment: 'dumbbell',
    anim: 'incline_db_press_45',
    prop: 'bench_incline_45',
    primary: ['chest_upper', 'delts_front'],
    secondary: ['triceps', 'chest_mid'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 1, label: '3-1-1-1' },
    reps: '12-15',
    restPauseRecommended: true,
    mackenyuNote: 'มุม 45° ถูกใส่ตามหลัง 30° ในรูทีนของ Mackenyu เพื่อขยี้กล้ามเนื้ออกใต้ไหปลาร้าให้ "เด้งชัด"',
    cuesDo: [
      'ปรับม้านั่งสูง 45° กดศีรษะและแผ่นหลังแนบพนัก',
      'โฟกัสบีบอกบนชิดเข้าหากันในครึ่งทางบนของการเคลื่อนไหว',
      'เหมาะมากสำหรับทำ Rest-Pause เซตสุดท้าย (พัก 20 วิ แล้วต่อ 5–8 ครั้ง)'
    ],
    cuesDont: [
      'อย่าใช้น้ำหนักเกินตัวจนไหล่หน้าทำงานแทนอกบน',
      'อย่ายกศีรษะลอยจากพนักระหว่างออกแรง'
    ],
    breathing: 'หายใจเข้าเมื่อลง • เป่าลมออกพร้อมบีบอกเมื่อดันขึ้น',
    swaps: { dumbbell: 'incline_db_press_45', bodyweight: 'pike_pushup' }
  },
  {
    id: 'cable_chest_fly',
    nameTh: 'เคเบิลฟลายอก (ท่าภาพที่ 2)',
    nameEn: 'Standing High-to-Low Cable Fly',
    category: 'upper_push',
    equipment: 'gym',
    anim: 'cable_chest_fly',
    prop: 'cables',
    primary: ['chest_mid'],
    secondary: ['chest_upper', 'delts_front', 'abs'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 1, label: '3-1-1-1' },
    reps: '15-17',
    restPauseRecommended: true,
    mackenyuNote: 'ท่าที่เห็นชัดในรูปที่ 2 ที่คุณแนบมา! Lloyd Naicker ใช้เน้นความคมร่องอกกลาง-ล่างด้วยแรงตึงต่อเนื่องแบบไม่ใช้แรงเหวี่ยง',
    cuesDo: [
      'ก้าวเท้าหนึ่งข้างไปข้างหน้าเพื่อความมั่นคง เอนลำตัวนิดเดียว',
      'งอข้อศอกเล็กน้อยคงที่ตลอดท่าเหมือนกำลัง "กอดต้นไม้ใหญ่"',
      'บีบมือเข้าหากันด้านหน้าสะโพก ค้าง 1 วินาที แล้วกางกลับช้าๆ'
    ],
    cuesDont: [
      'อย่าเปลี่ยนเป็นท่าดันอก (งอศอกเยอะเกินไป)',
      'อย่ากระชากน้ำหนักหรือโยกลำตัวช่วยเหวี่ยง'
    ],
    breathing: 'หายใจเข้าตอนกางแขนเปิดอก • หายใจออกยาวตอนบีบแขนเข้าหากัน',
    swaps: { dumbbell: 'incline_db_press_30', bodyweight: 'decline_pushup' }
  },
  {
    id: 'weighted_dips',
    nameTh: 'ดิปส์เน้นอก',
    nameEn: 'Chest-Lean Weighted Dips',
    category: 'upper_push',
    equipment: 'gym',
    anim: 'weighted_dips',
    prop: 'dip_bars',
    primary: ['chest_mid', 'triceps'],
    secondary: ['delts_front', 'abs'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 0, label: '3-1-1-0' },
    reps: '10-12',
    restPauseRecommended: true,
    mackenyuNote: 'ท่าปิดเกม (Finisher) ของ Mackenyu เพื่อขุดเส้นกรอบอกล่างคมชัด โดยไม่ล็อกข้อศอกบนและไม่ทิ้งน้ำหนักลงล่าง',
    cuesDo: [
      'โน้มลำตัวไปด้านหน้า ~20–30° และกางศอกออกเล็กน้อยเพื่อดึงงานเข้าอก',
      'ลดตัวลงจนหัวไหล่ต่ำกว่าระดับศอกเล็กน้อย (ถ้ายืดหยุ่นพอ)',
      'หยุดดันก่อนข้อศอกเหยียดตึงสุดเล็กน้อยเพื่อให้กล้ามเนื้อทำงานตลอด'
    ],
    cuesDont: [
      'อย่าห่อบ่าขึ้นติดหูขณะลง',
      'อย่าทิ้งตัวกระแทกลงล่างเร็วๆ เสี่ยงบาดเจ็บเอ็นหัวไหล่'
    ],
    breathing: 'หายใจเข้าตอนลดตัว • หายใจออกตอนดันตัวขึ้น',
    swaps: { dumbbell: 'overhead_tricep_ext', bodyweight: 'diamond_pushup' }
  },
  {
    id: 'decline_pushup',
    nameTh: 'วิดพื้นยกเท้า (เน้นอกบน)',
    nameEn: 'Decline Push-Up',
    category: 'upper_push',
    equipment: 'bodyweight',
    anim: 'decline_pushup',
    prop: 'mat',
    primary: ['chest_upper', 'chest_mid'],
    secondary: ['delts_front', 'triceps', 'abs'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 0, label: '3-1-1-0' },
    reps: '12-15',
    restPauseRecommended: true,
    mackenyuNote: 'ทางเลือกบอดี้เวทที่จำลองมุมดันอกบน 30° ได้ดีที่สุด ไม่ต้องใช้ม้านั่งหรือดัมเบล',
    cuesDo: [
      'วางปลายเท้าบนเก้าอี้/ขอบเตียง เกร็งก้นและหน้าท้องเป็นเส้นตรง',
      'ลดหน้าอกลงใกล้มือโดยทำมุมศอก 45° จากลำตัว',
      'ดันพื้นขึ้นพร้อมบีบอกเข้าหากัน'
    ],
    cuesDont: [
      'อย่าปล่อยเอวแอ่นห้อยลงพื้น',
      'อย่าเงยหน้ามองไปข้างหน้าจนคอเกร็ง'
    ],
    breathing: 'หายใจเข้าตอนลดอกลง • หายใจออกตอนดันพื้นขึ้น',
    swaps: { dumbbell: 'incline_db_press_30', bodyweight: 'decline_pushup' }
  },
  {
    id: 'wide_pullup',
    nameTh: 'ดึงข้อจับกว้าง (สร้างปีกโซโล)',
    nameEn: 'Wide-Grip Pull-Up',
    category: 'upper_pull',
    equipment: 'gym',
    anim: 'wide_pullup',
    prop: 'pullup_bar',
    primary: ['lats', 'upper_back'],
    secondary: ['biceps', 'forearms', 'delts_rear'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 1, label: '3-1-1-1' },
    reps: '8-12',
    restPauseRecommended: false,
    mackenyuNote: 'ท่าหลักในการสร้าง "ปีกหลังกว้าง V-Taper" และพลังแรงดึงของแขน-กริปมือแบบนักดาบ',
    cuesDo: [
      'จับกว้างกว่าช่วงไหล่เล็กน้อย ดึงสะบักลงก่อนเริ่มงอศอก',
      'จินตนาการว่าดึงข้อศอกลงหากระเป๋ากางเกงด้านหลัง',
      'ปล่อยตัวลงสุดแขนช้าๆ 3 วินาทีเพื่อยืด Lat เต็มที่'
    ],
    cuesDont: [
      'อย่าแกว่งขาหรือสะบัดตัวช่วย (Kipping)',
      'อย่าเกร็งแค่ไหล่หน้าหรือคอเพื่อยืดคางข้ามบาร์'
    ],
    breathing: 'หายใจเข้าก่อนดึง • หายใจออกขณะดึงอกเข้าหาบาร์',
    swaps: { dumbbell: 'db_row', bodyweight: 'towel_row' }
  },
  {
    id: 'db_row',
    nameTh: 'ดึงดัมเบลเสริมหลังหนา',
    nameEn: 'Bent-Over Dumbbell Row',
    category: 'upper_pull',
    equipment: 'dumbbell',
    anim: 'db_row',
    prop: 'dumbbells',
    primary: ['upper_back', 'lats'],
    secondary: ['delts_rear', 'biceps', 'forearms', 'traps'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 1, label: '3-1-1-1' },
    reps: '10-12',
    restPauseRecommended: true,
    mackenyuNote: 'เพิ่มความหนาแน่นของแผ่นหลังกลางและปีกส่วนล่าง ช่วยดึงสมดุลกับหน้าอกที่ใหญ่ขึ้น',
    cuesDo: [
      'พับสะโพกหลังตรงทำมุม ~45° เกร็งแกนกลางมั่นคง',
      'ดึงดัมเบลโค้งเข้าหาแนวสะโพก บีบสะบักค้าง 1 วินาที',
      'ควบคุมจังหวะหย่อนลงจนหลังยืดเต็มที่'
    ],
    cuesDont: [
      'อย่าโค้งหลังล่างเป็นหลังเต่า',
      'อย่ากระชากตัวขึ้นลงช่วยยกน้ำหนัก'
    ],
    breathing: 'หายใจเข้าตอนลดน้ำหนัก • หายใจออกตอนดึงเข้าหาสะโพก',
    swaps: { dumbbell: 'db_row', bodyweight: 'towel_row' }
  },
  {
    id: 'towel_row',
    nameTh: 'โรว์บอดี้เวท / ผ้าขนหนู',
    nameEn: 'Inverted / Towel Row',
    category: 'upper_pull',
    equipment: 'bodyweight',
    anim: 'towel_row',
    prop: 'pullup_bar',
    primary: ['upper_back', 'lats'],
    secondary: ['biceps', 'forearms', 'delts_rear'],
    tempo: { ecc: 3, pauseBottom: 0, con: 1, pauseTop: 1, label: '3-0-1-1' },
    reps: '12-15',
    restPauseRecommended: true,
    mackenyuNote: 'ฝึกหลังและแรงกำผ้า/บาร์ได้ทุกที่ ให้ฟีลแรงกริปแบบจับด้ามดาบคาตานะ',
    cuesDo: [
      'ลำตัวตรงเกร็งก้นและหน้าท้องตลอดช่วงการดึง',
      'ดึงหน้าอกขึ้นไปแตะแนวบาร์/มือ พร้อมบีบสะบัก',
      'ปรับมุมเท้าสูง-ต่ำเพื่อเพิ่มหรือลดความยาก'
    ],
    cuesDont: [
      'อย่าปล่อยสะโพกตกหย่อนระหว่างดึง',
      'อย่าห่อหัวไหล่ไปข้างหน้าตอนถึงจุดสูงสุด'
    ],
    breathing: 'หายใจออกตอนดึงตัวขึ้น • หายใจเข้าตอนลดตัวลง',
    swaps: { dumbbell: 'db_row', bodyweight: 'towel_row' }
  },
  {
    id: 'lateral_raise',
    nameTh: 'กางไหล่ข้าง 3 มิติ',
    nameEn: 'Dumbbell Lateral Raise',
    category: 'upper_push',
    equipment: 'dumbbell',
    anim: 'lateral_raise',
    prop: 'dumbbells',
    primary: ['delts_side'],
    secondary: ['traps'],
    tempo: { ecc: 3, pauseBottom: 0, con: 1, pauseTop: 1, label: '3-0-1-1' },
    reps: '15-20',
    restPauseRecommended: true,
    mackenyuNote: 'ท่าขาดไม่ได้เพื่อสร้างหัวไหล่กลมกว้างแบบในภาพที่ 1 และ 3 เมื่อทำ Rest-Pause ความแสบจะกระตุ้นโตไวมาก',
    cuesDo: [
      'โน้มตัวไปข้างหน้าเล็กน้อย กางแขนเฉียงไปหน้า ~30° (Scapular Plane)',
      'นำการเคลื่อนไหวด้วย "ข้อศอก" สูงระดับไหล่ ไม่ต้องยกสูงเกิน',
      'ลดลงช้า 3 วินาที หยุดก่อนดัมเบลชนต้นขาเพื่อคงความตึง'
    ],
    cuesDont: [
      'อย่าเหวี่ยงเอวช่วยหรือยักบ่าติดหู',
      'อย่าใช้น้ำหนักหนักเกินจนกลายเป็นท่าเหวี่ยง'
    ],
    breathing: 'หายใจออกตอนกางขึ้น • หายใจเข้าช้าๆ ตอนลดแขนลง',
    swaps: { dumbbell: 'lateral_raise', bodyweight: 'pike_pushup' }
  },
  {
    id: 'overhead_press',
    nameTh: 'ดันไหล่เหนือศีรษะ',
    nameEn: 'Seated/Standing Dumbbell Overhead Press',
    category: 'upper_push',
    equipment: 'dumbbell',
    anim: 'overhead_press',
    prop: 'dumbbells',
    primary: ['delts_front', 'delts_side'],
    secondary: ['triceps', 'traps', 'abs'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 0, label: '3-1-1-0' },
    reps: '8-10',
    restPauseRecommended: false,
    mackenyuNote: 'สร้างกำลังและความหนาของหัวไหล่ทั้งสามมัด เสริมพลังการยกและควบคุมอาวุธเหนือศีรษะ',
    cuesDo: [
      'เกร็งหน้าท้องและก้นแน่น ป้องกันหลังล่างแอ่น',
      'ข้อศอกเฉียงมาข้างหน้าประมาณ 30° สบายต่อเบ้าไหล่',
      'ดันขึ้นจนแขนเกือบตรงแนวเดียวกับใบหู'
    ],
    cuesDont: [
      'อย่าแอ่นหลังเพื่อดันน้ำหนักให้กลายเป็นท่า Incline Press',
      'อย่าปล่อยดัมเบลตกลงเร็วเกินระดับคาง'
    ],
    breathing: 'หายใจเข้ากลั้นเบาๆ ที่ล่าง (Brace) • หายใจออกเมื่อดันผ่านหน้าผาก',
    swaps: { dumbbell: 'overhead_press', bodyweight: 'pike_pushup' }
  },
  {
    id: 'pike_pushup',
    nameTh: 'วิดพื้นไพค์ (เน้นไหล่)',
    nameEn: 'Pike Push-Up',
    category: 'upper_push',
    equipment: 'bodyweight',
    anim: 'pike_pushup',
    prop: 'mat',
    primary: ['delts_front', 'delts_side'],
    secondary: ['triceps', 'chest_upper', 'traps'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 0, label: '3-1-1-0' },
    reps: '10-12',
    restPauseRecommended: false,
    mackenyuNote: 'ท่าพื้นฐานสายยิมนาสติก (กีฬาที่ Mackenyu เคยฝึก) ปั้นไหล่และแขนบนโดยไม่ต้องใช้อุปกรณ์',
    cuesDo: [
      'ยกสะโพกสูงเป็นรูปตัว V คว่ำ มือวางกว้างกว่าไหล่เล็กน้อย',
      'ก้มศีรษะลงไปด้านหน้ามือเป็นรูปสามเหลี่ยม',
      'ดันตัวกลับขึ้นเฉียงไปด้านหลังสู่แนวหัวไหล่'
    ],
    cuesDont: [
      'อย่าดิ่งหน้าผากลงตรงระหว่างมือจนกลายเป็นการกางศอกผิดมุม',
      'อย่าปล่อยหลังโก่งเกินไป'
    ],
    breathing: 'หายใจเข้าตอนลดศีรษะลง • หายใจออกตอนดันขึ้น',
    swaps: { dumbbell: 'overhead_press', bodyweight: 'pike_pushup' }
  },
  {
    id: 'rear_delt_fly',
    nameTh: 'กางไหล่หลัง (แก้ไหล่ห่อ)',
    nameEn: 'Bent-Over Rear Delt Fly',
    category: 'upper_pull',
    equipment: 'dumbbell',
    anim: 'rear_delt_fly',
    prop: 'dumbbells',
    primary: ['delts_rear'],
    secondary: ['upper_back', 'traps'],
    tempo: { ecc: 2, pauseBottom: 0, con: 1, pauseTop: 1, label: '2-0-1-1' },
    reps: '15-20',
    restPauseRecommended: true,
    mackenyuNote: 'จำเป็นมากสำหรับนักแสดงแอ็กชันที่ต้องฟันดาบและฝึกอกหนัก ช่วยรักษาสมดุลข้อต่อไหล่ 360°',
    cuesDo: [
      'พับสะโพกลงให้ลำตัวเกือบขนานพื้น หลังตรง',
      'กวาดแขนออกข้างเป็นแนวกว้าง คิดว่าผลักกำปั้นออกให้ไกลตัว',
      'ค้างจุดสูงสุด 1 วินาทีแล้วค่อยๆ ผ่อนลง'
    ],
    cuesDont: [
      'อย่าดึงด้วยการใช้แรงหลังล่างเหวี่ยงตัว',
      'อย่าบีบสะบักเร็วเกินจนหลังกลางแย่งงานไหล่หลังหมด'
    ],
    breathing: 'หายใจออกตอนกางแขน • หายใจเข้าตอนลดกลับ',
    swaps: { dumbbell: 'rear_delt_fly', bodyweight: 'towel_row' }
  },
  {
    id: 'incline_bicep_curl',
    nameTh: 'เคิร์ลหน้าแขนยืดสุด',
    nameEn: 'Incline / Strict Bicep Curl',
    category: 'arms',
    equipment: 'dumbbell',
    anim: 'incline_bicep_curl',
    prop: 'dumbbells',
    primary: ['biceps'],
    secondary: ['forearms'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 1, label: '3-1-1-1' },
    reps: '12-15',
    restPauseRecommended: true,
    mackenyuNote: 'สร้างยอดไบเซปส์ (Peak) และเส้นเลือดท่อนแขนแบบรูปที่ 1 ด้วยการยืดกล้ามเนื้อเต็มช่วง',
    cuesDo: [
      'ล็อกข้อศอกนิ่งข้างลำตัวหรือเยื้องไปหลังเล็กน้อย',
      'หงายฝ่ามือบิดนิ้วก้อยเข้าหาไหล่ขณะยกขึ้นเพื่อบีบไบเซปส์สุด',
      'ลดดัมเบลลงช้า 3 วินาทีจนแขนเหยียดตึง'
    ],
    cuesDont: [
      'อย่าโยนเอวหรือเหวี่ยงไหล่หน้าช่วยยก',
      'อย่าหยุดกลางคันไม่ยอมยืดลงล่างสุด'
    ],
    breathing: 'หายใจออกตอนยกงอแขน • หายใจเข้าตอนคลายลง',
    swaps: { dumbbell: 'incline_bicep_curl', bodyweight: 'towel_row' }
  },
  {
    id: 'overhead_tricep_ext',
    nameTh: 'เหยียดหลังแขนเหนือศีรษะ',
    nameEn: 'Overhead Tricep Extension',
    category: 'arms',
    equipment: 'dumbbell',
    anim: 'overhead_tricep_ext',
    prop: 'dumbbells',
    primary: ['triceps'],
    secondary: ['abs'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 0, label: '3-1-1-0' },
    reps: '12-15',
    restPauseRecommended: true,
    mackenyuNote: 'งานวิจัยวิทยาศาสตร์การกีฬาชี้ว่าท่าเหนือศีรษะทำให้ Triceps โตมากกว่าท่ากดลงเกือบ 40% เพราะยืด Long Head เต็มที่',
    cuesDo: [
      'ล็อกต้นแขนตั้งตรงแนบข้างใบหู ข้อศอกไม่บานออกมากเกินไป',
      'ลดน้ำหนักลงหลังศีรษะให้ลึกที่สุดเท่าที่ข้อศอกสบาย',
      'เหยียดขึ้นตรงพร้อมเกร็งหน้าท้องต้านหลังแอ่น'
    ],
    cuesDont: [
      'อย่าโยกข้อศอกไปข้างหน้า-หลังระหว่างเซต',
      'อย่าปล่อยเอวแอ่นรับน้ำหนัก'
    ],
    breathing: 'หายใจเข้าตอนพับแขนลง • หายใจออกตอนเหยียดแขนขึ้น',
    swaps: { dumbbell: 'overhead_tricep_ext', bodyweight: 'diamond_pushup' }
  },
  {
    id: 'diamond_pushup',
    nameTh: 'วิดพื้นเพชร (เน้นหลังแขน)',
    nameEn: 'Diamond Push-Up',
    category: 'arms',
    equipment: 'bodyweight',
    anim: 'diamond_pushup',
    prop: 'mat',
    primary: ['triceps'],
    secondary: ['chest_mid', 'delts_front', 'abs'],
    tempo: { ecc: 3, pauseBottom: 0, con: 1, pauseTop: 1, label: '3-0-1-1' },
    reps: '12-15',
    restPauseRecommended: true,
    mackenyuNote: 'ท่าสร้างหลังแขนเกือกม้า (Horseshoe) แบบบอดี้เวทที่เข้มข้นมาก ทำจบเป็น Rest-Pause ได้ยอดเยี่ยม',
    cuesDo: [
      'วางมือชิดกันเป็นรูปสามเหลี่ยม/เพชรใต้หน้าอก',
      'หนีบข้อศอกแนบลำตัวตลอดช่วงลงและขึ้น',
      'เกร็งบีบหลังแขนที่จุดสูงสุด 1 วินาที'
    ],
    cuesDont: [
      'อย่ากางข้อศอกออกข้างมากจนปวดข้อมือ',
      'อย่าแอ่นสะโพกลงพื้น'
    ],
    breathing: 'หายใจเข้าตอนลง • หายใจออกแรงตอนดันขึ้น',
    swaps: { dumbbell: 'overhead_tricep_ext', bodyweight: 'diamond_pushup' }
  },
  {
    id: 'sword_forearm_twist',
    nameTh: 'บิดข้อมือนักดาบ (ปลายแขนแน่น)',
    nameEn: 'Sword / Dumbbell Wrist Pronation-Supination',
    category: 'arms',
    equipment: 'dumbbell',
    anim: 'sword_forearm_twist',
    prop: 'katana',
    primary: ['forearms'],
    secondary: ['biceps'],
    tempo: { ecc: 2, pauseBottom: 1, con: 2, pauseTop: 1, label: '2-1-2-1' },
    reps: '15-20 / ข้าง',
    restPauseRecommended: false,
    mackenyuNote: 'แรงบันดาลใจจากการฝึกซ้อมดาบซามูไรและคาราเต้! เสริมเอ็นข้อมือและกล้ามเนื้อปลายแขนหนาแน่นแบบภาพที่ 1',
    cuesDo: [
      'ถือด้ามดาบไม้ (Bokken) หรือดัมเบลด้านเดียว ล็อกข้อศอกงอ 90° ข้างลำตัว',
      'หมุนข้อมือซ้าย-ขวาช้าๆ คุมแรงต้านทั้งขาไปและขากลับ',
      'กำมือแน่นพอดีเพื่อกระตุ้นกล้ามเนื้อปลายแขนทุกมัด'
    ],
    cuesDont: [
      'อย่าหมุนหัวไหล่หรือลำตัวช่วยบิด',
      'อย่าเหวี่ยงเร็วๆ จนปวดเอ็นข้อมือ'
    ],
    breathing: 'หายใจเข้า-ออกสม่ำเสมอ ไม่กลั้นหายใจ',
    swaps: { dumbbell: 'sword_forearm_twist', bodyweight: 'sword_forearm_twist' }
  },
  {
    id: 'goblet_squat',
    nameTh: 'สควอทลึก (ฐานนักรบ)',
    nameEn: 'Goblet / Front Squat',
    category: 'lower',
    equipment: 'dumbbell',
    anim: 'goblet_squat',
    prop: 'dumbbells',
    primary: ['quads', 'glutes'],
    secondary: ['hamstrings', 'abs', 'upper_back'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 0, label: '3-1-1-0' },
    reps: '10-12',
    restPauseRecommended: false,
    mackenyuNote: 'ขาคือฐานพลังของการฟันดาบและฉากบู๊ สควอทลึกช่วยกระตุ้นกล้ามเนื้อทั้งร่างและระบบเมตาบอลิซึม',
    cuesDo: [
      'ยืนกว้างเท่าหัวไหล่ ปลายเท้าเปิดออกเล็กน้อย 15–20°',
      'หย่อนสะโพกลงตรงๆ ระหว่างขา โดยหลังตรงและหน้าอกเชิด',
      'ดันพื้นขึ้นผ่านกลางฝ่าเท้าทั้ง 3 จุด (ส้น-นิ้วโป้ง-นิ้วก้อย)'
    ],
    cuesDont: [
      'อย่าปล่อยให้หัวเข่าหุบเข้าหากัน (Knee Valgus)',
      'อย่าให้ส้นเท้าลอยขึ้นจากพื้น'
    ],
    breathing: 'หายใจเข้าเก็บลมลงท้องตอนลง • หายใจออกแรงเมื่อพ้นจุดต่ำสุด',
    swaps: { dumbbell: 'goblet_squat', bodyweight: 'bulgarian_split_squat' }
  },
  {
    id: 'romanian_deadlift',
    nameTh: 'โรมาเนียนเดดลิฟต์ (RDL)',
    nameEn: 'Romanian Deadlift (RDL)',
    category: 'lower',
    equipment: 'dumbbell',
    anim: 'romanian_deadlift',
    prop: 'dumbbells',
    primary: ['hamstrings', 'glutes'],
    secondary: ['upper_back', 'forearms', 'traps'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 0, label: '3-1-1-0' },
    reps: '10-12',
    restPauseRecommended: false,
    mackenyuNote: 'เสริมความแข็งแรงสายโซ่ด้านหลัง (Posterior Chain) ช่วยให้พุ่งตัวเร็ว ฟันดาบหนัก และป้องกันปวดหลัง',
    cuesDo: [
      'งอเข่าเล็กน้อยคงที่ แล้วดัน "สะโพกไปด้านหลัง" ให้ไกลที่สุด',
      'ให้ดัมเบลเคลื่อนชิดหน้าแข้งตลอด หลังตรงแนวเดียวกับคอ',
      'ลงจนรู้สึกตึงแฮมสตริง (ราวกลางหน้าแข้ง) แล้วขมิบก้นดันสะโพกกลับ'
    ],
    cuesDont: [
      'อย่าโค้งหลังล่างเมื่อก้มลงลึก',
      'อย่าแอ่นหลังเกินไปที่จุดยืนตรง'
    ],
    breathing: 'หายใจเข้าตอนพับสะโพก • หายใจออกแรงตอนดันสะโพกไปหน้า',
    swaps: { dumbbell: 'romanian_deadlift', bodyweight: 'romanian_deadlift' }
  },
  {
    id: 'bulgarian_split_squat',
    nameTh: 'บัลแกเรียนสปลิทสควอท',
    nameEn: 'Bulgarian Split Squat',
    category: 'lower',
    equipment: 'bodyweight',
    anim: 'bulgarian_split_squat',
    prop: 'dumbbells',
    primary: ['quads', 'glutes'],
    secondary: ['hamstrings', 'abs', 'obliques'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 0, label: '3-1-1-0' },
    reps: '10-12 / ข้าง',
    restPauseRecommended: false,
    mackenyuNote: 'จำลองท่ายืนก้าวฟันดาบ (Lunge Stance) ช่วยแก้ความไม่สมดุลของขาซ้าย-ขวาและเสริมการทรงตัว',
    cuesDo: [
      'วางหลังเท้าข้างหนึ่งบนม้านั่ง น้ำหนักตัว 80–90% อยู่ที่ขาหน้า',
      'โน้มลำตัวไปหน้าเล็กน้อยเพื่อเน้นก้น หรือตั้งตรงเพื่อเน้นต้นขาหน้า',
      'ลดเข่าหลังลงช้าๆ ควบคุมสมดุลเต็มที่'
    ],
    cuesDont: [
      'อย่าปล่อยให้หัวเข่าหน้าบิดเข้าใน',
      'อย่ายืนขาหน้าแคบเกินไปจนส้นเท้าเปิด'
    ],
    breathing: 'หายใจเข้าตอนหย่อนเข่าลง • หายใจออกตอนถีบส้นเท้าขึ้น',
    swaps: { dumbbell: 'bulgarian_split_squat', bodyweight: 'bulgarian_split_squat' }
  },
  {
    id: 'mackenyu_calf_raise',
    nameTh: 'เขย่งน่องสูตร Mackenyu (ค้าง 5 วิ)',
    nameEn: 'Toe-Angle Calf Raise (5s Peak Hold)',
    category: 'lower',
    equipment: 'bodyweight',
    anim: 'mackenyu_calf_raise',
    prop: 'none',
    primary: ['calves'],
    secondary: ['abs'],
    tempo: { ecc: 3, pauseBottom: 2, con: 1, pauseTop: 5, label: '3-2-1-5' },
    reps: '12-15',
    restPauseRecommended: false,
    mackenyuNote: 'ถอดแบบจากโค้ช Lloyd Naicker เป๊ะๆ! เซตแรกเน้นกดนิ้วโป้ง (น่องใน) เซตต่อมาเน้นกดนิ้วก้อย (น่องนอก) + ค้างจุดสูงสุด 5 วินาที',
    cuesDo: [
      'ค้างจุดยืดต่ำสุด 2 วินาทีเพื่อตัดแรงดีดของเอ็นร้อยหวาย',
      'เขย่งขึ้นให้สูงสุดแล้ว "เกร็งค้าง 5 วินาทีเต็ม"',
      'สลับกดน้ำหนักที่นิ้วโป้ง (น่องใน) และนิ้วก้อย (น่องนอก)'
    ],
    cuesDont: [
      'อย่ากระเด้งขึ้น-ลงเร็วๆ เพราะเอ็นจะได้งานแทนกล้ามเนื้อน่อง',
      'อย่าย่อเข่าช่วยดันตัว'
    ],
    breathing: 'หายใจออกตอนเขย่ง • หายใจสั้นๆ ต่อเนื่องระหว่างค้าง 5 วินาที',
    swaps: { dumbbell: 'mackenyu_calf_raise', bodyweight: 'mackenyu_calf_raise' }
  },
  {
    id: 'hanging_leg_raise',
    nameTh: 'ยกขาแขวนบาร์ (ซิกซ์แพ็กคม)',
    nameEn: 'Hanging Leg Raise',
    category: 'core',
    equipment: 'gym',
    anim: 'hanging_leg_raise',
    prop: 'pullup_bar',
    primary: ['abs'],
    secondary: ['obliques', 'forearms'],
    tempo: { ecc: 3, pauseBottom: 0, con: 1, pauseTop: 1, label: '3-0-1-1' },
    reps: '12-15',
    restPauseRecommended: false,
    mackenyuNote: 'ท่าท้องระดับสูงที่ได้ทั้งกล้ามหน้าท้องส่วนล่างคมชัดและฝึกแรงกริปแขวนตัวแบบนักดาบ',
    cuesDo: [
      'ม้วนเชิงกรานขึ้นหาหน้าอก (Posterior Pelvic Tilt) ไม่ใช่แค่เตะขา',
      'หยุดแกว่งตัวให้สนิทก่อนเริ่มยกครั้งถัดไป',
      'ลดขาลงช้าๆ 3 วินาทีต้านแรงโน้มถ่วง'
    ],
    cuesDont: [
      'อย่าแกว่งตัวเหวี่ยงไปมาเพื่อส่งแรง',
      'อย่าใช้แต่กล้ามเนื้องอสะโพก (Hip Flexor) โดยหลังล่างแอ่น'
    ],
    breathing: 'หายใจออกแรงตอนม้วนเข่า/ขาขึ้น • หายใจเข้าตอนลดลง',
    swaps: { dumbbell: 'katana_woodchop', bodyweight: 'hollow_plank' }
  },
  {
    id: 'katana_woodchop',
    nameTh: 'ฟันดาบเฉียงบิดแกนกลาง',
    nameEn: 'Katana Rotational Woodchop',
    category: 'core',
    equipment: 'dumbbell',
    anim: 'katana_woodchop',
    prop: 'katana',
    primary: ['obliques', 'abs'],
    secondary: ['delts_front', 'forearms', 'glutes'],
    tempo: { ecc: 2, pauseBottom: 1, con: 1, pauseTop: 1, label: '2-1-1-1' },
    reps: '12-15 / ข้าง',
    restPauseRecommended: false,
    mackenyuNote: 'เอกลักษณ์สุดของ Build The Sword Man! เชื่อมแรงจากสะโพก → ท้องข้าง → ไหล่ เหมือนการฟันดาบจริงตามพื้นฐาน Kyokushin Karate',
    cuesDo: [
      'จับดาบไม้ ดัมเบล หรือเคเบิลเหนือไหล่ หมุนส้นเท้าหลังตามแรงบิด',
      'ฟันเฉียงลงมาด้านตรงข้ามสะโพกโดยใช้ "แกนกลางลำตัว" เป็นตัวหมุน',
      'หยุดนิ่งเฉียบคม (Bracing) ที่จุดจบ 1 วินาทีก่อนดึงกลับช้าๆ'
    ],
    cuesDont: [
      'อย่าปล่อยหลังล่างบิดเกินกำลังขณะแขนเหยียดสุด',
      'อย่าใช้แค่ไหล่เหวี่ยงแขนลง'
    ],
    breathing: 'หายใจออกสั้นเฉียบ (Kiai!) ตอนฟันลง • หายใจเข้าตอนยกตั้งท่า',
    swaps: { dumbbell: 'katana_woodchop', bodyweight: 'katana_woodchop' }
  },
  {
    id: 'hollow_plank',
    nameTh: 'แพลงก์ RKC / โฮลโลว์บอดี้',
    nameEn: 'RKC / Hollow Body Plank',
    category: 'core',
    equipment: 'bodyweight',
    anim: 'hollow_plank',
    prop: 'mat',
    primary: ['abs', 'obliques'],
    secondary: ['glutes', 'delts_front', 'quads'],
    tempo: { ecc: 1, pauseBottom: 0, con: 1, pauseTop: 30, label: 'Hold 30-45s' },
    reps: '30-45 วินาที',
    restPauseRecommended: false,
    mackenyuNote: 'เทคนิคต้านการแอ่นที่นักยิมนาสติกและนักสู้ใช้ สร้างหน้าท้องตึงแน่นกว่าการแพลงก์ธรรมดา 3 เท่า',
    cuesDo: [
      'ม้วนก้นเก็บเข้าด้านใน ขมิบก้นและเกร็งต้นขาสุดแรง',
      'ดึงข้อศอกเข้าหาปลายเท้าในใจ (ไม่ขยับจริง) เพื่อจุดไฟที่หน้าท้อง',
      'ทำแค่ 30–45 วินาทีแต่เกร็ง 100% ดีกว่านอนนิ่ง 3 นาที'
    ],
    cuesDont: [
      'อย่าปล่อยเอวแอ่นหรือโด่งก้นสูงเกินไป',
      'อย่ากลั้นหายใจ ให้หายใจสั้นๆ เข้าทางจมูก'
    ],
    breathing: 'หายใจสั้นลึกสม่ำเสมอ พร้อมคงความตึงหน้าท้อง 100%',
    swaps: { dumbbell: 'hollow_plank', bodyweight: 'hollow_plank' }
  },
  {
    id: 'kyokushin_sprawl',
    nameTh: 'เคียวคุชินสปรอว์ล (เบิร์นคม)',
    nameEn: 'Kyokushin Sprawl & Conditioning',
    category: 'core',
    equipment: 'bodyweight',
    anim: 'kyokushin_sprawl',
    prop: 'mat',
    primary: ['quads', 'abs', 'obliques'],
    secondary: ['delts_front', 'glutes', 'chest_mid', 'calves'],
    tempo: { ecc: 1, pauseBottom: 0, con: 1, pauseTop: 0, label: 'Explosive' },
    reps: '30-40 วินาที',
    restPauseRecommended: false,
    mackenyuNote: 'ยกย่องพื้นฐาน Kyokushin Karate ของ Mackenyu เพื่อเผาผลาญไขมันให้เปอร์เซ็นต์ไขมันลงสู่ ~10–12% แบบนักกีฬา',
    cuesDo: [
      'ย่อตัววางมือพื้น ดีดเท้าไปหลังเป็นท่าแพลงก์แน่นๆ 1 จังหวะ',
      'ดึงเท้ากลับเข้ามาระหว่างมืออย่างไว แล้วลุกตั้งการ์ดนักดาบ',
      'รักษาจังหวะสม่ำเสมอ คุมลมหายใจไม่ให้ลน'
    ],
    cuesDont: [
      'อย่าปล่อยสะโพกกระแทกลงพื้นตอนดีดขา',
      'อย่าแลนด์เท้าลงแรงๆ ด้วยส้นเท้า'
    ],
    breathing: 'หายใจออกตอนดีดขา/ตั้งการ์ด • หายใจเข้าตอนดึงกลับ',
    swaps: { dumbbell: 'kyokushin_sprawl', bodyweight: 'kyokushin_sprawl' }
  },
  {
    id: 'band_chest_fly',
    nameTh: 'ยางยืดฟลายอก (แทนเคเบิลภาพ 2)',
    nameEn: 'Resistance Band Chest Fly',
    category: 'upper_push',
    equipment: 'dumbbell',
    anim: 'band_chest_fly',
    prop: 'band',
    primary: ['chest_mid'],
    secondary: ['chest_upper', 'delts_front', 'abs'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 1, label: '3-1-1-1' },
    reps: '15-20',
    restPauseRecommended: true,
    mackenyuNote: 'ท่าจำลอง Cable Fly (รูปที่ 2) สำหรับฝึกที่บ้าน! ยิ่งดึงเข้ามาใกล้กันแรงต้านยิ่งสูง บีบร่องอกได้สะใจมาก',
    cuesDo: [
      'คล้องยางยืดกับลูกบิด/เสาประตู ก้าวเท้ามาหน้าให้ยางตึงตั้งแต่เริ่ม',
      'งอข้อศอกเล็กน้อยคงที่ กวาดแขนเข้ามาบีบอกตรงหน้า',
      'ค้างจุดบีบ 1 วินาทีแล้วผ่อนออกช้าๆ 3 วินาที'
    ],
    cuesDont: [
      'อย่าปล่อยให้ยางยืดดีดกลับเร็วๆ',
      'อย่าแอ่นหลังหรือยักไหล่ขึ้น'
    ],
    breathing: 'หายใจออกตอนบีบแขนเข้า • หายใจเข้าตอนกางแขนเปิดอก',
    swaps: { dumbbell: 'band_chest_fly', bodyweight: 'decline_pushup' }
  },
  {
    id: 'band_face_pull',
    nameTh: 'ยางยืดดึงเข้าหน้า (ไหล่หลัง)',
    nameEn: 'Resistance Band Face Pull',
    category: 'upper_pull',
    equipment: 'dumbbell',
    anim: 'band_face_pull',
    prop: 'band',
    primary: ['delts_rear', 'upper_back'],
    secondary: ['traps', 'biceps'],
    tempo: { ecc: 2, pauseBottom: 0, con: 1, pauseTop: 1, label: '2-0-1-1' },
    reps: '15-20',
    restPauseRecommended: true,
    mackenyuNote: 'ท่าทองคำสำหรับคนฝึกที่บ้าน ป้องกันไหล่ห่อและปั้นหัวไหล่กลมครบ 360° แบบสายแอ็กชัน',
    cuesDo: [
      'คล้องยางระดับหน้าอก-สายตา ยืนมั่นคง',
      'ดึงยางเข้าหาบริเวณหน้าผาก พร้อมหมุนข้อมือและข้อศอกชี้ไปด้านหลัง',
      'บีบสะบักและไหล่หลังค้าง 1 วินาที'
    ],
    cuesDont: [
      'อย่าใช้หลังล่างเอนไปด้านหลังช่วยดึง',
      'อย่าดึงต่ำเกินไปจนกลายเป็นแค่ท่างอศอก'
    ],
    breathing: 'หายใจออกตอนดึงเข้าหน้า • หายใจเข้าตอนผ่อนแขนกลับ',
    swaps: { dumbbell: 'band_face_pull', bodyweight: 'towel_row' }
  },
  {
    id: 'floor_db_press',
    nameTh: 'ดันอกดัมเบลบนพื้นเสื่อ',
    nameEn: 'Dumbbell Floor Press',
    category: 'upper_push',
    equipment: 'dumbbell',
    anim: 'floor_db_press',
    prop: 'dumbbells',
    primary: ['chest_mid', 'triceps'],
    secondary: ['chest_upper', 'delts_front'],
    tempo: { ecc: 3, pauseBottom: 1, con: 1, pauseTop: 0, label: '3-1-1-0' },
    reps: '10-12',
    restPauseRecommended: true,
    mackenyuNote: 'ไม่มีม้านั่งก็ไม่หวั่น! ท่าดันอกบนพื้นช่วยปกป้องข้อไหล่และเน้นแรงดันช่วงบนของอกกับหลังแขนได้แน่นมาก',
    cuesDo: [
      'นอนหงายบนเสื่อ ชันเข่าขึ้น กดสะบักแนบพื้น',
      'ลดดัมเบลลงช้าๆ จนหลังต้นแขนแตะพื้นเบาๆ หยุด 1 วินาที (ไม่กระแทก)',
      'ดันขึ้นตรงๆ พร้อมบีบอกและหลังแขน'
    ],
    cuesDont: [
      'อย่าปล่อยข้อศอกกระแทกพื้นแรงๆ',
      'อย่าเด้งสะโพกช่วยดัน'
    ],
    breathing: 'หายใจเข้าตอนลดแขนลงแตะพื้น • หายใจออกแรงตอนดันขึ้น',
    swaps: { dumbbell: 'floor_db_press', bodyweight: 'decline_pushup' }
  },
  {
    id: 'chair_dips',
    nameTh: 'ดิปส์กับเก้าอี้บ้าน',
    nameEn: 'Home Chair / Bench Dips',
    category: 'arms',
    equipment: 'bodyweight',
    anim: 'chair_dips',
    prop: 'chair',
    primary: ['triceps', 'chest_mid'],
    secondary: ['delts_front'],
    tempo: { ecc: 3, pauseBottom: 0, con: 1, pauseTop: 1, label: '3-0-1-1' },
    reps: '12-15',
    restPauseRecommended: true,
    mackenyuNote: 'ใช้เก้าอี้มั่นคงหรือขอบเตียงสร้างหลังแขนเกือกม้า (Horseshoe) แบบ Weighted Dips ของ Mackenyu ได้ทุกบ้าน',
    cuesDo: [
      'วางมือชิดขอบเก้าอี้ที่มั่นคง หลังชิดขอบเก้าอี้ตลอด',
      'หย่อนตัวลงจนข้อศอกทำมุมประมาณ 90° (ไม่ลึกเกินจนไหล่หน้าตึง)',
      'ดันตัวขึ้นพร้อมเกร็งหลังแขนสุด'
    ],
    cuesDont: [
      'อย่าปล่อยตัวถ่างไกลจากเก้าอี้จนเจ็บหัวไหล่',
      'อย่าใช้เก้าอี้ล้อเลื่อนหรือเก้าอี้ไม่มั่นคงเด็ดขาด!'
    ],
    breathing: 'หายใจเข้าตอนหย่อนตัวลง • หายใจออกตอนดันขึ้น',
    swaps: { dumbbell: 'chair_dips', bodyweight: 'diamond_pushup' }
  }
];

export const EXERCISE_MAP = Object.fromEntries(EXERCISES.map(ex => [ex.id, ex]));

// 7-Day Balanced Split (6 training days + 1 Active Recovery)
// Ordered by ROI priority so 15 / 30 / 45 / 60 min picks the best exercises automatically
export const WEEKLY_SPLIT = [
  {
    dayIndex: 0,
    shortTh: 'วันที่ 1',
    dayLabel: 'จันทร์',
    titleTh: 'อกบน & พลังดัน (Push Power)',
    subtitleTh: 'สร้างหน้าอกหนาใต้ไหปลาร้า & ไหล่หน้าแบบ Zoro S2',
    focusZones: ['chest_upper', 'chest_mid', 'delts_front', 'triceps'],
    isRecovery: false,
    exercises: [
      'incline_db_press_30',
      'cable_chest_fly',
      'incline_db_press_45',
      'weighted_dips',
      'overhead_tricep_ext',
      'lateral_raise',
      'hollow_plank'
    ],
    warmup: ['หมุนหัวไหล่ 20 ครั้ง/ทิศ', 'Band Pull-Apart / แบะสะบัก 15 ครั้ง', 'วิดพื้นช้าๆ 1 เซตอุ่นเครื่อง'],
    cooldown: ['ยืดกล้ามเนื้ออกเข้ากรอบประตู 30 วิ/ข้าง', 'ยืดไตรเซปส์เหนือศีรษะ 30 วิ/ข้าง']
  },
  {
    dayIndex: 1,
    shortTh: 'วันที่ 2',
    dayLabel: 'อังคาร',
    titleTh: 'หลังปีก V-Taper & กริปนักดาบ',
    subtitleTh: 'ขยายปีกหลังให้เอวดูเล็ก พร้อมปลายแขนจับดาบแน่น',
    focusZones: ['lats', 'upper_back', 'biceps', 'forearms'],
    isRecovery: false,
    exercises: [
      'wide_pullup',
      'db_row',
      'rear_delt_fly',
      'incline_bicep_curl',
      'sword_forearm_twist',
      'hanging_leg_raise',
      'towel_row'
    ],
    warmup: ['Dead Hang แขวนบาร์ยืดปีก 30 วิ', 'Scapular Pull-Up 10 ครั้ง', 'หมุนข้อมือคลายเอ็น 15 รอบ'],
    cooldown: ['Child’s Pose ก้มยืดปีกหลัง 45 วิ', 'ยืดกล้ามเนื้อหน้าแขนและข้อมือ 30 วิ/ข้าง']
  },
  {
    dayIndex: 2,
    shortTh: 'วันที่ 3',
    dayLabel: 'พุธ',
    titleTh: 'ไหล่ 3 มิติ & แกนกลางนักดาบ',
    subtitleTh: 'ปั้นหัวไหล่กลมกว้าง (Capped Delts) + แรงบิดหมุนท้องข้าง',
    focusZones: ['delts_side', 'delts_front', 'delts_rear', 'obliques'],
    isRecovery: false,
    exercises: [
      'overhead_press',
      'lateral_raise',
      'rear_delt_fly',
      'katana_woodchop',
      'hanging_leg_raise',
      'sword_forearm_twist',
      'hollow_plank'
    ],
    warmup: ['Arm Circles เล็กไปใหญ่ 20 วิ', 'หมุนหัวไหล่ Y-T-W 8 ครั้ง', 'บิดเอวเบาๆ 15 ครั้ง'],
    cooldown: ['Cross-Body Shoulder Stretch 30 วิ/ข้าง', 'ยืดท้องข้าง Side Bend 30 วิ/ข้าง']
  },
  {
    dayIndex: 3,
    shortTh: 'วันที่ 4',
    dayLabel: 'พฤหัส',
    titleTh: 'ขาแกร่ง & น่องสูตร Mackenyu',
    subtitleTh: 'ฐานความมั่นคงสายบู๊ + สูตรเขย่งน่องค้าง 5 วินาที',
    focusZones: ['quads', 'hamstrings', 'glutes', 'calves'],
    isRecovery: false,
    exercises: [
      'goblet_squat',
      'romanian_deadlift',
      'bulgarian_split_squat',
      'mackenyu_calf_raise',
      'hollow_plank',
      'katana_woodchop'
    ],
    warmup: ['Hip Circles หมุนข้อสะโพก 10 รอบ/ข้าง', 'Leg Swings หน้า-หลัง 12 ครั้ง', 'Bodyweight Squat 12 ครั้ง'],
    cooldown: ['ยืดต้นขาหน้า 30 วิ/ข้าง', 'ยืดแฮมสตริงและน่องเข้าผนัง 40 วิ/ข้าง']
  },
  {
    dayIndex: 4,
    shortTh: 'วันที่ 5',
    dayLabel: 'ศุกร์',
    titleTh: 'ความหนา Upper Body & แขน Rest-Pause',
    subtitleTh: 'ปั๊มเลือดเข้าอก-หลัง-แขนด้วยเทคนิค Rest-Pause 20 วิ',
    focusZones: ['chest_upper', 'lats', 'biceps', 'triceps'],
    isRecovery: false,
    exercises: [
      'incline_db_press_30',
      'db_row',
      'cable_chest_fly',
      'incline_bicep_curl',
      'overhead_tricep_ext',
      'lateral_raise',
      'sword_forearm_twist'
    ],
    warmup: ['Cat-Cow ขยับกระดูกสันหลัง 10 รอบ', 'Band Dislocates 12 ครั้ง', 'วิดพื้นเร็วเบาๆ 10 ครั้ง'],
    cooldown: ['ยืดอก-ไบเซปส์กับเสา 30 วิ/ข้าง', 'โฟมโรลเลอร์หลังบน 60 วิ']
  },
  {
    dayIndex: 5,
    shortTh: 'วันที่ 6',
    dayLabel: 'เสาร์',
    titleTh: 'ความฟิตนักดาบ & คมชัด (HIIT & Core)',
    subtitleTh: 'เผาไขมันสู่ ~10-12% ด้วยแรงบันดาลใจ Kyokushin Karate',
    focusZones: ['abs', 'obliques', 'quads', 'calves'],
    isRecovery: false,
    exercises: [
      'kyokushin_sprawl',
      'katana_woodchop',
      'bulgarian_split_squat',
      'hanging_leg_raise',
      'decline_pushup',
      'mackenyu_calf_raise',
      'hollow_plank'
    ],
    warmup: ['กระโดดตบ/จ๊อกกิ้งอยู่กับที่ 60 วิ', 'Dynamic Lunge Twist 8 ครั้ง/ข้าง', 'หมุนข้อมือ-ข้อเท้า 20 วิ'],
    cooldown: ['Box Breathing 4-4-4-4 จำนวน 4 รอบ', 'Cobra Stretch ยืดหน้าท้อง 40 วิ']
  },
  {
    dayIndex: 6,
    shortTh: 'วันที่ 7',
    dayLabel: 'อาทิตย์',
    titleTh: 'ฟื้นฟู Dojo (Active Recovery)',
    subtitleTh: 'ซ่อมแซมกล้ามเนื้อ ลด Cortisol เตรียมโตขึ้นในสัปดาห์หน้า',
    focusZones: ['upper_back', 'obliques', 'calves', 'hamstrings'],
    isRecovery: true,
    exercises: [
      'hollow_plank',
      'sword_forearm_twist',
      'mackenyu_calf_raise',
      'rear_delt_fly'
    ],
    warmup: ['เดินเร็วหรือปั่น Zone 2 เบาๆ 10–20 นาที', 'หายใจกะบังลมลึกๆ 10 รอบ'],
    cooldown: ['Foam Roll น่อง-ต้นขา-หลังบน 10 นาที', 'ยืดเหยียดทั้งตัวเน้นข้อสะโพกและไหล่', 'ซาวน่า / อาบน้ำอุ่นสลับเย็นถ้าสะดวก']
  }
];

export const FOOD_PRESETS = [
  { id: 'chicken_rice_clean', name: 'ข้าวกะเพราอกไก่คลีน + ไข่ดาวน้ำ', serving: '1 จาน (อกไก่ 150g + ข้าว 150g)', kcal: 480, protein: 42, carbs: 52, fat: 10, tag: 'Main' },
  { id: 'chicken_breast_rice', name: 'อกไก่ย่าง + ข้าวกล้อง + บรอกโคลี', serving: '1 กล่อง (อกไก่ 180g)', kcal: 460, protein: 48, carbs: 46, fat: 8, tag: 'Post-Workout' },
  { id: 'salmon_rice', name: 'ข้าวหน้าแซลมอนย่าง (โอเมก้า-3)', serving: '1 ชาม (ปลา 150g)', kcal: 540, protein: 36, carbs: 48, fat: 22, tag: 'Main' },
  { id: 'whey_banana', name: 'เวย์โปรตีน + กล้วยหอม 1 ลูก', serving: '1 เชค (เวย์ 1 สกู๊ป)', kcal: 230, protein: 26, carbs: 27, fat: 2, tag: 'Post-Workout' },
  { id: 'pre_oats_honey', name: 'ข้าวโอ๊ต + น้ำผึ้ง + ไข่ต้ม 2 ฟอง', serving: '1 ถ้วย (โอ๊ต 60g)', kcal: 410, protein: 20, carbs: 52, fat: 13, tag: 'Pre-Workout' },
  { id: 'pre_banana_coffee', name: 'กล้วยหอม 1 ลูก + กาแฟดำ', serving: 'ก่อนซ้อม 30 นาที', kcal: 110, protein: 1, carbs: 27, fat: 0, tag: 'Pre-Workout' },
  { id: 'khao_man_gai_lean', name: 'ข้าวมันไก่ต้มไม่หนัง (ข้าวสวยธรรมดา)', serving: '1 จาน (ไก่ 150g)', kcal: 430, protein: 38, carbs: 48, fat: 8, tag: 'Main' },
  { id: 'beef_steak_potato', name: 'สเต็กเนื้อไม่ติดมัน + มันฝรั่งอบ', serving: '1 ชุด (เนื้อ 180g)', kcal: 520, protein: 46, carbs: 38, fat: 19, tag: 'Main' },
  { id: 'tuna_sandwich', name: 'แซนด์วิชทูน่าน้ำแร่ ขนมปังโฮลวีต', serving: '2 แผ่น (ทูน่า 1 กระป๋อง)', kcal: 320, protein: 32, carbs: 34, fat: 5, tag: 'Snack' },
  { id: 'greek_yogurt_berries', name: 'กรีกโยเกิร์ต 0% + เบอร์รี + อัลมอนด์', serving: '1 ถ้วย (200g)', kcal: 220, protein: 21, carbs: 14, fat: 8, tag: 'Snack' },
  { id: 'boiled_eggs', name: 'ไข่ต้ม 3 ฟอง (ไข่แดง 2)', serving: '1 ชุด', kcal: 205, protein: 19, carbs: 1, fat: 14, tag: 'Snack' },
  { id: 'larb_gai', name: 'ลาบอกไก่ + ข้าวเหนียวครึ่งห่อ + ผักสด', serving: '1 ชุด', kcal: 390, protein: 38, carbs: 42, fat: 7, tag: 'Main' },
  { id: 'pork_tenderloin_suki', name: 'สุกี้น้ำสันในหมู/ไก่ วุ้นเส้นน้อย', serving: '1 ชามใหญ่', kcal: 360, protein: 34, carbs: 32, fat: 9, tag: 'Main' },
  { id: 'soy_milk_unsweet', name: 'นมถั่วเหลืองโปรตีนสูง ไม่หวาน', serving: '1 กล่อง (350ml)', kcal: 170, protein: 20, carbs: 9, fat: 6, tag: 'Snack' }
];

export const SUPPLEMENTS = [
  {
    name: 'Creatine Monohydrate',
    tier: 'Tier A (หลักฐานแน่นสุด)',
    dose: '5 g / วัน (เวลาไหนก็ได้)',
    benefit: 'เพิ่ม ATP ในกล้ามเนื้อ ทำให้ดัน Rep สุดท้ายของ Rest-Pause ได้แรงขึ้น และเพิ่มความแน่นกล้ามเนื้อ',
    safety: 'ปลอดภัยมาก ดื่มน้ำเพิ่มอย่างน้อย 500 ml/วัน ไม่ต้อง Loading Phase'
  },
  {
    name: 'Whey / Plant Protein',
    tier: 'Tier A (อาหารเสริมโปรตีน)',
    dose: '25–30 g หลังฝึก หรือเมื่อโปรตีนจากอาหารไม่พอ',
    benefit: 'ย่อยไว ดูดซึมเร็ว กระตุ้น Muscle Protein Synthesis (MPS) หลังฝึกหนัก',
    safety: 'เป็นตัวช่วยเสริมให้ถึงเป้าหมาย ~2.0 g/kg ต่อวัน ไม่ใช่ยาวิเศษ'
  },
  {
    name: 'Caffeine (หรือกาแฟดำ)',
    tier: 'Tier A (เพิ่มประสิทธิภาพฝึก)',
    dose: '100–200 mg ก่อนฝึก 30–45 นาที',
    benefit: 'ลดความล้า เพิ่มโฟกัสและแรงดันแบบ Mackenyu แม้ในวันที่เหนื่อย',
    safety: 'งดดื่มอย่างน้อย 6–8 ชั่วโมงก่อนนอน เพื่อไม่ให้ทำลาย Deep Sleep'
  },
  {
    name: 'Electrolytes (Na / K / Mg)',
    tier: 'Tier B (ระหว่างฝึก)',
    dose: '1 ซองในน้ำเย็นระหว่างซ้อม หรืออากาศร้อน',
    benefit: 'ป้องกันตะคริว รักษาความแข็งแรงการหดตัวของกล้ามเนื้อและสมาธิ',
    safety: 'เหมาะมากสำหรับผู้ฝึกในไทยที่เหงื่อออกเยอะ'
  },
  {
    name: 'Omega-3 (EPA/DHA)',
    tier: 'Tier B (ลดอักเสบข้อต่อ)',
    dose: '1,000–2,000 mg รวม EPA+DHA / วัน',
    benefit: 'ลดการอักเสบข้อต่อจากการฝึกหนัก และช่วยการฟื้นตัวของระบบหัวใจ-หลอดเลือด',
    safety: 'ทานพร้อมมื้ออาหารที่มีไขมันเพื่อการดูดซึมดีที่สุด'
  },
  {
    name: 'Vitamin D3 + Magnesium Glycinate',
    tier: 'Tier B (ฮอร์โมน & การนอน)',
    dose: 'Vit D3 1,000–2,000 IU (เช้า) • Mg 200–400 mg (ก่อนนอน)',
    benefit: 'ช่วยระบบประสาทผ่อนคลาย หลับสนิท และสนับสนุนระดับ Testosterone ตามธรรมชาติ',
    safety: 'ควรปรึกษาแพทย์/ตรวจเลือดหากต้องการทาน Vitamin D ขนาดสูง'
  },
  {
    name: 'Casein / โปรตีนย่อยช้า',
    tier: 'Tier C (ทางเลือกก่อนนอน)',
    dose: '25–30 g ก่อนนอน (หรือกรีกโยเกิร์ต)',
    benefit: 'ปล่อยกรดอะมิโนช้าๆ 6–7 ชั่วโมง ลดการสลายกล้ามเนื้อขณะหลับ',
    safety: 'ไม่จำเป็นถ้ามื้อเย็นได้รับโปรตีนเพียงพอแล้ว'
  }
];

export const MACKENYU_RESEARCH = [
  {
    aspect: 'ตารางความถี่ & เวลา',
    mackenyu: 'ฝึก 7 วัน/สัปดาห์ ครั้งละ ~3 ชั่วโมง (บางคืนเข้ายิมตี 2 หลังเลิกกอง Cape Town)',
    adapted: '6 วัน/สัปดาห์ + 1 วัน Active Recovery ครั้งละ 15 / 30 / 45 / 60 นาที',
    science: 'สำหรับคนทำงานทั่วไป ฝึก 3 ชม.ทุกวันเสี่ยง Cortisol สูงและ Overtraining การจำกัดปริมาณ 10–20 เซต/กล้าม/สัปดาห์ ให้ผลกล้ามโตใกล้เคียงและยั่งยืนกว่า'
  },
  {
    aspect: 'เทคนิคเพิ่มความหนา (Intensity)',
    mackenyu: 'Rest-Pause Training ของโค้ช Lloyd Naicker: เล่น 15–17 ครั้ง → พัก 20 วิ → ต่อ 5–8 ครั้ง',
    adapted: 'ใส่ Rest-Pause เฉพาะเซตสุดท้ายของท่าปลอดภัยในโหมด 15–60 นาที',
    science: 'สร้าง Effective Reps และ Metabolic Stress สูงสุดในเวลาสั้นๆ โดยไม่ต้องใช้น้ำหนักโหดเกินไป ลดความเสี่ยงบาดเจ็บข้อต่อ'
  },
  {
    aspect: 'มุมฝึกอก & น่องเอกลักษณ์',
    mackenyu: '30° & 45° Incline DB Press, High Cable Fly (ภาพ 2), Weighted Dips + น่องสลับมุมนิ้วโป้ง/ก้อย ค้าง 5 วิ',
    adapted: 'บรรจุครบทุกท่าในคลัง 3D พร้อมจังหวะ Tempo จริง (3-1-1-0 / 3-2-1-5)',
    science: 'เน้น Stretch-Mediated Hypertrophy และตัดแรงเด้งของเอ็นร้อยหวาย ทำให้กระตุ้นเส้นใยกล้ามเนื้อได้ตรงจุด'
  },
  {
    aspect: 'พื้นฐานศิลปะการต่อสู้',
    mackenyu: 'ฝึก Kyokushin Karate ตั้งแต่อายุ 8 ขวบ (อันดับ 3 ระดับชาติสหรัฐฯ), ยิมนาสติก, มวยปล้ำ',
    adapted: 'เสริมท่า Katana Woodchop, Sword Forearm Twist และ Kyokushin Sprawl',
    science: 'ทำให้ไม่เพียง "ดูกล้ามสวย" แต่มีแกนกลางบิดทรงพลัง แรงกริปแน่น และความคล่องตัวเหมือนนักรบจริง'
  },
  {
    aspect: 'โภชนาการ & Cheat Meal',
    mackenyu: 'Meal Prep โปรตีนสูงคลีนเป๊ะ มี Nutrient Timing (ก่อน-ระหว่าง-หลังซ้อม) โค้ชต้องบังคับกิน Cheat Meal 1 มื้อ/สัปดาห์',
    adapted: 'คำนวณ BMR/TDEE ตามตัวคุณ โปรตีน 2.0–2.2 g/kg + กฎ 80/20 ยืดหยุ่นตามอาหารไทย',
    science: 'Protein Timing + Calorie Control ช่วยสร้างกล้ามพร้อมคุมไขมันให้อยู่ระดับ ~10–12% โดยไม่เครียดจนเลิกกลางคัน'
  },
  {
    aspect: 'การฟื้นตัว (Recovery)',
    mackenyu: 'ยืดเหยียด, Foam Rolling, ซาวน่า, Sports Massage เพื่อป้องกันบาดเจ็บจากฉากสตั๊นท์',
    adapted: 'ระบบ Readiness Check-in ปรับลดเซตอัตโนมัติ + Box Breathing ลดเครียด + คู่มือยืด/Prehab',
    science: 'กล้ามเนื้อไม่ได้โตในยิม แต่โตตอนหลับสนิท (7.5–9 ชม.) และช่วงที่ระบบประสาทพาราซิมพาเทติกทำงาน'
  }
];

export const RECOVERY_PROTOCOLS = [
  {
    id: 'prehab',
    title: 'ป้องกันบาดเจ็บนักดาบ (Prehab 5 นาที)',
    icon: '🛡️',
    items: [
      'External Rotation (หมุนหัวไหล่ออกนอกด้วยดัมเบลเบา/ยางยืด) 2×15/ข้าง',
      'Wrist Extensor & Flexor Stretch (คลายข้อมือทั้งสองด้าน) ค้างด้านละ 30 วิ',
      'Scapular Wall Slides (สไลด์หลังแขนแนบผนัง) 2×10 ครั้ง แก้ไหล่ห่อ',
      'Dead Hang แขวนบาร์ปล่อยหลังยืด 2×30 วิ ลดแรงกดทับกระดูกสันหลัง'
    ]
  },
  {
    id: 'foam_roll',
    title: 'โฟมโรลเลอร์คลายพังผืด (Foam Rolling)',
    icon: '🧘',
    items: [
      'หลังส่วนบน (Thoracic Spine): กลิ้งช้าๆ 60 วินาที ช่วยเปิดอกสำหรับท่า Press',
      'ปีกหลัง (Lats): ตะแคงกลิ้งใต้รักแร้ลงมาซี่โครง 45 วิ/ข้าง',
      'ต้นขาหน้า & ด้านข้าง (Quads/IT): 45 วิ/ข้าง หลังวันขา',
      'น่อง (Calves): พาดขาซ้อนกันกลิ้งช้าๆ 45 วิ/ข้าง หลังเขย่งน่องสูตร 5 วิ'
    ]
  },
  {
    id: 'sleep',
    title: 'เช็กลิสต์การนอนหลับลึก (Growth Hormone)',
    icon: '🌙',
    items: [
      'นอน 7.5–9 ชั่วโมง (ช่วง 2 ชม.แรกคือจุดหลั่ง Growth Hormone สูงสุด)',
      'งดคาเฟอีนอย่างน้อย 6–8 ชั่วโมงก่อนเข้านอน',
      'ลดแสงจอมือถือ/เปิดห้องเย็น ~23–25°C ก่อนนอน 45 นาที',
      'ใช้เทคนิค Box Breathing (4-4-4-4) เพื่อสับสวิตช์สู่โหมดพักผ่อน'
    ]
  },
  {
    id: 'contrast',
    title: 'ซาวน่า & บำบัดความร้อน-เย็น',
    icon: '🔥',
    items: [
      'ซาวน่า 10–15 นาที (หลังฝึกหรือวันพัก) ช่วยเพิ่มการไหลเวียนเลือดและ Heat Shock Proteins',
      'อาบน้ำอุ่นสลับเย็น: อุ่น 2 นาที → เย็น 30–60 วิ ทำ 3 รอบ เพื่อลดปวดเมื่อย',
      'หมายเหตุวิทยาศาสตร์: เลี่ยงการแช่น้ำเย็นจัด (Ice Bath) ทันทีหลังฝึกกล้ามหากเน้น Hypertrophy สูงสุด (ควรห่างอย่างน้อย 4–6 ชม.)'
    ]
  }
];

export const NUTRIENT_TIMING = [
  { time: 'ก่อนซ้อม 60–90 นาที', title: 'Pre-Workout Fuel', desc: 'คาร์บย่อยกลาง + โปรตีน 25–35g เช่น ข้าวโอ๊ต + ไข่ต้ม หรือ ข้าวอกไก่เล็กน้อย หลีกเลี่ยงไขมันสูง' },
  { time: 'ระหว่างซ้อม (ถ้า >45 นาที)', title: 'Intra-Workout Hydration', desc: 'น้ำเย็น + อิเล็กโทรไลต์ หรือจิบเครื่องดื่มเกลือแร่เบาๆ รักษาแรงดันในเซต Rest-Pause' },
  { time: 'หลังซ้อม 0–90 นาที', title: 'Post-Workout Repair', desc: 'โปรตีนย่อยไว 30–40g + คาร์บเติมไกลโคเจน เช่น เวย์+กล้วย หรือ อกไก่+ข้าวขาว' },
  { time: 'ก่อนนอน 60 นาที', title: 'Overnight Recovery', desc: 'โปรตีนย่อยช้า 20–30g เช่น กรีกโยเกิร์ต ไข่ต้ม หรือเต้าหู้ + แมกนีเซียม ช่วยซ่อมกล้ามตลอดคืน' },
  { time: 'สัปดาห์ละ 1 มื้อ', title: 'Strategic Refeed (Cheat Meal)', desc: 'ตามสูตรที่ Lloyd Naicker บังคับ Mackenyu — เติมไกลโคเจน ฟื้นฮอร์โมน Leptin และผ่อนคลายจิตใจ' }
];
