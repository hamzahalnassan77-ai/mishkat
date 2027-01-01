/* =====================================================================
 * MISHKAH (مشكاة) — Adult Health I Clinical Database — Batch 1 of 3
 * Covers: Locked College Ranges + International Reference Ranges,
 *         Unit Converters, Physiological Contradiction Rules, and
 *         7 Complete Cases (HTN, Angina, MI, HF, Pulmonary Edema, DVT, Anemia).
 * Guidelines: AHA/ACC 2025, ESC 2024 CCS, ACC/AHA/ACEP/NAEMSP/SCAI 2025 ACS,
 *             2026 ESC HF & 2nd Universal Definition, ASH 2020 VTE, WHO 2024 Hb.
 * Nursing Diagnoses: Strictly matched to uploaded NANDA-I 2024–2026 (13th ed.).
 * ===================================================================== */

const MISHKAH_LAB_REFS = {
  // ---------- VITAL SIGNS ----------
  vitals: {
    sbp: { nameAr: "ضغط الدم الانقباضي", nameEn: "Systolic BP", unit: "mmHg", normal: { max: 119 }, elevated: [120, 129], stage1: [130, 139], stage2: { min: 140 }, crisis: { min: 181 }, lowCritical: 90, source: "college" },
    dbp: { nameAr: "ضغط الدم الانبساطي", nameEn: "Diastolic BP", unit: "mmHg", normal: { max: 79 }, stage1: [80, 89], stage2: { min: 90 }, crisis: { min: 121 }, lowCritical: 60, source: "college" },
    map: { nameAr: "متوسط الضغط الشرياني", nameEn: "Mean Arterial Pressure (MAP)", unit: "mmHg", min: 70, max: 100, lowCritical: 65, source: "international" },
    hr: { nameAr: "معدل النبض", nameEn: "Heart Rate", unit: "bpm", min: 60, max: 100, lowCritical: 45, highCritical: 130, source: "college" },
    rr: { nameAr: "معدل التنفس", nameEn: "Respiratory Rate", unit: "breaths/min", min: 12, max: 20, lowCritical: 8, highCritical: 30, source: "international" },
    temp_oral: { nameAr: "الحرارة الفموية", nameEn: "Oral Temperature", unit: "°C", min: 36.5, max: 37.5, lowCritical: 35.0, highCritical: 39.5, source: "college" },
    spo2: { nameAr: "تشبع الأكسجين", nameEn: "SpO2", unit: "%", min: 95, max: 100, copdTarget: [88, 92], lowCritical: 90, source: "international" },
    pr_interval: { nameAr: "فترة PR", nameEn: "PR Interval", unit: "sec", min: 0.12, max: 0.20, source: "college" },
    qrs_complex: { nameAr: "مركب QRS", nameEn: "QRS Complex", unit: "sec", min: 0.06, max: 0.12, source: "college" },
    qtc: { nameAr: "فترة QTc", nameEn: "Corrected QT Interval", unit: "ms", male: { max: 450 }, female: { max: 460 }, highCritical: 500, source: "international" }
  },

  // ---------- COMPLETE BLOOD COUNT & ANEMIA ----------
  cbc: {
    wbc: { nameAr: "كريات الدم البيضاء", nameEn: "WBC", unit: "×10^9/L", min: 4.5, max: 11.0, lowCritical: 2.0, highCritical: 30.0, altUnits: { "cells/uL": 1000 }, source: "college" },
    rbc: { nameAr: "كريات الدم الحمراء", nameEn: "RBC", unit: "×10^12/L", male: [4.7, 6.1], female: [4.2, 5.4], source: "college" },
    platelets: { nameAr: "الصفائح الدموية", nameEn: "Platelets", unit: "×10^9/L", min: 150, max: 400, lowCritical: 50, highCritical: 1000, altUnits: { "/uL": 1000 }, source: "college" },
    hemoglobin: { nameAr: "الهيموغلوبين", nameEn: "Hemoglobin", unit: "g/dL", male: [13.0, 18.0], female: [12.0, 16.0], who2024Cutoffs: { male15plus: 13.0, femaleNonPreg15plus: 12.0, pregT1: 11.0, pregT2: 10.5, pregT3: 11.0, child6to23mo: 10.5 }, lowCritical: 7.0, highCritical: 20.0, altUnits: { "g/L": 10 }, source: "college" },
    hematocrit: { nameAr: "حجم الخلايا المكدسة", nameEn: "Hematocrit", unit: "%", male: [40, 54], female: [37, 47], lowCritical: 20, highCritical: 60, source: "college" },
    mcv: { nameAr: "متوسط حجم الكرية", nameEn: "MCV", unit: "fL", min: 80, max: 100, source: "international" },
    mch: { nameAr: "متوسط هيموغلوبين الكرية", nameEn: "MCH", unit: "pg", min: 27, max: 33, source: "international" },
    mchc: { nameAr: "تركيز الهيموغلوبين الوسطي", nameEn: "MCHC", unit: "g/dL", min: 32, max: 36, source: "international" },
    rdw: { nameAr: "تفاوت حجم الكريات", nameEn: "RDW", unit: "%", min: 11.5, max: 14.5, source: "international" },
    reticulocytes: { nameAr: "الشبكيات", nameEn: "Reticulocytes", unit: "%", min: 0.5, max: 2.0, absMin: 25, absMax: 75, absUnit: "×10^9/L", source: "international" },
    eosinophils: { nameAr: "الحمضات", nameEn: "Eosinophils", unit: "%", min: 1, max: 4, absRange: [0.05, 0.5], absUnit: "×10^9/L", note: "في الربو/COPD القيمة ≥300 خلية/µL توجه نحو التهاب يوزيني.", source: "international" },
    serum_iron: { nameAr: "الحديد المصلي", nameEn: "Serum Iron", unit: "µg/dL", male: [65, 175], female: [50, 170], altUnits: { "umol/L": 0.179 }, source: "international" },
    ferritin: { nameAr: "الفيريتين", nameEn: "Ferritin", unit: "ng/mL", male: [30, 400], female: [15, 150], note: "<30 نقص حديد عادةً؛ في فشل القلب أو الالتهاب المزمن يُعد <100 مؤشراً لنقص الحديد.", altUnits: { "ug/L": 1 }, source: "international" },
    tibc: { nameAr: "السعة الرابطة الكلية للحديد", nameEn: "TIBC", unit: "µg/dL", min: 250, max: 450, source: "international" },
    tsat: { nameAr: "تشبع الترانسفيرين", nameEn: "Transferrin Saturation (TSAT)", unit: "%", min: 20, max: 50, source: "international" },
    vitamin_b12: { nameAr: "فيتامين B12", nameEn: "Vitamin B12", unit: "pg/mL", min: 200, max: 900, note: "200–300 حدّية؛ <200 نقص.", source: "international" },
    folate: { nameAr: "حمض الفوليك", nameEn: "Folate", unit: "ng/mL", min: 3.0, max: 17.0, note: "النطاق يختلف قليلاً بين المختبرات (غالباً <3 نقص).", source: "international" }
  },

  // ---------- KIDNEY, ELECTROLYTES & METABOLIC ----------
  chem: {
    urea: { nameAr: "اليوريا", nameEn: "Urea (College Range)", unit: "mg/dL", min: 6, max: 24, note: "تنبيه مهم: نطاق الكلية 6–24 mg/dL يطابق عالمياً فحص BUN بينما اليوريا الفعلية بالـ mg/dL تكون 15–45 تقريباً (2.5–7.1 mmol/L). يجب التأكد من تسمية الورقة المخبرية عند التحويل.", source: "college" },
    creatinine: { nameAr: "الكرياتينين", nameEn: "Creatinine", unit: "mg/dL", min: 0.7, max: 1.3, highCritical: 4.0, altUnits: { "umol/L": 88.4 }, source: "college" },
    egfr: { nameAr: "معدل الترشيح الكبيبي", nameEn: "eGFR", unit: "mL/min/1.73m²", min: 90, note: "<60 لمدة ≥3 أشهر يشير لمرض كلى مزمن.", source: "international" },
    uacr: { nameAr: "نسبة الألبومين إلى الكرياتينين بالبول", nameEn: "UACR", unit: "mg/g", normalMax: 29, moderate: [30, 300], severeMin: 301, source: "international" },
    sodium: { nameAr: "الصوديوم", nameEn: "Sodium (Na+)", unit: "mEq/L", min: 135, max: 145, lowCritical: 120, highCritical: 160, altUnits: { "mmol/L": 1 }, source: "college" },
    potassium: { nameAr: "البوتاسيوم", nameEn: "Potassium (K+)", unit: "mEq/L", min: 3.5, max: 5.3, lowCritical: 2.8, highCritical: 6.0, note: "المدى العالمي الشائع 3.5–5.0 أو 5.1؛ تم تثبيت 3.5–5.3 حسب الكلية.", altUnits: { "mmol/L": 1 }, source: "college" },
    chloride: { nameAr: "الكلوريد", nameEn: "Chloride (Cl-)", unit: "mEq/L", min: 96, max: 106, altUnits: { "mmol/L": 1 }, source: "international" },
    calcium_total: { nameAr: "الكالسيوم الكلي", nameEn: "Total Calcium", unit: "mg/dL", min: 8.5, max: 10.5, lowCritical: 7.0, highCritical: 12.0, note: "اضبط الكالسيوم عند نقص الألبومين: +0.8 لكل 1 g/dL أقل من 4.0.", altUnits: { "mmol/L": 0.25 }, source: "international" },
    magnesium: { nameAr: "المغنيسيوم", nameEn: "Magnesium (Mg2+)", unit: "mg/dL", min: 1.7, max: 2.2, lowCritical: 1.2, highCritical: 4.0, altUnits: { "mmol/L": 0.4114 }, source: "international" },
    phosphate: { nameAr: "الفوسفات", nameEn: "Phosphate (PO4)", unit: "mg/dL", min: 2.5, max: 4.5, altUnits: { "mmol/L": 0.3229 }, source: "international" },
    fbs: { nameAr: "سكر الصيام", nameEn: "Fasting Blood Sugar (FBS)", unit: "mg/dL", min: 60, max: 110, lowCritical: 50, highCritical: 400, note: "المعيار العالمي للطبيعي 70–99؛ تم تثبيت 60–110 حسب الكلية.", altUnits: { "mmol/L": 0.0555 }, source: "college" },
    hba1c: { nameAr: "السكر التراكمي", nameEn: "HbA1c", unit: "%", normalMax: 5.6, prediabetes: [5.7, 6.4], diabetesMin: 6.5, source: "international" },
    lactate: { nameAr: "اللاكتات", nameEn: "Serum Lactate", unit: "mmol/L", min: 0.5, max: 2.0, highCritical: 4.0, source: "international" }
  },

  // ---------- LIPIDS ----------
  lipids: {
    total_cholesterol: { nameAr: "الكوليسترول الكلي", nameEn: "Total Cholesterol", unit: "mg/dL", max: 199, altUnits: { "mmol/L": 0.02586 }, source: "international" },
    hdl: { nameAr: "الكوليسترول الجيد", nameEn: "HDL", unit: "mg/dL", min: 60, note: "قيمة الكلية المرغوبة >60 mg/dL.", altUnits: { "mmol/L": 0.02586 }, source: "college" },
    ldl: { nameAr: "الكوليسترول الضار", nameEn: "LDL", unit: "mg/dL", max: 99, highRiskTargetMax: 55, note: "المرضى عاليو الخطورة القلبية (CCS/ACS) الهدف أقل من 55–70 mg/dL.", altUnits: { "mmol/L": 0.02586 }, source: "college" },
    triglycerides: { nameAr: "الدهون الثلاثية", nameEn: "Triglycerides", unit: "mg/dL", max: 149, pancreatitisRiskMin: 1000, altUnits: { "mmol/L": 0.01129 }, source: "international" }
  },

  // ---------- COAGULATION ----------
  coag: {
    pt: { nameAr: "زمن البروثرومبين", nameEn: "PT", unit: "sec", min: 12, max: 15, source: "college" },
    ptt: { nameAr: "زمن الثرومبوبلاستين الجزئي", nameEn: "aPTT / PTT", unit: "sec", min: 25, max: 35, source: "college" },
    inr: { nameAr: "النسبة المعيارية الدولية", nameEn: "INR", unit: "ratio", min: 0.9, max: 1.1, warfarinDvtTarget: [2.0, 3.0], highCritical: 5.0, source: "college" },
    d_dimer: { nameAr: "دي-دايمر", nameEn: "D-dimer", unit: "µg/mL FEU", max: 0.49, note: "فوق عمر 50 يُضبط العمر × 10 ng/mL (بما يعادل ng/mL FEU).", altUnits: { "ng/mL FEU": 1000 }, source: "international" },
    fibrinogen: { nameAr: "الفيبرينوجين", nameEn: "Fibrinogen", unit: "mg/dL", min: 200, max: 400, altUnits: { "g/L": 0.01 }, source: "international" },
    anti_xa_lmwh: { nameAr: "نشاط مضاد العامل Xa", nameEn: "Anti-Xa (LMWH Therapeutic)", unit: "IU/mL", therapeuticPeakQ12h: [0.6, 1.0], note: "يُسحب بعد 4 ساعات من الجرعة الثالثة/الرابعة عند الحاجة فقط (قصور كلى/وزن متطرف/حمل).", source: "international" }
  },

  // ---------- CARDIAC BIOMARKERS ----------
  cardiac: {
    hs_troponin_i: { nameAr: "التروبونين I عالي الحساسية", nameEn: "hs-Troponin I", unit: "ng/L", maxGeneral: 19, note: "الحد الأعلى عند المئين 99 يختلف حسب الجهاز والجنس — طابق دائماً مرجع المختبر المحلي.", source: "international" },
    troponin_conventional: { nameAr: "التروبونين التقليدي", nameEn: "Conventional Troponin I/T", unit: "ng/mL", max: 0.04, source: "international" },
    ck_mb: { nameAr: "إنزيم CK-MB", nameEn: "CK-MB", unit: "ng/mL", min: 0, max: 5, note: "أو أقل من 5% من إجمالي CK؛ أقل نوعية من hs-Troponin.", source: "international" },
    bnp: { nameAr: "الببتيد المدر للصوديوم B", nameEn: "BNP", unit: "pg/mL", ruleOutMax: 99, highSuggestMin: 400, source: "international" },
    nt_probnp: { nameAr: "NT-proBNP", nameEn: "NT-proBNP", unit: "pg/mL", nonAcuteRuleOut: 125, acuteRuleOut: 300, acuteRuleInByAge: { under50: 450, age50to75: 900, over75: 1800 }, source: "international" }
  },

  // ---------- ARTERIAL BLOOD GASES ----------
  abg: {
    ph: { nameAr: "درجة الحموضة", nameEn: "pH", unit: "", min: 7.35, max: 7.45, lowCritical: 7.20, highCritical: 7.60, source: "college" },
    pao2: { nameAr: "ضغط الأكسجين الشرياني", nameEn: "PaO2", unit: "mmHg", min: 80, max: 100, lowCritical: 60, source: "college" },
    paco2: { nameAr: "ضغط ثاني أكسيد الكربون", nameEn: "PaCO2", unit: "mmHg", min: 35, max: 45, lowCritical: 20, highCritical: 65, source: "college" },
    hco3: { nameAr: "البيكربونات", nameEn: "HCO3-", unit: "mEq/L", min: 22, max: 27, lowCritical: 12, highCritical: 40, source: "college" }
  },

  // ---------- LIVER, HEPATOBILIARY & PANCREAS ----------
  gi_liver: {
    albumin: { nameAr: "الألبومين", nameEn: "Albumin", unit: "g/dL", min: 3.5, max: 5.0, altUnits: { "g/L": 10 }, source: "college" },
    total_protein: { nameAr: "البروتين الكلي", nameEn: "Total Protein", unit: "g/dL", min: 6.3, max: 7.9, altUnits: { "g/L": 10 }, source: "college" },
    total_bilirubin: { nameAr: "البيليروبين الكلي", nameEn: "Total Bilirubin", unit: "mg/dL", min: 0.1, max: 1.2, jaundiceVisibleMin: 2.0, altUnits: { "umol/L": 17.1 }, source: "college" },
    direct_bilirubin: { nameAr: "البيليروبين المباشر", nameEn: "Direct Bilirubin", unit: "mg/dL", min: 0.1, max: 0.3, altUnits: { "umol/L": 17.1 }, source: "college" },
    indirect_bilirubin: { nameAr: "البيليروبين غير المباشر", nameEn: "Indirect Bilirubin", unit: "mg/dL", min: 0.1, max: 0.9, source: "international" },
    alt: { nameAr: "إنزيم ALT", nameEn: "ALT", unit: "U/L", min: 7, max: 55, source: "college" },
    ast: { nameAr: "إنزيم AST", nameEn: "AST", unit: "U/L", min: 8, max: 48, source: "college" },
    alp: { nameAr: "الفوسفاتاز القلوي", nameEn: "ALP", unit: "U/L", min: 40, max: 129, source: "college" },
    ggt: { nameAr: "إنزيم GGT", nameEn: "GGT", unit: "U/L", min: 0, max: 51, source: "college" },
    amylase: { nameAr: "الأميليز", nameEn: "Serum Amylase", unit: "U/L", min: 30, max: 110, note: "معيار التهاب البنكرياس ≥3× الحد الأعلى (ULN). يختلف حسب المختبر.", source: "international" },
    lipase: { nameAr: "الليباز", nameEn: "Serum Lipase", unit: "U/L", min: 0, max: 160, note: "أدق وأكثر نوعية من الأميليز؛ معيار التهاب البنكرياس ≥3× ULN.", source: "international" },
    ammonia: { nameAr: "الأمونيا", nameEn: "Ammonia", unit: "µg/dL", min: 15, max: 45, altUnits: { "umol/L": 0.587 }, source: "international" },
    urine_bilirubin: { nameAr: "البيليروبين بالبول", nameEn: "Urine Bilirubin", unit: "qual", normal: "Negative", source: "international" }
  },

  // ---------- INFLAMMATORY & ALLERGY ----------
  inflammation: {
    crp: { nameAr: "البروتين التفاعلي C", nameEn: "CRP", unit: "mg/L", max: 10, note: "بعض المختبرات تضع الحد <5 mg/L.", altUnits: { "mg/dL": 0.1 }, source: "international" },
    esr: { nameAr: "سرعة ترسيب الدم", nameEn: "ESR", unit: "mm/hr", maleMax: 15, femaleMax: 20, source: "international" },
    procalcitonin: { nameAr: "البروكالسيتونين", nameEn: "Procalcitonin (PCT)", unit: "ng/mL", normalMax: 0.1, bacterialLikelyMin: 0.5, source: "international" },
    ige: { nameAr: "الغلوبيولين المناعي E", nameEn: "Total IgE", unit: "IU/mL", max: 100, note: "مرجع عام للبالغين؛ يختلف بين الأجهزة.", source: "international" }
  }
};

/* ---------- PHYSIOLOGICAL CONTRADICTION ENGINE RULES ---------- */
const MISHKAH_CONTRADICTION_RULES = [
  { id: "c_bp_inverted", check: "dbp >= sbp", severity: "error", msgAr: "تناقض قياس: ضغط الدم الانبساطي (DBP) لا يمكن أن يساوي أو يتجاوز الانقباضي (SBP). أعد التحقق من الإدخال أو القياس." },
  { id: "c_spo2_pao2_mismatch", check: "spo2 >= 96 && pao2 < 60", severity: "warn", msgAr: "تناقض فسيولوجي: SpO2 مرتفع جداً بينما PaO2 < 60 mmHg. افحص تسمم أول أكسيد الكربون، أو خطأ بالمستشعر، أو انزياح شديد بمنحنى تفكك الأكسجين، أو كون العينة وريدية." },
  { id: "c_shock_index_high", check: "hr / sbp > 0.9", severity: "critical", msgAr: "إنذار إجهاد ديناميكي دموي (Shock Index > 0.9): اشتباه صدمة قلبية/نقص حجم/صدمة إنتانية — قيّم التروية الطرفية ومستوى الوعي فوراً." },
  { id: "c_low_bp_brady", check: "sbp < 90 && hr < 55", severity: "critical", msgAr: "هبوط ضغط مع بطء قلب: ابحث عن فرط جرعة حاصرات بيتا/CCBs، أو حصار قلب، أو احتشاء جدار سفلي/أيمن، أو صدمة عصبية." },
  { id: "c_high_bp_no_symp_vs_organ", check: "sbp > 180 && (neuroDeficit || chestPain || acuteDyspnea)", severity: "critical", msgAr: "طوارئ ارتفاع ضغط (Hypertensive Emergency): وجود أذية عضو هدف يحوّل الحالة من ارتفاع عرضي غير معقد إلى حالة طوارئ تستوجب خفضاً وريدياً مدروساً." },
  { id: "c_k_ecg_mismatch", check: "(potassium > 6.0 || potassium < 2.8) && ecgNormal", severity: "warn", msgAr: "تنبيه سلامة: اضطراب بوتاسيوم حرج مع تخطيط طبيعي محتمل لكن يستدعي إعادة الفحص (نفي انحلال العينة في فرط K+) وتوصيل مراقب قلب مستمر." },
  { id: "c_anemia_normal_spo2", check: "hemoglobin < 7.0 && spo2 >= 97", severity: "info", msgAr: "قاعدة سريرية مهمة: تشبع الأكسجين الطبيعي (SpO2) لا يستبعد نقص الأكسجة النسيجية (Anemic Hypoxia) لأن كمية الهيموغلوبين الحاملة للأكسجين منخفضة جداً." },
  { id: "c_ph_direction", check: "(ph < 7.35 && paco2 < 35 && hco3 > 27) || (ph > 7.45 && paco2 > 45 && hco3 < 22)", severity: "error", msgAr: "تناقض في غازات الدم الشرياني (ABG): لا يتفق اتجاه pH مع قيم PaCO2 وHCO3 — تحقق من القيم أو وجود اضطراب مختلط." },
  { id: "c_bili_direct_gt_total", check: "direct_bilirubin > total_bilirubin", severity: "error", msgAr: "تناقض مخبري: البيليروبين المباشر لا يمكن أن يتجاوز البيليروبين الكلي." },
  { id: "c_fluid_overload_vs_deficit", check: "(crackles && jvd && edema) && (poorSkinTurgor && dryMucosa)", severity: "warn", msgAr: "إشارات متعارضة في تقييم السوائل: علامات فرط حجم وريدي مع علامات جفاف — راجع إمكانية توزّع السوائل للفضاء الثالث (Third-spacing) مع نقص ألبومين." },
  { id: "c_mi_right_vent", check: "inferiorMI && nitratesGiven && sbp < 90", severity: "critical", msgAr: "خطر قاتل محتمل: هبوط ضغط شديد بعد النيتروغليسرين في احتشاء سفلي يشير لإصابة البطين الأيمن (RV Infarction) — أوقف النيترات وادعم بحذر بالسوائل." },
  { id: "c_dvt_massage_contraindicated", check: "dvtSuspected && calfMassagePlanned", severity: "critical", msgAr: "ممنوع سريرياً: تدليك الساق المصابة بالخثار الوريدي العميق يرفع خطر انطلاق خثرة ورجوعها كصمة رئوية." },
  { id: "c_folate_without_b12", check: "macrocyticAnemia && folateGiven && !b12Checked", severity: "warn", msgAr: "خطأ علاجي كلاسيكي: إعطاء الفولات دون استبعاد نقص B12 قد يحسّن صورة الدم لكنه يترك الضرر العصبي يتفاقم." }
];

/* =====================================================================
 * MISHKAH_CASES — BATCH 1 (7 CONDITIONS: HTN, Angina, MI, HF, Pulm Edema, DVT, Anemia)
 * ===================================================================== */
const MISHKAH_CASES = [
  // ===================== 1. HYPERTENSION =====================
  {
    id: "htn",
    system: "cardiovascular",
    number: 1,
    nameAr: "ارتفاع ضغط الدم وأزمته",
    nameEn: "Hypertension & Hypertensive Crisis",
    guideline: "AHA/ACC 2025 High Blood Pressure Guideline (PREVENT ≥7.5%, mandatory UACR, sodium 1500–2300 mg/day)",
    keyConcept: "التمييز الأساسي بين ارتفاع الضغط المزمن غير العرضي، وارتفاع الضغط الشديد غير المصحوب بأذية عضو هدف (>180/120)، وطوارئ ارتفاع الضغط المصحوبة بأذية عضو هدف.",
    expectedVitals: {
      bp: "≥130/80 mmHg (Stage 1: 130–139/80–89؛ Stage 2: ≥140/90؛ Crisis: >180/>120)",
      hr: "60–100 bpm (قد يتسارع مع الألم/الأزمة أو ينخفض مع حاصرات بيتا)",
      rr: "طبيعي؛ قد يرتفع في وذمة الرئة المصاحبة",
      spo2: "طبيعي ≥95% ما لم ترافق الحالة وذمة رئة"
    },
    keyLabs: [
      { key: "uacr", pattern: "إلزامي لكل المرضى — ≥30 mg/g يشير لأذية كلوية مبكرة" },
      { key: "creatinine", pattern: "مرتفع عند وجود تلف كلوي مزمن/حاد (تحقق من eGFR)" },
      { key: "potassium", pattern: "منخفض مع فرط الألدوستيرونية الأولي أو مدرات الثيازيد؛ مرتفع مع ACEi/ARB/MRA أو قصور الكلى" },
      { key: "fbs", pattern: "مع HbA1c لتحري السكري المصاحب وخطر PREVENT" },
      { key: "ldl", pattern: "لتقييم الخطر القلبي الكلي (PREVENT ≥7.5%)" },
      { key: "hs_troponin_i", pattern: "يُطلب في الأزمة المصحوبة بألم صدر لنفي أذية عضلة القلب" }
    ],
    otherTests: ["تخطيط قلب 12 قطب (LVH / نقص تروية)", "تحليل بول روتيني", "TSH", "نسبة الألدوستيرون إلى الرينين في الضغط المقاوم", "فحص قاع العين في الطوارئ", "تصوير دماغي CT عند وجود أعراض عصبية", "مراقبة ضغط الدم المنزلية (HBPM/ABPM) لتأكيد التشخيص"],
    symptoms: ["غالباً صامت بلا أعراض (القاتل الصامت)", "صداع قذالي صباحي", "دوخة أو طنين", "تشوش رؤية", "خفقان", "رعاف (غير نوعي)", "في الطوارئ: ألم صدر، ضيق نفس، ضعف/تنميل بؤري، تغيّر وعي، قلة بول"],
    physicalAssessment: ["قياس الضغط بذراعين وبوضعية جلوس صحيحة بعد 5 دقائق راحة + التحقق من هبوط الضغط الانتصابي", "فحص قاع العين (اعتلال شبكية، نزوف، وذمة حليمة)", "تسمّع القلب (صوت رابع S4 لتضخم البطين الأيسر)", "تسمّع الرئتين (كراكيلز عند فشل القلب)", "جس النبض الطرفي وتسمّع لغط الشريان الكلوي أو السباتي"],
    redFlags: ["BP >180/120 مع ألم صدر أو ضيق تنفس أو أعراض عصبية حادة أو تدهور رؤية أو انقطاع بول", "عدم تماثل الضغط بين الذراعين >20 mmHg (تسلّخ أبهر محتمل)", "خطر خفض MAP بأكثر من 20–25% خلال الساعة الأولى في معظم الطوارئ (إلا في تسلّخ الأبهر أو ما قبل تسمم الحمل)"],
    caseContradictions: ["الجمع بين ACEi وARB أو مثبط رينين مباشر يزيد خطر قصور الكلى وفرط البوتاسيوم دون فائدة", "توقف مفاجئ عن الكلونيدين أو حاصرات بيتا يسبب ارتفاع ضغط ارتدادي خطير"],
    medications: [
      { class: "Thiazide / Thiazide-like Diuretics", drugs: ["Chlorthalidone", "Indapamide", "Hydrochlorothiazide"], role: "خط أول", moa: "تثبيط إعادة امتصاص Na/Cl في الأنيبب الملتف البعيد وتقليل الحجم ثم المقاومة الطرفية.", nursing: "مراقبة K+/Na+/Mg2+/حمض اليوريك/السكر؛ يُعطى صباحاً لتفادي التبول الليلي؛ وزن يومي؛ خطر هبوط ضغط انتصابي.", sideEffects: "نقص بوتاسيوم وصوديوم، ارتفاع سكر ويوريك، جفاف.", contraindications: "انقطاع البول، تحسس السلفا الشديد، حذر في النقرس." },
      { class: "ACE Inhibitors", drugs: ["Enalapril", "Lisinopril", "Ramipril", "Perindopril"], role: "خط أول (خصوصاً DM/CKD/HF)", moa: "منع تحويل Angiotensin I إلى II مما يوسّع الأوعية ويقلل الألدوستيرون.", nursing: "راقب K+ والكرياتينين خلال 1–2 أسبوع؛ احذر السعال الجاف والوذمة الوعائية (طوارئ مجرى هواء).", sideEffects: "سعال جاف، فرط بوتاسيوم، ارتفاع طفيف مؤقت في الكرياتينين، وذمة وعائية.", contraindications: "الحمل (مشوه للجنين)، وذمة وعائية سابقة، تضيق شريان كلوي ثنائي الجانب." },
      { class: "ARBs", drugs: ["Losartan", "Valsartan", "Candesartan", "Telmisartan"], role: "خط أول / بديل لعدم تحمل ACEi", moa: "إحصار مستقبلات AT1 للأنجيوتنسين II.", nursing: "مراقبة K+ والكرياتينين والضغط؛ أقل تسبباً بالسعال مقارنة بـ ACEi.", sideEffects: "فرط بوتاسيوم، دوخة، قصور كلوي وظيفي.", contraindications: "الحمل، الجمع مع ACEi، تضيق شريان كلوي ثنائي." },
      { class: "Dihydropyridine CCBs", drugs: ["Amlodipine", "Nifedipine ER", "Felodipine"], role: "خط أول", moa: "إحصار قنوات الكالسيوم الوعائية وتوسيع الشرايين الطرفية.", nursing: "فحص وذمة الكاحلين (ليست دليلاً على فشل قلب بالضرورة)؛ تجنب الجريب فروت؛ لا تسحق أقراص ER.", sideEffects: "وذمة محيطية، صداع، احمرار وجه، تسرّع قلب انعكاسي.", contraindications: "تضيق أبهر شديد (حذر)، عدم استقرار هيموديناميكي." },
      { class: "Non-DHP CCBs", drugs: ["Diltiazem", "Verapamil"], role: "خط ثانٍ أو مع AF/الذبحة", moa: "إحصار قنوات الكالسيوم في القلب والأوعية مما يبطئ التوصيل ويخفض النبض.", nursing: "تحقق من النبض وتخطيط القلب (PR)؛ Verapamil يسبب إمساكاً شائعاً.", sideEffects: "بطء قلب، حصار أذيني بطيني، إمساك.", contraindications: "HFrEF، حصار قلب درجة 2/3 دون ناظم، متلازمة العقدة الجيبية." },
      { class: "Beta-Blockers", drugs: ["Metoprolol", "Bisoprolol", "Carvedilol", "Nebivolol", "Atenolol"], role: "مع دواعي مصاحبة (IHD/HF/AF)", moa: "تثبيط مستقبلات بيتا-1 (وبيتا-2/ألفا حسب الدواء) لخفض النتاج القلبي والرينين.", nursing: "احسب النبض قبل الجرعة (يُراجع عادةً <60 bpm)؛ لا يُوقف فجأة؛ قد يخفي أعراض هبوط السكر (إلا التعرق!).", sideEffects: "بطء قلب، تعب، تشنج قصبي (غير الانتقائية)، برودة أطراف، اضطراب دهون طفيف.", contraindications: "ربو/تشنج قصبي (خصوصاً غير الانتقائية)، حصار قلب شديد، صدمة قلبية." },
      { class: "Mineralocorticoid Receptor Antagonists (MRA)", drugs: ["Spironolactone", "Eplerenone"], role: "الخط الرابع للضغط المقاوم / فرط الألدوستيرون", moa: "إحصار مستقبلات الألدوستيرون في النبيبات الجامعة.", nursing: "راقب K+ والكرياتينين بدقة؛ Spironolactone قد يسبب تثدياً عند الرجال (Eplerenone أقل).", sideEffects: "فرط بوتاسيوم، تثدي، اضطراب دورة، انخفاض ضغط.", contraindications: "K+ >5.0–5.3، قصور كلوي شديد/انقطاع بول." },
      { class: "Alpha-1 Blockers", drugs: ["Doxazosin", "Terazosin", "Prazosin"], role: "إضافي (مفيد مع BPH)", moa: "إحصار ألفا-1 وتوسيع الأوعية وإرخاء عضلة البروستاتا.", nursing: "الجرعة الأولى عند النوم لمنع ظاهرة الجرعة الأولى (هبوط ضغط حاد وغشي).", sideEffects: "هبوط ضغط انتصابي، دوخة، خطر تفاقم فشل القلب.", contraindications: "تجنبه كعلاج وحيد للضغط أو في فشل القلب." },
      { class: "Central Alpha-2 Agonists", drugs: ["Clonidine", "Methyldopa"], role: "ضغط مقاوم؛ Methyldopa آمن بالحمل", moa: "تحفيز مستقبلات ألفا-2 المركزية لخفض الإخراج الودي.", nursing: "ممنوع إيقاف Clonidine فجأة (خطر أزمة ضغط ارتدادية)؛ راقب النعاس وجفاف الفم.", sideEffects: "نعاس، جفاف فم، بطء قلب، اكتئاب، ارتفاع ضغط ارتدادي.", contraindications: "أمراض الكبد النشطة مع Methyldopa." },
      { class: "Direct Vasodilators", drugs: ["Hydralazine", "Minoxidil"], role: "ضغط مقاوم/طوارئ (مع BB ومدر)", moa: "إرخاء مباشر للعضلات الملساء الشريانية.", nursing: "تسبب تسرع قلب انعكاسي واحتباس سوائل؛ Hydralazine قد يسبب متلازمة شبيهة بالذئبة؛ Minoxidil يسبب فرط شعر.", sideEffects: "صداع، خفقان، احتباس سوائل، ذئبة دوائية (Hydralazine).", contraindications: "داء تاجي غير محمي بحاصر بيتا، تسلخ أبهر." },
      { class: "Loop Diuretics", drugs: ["Furosemide", "Bumetanide", "Torsemide"], role: "الضغط المصاحب لقصور الكلى أو فرط الحجم", moa: "تثبيط Na-K-2Cl في الطرف الصاعد لعروة هنلي.", nursing: "توازن السوائل، الوزن اليومي، K+/Mg2+/Na+، والسمع مع الجرعات الوريدية السريعة.", sideEffects: "نقص بوتاسيوم ومغنيسيوم، جفاف، سمية سمعية.", contraindications: "انقطاع البول، جفاف شديد." },
      { class: "IV Hypertensive Emergency Drugs", drugs: ["Nicardipine", "Clevidipine", "Labetalol", "Esmolol", "Sodium Nitroprusside", "Nitroglycerin", "Hydralazine IV"], role: "طوارئ ارتفاع الضغط فقط", moa: "خفض معاير ومضبوط في وحدة العناية الحرجة.", nursing: "خط شرياني إن أمكن، مراقبة قلبية وعصبية دقيقة، حماية Nitroprusside من الضوء ومراقبة سمية السيانيد، خفض MAP ≤20–25% بأول ساعة.", sideEffects: "هبوط ضغط مفرط ونقص تروية دماغية/كلوية، سمية سيانيد (Nitroprusside).", contraindications: "Labetalol/Esmolol في الربو وحصار القلب وبطء القلب الشديد؛ Nitroprusside في القصور الكلوي/الكبدي الشديد." }
    ],
    nandaDiagnoses: [
      { priority: 1, pillar: "ABC-C / Safety", label: "Risk for imbalanced blood pressure", domain: "Domain 4, Class 4", r_t: "خلل التنظيم الوعائي/ارتفاع المقاومة الطرفية، أو عدم الالتزام الدوائي", goals: "بقاء ضغط الدم ضمن الهدف <130/80 mmHg (أو خفض تدريجي آمن ≤25% MAP خلال أول ساعة في الطوارئ) دون أذية عضو هدف.", interventions: ["قياس الضغط بدقة وتسجيله بانتظام ومقارنة الذراعين عند اللزوم", "إعطاء الخافضات الوريدية/الفموية كما هو موصوف وتقييم الاستجابة", "مراقبة علامات نقص التروية الدماغية أو القلبية أو الكلوية ومقدار البول (≥0.5 mL/kg/hr)", "التحقق من الهبوط الانتصابي قبل النهوض لمنع السقوط"] },
      { priority: 2, pillar: "ABC-C", label: "Risk for ineffective cerebral tissue perfusion", domain: "Domain 4, Class 4", r_t: "ارتفاع الضغط الشديد أو خفضه المفاجئ المفرط", goals: "بقاء الوعي كاملاً وغياب أي عجز عصبي بؤري أو تشوش.", interventions: ["تقييم عصبي دوري (GCS، الحدقات، القوة العضلية، النطق)", "منع الهبوط المفاجئ بالضغط للحفاظ على التروية الذاتية الدماغية", "الإبلاغ الفوري عن صداع مفاجئ شديد أو تغير وعي أو تشوش رؤية"] },
      { priority: 3, pillar: "ABC-C", label: "Risk for decreased cardiac output", domain: "Domain 4, Class 4", r_t: "زيادة الحمل البعدي (Afterload) وتضخم البطين الأيسر", goals: "غياب ضيق التنفس والوذمة الرئوية وألم الصدر مع ثبات النبض والإرواء.", interventions: ["تسمع الرئتين والقلب (S3/S4) ومراقبة O2 وتوازن السوائل", "مراقبة ECG بحثاً عن اضطرابات نظم أو إقفار", "خفض استهلاك الأكسجين بالراحة الجسدية والهدوء"] },
      { priority: 4, pillar: "Maslow - Safety", label: "Risk for impaired cardiovascular function", domain: "Domain 4, Class 4", r_t: "عوامل خطر قلبية وعائية متعددة وارتفاع ضغط مزمن", goals: "فهم المريض لعلامات الخطر وخطته الوقائية وتحقيق أهداف الدهون والسكر والصوديوم.", interventions: ["متابعة UACR ووظائف الكلى والدهون والسكر", "مراجعة خطة نمط الحياة: حمية DASH وصوديوم 1500–2300 mg/day، نشاط هوائي، إقلاع عن التدخين، إنقاص وزن"] },
      { priority: 5, pillar: "Maslow - Esteem/Knowledge", label: "Ineffective health self-management", domain: "Domain 1, Class 2", r_t: "غياب الأعراض مما يغري بترك الدواء أو ضعف المعرفة الصحية", goals: "إظهار المريض التزاماً صحيحاً بالجرعات وقياس الضغط المنزلي وتحديد متى يراجع الطوارئ.", interventions: ["تثقيف المريض بعدم إيقاف الدواء عند تحسّن القراءة أو ظهور صداع/دوخة دون استشارة", "تدريب عملي على جهاز الضغط المنزلي وسجل القراءات", "إيضاح علامات الطوارئ (ألم صدر، ضعف، ضيق نفس، تشوش رؤية)"] }
    ],
    dischargeTeaching: ["هدف الضغط وقياسه المنزلي الصحيح", "تقليل الصوديوم (الهدف المثالي ~1500 والأعلى العام <2300 mg/day)", "تجنب NSAIDs ومزيلات الاحتقان (Pseudoephedrine) والمنبهات المفرطة", "الالتزام المستمر بالأدوية وعدم إيقافها فجأة", "تقليل الوزن، نشاط بدني ≥150 دقيقة أسبوعياً، نوم كافٍ وفحص انقطاع النفس النومي"]
  },

  // ===================== 2. ANGINA =====================
  {
    id: "angina",
    system: "cardiovascular",
    number: 2,
    nameAr: "الذبحة الصدرية المستقرة",
    nameEn: "Angina (Chronic Coronary Syndromes)",
    guideline: "ESC 2024 CCS Guideline (RF-CL score, CACS, LDL target <55 mg/dL for very high risk; replaces old 'typical/atypical' labels)",
    keyConcept: "نقص تروية قلبي مؤقت وعابر (Ischemia) دون موت لخلايا العضلة القلبية، يزول بالراحة أو النيتروغليسرين (GTN)، وتبقى إنزيمات التروبونين سلبية.",
    expectedVitals: {
      bp: "غالباً طبيعي أو مرتفع خلال النوبة بسبب التوتر الودي",
      hr: "ارتفاع مؤقت أثناء الألم أو بطء مع حاصرات بيتا",
      rr: "زيادة خفيفة أثناء النوبة",
      spo2: "≥95% عادةً"
    },
    keyLabs: [
      { key: "hs_troponin_i", pattern: "طبيعي/ثابت سلبي (إذا ارتفع وديناميكياً يتحول إلى NSTEMI/ACS!)" },
      { key: "ldl", pattern: "الهدف في المرضى عاليي الخطورة <55 mg/dL مع خفض ≥50%" },
      { key: "hba1c", pattern: "لتحري السكري (السكري قد يخفي ألم الصدر ويجعله عرضياً كضيق نفس!)" },
      { key: "hemoglobin", pattern: "لاستبعاد فقر الدم كمحفّز لنقص الأكسجة التاجية" },
      { key: "creatinine", pattern: "لتعديل جرعات الأدوية والتحضير للصبغة عند القسطرة" }
    ],
    otherTests: ["ECG أثناء النوبة (هبوط ST أو انقلاب T) وغالباً طبيعي بين النوبات", "اختبار الجهد أو تخطيط صدى القلب بالإجهاد", "تصوير الشرايين التاجية المقطعي (CCTA) ودرجة الكالسيوم (CACS)", "القسطرة القلبية التشخيصية في الاحتمالية العالية أو الأعراض المقاومة", "وظائف الغدة الدرقية (TSH) لاستبعاد فرط النشاط"],
    symptoms: ["ضغط أو ثقل أو عصر خلف القص", "ينتشر للفك أو الكتف الأيسر أو الذراع اليسرى أو الظهر أو أعلى البطن", "يُحفَّز بالمجهود أو البرد أو الانفعال أو وجبة ثقيلة", "يزول خلال 5–10 دقائق بالراحة أو SL Nitroglycerin", "قد يكون مصحوباً بضيق نفس، تعرق، غثيان (مكافئات ذبحة شائعة بالسكري/كبار السن/النساء)"],
    physicalAssessment: ["تقييم الألم بمقياس PQRST وتوثيق مدته وزواله", "مقارنة مع النمط السابق للمريض (هل تغيرت الشدة/التكرار/الحد الأدنى للمجهود = ذبحة غير مستقرة!)", "تسمّع القلب أثناء النوبة (S3/S4/نفخة ارتجاع تاجي مؤقتة)", "فحص عوامل خطر الأوعية الطرفية"],
    redFlags: ["ألم يستمر >15–20 دقيقة أو يظهر أثناء الراحة أو يتزايد شدةً وتكراراً (اشتباه ACS / ذبحة غير مستقرة!)", "عدم الاستجابة للنيتروغليسرين تحت اللسان", "هبوط ضغط أو إغماء أو تعرق غزير أو وذمة رئة"],
    caseContradictions: ["إعطاء النيترات مع مثبطات PDE-5 (Sildenafil خلال 24h أو Tadalafil خلال 48h) يسبب هبوط ضغط قاتل", "التشخيص بذبحة مستقرة رغم ارتفاع التروبونين — يجب إعادة تصنيف الحالة كـ ACS"],
    medications: [
      { class: "Short-Acting Nitrates", drugs: ["Nitroglycerin (GTN) SL/Spray"], role: "إنقاذ فوري للنوبة الحادة", moa: "تحرير NO وتوسيع الأوردة (خفض الحمل القبلي) والشرايين التاجية.", nursing: "حبة/بخة كل 5 دقائق بحد أقصى 3 جرعات؛ الجلوس/الاستلقاء لمنع الإغماء؛ احفظها بعلبة داكنة مغلقة وتُبدل كل 3–6 أشهر؛ استدعاء الطوارئ إذا لم يزل الألم بعد 5 دقائق.", sideEffects: "صداع نابض، هبوط ضغط انتصابي، احمرار وجه، دوخة.", contraindications: "مثبطات PDE-5 (24–48h)، SBP <90 mmHg، احتشاء بطين أيمن، تضيق أبهر شديد." },
      { class: "Long-Acting Nitrates", drugs: ["Isosorbide dinitrate", "Isosorbide mononitrate", "Nitroglycerin patch"], role: "وقاية مزمنة (خط ثانٍ)", moa: "خفض مستمر للحمل القبلي وإجهاد الجدار القلبي.", nursing: "فترة خالية من النيترات (8–12 ساعة يومياً) لتجنب التحمّل الدوائي (Nitrate Tolerance).", sideEffects: "صداع، دوخة، تحمّل دوائي.", contraindications: "مثبطات PDE-5، هبوط ضغط." },
      { class: "Beta-Blockers", drugs: ["Metoprolol", "Bisoprolol", "Atenolol"], role: "خط أول مضاد للذبحة", moa: "خفض معدل النبض وقوة الانقباض وزمن الامتلاء الانبساطي التاجي.", nursing: "هدف نبض راحة 55–60 bpm تقريباً؛ لا توقف فجأة (ذبحة ارتدادية).", sideEffects: "بطء قلب، تعب، تشنج قصبي، برودة أطراف.", contraindications: "ربو شديد غير متحكم به، حصار قلب متقدم، ذبحة وعائية تشنجية (Prinzmetal) لوحدها." },
      { class: "Calcium Channel Blockers", drugs: ["Amlodipine", "Diltiazem", "Verapamil"], role: "خط أول/ثانٍ (ورئيسي للذبحة التشنجية)", moa: "توسيع الشرايين التاجية والطرفية وخفض طلب الأكسجين.", nursing: "لا تجمع بين حاصر بيتا وVerapamil/Diltiazem إلا بمراقبة دقيقة لخطر الحصار القلبي.", sideEffects: "وذمة كاحلين، صداع، إمساك (Verapamil)، بطء قلب (Non-DHP).", contraindications: "Non-DHP في HFrEF وحصار القلب." },
      { class: "Antianginal Adjuncts", drugs: ["Ranolazine", "Ivabradine", "Trimetazidine", "Nicorandil"], role: "خط ثانٍ للأعراض المستمرة", moa: "Ranolazine يثبط تيار Na المتأخر دون تغيير النبض/الضغط؛ Ivabradine يخفض النبض في النظم الجيبي فقط.", nursing: "Ranolazine يطيل QTc؛ Ivabradine يسبب ومضات ضوئية (Phosphenes) ولا يفيد في الرجفان الأذيني.", sideEffects: "إمساك/دوخة/QTc طويل (Ranolazine)؛ بطء قلب (Ivabradine)؛ تقرحات فم/هضمية (Nicorandil).", contraindications: "Ranolazine مع QT طويل أو تشمع كبدي متقدم؛ Ivabradine في AF أو HR <70." },
      { class: "Antiplatelets", drugs: ["Aspirin 75–100 mg", "Clopidogrel 75 mg"], role: "وقاية إلزامية من التخثر", moa: "تثبيط COX-1 أو P2Y12 لمنع تجمع الصفيحات.", nursing: "راقب نزيف هضمي أو كدمات؛ مع الطعام للأسبرين؛ تجنب PPI القوية مثل Omeprazole مع Clopidogrel (استعمل Pantoprazole).", sideEffects: "نزيف، تهيج معدة.", contraindications: "نزيف نشط، تحسس شديد، قرحة نازفة." },
      { class: "Lipid-Lowering Therapy", drugs: ["Atorvastatin", "Rosuvastatin", "Ezetimibe", "Evolocumab", "Alirocumab", "Inclisiran"], role: "وقاية إلزامية (هدف LDL <55 mg/dL)", moa: "تثبيت اللويحة وخفض LDL.", nursing: "راقب ألم العضلات (اعتلال عضلي) وإنزيمات الكبد عند اللزوم.", sideEffects: "ألم عضلات، ارتفاع طفيف بإنزيمات الكبد، ارتفاع طفيف بالسكر.", contraindications: "مرض كبدي نشط، حمل." },
      { class: "Disease-Modifying Cardio-renal", drugs: ["ACEi/ARB", "SGLT2i (Empagliflozin/Dapagliflozin)", "GLP-1 RA"], role: "إذا وُجد HTN أو سكري أو CKD أو فشل قلب أو سمنة", moa: "حماية البطانة الوعائية وخفض الأحداث القلبية.", nursing: "مراقبة K+/الوظيفة الكلوية/علامات الجفاف/التهابات المسالك.", sideEffects: "انخفاض ضغط، فرط K+ (ACEi)، التهاب فطري بولي تناسلي (SGLT2i).", contraindications: "الحمل (ACEi/ARB)، DKA (SGLT2i)." }
    ],
    nandaDiagnoses: [
      { priority: 1, pillar: "ABC-C / Comfort", label: "Acute pain", domain: "Domain 12, Class 1", r_t: "عدم توازن بين تزويد عضلة القلب بالأكسجين وطلبها (نقص تروية مؤقت)", goals: "انخفاض الألم إلى 0/10 خلال 10–15 دقيقة مع استقرار العلامات الحيوية دون تغيرات ECG حادة.", interventions: ["وقف النشاط فوراً وإجلاس المريض بوضعية نصف جلوس", "قياس العلامات الحيوية وتقييم PQRST وإجراء ECG 12 قطب عند النوبة", "إعطاء O2 فقط إذا SpO2 <90% أو ضيق تنفس", "إعطاء SL Nitroglycerin بعد التحقق من BP >90 وعدم أخذ مثبطات PDE-5"] },
      { priority: 2, pillar: "ABC-C", label: "Risk for decreased cardiac output", domain: "Domain 4, Class 4", r_t: "نقص التروية التاجية وتأثر انقباض البطين", goals: "بقاء التروية الطرفية سليمة والنبض والضغط مستقرين دون أعراض صدمة.", interventions: ["مراقبة علامات هبوط النتاج القلبي (برودة، دوخة، تعرق، قلة بول)", "مراجعة أدوية الوقاية المضادة للذبحة والتثقيف بالالتزام"] },
      { priority: 3, pillar: "Maslow - Physiological", label: "Decreased activity tolerance", domain: "Domain 4, Class 3", r_t: "محدودية الإمداد التاجي أثناء المجهود", goals: "تنفيذ الأنشطة اليومية دون نوبة ذبحة مع استخدام استراتيجيات تنظيم الجهد.", interventions: ["تدرّج الأنشطة مع فترات راحة متكررة", "تجنب المجهود بعد الأكل مباشرةً أو بالبرد الشديد", "تقييم استجابة النبض والضغط للنشاط"] },
      { priority: 4, pillar: "Maslow - Coping", label: "Excessive anxiety", domain: "Domain 9, Class 2", r_t: "الخوف من ألم الصدر وتوقع نوبة قلبية", goals: "تعبير المريض عن هدوء نسبي وفهم خطوات التعامل مع النوبة.", interventions: ["البقاء مع المريض بأسلوب هادئ وطمأنة واقعية", "شرح خطة العمل السريعة خطوة بخطوة"] },
      { priority: 5, pillar: "Maslow - Knowledge", label: "Inadequate health knowledge", domain: "Domain 5, Class 4", r_t: "حداثة التشخيص أو نقص التوعية باستخدام النيتروغليسرين", goals: "قدرة المريض على شرح قاعدة 5 دقائق لحبة تحت اللسان وتمييز علامات الطوارئ.", interventions: ["تدريب على حفظ واستعمال Nitroglycerin والتحذير من PDE-5", "تعليم الفرق بين الذبحة المستقرة والطارئة", "خطة الإقلاع عن التدخين وتعديل عوامل الخطر"] }
    ],
    dischargeTeaching: ["استخدام SL GTN وحفظها واستبدالها وتحذير Sildenafil/Tadalafil", "تجنب الوجبات الثقيلة والطقس البارد والانفعال المفرط", "متابعة LDL (<55 mg/dL غالباً) والضغط والسكر", "الاتصال بالطوارئ عند ألم راحة أو ألم >5–15 دقيقة أو عدم الاستجابة"]
  },

  // ===================== 3. MYOCARDIAL INFARCTION (ACS) =====================
  {
    id: "mi",
    system: "cardiovascular",
    number: 3,
    nameAr: "احتشاء عضلة القلب (المتلازمة التاجية الحادة)",
    nameEn: "Myocardial Infarction / ACS (STEMI & NSTEMI)",
    guideline: "ACC/AHA/ACEP/NAEMSP/SCAI 2025 ACS Guideline (Radial access, Ticagrelor/Prasugrel preferred in PCI, DAPT ≥12 mo, complete revasc except shock)",
    keyConcept: "نخر غير رجعي (Necrosis) في عضلة القلب بسبب انسداد تاجي حاد (كلي في STEMI أو جزئي في NSTEMI) مع ارتفاع وديناميكية في hs-Troponin.",
    expectedVitals: {
      bp: "متغير: مرتفع من الألم/الأدرينالين، أو منخفض في الصدمة القلبية/احتشاء البطين الأيمن",
      hr: "تسرع قلب عادةً؛ بطء قلب شائع في احتشاء الجدار السفلي (عصب مبهم)",
      rr: "متسارع مع الألم أو وذمة الرئة",
      spo2: "قد ينخفض؛ يُعطى الأكسجين فقط إذا SpO2 <90% أو ضيق تنفس شديد"
    },
    keyLabs: [
      { key: "hs_troponin_i", pattern: "ارتفاع وديناميكية (صعود وهبوط) >99th percentile URL — الفحص الذهبي (0/1h أو 0/2h)" },
      { key: "ck_mb", pattern: "يرتفع ويُستعمل أحياناً لرصد عودة الاحتشاء إن تعذر التروبونين" },
      { key: "potassium", pattern: "تصحيح سريع للوقاية من الرجفان البطيني (الهدف >4.0 mEq/L تقريباً)" },
      { key: "magnesium", pattern: "الحفاظ >2.0 mg/dL لتقليل اضطرابات النظم البطينية" },
      { key: "creatinine", pattern: "قبل الصبغة في القسطرة (PCI) لخطر اعتلال الكلية بالصبغة" },
      { key: "hemoglobin", pattern: "نقل الدم معقول للحفاظ عند ~10 g/dL في فقر الدم بدون نزيف نشط (دليل 2025)" },
      { key: "ldl", pattern: "قياس قاعدي لإطلاق ستاتين عالي الشدة فوراً (هدف <55–70 mg/dL)" },
      { key: "fbs", pattern: "فرط سكر الإجهاد يزيد الوفيات" },
      { key: "pt", pattern: "مع aPTT/INR والصفائح قبل التخثر والقسطرة وحل الخثرة" }
    ],
    otherTests: ["ECG خلال 10 دقائق من الوصول (تقييم ارتفاع/هبوط ST، LBBB جديد، موجات Q، وأقطاب V4R للاحتشاء السفلي!)", "أشعة صدر متنقلة (نفي وذمة رئة/تسلخ أبهر)", "إيكو قلب لتقييم LVEF والمضاعفات الميكانيكية", "قسطرة تاجية طارئة (STEMI: FMC-to-device ≤90 min؛ تحويل ≤120 min)"],
    symptoms: ["ألم صدر ساحق مستمر >20 دقيقة لا يزول بالراحة أو النيتروغليسرين", "انتشار للفك/الكتفين/الذراعين/الظهر/الشراسيف", "تعرق بارد غزير (Diaphoresis)", "غثيان وقيء وضيق تنفس", "شعور بقرب الموت (Impending doom)", "في السكري/النساء/كبار السن: ضيق نفس، تعب شديد، دوخة أو ألم شرسوفي دون ألم صدر كلاسيكي"],
    physicalAssessment: ["ربط بمراقب قلب فوري (خطر VF/VT أول الساعات!)", "تمييز علامات فشل القلب/تصنيف Killip (I طبيعي إلى IV صدمة قلبية)", "فحص JVD والرئتين (في احتشاء RV: هبوط ضغط + JVD + رئتان صافيتان!)", "رصد نفخات جديدة (انثقاب حاجز بطيني أو تمزق عضلة حليمية)"],
    redFlags: ["عدم استقرار نظم: VT/VF، حصار أذيني بطيني كامل", "صدمة قلبية (SBP <90، برودة، تشوش، قلة بول)", "انفتاق ميكانيكي أو دكاك تاموري أو احتشاء RV مع نيترات", "نزيف داخل القحف بعد حل الخثرة"],
    caseContradictions: ["إعطاء O2 روتينياً لمريض SpO2 = 97% غير مستطب وقد يقبّض الشرايين التاجية", "إعطاء Prasugrel لمريض لديه سكتة دماغية أو TIA سابقة (مضاد استطباب مطلق!)", "إعطاء نيترات في احتشاء البطين الأيمن أو SBP <90 أو بعد PDE-5", "إعطاء NSAIDs (يزيد خطر تمزق الجدار وعودة الاحتشاء)"],
    medications: [
      { class: "Antiplatelets (Dual Antiplatelet Therapy - DAPT ≥12 mo)", drugs: ["Aspirin 162–325 mg chewed → 81 mg/d (UK: 75 mg)", "Ticagrelor", "Prasugrel", "Clopidogrel"], role: "خط أول فوري (Ticagrelor أو Prasugrel مفضّلان على Clopidogrel مع PCI)", moa: "تثبيط COX-1 ومستقبل P2Y12 لمنع نمو الخثرة.", nursing: "امضغ الأسبرين للامتصاص السريع؛ راقب علامات النزيف؛ Ticagrelor قد يسبب ضيق نفس عابراً؛ أضف PPI (Pantoprazole) لوقاية المعدة في عاليي خطورة النزيف.", sideEffects: "نزيف، ضيق نفس (Ticagrelor)، قرحة.", contraindications: "نزيف نشط؛ Prasugrel ممنوع مع Stroke/TIA سابقة وحذر شديد فوق 75 سنة أو وزن <60 kg." },
      { class: "Parenteral Anticoagulants", drugs: ["Unfractionated Heparin (UFH)", "Enoxaparin (LMWH)", "Bivalirudin", "Fondaparinux"], role: "خط أول حاد", moa: "منع تكوّن الفيبرين وتوسع الخثرة.", nursing: "مراقبة aPTT/anti-Xa مع UFH؛ مراقبة الصفائح لخطر HIT؛ تعديل جرعة Enoxaparin في قصور الكلى (eGFR <30).", sideEffects: "نزيف، قلة صفيحات مناعية (HIT).", contraindications: "نزيف نشط، HIT سابق (تجنب الهيبارين)." },
      { class: "Fibrinolytics (Thrombolytics)", drugs: ["Tenecteplase (TNK)", "Alteplase (tPA)"], role: "فقط في STEMI إذا تعذر الوصول للـ PCI خلال 120 دقيقة", moa: "تحويل البلازمينوجين إلى بلازمين لإذابة الخثرة.", nursing: "هدف Door-to-needle ≤30 min؛ قائمة موانع النزيف إلزامية؛ مراقبة عصبية كل 15 دقيقة لخطر نزف الدماغ؛ تجنب الحقن العضلي والسحب الشرياني غير الضروري.", sideEffects: "نزيف دماغي/داخلي قاتل، اضطرابات نظم إعادة التروية.", contraindications: "أي نزف دماغي سابق، جراحة/رضوض دماغ خلال 3 أشهر، اشتباه تسلخ أبهر، نزيف نشط، ضغط غير مضبوط >180/110." },
      { class: "GP IIb/IIIa Inhibitors", drugs: ["Tirofiban", "Eptifibatide"], role: "إنقاذ انتقائي في PCI عالي عبء الخثرة", moa: "إحصار المرحلة النهائية لتجمع الصفيحات.", nursing: "مراقبة شديدة للنزيف والصفائح الدموية.", sideEffects: "نزيف، قلة صفيحات حادة.", contraindications: "نزيف نشط، سكتة حديثة، قلة صفيحات شديدة." },
      { class: "Nitrates", drugs: ["Nitroglycerin (GTN) SL/IV"], role: "تخفيف الألم/وذمة الرئة", moa: "توسيع الأوعية وتقليل الحمل القبلي.", nursing: "اوقف فوراً إذا SBP <90؛ تحقق من V4R في الاحتشاء السفلي.", sideEffects: "هبوط ضغط، صداع.", contraindications: "احتشاء RV، PDE-5 خلال 24–48h، SBP <90." },
      { class: "Analgesia (Restricted)", drugs: ["Morphine IV (small titrated doses)"], role: "فقط للألم الشديد المقاوم للنيترات", moa: "تسكين مركزي وخفض استثارة الودي.", nursing: "تنبيه حديث: يبطئ حركة المعدة ويؤخر امتصاص مثبطات P2Y12 الفموية؛ راقب التنفس والضغط.", sideEffects: "تثبيط تنفسي، هبوط ضغط، قيء، إمساك، تأخير امتصاص DAPT.", contraindications: "تثبيط تنفسي، هبوط ضغط غير مفسر." },
      { class: "Beta-Blockers", drugs: ["Metoprolol tartrate/succinate", "Carvedilol", "Bisoprolol"], role: "خلال أول 24 ساعة في المستقرين فقط", moa: "تقليل حجم الاحتشاء ومعدل اضطرابات النظم البطينية.", nursing: "امتنع عن الإعطاء الفوري في فشل القلب الحاد/الوذمة الرئوية أو الصدمة القلبية أو حصار القلب أو الربو الشديد.", sideEffects: "بطء قلب، صدمة قلبية، حصار.", contraindications: "علامات صدمة/قصور حاد، PR >0.24، حصار درجة 2/3، HR <60." },
      { class: "High-Intensity Statins ± Non-Statin", drugs: ["Atorvastatin 80 mg", "Rosuvastatin 40 mg", "Ezetimibe", "PCSK9i"], role: "خط أول فوري (يُضاف غير ستاتين إذا LDL ≥70 وقد يُضاف بين 55–69)", moa: "خفض LDL وتثبيت اللويحة وتقليل الالتهاب.", nursing: "راقب ألم العضلات وإنزيمات الكبد.", sideEffects: "ألم عضلات، ارتفاع CK/AST/ALT.", contraindications: "مرض كبدي نشط." },
      { class: "RAAS & MRA & SGLT2i", drugs: ["Lisinopril / Ramipril / Valsartan", "Eplerenone / Spironolactone", "Dapagliflozin / Empagliflozin"], role: "وقاية إعادة التشكّل (خصوصاً LVEF ≤40% أو HTN/DM/HF)", moa: "منع تمدد البطين وتحسين البقاء.", nursing: "راقب K+ والكرياتينين وBP؛ لا تبدأ ACEi قبل استقرار الضغط >24h إذا كان منخفضاً.", sideEffects: "فرط K+، قصور كلوي، هبوط ضغط.", contraindications: "الحمل، فرط K+، قصور كلوي حاد." },
      { class: "Oxygen", drugs: ["Supplemental O2"], role: "مشروط فقط", moa: "تصحيح نقص الأكسجة.", nursing: "فقط إذا SpO2 <90% أو ضيق تنفس واضح أو فشل قلب.", sideEffects: "فرط الأكسجة قد يضيّق الشرايين التاجية.", contraindications: "ليس مضاداً مطلقاً لكن تجنب الإعطاء الروتيني بلا نقص أكسجة." }
    ],
    nandaDiagnoses: [
      { priority: 1, pillar: "ABC-B/C", label: "Impaired gas exchange", domain: "Domain 3, Class 4", r_t: "احتقان رئوي أو هبوط تروية وتبادل غازات ثانوي لضعف البطين", goals: "بقاء SpO2 ≥90–94% وغياب زراق أو زلة تنفسية حادة.", interventions: ["مراقبة SpO2 وأصوات الرئة وإعطاء O2 فقط عند <90%", "وضعية نصف جلوس لرفع تهوية القاعدتين", "تحضير للتدخل التنفسي إذا ظهرت وذمة رئة"] },
      { priority: 2, pillar: "ABC-C", label: "Risk for decreased cardiac output", domain: "Domain 4, Class 4", r_t: "نخر عضلة القلب أو اضطرابات نظم بطينية أو مضاعفات ميكانيكية", goals: "ثبات ضغط الدم والـ MAP ≥65 mmHg ونظم قلبي جيبي مستقر وإدرار بول ≥0.5 mL/kg/hr.", interventions: ["مراقبة ECG مستمرة والجاهزية للصدمة الكهربائية (Defibrillator) عند VT/VF", "تصحيح K+ وMg2+ ضمن الحدود المثلى", "متابعة العلامات الحيوية وإدخال/إخراج السوائل وألم الصدر", "مراقبة موقع القسطرة الكعبرية/الفخذية للنزيف والورم الدموي وتروية الطرف"] },
      { priority: 3, pillar: "Maslow - Comfort", label: "Acute pain", domain: "Domain 12, Class 1", r_t: "نقص تروية ونخر عضلة القلب", goals: "تحقيق راحة تامة وتراجع الألم إلى 0/10 لمنع تفعيل الودي المفرط.", interventions: ["إعطاء النيتروغليسرين الموصوف (مع التحقق من RV MI وPDE-5)", "مورفين بجرعات صغيرة عند الألم المقاوم فقط", "راحة تامة بالفراش وتقليل الإجهاد والزيارات"] },
      { priority: 4, pillar: "Maslow - Safety", label: "Risk for injury", domain: "Domain 11, Class 2", r_t: "العلاج بمضادات الصفيحات ومضادات التخثر وحل الخثرة (خطر نزيف حرج)", goals: "غياب أي نزيف كبير أو نزيف دماغي أو كدمات متوسعة.", interventions: ["فحص اللثة والبول والبراز وموقع القسطرة وأي تغير عصبي", "تجنب الحقن العضلي والسحب غير الضروري والضغط الكافي بعد السحب", "متابعة Hb والصفائح وaPTT/INR"] },
      { priority: 5, pillar: "Maslow - Coping", label: "Excessive death anxiety", domain: "Domain 9, Class 2", r_t: "التهديد المباشر للحياة والألم الصدري الشديد", goals: "إحساس المريض بالطمأنينة والثقة بالفريق وخطة العلاج.", interventions: ["تواصل هادئ وصادق وواضح أثناء الإجراءات السريعة", "إشراك العائلة بعد استقرار الحالة"] },
      { priority: 6, pillar: "Maslow - Knowledge", label: "Inadequate health knowledge", domain: "Domain 5, Class 4", r_t: "حداثة الحدث القلبي وبدء برنامج تأهيل وأدوية متعددة", goals: "معرفة أهمية الاستمرار على DAPT دون انقطاع (خطر تخثر الدعامة!) ومتى يتجه للطوارئ.", interventions: ["تحذير قاطع من إيقاف Aspirin/Ticagrelor/Prasugrel قبل مراجعة طبيب القلب", "الإحالة لبرنامج إعادة التأهيل القلبي (Cardiac Rehab)", "تعليم خطة الوقاية الثانوية (التدخين، الدهون، السكر، التمارين التدريجية)"] }
    ],
    dischargeTeaching: ["عدم إيقاف مضادات الصفيحات المزدوجة (DAPT) بدون إذن طبيب القلب لأن خطر انسداد الدعامة قاتل", "التأهيل القلبي وعودة النشاط/القيادة/العلاقة الزوجية بالتدريج حسب توجيه الطبيب", "تجنب NSAIDs", "متابعة الضغط وHbA1c وLDL"]
  },

  // ===================== 4. HEART FAILURE =====================
  {
    id: "hf",
    system: "cardiovascular",
    number: 4,
    nameAr: "فشل القلب (الحاد والمزمن)",
    nameEn: "Heart Failure (HFrEF / HFmrEF / HFpEF & Acute Decompensation)",
    guideline: "2026 ESC HF Guidelines (Sep 2026) & 2nd Universal Definition of Heart Failure (Jun 2026)",
    keyConcept: "متلازمة سريرية يفشل فيها القلب في ضخ أو امتلاء الدم بكفاءة لتلبية حاجات الجسم، مصحوبة بعلامات احتقان أو هبوط تروية وارتفاع BNP/NT-proBNP. يشمل HFrEF (≤40%)، HFmrEF (41–49%)، HFpEF (≥50%).",
    expectedVitals: {
      bp: "مرتفع بالاحتقان الحاد أو منخفض/متقارب في الصدمة/النتاج المنخفض",
      hr: "تسرع قلب تعويضي",
      rr: "متسارع مع ضيق التنفس الاضطجاعي",
      spo2: "قد ينخفض خصوصاً بالاستلقاء أو عند التفاقم"
    },
    keyLabs: [
      { key: "bnp", pattern: "BNP <100 أو NT-proBNP <125 (مزمن) / <300 (حاد) يساعد في استبعاد HF؛ الارتفاع يدعم التشخيص" },
      { key: "creatinine", pattern: "ارتفاع يعكس متلازمة قلبية كلوية (Cardiorenal Syndrome) أو فرط إدرار" },
      { key: "potassium", pattern: "مراقبة حاسمة مع مدرات العروة (نقص K+ يرفع سمية الديجوكسين!) وACEi/ARNI/MRA (فرط K+)" },
      { key: "sodium", pattern: "نقص الصوديوم التخفيفي (<135) يدل على شدة الاحتقان وسوء الإنذار" },
      { key: "ferritin", pattern: "مع TSAT — فحص نقص الحديد (<100 أو 100–299 مع TSAT <20%) لأنه يستوجب حديداً وريدياً في HFrEF" },
      { key: "hs_troponin_i", pattern: "لنفي ACS كمحفز للتفاقم الحاد" },
      { key: "alt", pattern: "ارتفاع طفيف من الاحتقان الكبدي (Congestive Hepatopathy)" }
    ],
    otherTests: ["إيكو قلب (LVEF، الصمامات، الوظيفة الانبساطية)", "أشعة صدر (تضخم قلب، خطوط Kerley B، احتقان رئوي، انصباب جنبي)", "ECG (رجفان أذيني، تضخم، LBBB)", "TSH لنفي أسباب قابلة للعكس", "فحص سكر وHbA1c ودهون"],
    symptoms: ["جانب أيسر (احتقان رئوي): ضيق تنفس مجهودي، ضيق تنفس اضطجاعي (Orthopnea)، ضيق تنفس ليلي انتيابي (PND)، سعال ليلي جاف أو ببلغم وردي رغوي، تعب", "جانب أيمن (احتقان جهازي): تورم القدمين والكاحلين (وذمة انطباعية)، امتلاء/ألم بالربع العلوي الأيمن (كبد محتقن)، انتفاخ بطن واستسقاء، فقدان شهية وغثيان، تبول ليلي (Nocturia)، زيادة وزن سريعة"],
    physicalAssessment: ["الوزن اليومي الصباحي بنفس الملابس والميزان بعد التبول (زيادة ≥1–2 kg خلال 1–3 أيام تستدعي الإبلاغ!)", "توسع أوردة الرقبة (JVD) ومنعكس كبدي وداجي", "تسمّع S3 gallop وكراكيلز قاعدية ثنائية", "تقييم الوذمة الانطباعية من 1+ إلى 4+ ومراقبة التروية الطرفية (دافئ/بارد × رطب/جاف)"],
    redFlags: ["ضيق نفس بالراحة، SpO2 <90%، بلغم وردي رغوي (وذمة رئة حادة!)", "أطراف باردة وتناقص بول وتشوش وعي (نقص تروية/صدمة قلبية)", "زيادة وزن مفاجئة ≥2 kg في 2–3 أيام", "علامات سمية الديجوكسين (غثيان، هالات صفراء-خضراء، بطء/عدم انتظام نبض)"],
    caseContradictions: ["تجنب بدء ARNI قبل مرور 36 ساعة كاملة من آخر جرعة ACEi (خطر وذمة وعائية قاتلة!)", "تجنب Non-DHP CCBs (Diltiazem/Verapamil) وNSAIDs وThiazolidinediones في HFrEF", "إعطاء حاصرات بيتا لأول مرة أو رفع جرعتها لمريض في ذروة احتقان/صدمة غير مستقرة"],
    medications: [
      { class: "Pillar 1: ARNI (or ACEi / ARB)", drugs: ["Sacubitril/Valsartan", "Enalapril", "Lisinopril", "Ramipril", "Valsartan", "Candesartan"], role: "ركيزة GDMT أولى لـ HFrEF", moa: "منع تفكيك الببتيدات المدرة للصوديوم + إحصار RAAS لتحسين الانقباض وخفض الوفاة.", nursing: "فترة غسيل إلزامية 36 ساعة بين ACEi وARNI؛ راقب الضغط وK+ والكرياتينين والوذمة الوعائية.", sideEffects: "هبوط ضغط، فرط بوتاسيوم، تدهور كلوي عابر، وذمة وعائية.", contraindications: "حمل، وذمة وعائية سابقة، تزامن مع ACEi، تضيق شريان كلوي ثنائي." },
      { class: "Pillar 2: Evidence-Based Beta-Blockers", drugs: ["Carvedilol", "Metoprolol succinate", "Bisoprolol"], role: "ركيزة GDMT ثانية لـ HFrEF", moa: "تقليل التحفيز الودي المزمن وإعادة تشكيل البطين.", nursing: "يُبدأ بجرعة صغيرة جداً بعد استقرار المريض وزوال الاحتقان الحاد (Euvolemic)؛ ارفع تدريجياً.", sideEffects: "بطء قلب، تعب، احتباس سوائل مؤقت عند البدء.", contraindications: "صدمة قلبية، احتقان حاد غير مسيطر عليه، حصار قلب متقدم، ربو شديد (خصوصاً Carvedilol)." },
      { class: "Pillar 3: MRAs", drugs: ["Spironolactone", "Eplerenone"], role: "ركيزة GDMT ثالثة لـ HFrEF (وتفيد أحياناً HFpEF)", moa: "مضادة للألدوستيرون لتقليل التليف وتقليل الوفيات.", nursing: "راقب K+ والكرياتينين خلال أسبوع؛ احذر بدائل الملح الغنية بالبوتاسيوم.", sideEffects: "فرط بوتاسيوم، تثدي (Spironolactone).", contraindications: "K+ >5.0–5.3، eGFR منخفض جداً/انقطاع بول." },
      { class: "Pillar 4: SGLT2 Inhibitors", drugs: ["Dapagliflozin", "Empagliflozin"], role: "ركيزة أساسية عبر جميع فئات HF (HFrEF, HFmrEF, HFpEF)", moa: "إدرار تناضحي وتأثيرات أيضية وقلبية واقية مستقلة عن السكري.", nursing: "النظافة الشخصية لمنع التهابات فطرية؛ راقب الجفاف وإمكانية هبوط ضغط مع المدرات؛ أوقفها قبل الجراحات الكبرى 3–4 أيام لخطر DKA السوي السكر.", sideEffects: "التهابات تناسلية/بولية، جفاف، حماض كيتوني سوي السكر (نادر).", contraindications: "السكري نوع 1 (تجنب روتيني)، غسيل كلوي متقدم/تحسس." },
      { class: "Decongestive Diuretics", drugs: ["Furosemide", "Bumetanide", "Torsemide", "Metolazone (synergy)"], role: "تخفيف الاحتقان والأعراض", moa: "إدرار الصوديوم والماء.", nursing: "مدخلات/مخرجات (I&O)، وزن يومي، K+/Mg2+/Na+/Cr، إعطاء IV ببطء لمنع سمية السمع.", sideEffects: "نقص بوتاسيوم ومغنيسيوم، هبوط ضغط، تجفاف وتفعيل كلوي.", contraindications: "انقطاع بول، تجفاف شديد." },
      { class: "Second-Line / Adjuncts", drugs: ["Hydralazine + Isosorbide dinitrate", "Ivabradine", "Vericiguat", "Digoxin", "IV Ferric Carboxymaltose / Derisomaltose"], role: "علاجات إضافية مخصصة", moa: "موسعات، مثبط If (HR ≥70 بانتظام جيبي)، محفز sGC، مقوي انقباض/مبطئ AV (Digoxin)، تعويض حديد وريدي للأعراض.", nursing: "مع Digoxin: قس النبض القمي دقيقة كاملة (غالباً يُراجع <60 bpm)؛ النطاق العلاجي في HF ضيق (0.5–0.9 ng/mL)؛ نقص K+ يضاعف السمية!", sideEffects: "سمية ديجوكسين (غثيان، رؤية صفراء، نظم بطيني)، صداع وهبوط ضغط (H-ISDN).", contraindications: "Digoxin في VT/VF أو حصار متقدم؛ Ivabradine في AF." },
      { class: "Acute IV Inotropes / Vasodilators", drugs: ["Dobutamine", "Milrinone", "Nitroglycerin IV", "Sodium Nitroprusside"], role: "الصدمة القلبية ونقص التروية الحاد", moa: "تحفيز الانقباض أو خفض الحمل القبلي والبعدي.", nursing: "تراقب مستمر بالـ ICU لخطر اضطرابات النظم البطينية وهبوط الضغط.", sideEffects: "تسرع قلب، اضطرابات نظم، هبوط ضغط.", contraindications: "لا تُستعمل للراحة المزمنة طويلة الأمد." }
    ],
    nandaDiagnoses: [
      { priority: 1, pillar: "ABC-B/C", label: "Excessive fluid volume", domain: "Domain 2, Class 5", r_t: "ضعف الضخ القلبي واحتباس الصوديوم والماء (تفعيل RAAS)", goals: "انخفاض الوزن 0.5–1 kg يومياً حتى الوزن الجاف، تراجع الوذمة والكراكيلز، I&O متوازن أو سلبي، SpO2 ≥94%.", interventions: ["مراقبة الوزن اليومي الصباحي وI&O بدقة", "تقييم أصوات الرئة، JVD، والوذمة كل وردية", "إعطاء مدرات العروة ومراقبة K+/Na+/Cr", "تطبيق تقنين الصوديوم والسوائل إذا أُمر بها"] },
      { priority: 2, pillar: "ABC-B", label: "Impaired gas exchange", domain: "Domain 3, Class 4", r_t: "تجمّع السوائل في الأسناخ (الاحتقان الرئوي)", goals: "غياب الزرقة وتراجع ضيق التنفس والبقاء بـ SpO2 ≥92–95%.", interventions: ["رفع رأس السرير (High Fowler's) وتوسيد الذراعين", "مراقبة SpO2 وABGs وإعطاء الأكسجين عند اللزوم", "تقييم السعال ولون البلغم لرصد تطور وذمة الرئة"] },
      { priority: 3, pillar: "ABC-C", label: "Risk for decreased cardiac output", domain: "Domain 4, Class 4", r_t: "تضرر الانقباض أو الامتلاء البطيني وزيادة الحمل البعدي", goals: "استقرار النبض والضغط والبقاء دافئاً وجافاً مع إرواء جيد.", interventions: ["مراقبة ECG للرجفان الأذيني أو اضطرابات النظم البطينية", "إعطاء ركائز GDMT والديجوكسين بأمان مع فحص النبض القمي والـ K+", "مراقبة علامات نقص التروية (برودة، تغير وعي، قلة بول)"] },
      { priority: 4, pillar: "Maslow - Physiological", label: "Decreased activity tolerance", domain: "Domain 4, Class 3", r_t: "عدم كفاية النتاج القلبي لتلبية الطلب الأيضي للعضلات", goals: "إنجاز الرعاية الذاتية الأساسية بأقل إجهاد وغياب ضيق تنفس شديد.", interventions: ["تخطيط الأنشطة مع فترات راحة متناوبة", "رفع الرأس أثناء الأكل وتجنب وجبات كبيرة"] },
      { priority: 5, pillar: "Maslow - Knowledge", label: "Ineffective health self-management", domain: "Domain 1, Class 2", r_t: "تعقيد النظام الدوائي ونقص الوعي بمراقبة الوزن اليومي", goals: "التزام بالوزن اليومي وتحديد متى يتصل بالطبيب (خطة مناطق أخضر/أصفر/أحمر) وتجنب NSAIDs.", interventions: ["تسليم جدول مراقبة الوزن اليومي وتوضيح قاعدة ≥1–2 kg خلال 1–3 أيام", "تثقيف حول الأدوية وتجنب بدائل الملح الغنية بالبوتاسيوم وNSAIDs", "مواعيد المتابعة وتقييم التطعيمات (الإنفلونزا، المكورات الرئوية)"] }
    ],
    dischargeTeaching: ["الوزن كل صباح وتدوينه", "الإبلاغ عند زيادة ≥1–2 kg في 1–3 أيام أو تورم/ضيق نفس متزايد", "تقليل الصوديوم وتجنب المعلبات والوجبات السريعة وNSAIDs", "الالتزام بركائز الأدوية الأربع لأنها تطيل العمر وليس فقط تخفف الأعراض", "أخذ لقاحات الإنفلونزا والمكورات الرئوية"]
  },

  // ===================== 5. PULMONARY EDEMA =====================
  {
    id: "pulmonary_edema",
    system: "cardiovascular",
    number: 5,
    nameAr: "وذمة الرئة الحادة",
    nameEn: "Acute Pulmonary Edema (UK: Pulmonary Oedema)",
    guideline: "2026 ESC Heart Failure Guidelines (acute cardiogenic pathway) + Brunner & Suddarth principles",
    keyConcept: "تراكم سريع ومهدد للحياة للسوائل داخل الحيز الخلالي والأسناخ الرئوية، يمنع تبادل الغازات ويسبب اختناقاً حاداً. يُميّز بين قلبية المنشأ (PCWP >18 mmHg) وغير قلبية/ARDS (PCWP ≤18 mmHg).",
    expectedVitals: {
      bp: "غالباً مرتفع جداً بالبداية (تحفيز ودي) أو منخفض بالصدمة القلبية",
      hr: "تسرع قلب واضح >100–120 bpm",
      rr: "سريع جداً 28–40 breaths/min باستخدام عضلات مساعدة",
      spo2: "منخفض بوضوح (<90% شائع)"
    },
    keyLabs: [
      { key: "abg", pattern: "نقص PaO2 حاد؛ بالبداية قلاء تنفسي (نقص PaCO2)، ثم ارتفاع PaCO2 وحماض تنفسي عند الإعياء التنفسي (علامة توقف وشيك!)" },
      { key: "bnp", pattern: "مرتفع بشدة في القلبية (BNP >400 أو NT-proBNP مرتفع حسب العمر)؛ طبيعي/منخفض يدعم غير قلبية" },
      { key: "hs_troponin_i", pattern: "لكشف ACS كسبب مباشر للوذمة" },
      { key: "lactate", pattern: "مرتفع في نقص الأكسجة والصدمة" },
      { key: "creatinine", pattern: "مع K+/Na+ لتوجيه جرعة مدرات العروة" }
    ],
    otherTests: ["أشعة صدر متنقلة (تعتيم ثنائي حول السرتين يشبه أجنحة الخفاش، خطوط Kerley B، تضخم قلب في القلبية)", "موجات فوق صوتية رئوية (B-lines ثنائية منتشرة)", "ECG 12 قطب لكشف MI أو AF سريع", "إيكو قلب عاجل لتمييز السبب القلبي"],
    symptoms: ["ضيق تنفس مفاجئ شديد وإحساس بالغرق والاختناق", "ضيق تنفس اضطجاعي (يرفض الاستلقاء)", "سعال مع بلغم وردي رغوي (Pink frothy sputum)", "تعرق بارد وشحوب وزرقة وهلع شديد", "صفير تنفسي أحياناً (Cardiac asthma)"],
    physicalAssessment: ["كراكيلز رطبة كثيفة منتشرة على كلا الرئتين من القاعدة للأعلى", "صوت قلب ثالث S3 وJVD في القلبية", "استعمال عضلات التنفس المساعدة وتنافس بطني/تعب عند الإجهاد", "برودة ورطوبة وتبقع أطراف إن بدأت الصدمة"],
    redFlags: ["تغيّر وعي، نعاس، بطء تنفس، صمت رئوي، وارتفاع PaCO2 (إعياء تنفسي يتطلب تنبيباً فورياً!)", "SBP <90 mmHg (صدمة قلبية — ممنوع النيترات/المدر المفرط قبل دعم التروية!)", "SpO2 لا يتحسن على أكسجين عالي التدفق/NIV"],
    caseContradictions: ["الاستلقاء الأفقي أو تقليل الأقطاب يفاقم الاختناق فوراً", "المورفين ليس علاجاً روتينياً الآن بسبب خطر تثبيط التنفس وزيادة الحاجة للتنبيب", "إعطاء سوائل وريدية أو Beta-blocker وريدي فوري أو Salbutamol روتيني بدون تشنج قصبي حقيقي"],
    medications: [
      { class: "Oxygen & Respiratory Support", drugs: ["O2 (mask/NRB)", "NIV (CPAP / BiPAP)", "Endotracheal Intubation + PEEP (if failing)"], role: "أولوية مطلقة (AB)", moa: "تحسين الأكسجة ودفع السائل بعيداً عن الأسناخ وخفض الحمل القبلي والبعدي بالضغط الإيجابي.", nursing: "مراقبة فورية لتحسن RR وSpO2 والوعي؛ ممنوع NIV في انعدام الوعي أو القيء النشط أو فشل حماية مجرى الهواء.", sideEffects: "جفاف أغشية، انخفاض ضغط (بزيادة الضغط الصدري)، رض ضغطي.", contraindications: "توقف تنفس، عدم وعي/قيء، عدم استقرار هيموديناميكي غير مسيطر." },
      { class: "IV Loop Diuretics", drugs: ["Furosemide IV (high-dose bolus/infusion)", "Bumetanide IV"], role: "خط أول في فرط الحجم والاحتقان", moa: "توسيع وريدي سريع ثم إدرار قوي خلال 15–30 دقيقة.", nursing: "قسطرة بولية لمراقبة I&O بالساعة، K+/Cr/Mg2+، إعطاء بطيء (تجنب الطنين/الصمم).", sideEffects: "نقص بوتاسيوم، هبوط ضغط، تجفاف.", contraindications: "انقطاع بول غير مستجيب، صدمة بدون احتقان." },
      { class: "IV / SL Vasodilators", drugs: ["Nitroglycerin (GTN) SL/IV", "Sodium Nitroprusside IV"], role: "خط أول عند SBP ≥110 mmHg", moa: "توسيع سريع للأوردة والشرايين مما يفرّغ الاحتقان الرئوي.", nursing: "مراقبة BP كل 2–5 دقائق خلال المعايرة؛ إيقاف إذا هبط الضغط أو أخذ PDE-5.", sideEffects: "هبوط ضغط، صداع نابض، سمية سيانيد (Nitroprusside).", contraindications: "SBP <90–110 mmHg، PDE-5، احتشاء RV." },
      { class: "Inotropes / Vasopressors", drugs: ["Dobutamine", "Milrinone", "Norepinephrine (Noradrenaline in UK)"], role: "عند الصدمة القلبية وهبوط الضغط", moa: "دعم الانقباض ورفع الضغط التروي.", nursing: "خط مركزي ومراقبة شريانية/قلبية بالـ ICU.", sideEffects: "اضطرابات نظم، إقفار عضلي، نخر موضعي عند التسرب.", contraindications: "عدم استخدام Inotropes في ضغط طبيعي/مرتفع دون نقص تروية." },
      { class: "Restricted / Adjunctive Drugs", drugs: ["Morphine IV (ONLY severe refractory distress/anxiety)"], role: "غير روتيني — للحالات الاستثنائية فقط", moa: "تهدئة وتحويل دم وريدي خفيف.", nursing: "تأكد من توافر Naloxone ومراقبة RR والوعي لحظياً؛ تجنبه إن وُجد إعياء تنفسي أو انخفاض وعي.", sideEffects: "تثبيط تنفسي، انخفاض ضغط، قيء، زيادة احتمال التنبيب.", contraindications: "خمول وعي، احتباس CO2، هبوط ضغط." }
    ],
    nandaDiagnoses: [
      { priority: 1, pillar: "ABC-A/B", label: "Impaired gas exchange", domain: "Domain 3, Class 4", r_t: "غمر الأسناخ بالسوائل وزيادة سماكة الغشاء السنخي الشعيري", goals: "رفع SpO2 ≥92–94% واستقرار PaO2 وتجنب ارتفاع PaCO2 وتراجع ضيق التنفس.", interventions: ["وضعية High Fowler's مع تدلي الساقين لخفض العائد الوريدي", "أكسجين فوري وتطبيق CPAP/BiPAP أو التحضير للتنبيب عند الإعياء", "مراقبة ABGs وSpO2 وأصوات الرئة والبلغم"] },
      { priority: 2, pillar: "ABC-B", label: "Ineffective breathing pattern", domain: "Domain 4, Class 4", r_t: "انخفاض مطاوعة الرئة وإعياء عضلات التنفس", goals: "انخفاض RR إلى 16–22 وتراجع استخدام العضلات المساعدة.", interventions: ["البقاء بجانب المريض وتهدئته وتوجيهه لتنفس متزامن مع NIV", "عدم ترك المريض وحيداً إطلاقاً"] },
      { priority: 3, pillar: "ABC-C", label: "Excessive fluid volume", domain: "Domain 2, Class 5", r_t: "ارتفاع الضغط الهيدروستاتيكي الشعيري الرئوي/قصور البطين الأيسر", goals: "زيادة إدرار البول وزوال الكراكيلز والبلغم الوردي واستقرار الضغط.", interventions: ["إعطاء Furosemide IV والنيتروغليسرين الموصوفين", "مراقبة القسطرة البولية وI&O بالساعة وK+/Cr", "حظر أي سوائل وريدية زائدة (خط وريدي TKO/مغلق)"] },
      { priority: 4, pillar: "ABC-C", label: "Risk for decreased cardiac output", domain: "Domain 4, Class 4", r_t: "سبب قلبي حاد (MI/AF/أزمة ضغط/فشل صمامي)", goals: "استقرار النظم وMAP ≥65 mmHg والأطراف دافئة.", interventions: ["مراقبة ECG مستمرة وطلب تروبونين وإيكو", "التحضير للعلاج المسبب (قسطرة/ضبط نظم/داعِمات)"] },
      { priority: 5, pillar: "Maslow - Emotional", label: "Excessive death anxiety", domain: "Domain 9, Class 2", r_t: "الإحساس بالاختناق الحاد والموت الوشيك", goals: "تراجع الهلع وتعاون المريض مع قناع الأكسجين/NIV.", interventions: ["تواصل بصري هادئ وجمل قصيرة مطمئنة", "شرح سريع لسبب القناع وأنه سيسهل التنفس"] }
    ],
    dischargeTeaching: ["علاج السبب الجذري (GDMT/ضغط/نظم)", "التزام بالوزن اليومي وتقليل الصوديوم", "المراجعة الفورية عند أي ضيق نفس بالاستلقاء أو سعال ليلي متصاعد"]
  },

  // ===================== 6. DEEP VEIN THROMBOSIS =====================
  {
    id: "dvt",
    system: "cardiovascular",
    number: 6,
    nameAr: "تجلط الأوردة العميقة",
    nameEn: "Deep Vein Thrombosis (DVT)",
    guideline: "ASH 2020 VTE Guidelines (still active & reviewed; Wells score + D-dimer + Duplex US; DOACs preferred over Warfarin)",
    keyConcept: "تكوّن خثرة في الأوردة العميقة (غالباً الساقين أو الحوض) نتيجة ثالوث فيرشاو (ركود دموي، أذية بطانة وعائية، فرط تخثر). أخطر مضاعفاتها الصمة الرئوية القاتلة (PE).",
    expectedVitals: {
      bp: "طبيعي (هبوط الضغط مع ضيق نفس يثير فوراً اشتباه PE!)",
      hr: "طبيعي أو تسرع خفيف (تسرع واضح مع ألم صدر/ضيق نفس = اشتباه PE)",
      rr: "طبيعي (ارتفاع RR يستدعي استبعاد PE فوراً)",
      temp_oral: "طبيعي أو ارتفاع طفيف جدا من الالتهاب",
      spo2: "طبيعي ≥95% (انخفاضه = اشتباه PE)"
    },
    keyLabs: [
      { key: "d_dimer", pattern: "حساس جداً ونوعيته ضعيفة: سلبي يستبعد DVT في الاحتمالية المنخفضة/المتوسطة (Wells)؛ الإيجابي لا يثبت التشخيص ويحتاج Ultrasound" },
      { key: "pt", pattern: "قاعدي ثم لمتابعة Warfarin مع INR (الهدف 2.0–3.0)" },
      { key: "ptt", pattern: "لمتابعة UFH الوريدي (هدف شائع 1.5–2.5× القيمة الطبيعية)" },
      { key: "platelets", pattern: "مراقبة إلزامية قبل وأثناء الهيبارين لخطر قلة الصفيحات المناعية (HIT: هبوط ≥50% غالباً يوم 5–10)" },
      { key: "creatinine", pattern: "حاسم لاختيار وتعديل جرعات DOACs وLMWH (تحقق من CrCl/eGFR)" },
      { key: "hemoglobin", pattern: "قاعدي لمراقبة أي نزيف خفي" }
    ],
    otherTests: ["موجات فوق صوتية دوبلر بالضغط (Compression Duplex US) — الفحص الذهبي الأول", "حساب درجة Wells قبل أي فحص", "فحص أهبة التخثر (Thrombophilia) لحالات مختارة غير مبررة/شابة", "أشعة مقطعية صدرية (CTPA) فقط إذا ظهرت أعراض PE"],
    symptoms: ["تورم أحادي الجانب في الساق أو الفخذ", "ألم أو إيلام باللمس أو تشنج ببطة الساق", "دفء موضعي واحمرار أو تلون مزرق (Phlegmasia)", "توسّع الأوردة السطحية", "قد يكون لا عرضياً في بعض الحالات"],
    physicalAssessment: ["قياس محيط الساقين ومقارنتهما بنفس النقطة المحددة بقلم (فارق ≥3 cm مهم بـ Wells)", "فحص اللون والحرارة والنبض الطرفي وإعادة الامتلاء الشعري", "ملاحظة: علامة Homan's غير موثوقة ولا يُنصح بالاعتماد عليها أو الضغط القوي!", "تقييم التنفس والأكسجة دائماً لنفي PE"],
    redFlags: ["ضيق نفس مفاجئ، ألم صدر جنبي، نفث دم (Hemoptysis)، تسارع نبض، هبوط SpO2 أو إغماء (PE طارئة!)", "ساق منتفخة شديدة مزرّقة أو شاحبة باردة مع غياب نبض (Phlegmasia cerulea dolens — خطر فقدان الطرف!)", "نزيف كبير، تقيؤ دم، براز أسود، صداع مفاجئ عنيف أثناء مضادات التخثر"],
    caseContradictions: ["ممنوع نهائياً تدليك الساق المصابة أو تطبيق حرارة/كمادات مفرطة أو تمارين شديدة قبل استقرار العلاج", "ممنوع استخدام DOACs في الحمل أو الصمامات الميكانيكية أو متلازمة الأجسام المضادة للفوسفوليبيد عالية الخطورة", "بدء Warfarin وحده دون جسر هيبارين/LMWH قد يسبب نخر الجلد المحدث بالوارفارين (حالة فرط تخثر عابرة لنقص Protein C/S!)"],
    medications: [
      { class: "Direct Oral Anticoagulants (DOACs)", drugs: ["Apixaban", "Rivaroxaban", "Edoxaban", "Dabigatran"], role: "خط أول مفضل على الوارفارين في معظم الحالات", moa: "تثبيط مباشر للعامل Xa (الأول ثلاث) أو الثرومبين IIa (Dabigatran).", nursing: "لا تحتاج INR روتيني؛ Apixaban وRivaroxaban يبدآن فوراً بجرعة تحميل؛ Edoxaban وDabigatran يحتاجان 5–10 أيام هيبارين مبدئي؛ راقب الوظيفة الكلوية والنزيف.", sideEffects: "نزيف (أقل نزف دماغي من Warfarin)، اضطراب هضمي (Dabigatran).", contraindications: "صمامات ميكانيكية، حمل/إرضاع، نزيف نشط، قصور كلوي/كبدي شديد حسب الدواء." },
      { class: "Parenteral Anticoagulants", drugs: ["Enoxaparin (LMWH)", "Dalteparin", "Tinzaparin", "UFH (IV)", "Fondaparinux"], role: "علاج حاد/حمل/سرطان/جسر للوارفارين", moa: "تثبيط Xa (وIIa مع UFH) عبر مضاد الثرومبين III.", nursing: "LMWH تحت الجلد بالبطن دون طرد فقاعة الهواء ودون فرك؛ UFH يُراقب بـ aPTT أو anti-Xa؛ راقب الصفائح (HIT).", sideEffects: "نزيف، HIT (أعلى مع UFH)، هشاشة عظام بالاستخدام الطويل.", contraindications: "HIT سابق/حالي (عدا Fondaparinux أحياناً)، نزيف نشط، تخدير فوق الجافية القريب." },
      { class: "Vitamin K Antagonist", drugs: ["Warfarin"], role: "بديل عند موانع DOACs (صمام ميكانيكي، APS، قصور كلوي شديد)", moa: "تثبيط عوامل التخثر المعتمدة على فيتامين K (II, VII, IX, X, Protein C, S).", nursing: "الهدف INR 2.0–3.0؛ جسر مع هيبارين ≥5 أيام وحتى يصبح INR ≥2.0 ليومين/24 ساعة؛ ثبت كمية فيتامين K بالغذاء (الخضروات الورقية) وتجنب التذبذب؛ تفاعلات دوائية عديدة.", sideEffects: "نزيف، نخر جلدي نادر، تشوه جنيني.", contraindications: "الحمل (خصوصاً الثلث الأول والأخير)، نزيف نشط، عدم قدرة على المتابعة." },
      { class: "Reversal Agents (Antidotes)", drugs: ["Vitamin K (Phytomenadione) + 4F-PCC", "Protamine Sulfate", "Idarucizumab", "Andexanet alfa / 4F-PCC"], role: "عكس النزيف الحرج المهدد للحياة", moa: "Vitamin K يعيد تصنيع العوامل؛ 4F-PCC يعوضها فوراً؛ Protamine يعادل UFH (وجزئياً LMWH)؛ Idarucizumab يعادل Dabigatran.", nursing: "تُعطى فقط بحالات النزيف الشديد/الجراحة الطارئة أو INR خطير حسب البروتوكول.", sideEffects: "خثار ارتدادي محتمل، تفاعل تحسسي (Protamine).", contraindications: "عدم الاستخدام عند عدم وجود نزيف حقيقي أو استطباب واضح." },
      { class: "Thrombolytics (Rare, CDT)", drugs: ["Alteplase (catheter-directed)"], role: "فقط لإنقاذ الطرف (Phlegmasia) أو خثرة حرقفية فخذية ضخمة مختارة", moa: "إذابة موضعية للخثرة.", nursing: "مراقبة ICU للنزيف والنبض الطرفي.", sideEffects: "نزيف حرج.", contraindications: "موانع حل الخثرة القياسية." },
      { class: "Analgesia", drugs: ["Paracetamol (US: Acetaminophen)"], role: "تسكين آمن", moa: "مسكن مركزي دون تثبيط صفيحات.", nursing: "تجنب NSAIDs والأسبرين الإضافي لزيادة خطر النزيف مع مضادات التخثر.", sideEffects: "سمية كبدية عند تجاوز الجرعة القصوى.", contraindications: "قصور كبدي شديد." }
    ],
    nandaDiagnoses: [
      { priority: 1, pillar: "ABC-B/C", label: "Risk for impaired cardiovascular function", domain: "Domain 4, Class 4", r_t: "خطر انطلاق الخثرة كصمة رئوية (PE) أو عودة التخثر", goals: "غياب علامات الصمة الرئوية وبقاء SpO2 ≥95% والنبض والتنفس طبيعيين.", interventions: ["مراقبة علامات PE (ضيق نفس، ألم صدر، نفث دم، تسرع نبض)", "تطبيق مضادات التخثر بدقة", "حظر تدليك الطرف المصاب تماماً"] },
      { priority: 2, pillar: "ABC-C", label: "Ineffective peripheral tissue perfusion", domain: "Domain 4, Class 4", r_t: "انسداد التدفق الوريدي بالطرف السفلي بالخثرة", goals: "تراجع تدريجي في الوذمة ومحيط الساق وبقاء النبض واللون والحرارة سليمين.", interventions: ["قياس محيط الساق يومياً من نفس النقطة وتقييم النبض", "رفع الطرف بلطف عند الاستراحة وتجنب ثني الركبة الحاد لفترات طويلة", "تجنب الملابس الضيقة أو وضع الوسائد خلف الركبة مباشرة"] },
      { priority: 3, pillar: "Maslow - Safety", label: "Risk for injury", domain: "Domain 11, Class 2", r_t: "خطر النزيف من مضادات التخثر أو HIT", goals: "غياب نزيف نشط وبقاء INR (إن استُخدم) ضمن 2.0–3.0 والصفائح مستقرة.", interventions: ["تقييم يومي لعلامات النزيف (بول، براز، لثة، كدمات، صداع مفاجئ)", "توفير فرشاة أسنان ناعمة وماكينة حلاقة كهربائية", "مراقبة CBC وINR/aPTT حسب الدواء"] },
      { priority: 4, pillar: "Maslow - Comfort", label: "Acute pain", domain: "Domain 12, Class 1", r_t: "احتقان وريدي والتهاب جدار الوعاء", goals: "انخفاض الألم لدرجة ≤3/10 دون استخدام NSAIDs.", interventions: ["رفع الساق وإعطاء Paracetamol عند اللزوم", "كمادات دافئة لطيفة فقط عند السماح ودون تدليك"] },
      { priority: 5, pillar: "Maslow - Knowledge", label: "Inadequate health knowledge", domain: "Domain 5, Class 4", r_t: "حداثة البدء بمضاد التخثر والتعامل مع مدته والوقاية المستقبلية", goals: "قدرة المريض على ذكر علامات النزيف وPE والالتزام بمضاد التخثر وتعديل نمط الحياة.", interventions: ["تثقيف حول ثبات فيتامين K مع Warfarin والبعد عن NSAIDs والمكملات العشبية (الثوم/الجنكة)", "ارتداء سوار تعريفي طبي", "الحركة الدورية بالسفر الطويل والسوائل الكافية"] }
    ],
    dischargeTeaching: ["الالتزام التام بموعد الدواء وعدم مضاعفة الجرعة الفائتة", "مراجعة الطوارئ فوراً عند نزيف لا يتوقف، براز أسود، أو ضيق نفس/ألم صدر", "تجنب الرياضات العنيفة وNSAIDs والكحول المفرط", "تمارين الكاحل والمشي المنتظم وتجنب الجلوس الطويل"]
  },

  // ===================== 7. ANEMIA =====================
  {
    id: "anemia",
    system: "hematology",
    number: 7,
    nameAr: "فقر الدم",
    nameEn: "Anemia (UK: Anaemia)",
    guideline: "WHO Guideline on Haemoglobin Cutoffs 2024 (M ≥15y <13.0, non-preg F ≥15y <12.0, preg T1 <11.0 / T2 <10.5 / T3 <11.0 g/dL)",
    keyConcept: "انخفاض تركيز الهيموغلوبين أو عدد كريات الدم الحمراء مما يقلص قدرة الدم على حمل الأكسجين. يُصنف حسب MCV إلى صغر كريات (<80 fL: نقص حديد/ثلاسيميا/مرض مزمن)، سوي كريات (80–100: نزف حاد/انحلال/CKD/لاتنسج)، وكبر كريات (>100: نقص B12/فولات/كبد/كحول).",
    expectedVitals: {
      bp: "طبيعي بالمزمن؛ منخفض وانتصابي في النزف الحاد أو الشديد",
      hr: "تسرع قلب تعويضي لزيادة النتاج القلبي",
      rr: "متسارع مع الجهد أو في الشديد",
      spo2: "قد يبقى طبيعياً ≥96% رغم نقص الأكسجة النسيجية!"
    },
    keyLabs: [
      { key: "hemoglobin", pattern: "منخفض (الكلية: M <13، F <12 g/dL)؛ حرج <7.0 g/dL" },
      { key: "hematocrit", pattern: "منخفض (M <40%، F <37%)" },
      { key: "mcv", pattern: "مفتاح التصنيف المورفولوجي (Micro / Normo / Macrocytic)" },
      { key: "reticulocytes", pattern: "مرتفع (>2%) في النزف/الانحلال؛ منخفض في نقص الإنتاج (نقص حديد/B12/نخاع)" },
      { key: "ferritin", pattern: "أفضل فحص لنقص الحديد (<30 ng/mL؛ مع التهاب أو HF قد يكون <100)" },
      { key: "serum_iron", pattern: "مع TIBC (مرتفع بنقص الحديد ومنخفض بمرض مزمن) وTSAT (<20%)" },
      { key: "vitamin_b12", pattern: "مع Folate في كبر الكريات (<200 نقص B12؛ لا تعالج الفولات وحدها قبل نفي B12!)" },
      { key: "total_bilirubin", pattern: "مع LDH مرتفع وHaptoglobin منخفض في فقر الدم الانحلالي" },
      { key: "rdw", pattern: "مرتفع في نقص الحديد/نقص التغذية؛ طبيعي غالباً في الثلاسيميا البسيطة" }
    ],
    otherTests: ["لطاخة دم محيطية (Peripheral blood smear)", "فحص دم خفي بالبراز ومنظار هضمي في IDA غير المفسر للرجال/بعد انقطاع الطمث (نفي سرطان قولون/قرحة!)", "فصل هيموغلوبين كهربائي للثلاسيميا/المنجلية", "خزعة نخاع عظم عند اشتباه لاتنسج أو سرطان دم", "فحص Coombs في الانحلال المناعي"],
    symptoms: ["تعب وإرهاق وضعف عام (Excessive fatigue burden)", "شحوب الجلد والملتحمة", "ضيق نفس مع المجهود وخفقان ودوخة/دوار انتصابي", "صداع وطنين وبرودة أطراف", "أعراض نوعية: شهوة الطين/الثلج (Pica) والأظافر الملعقية في نقص الحديد؛ خدر وتنميل وألم لسان (Glossitis) وترنح عصبي في نقص B12؛ يرقان وبول داكن في الانحلال"],
    physicalAssessment: ["فحص الملتحمة السفلية وراحتي اليدين وبطانة الفم (شحوب)", "فحص اللسان والأظافر (Koilonychia) والجلد", "تقييم عصبي حسي وعميق (الاهتزاز والحس بالموضع في نقص B12)", "علامات هبوط ضغط انتصابي وتسرع قلب أو نفخة انقباضية وظيفية"],
    redFlags: ["Hb <7.0 g/dL (أو <8 مع أمراض قلبية، أو نزف نشط مستمر)", "ألم صدر، إغماء، تشوش وعي، ضيق تنفس بالراحة (قصور تروية)", "نقص صفائح أو بيضاء مرافق (Pancytopenia — خلل نخاع عظم!)"],
    caseContradictions: ["تشبع أكسجين طبيعي (SpO2 = 98%) لا يستبعد أبداً نقص الأكسجة النسيجي في فقر الدم الشديد", "إعطاء الفولات وحده لمريض نقص B12 يصحح الدم مؤقتاً ويسمح بتلف الحبل الشوكي غير القابل للعكس!", "توقف الحديد الفموي بسبب تلون البراز بالأسود (متوقع وحميد، يختلف عن Melena القطرانية الرائحة)"],
    medications: [
      { class: "Oral Iron", drugs: ["Ferrous sulfate (UK: Ferrous sulphate)", "Ferrous gluconate", "Ferrous fumarate"], role: "خط أول لنقص الحديد البسيط/المتوسط", moa: "تعويض مخازن الحديد لتصنيع الهيموغلوبين.", nursing: "يمتص أفضل على معدة فارغة مع فيتامين C (عصير برتقال)؛ الجرعة يوماً بعد يوم تقلل الأعراض وتحسن الامتصاص؛ ابعده ساعتين عن الحليب والشاي والقهوة والكالسيوم ومضادات الحموضة وPPI؛ السائل بماصة مع مضمضة لمنع تصبغ الأسنان؛ استمر 3–6 أشهر لملء الفيريتين.", sideEffects: "إمساك، غثيان، ألم معدة، براز أسود مخضر.", contraindications: "تراكم حديد (Hemochromatosis)، ثلاسيميا بدون نقص حديد." },
      { class: "IV Iron", drugs: ["Ferric carboxymaltose", "Ferric derisomaltose", "Iron sucrose", "Ferumoxytol"], role: "عدم تحمل الفموي، سوء امتصاص، CKD، فشل قلب، نقص شديد", moa: "تعويض سريع وتجاوز الامتصاص المعوي.", nursing: "مراقبة لتفاعل التحسس أثناء وبعد التسريب لمدة ≥30 دقيقة؛ تجنب التسرب تحت الجلد (تصبغ طويل).", sideEffects: "طفح/حساسية نادرة، طعم معدني، هبوط ضغط، نقص فوسفات (Ferric carboxymaltose).", contraindications: "عدوى جرثومية نشطة غير معالجة، تحسس شديد سابق." },
      { class: "Vitamin B12", drugs: ["Cyanocobalamin", "Hydroxocobalamin"], role: "فقر الدم الوبيل/سوء امتصاص B12", moa: "عامل مساعد ضروري لتصنيع DNA والمايلين العصبي.", nursing: "الحقن العضلي مدى الحياة في فقر الدم الوبيل أو سوء الامتصاص؛ الجرعات الفموية العالية تنفع أحياناً في الحالات التغذوية؛ راقب نقص K+ في أول أيام التصحيح الشديد.", sideEffects: "نادرة جداً، نقص بوتاسيوم خفيف أثناء تجدد الكريات.", contraindications: "تحسس نادر للكوبالت/الدواء." },
      { class: "Folic Acid", drugs: ["Folic acid"], role: "نقص الفولات/الحمل", moa: "تصنيع البيورين وDNA.", nursing: "استبعد نقص B12 دائماً قبل البدء!", sideEffects: "قليلة جداً.", contraindications: "إعطاؤه منفرداً في نقص B12 غير المستبعد." },
      { class: "Erythropoiesis-Stimulating Agents (ESAs)", drugs: ["Epoetin alfa", "Darbepoetin alfa"], role: "فقر دم قصور الكلى المزمن أو بعض علاجات الأورام", moa: "تحفيز نخاع العظم لإنتاج الكريات الحمراء.", nursing: "تأكد من توافر الحديد أولاً؛ لا ترفع Hb عادةً فوق 11–12 g/dL لخطر الخثار والضغط والوفيات.", sideEffects: "ارتفاع ضغط دم، خثار وريدي/سكتة دماغية.", contraindications: "ارتفاع ضغط غير مضبوط." },
      { class: "Blood Transfusion (PRBCs)", drugs: ["Packed Red Blood Cells (PRBCs)"], role: "فقر دم شديد حرج/نزف نشط (العتبة العامة <7 g/dL، قلب/جراحة عظم <8، وفي MI الحاد قد يُستهدف ~10)", moa: "تعويض فوري لقدرة حمل الأكسجين.", nursing: "توافق نوع وفصيلة الدم بمطابقة ممرضَين عند السرير؛ أنبوب Y مع محلول 0.9% NaCl فقط (ممنوع D5W أو LR!)؛ ابقَ بجانب المريض أول 15 دقيقة؛ أنهِ الوحدة خلال 4 ساعات كحد أقصى؛ أوقف فوراً عند أي حمى/قشعريرة/ألم ظهر/طفح/ضيق نفس وافتح خط ملحي جديد!", sideEffects: "تفاعل انحلالي، حمى غير انحلالية، حساسية، TACO (فرط حمل سوائل)، TRALI.", contraindications: "الرفض الواعي أو عدم استطباب مع استقرار سريري." },
      { class: "Other Subtype Therapies", drugs: ["Prednisone/Prednisolone (AIHA)", "Hydroxyurea (Sickle cell)", "Cyclosporine / ATG / Eltrombopag (Aplastic)"], role: "علاجات موجهة لنوع فقر الدم", moa: "تثبيط مناعي، رفع HbF، تحفيز النخاع.", nursing: "مراقبة سكر الدم والعدوى مع الستيرويدات وCBC مع Hydroxyurea.", sideEffects: "عدوى، فرط سكر، قلة كريات.", contraindications: "تختلف حسب الحالة." }
    ],
    nandaDiagnoses: [
      { priority: 1, pillar: "ABC-B/C", label: "Risk for decreased cardiac output", domain: "Domain 4, Class 4", r_t: "الحالة مفرطة الديناميكية التعويضية أو نقص أكسجة العضلة القلبية", goals: "بقاء العلامات الحيوية مستقرة وغياب ألم صدر أو ضيق تنفس بالراحة.", interventions: ["مراقبة BP والنبض وSpO2 وECG في الحالات الشديدة", "إعطاء PRBCs ببروتوكول أمان كامل عند الاستطباب وتقييم TACO", "إبقاء المريض في راحة عند Hb الحرج"] },
      { priority: 2, pillar: "ABC-C", label: "Ineffective peripheral tissue perfusion", domain: "Domain 4, Class 4", r_t: "نقص تركيز الهيموغلوبين الحامل للأكسجين", goals: "عودة اللون والدفء وتحسّن الإرواء والـ Hb تدريجياً.", interventions: ["تقييم الشحوب وإعادة الامتلاء الشعري والدوخة", "تقديم الدعم العلاجي المسبب (حديد/B12/فولات/نقل دم)", "تذكير الفريق بأن SpO2 الطبيعي لا يعني كفاية الأكسجين المحمول"] },
      { priority: 3, pillar: "Maslow - Physiological", label: "Decreased activity tolerance", domain: "Domain 4, Class 3", r_t: "عدم كفاية الأكسجين للعضلات والعمل البدني", goals: "قدرة المريض على إنجاز الأنشطة الأساسية دون دوخة شديدة أو تعب خانق.", interventions: ["توزيع المهام وتناوب النشاط والراحة", "تقييم النبض والضغط بعد الجهد"] },
      { priority: 4, pillar: "Maslow - Safety", label: "Risk for falls", domain: "Domain 11, Class 2", r_t: "هبوط الضغط الانتصابي، الدوخة، أو ضعف الحس العميق في نقص B12", goals: "خلو فترة التنويم والبيت من السقوط والإصابات.", interventions: ["النهوض ببطء على مراحل (الجلوس دقيقة قبل الوقوف)", "مرافقة المريض للحمام عند Hb المنخفض أو اعتلال الأعصاب"] },
      { priority: 5, pillar: "Maslow - Nutrition", label: "Inadequate nutritional intake", domain: "Domain 2, Class 1", r_t: "عوز الحديد أو B12 أو الفولات أو نقص الشهية", goals: "تناول أغذية غنية بالعنصر الناقص والالتزام بالمكملات بالطريقة الصحيحة.", interventions: ["توجيه غذائي: لحوم حمراء/كبد/عدس/سبانخ + فيتامين C للحديد؛ منتجات حيوانية لـ B12؛ ورقيات خضراء للفولات", "توضيح أخطاء الامتصاص (الشاي والقهوة والحليب مع الحديد) والتوعية بالبراز الأسود"] }
    ],
    dischargeTeaching: ["استمرار الحديد 3–6 أشهر بعد تحسن Hb لملء الفيريتين", "طريقة أخذ الحديد مع فيتامين C وتجنب الشاي/الحليب ساعتين", "عدم إهمال التحقيق عن سبب النزيف المخفي خصوصاً في الرجال أو بعد انقطاع الطمث", "النهوض ببطء ومراجعة الطبيب عند ألم صدر أو ضيق نفس أو إغماء"]
  }
];/* ============================================================================
   MISHKAH - Batch 2: Respiratory System Cases (Items 7 to 12)
   Sources aligned with uploaded NANDA 2024-2026 list, Respiratory System notes,
   and Respiratory evaluation slides.
   Append BELOW Batch 1 (do not re-declare const MISHKAH_CASES twice).
   If testing Batch 2 standalone, uncomment the two lines below temporarily:
   // const MISHKAH_CASES = [];
   // const MISHKAH_CONTRADICTION_RULES = [];
============================================================================ */

MISHKAH_CASES.push(
  // --------------------------------------------------------------------------
  // 7. Bronchitis (Acute & Chronic)
  // --------------------------------------------------------------------------
  {
    id: "bronchitis",
    order: 7,
    system: "respiratory",
    nameAr: "التهاب الشعب الهوائية",
    nameEn: "Bronchitis",
    definitionAr:
      "التهاب وتورم في بطانة الشعب الهوائية يؤدي إلى زيادة إفراز المخاط وضيق في مرور الهواء. يكون حاداً (غالباً بسبب عدوى فيروسية) أو مزمناً (مرتبطاً بالتعرض المستمر للمهيجات مثل التدخين ويُعد أحد ركني مرض الانسداد الرئوي المزمن).",
    definitionEn:
      "Inflammation and swelling of the bronchial lining causing excess mucus production and airflow narrowing; may be acute (most often viral) or chronic (persistent irritation such as smoking, contributing to COPD).",
    pathophysiologyAr:
      "تهيج بطانة القصبات يسبب تورماً وزيادة في إفراز المخاط الكثيف وتضيقاً في مجرى الهواء، مما يثير السعال المنتج للبلغم وقد يصاحبه أزيز وضيق في التنفس.",
    typesOrClassifications: [
      {
        labelAr: "التهاب شعب هوائية حاد",
        labelEn: "Acute Bronchitis",
        detailAr: "بداية مفاجئة، غالباً فيروسي بعد نزلة برد أو إنفلونزا، وقد يصاحبه ارتفاع حرارة خفيف."
      },
      {
        labelAr: "التهاب شعب هوائية مزمن",
        labelEn: "Chronic Bronchitis",
        detailAr: "التهاب مستمر وتضخم في الغدد المخاطية وفرط إفراز البلغم، يرتبط غالباً بالتدخين والملوثات المهنية."
      }
    ],
    riskFactors: [
      "Smoking and secondhand smoke exposure",
      "Viral or secondary bacterial respiratory infections",
      "Air pollution, chemical fumes, and workplace dust",
      "Weakened immunity or underlying asthma"
    ],
    symptoms: {
      subjective: [
        "Productive cough with clear, yellow, or green sputum",
        "Dyspnea (especially with exertion in chronic cases)",
        "Chest tightness or soreness from coughing",
        "Fatigue and malaise",
        "Low-grade fever and chills (more common in acute infection)"
      ],
      objective: [
        "Normal to mildly elevated RR during flare-ups",
        "Breath sounds: wheezes or coarse rhonchi/crackles that may clear with coughing",
        "SpO2 usually normal in acute cases; may drop during chronic exacerbations",
        "Sputum characteristics (volume, color, thickness)"
      ]
    },
    vitalsPattern: {
      temp: "Normal or mildly elevated (acute viral/bacterial)",
      hr: "Normal or mild tachycardia if febrile or hypoxic",
      rr: "Normal to mild tachypnea",
      spo2Target: "> 92% (88-92% if chronic CO2 retention / COPD overlap)"
    },
    labPatterns: [
      { test: "WBC", normal: "4.5-11.0 x10^9/L", expected: "Normal (viral) or Elevated (bacterial infection)" },
      { test: "ABGs - PaO2", normal: "80-100 mmHg", expected: "Normal in uncomplicated acute; decreased in severe chronic flare" },
      { test: "ABGs - PaCO2", normal: "35-45 mmHg", expected: "Normal in acute; may rise in severe chronic airway obstruction" },
      { test: "Hb", normal: "M 13-18 / F 12-16 g/dL", expected: "Normal or elevated (polycythemia) in chronic hypoxemia" }
    ],
    diagnostics: {
      specific: [
        "Chest X-ray (CXR): primarily to rule out pneumonia",
        "Spirometry / PFTs: indicated in chronic bronchitis to assess airflow obstruction",
        "Sputum culture: if bacterial infection is suspected or symptoms worsen"
      ],
      supportive: [
        "Pulse oximetry (SpO2) and ABGs (in moderate-to-severe or chronic cases)",
        "CBC and CRP (to help evaluate bacterial infection and inflammation)"
      ]
    },
    management: {
      coreInScope: [
        "Salbutamol (Ventolin): beta-2 agonist for bronchospasm and wheezing; monitor HR, tremor, and anxiety",
        "Acetaminophen (Paracetamol): for fever or chest discomfort as needed"
      ],
      conditionalOrSupportive: [
        "Ceftriaxone (Rocephin) / Metronidazole (Flagyl): only if secondary bacterial infection is suspected or confirmed",
        "O2 therapy: titrate if SpO2 drops below target",
        "Hydration and humidification to thin mucus secretions"
      ],
      outOfScopeExamNotes: [
        "Antibiotics are not routine for acute viral bronchitis.",
        "Avoid suppressing a productive cough so secretions can be cleared."
      ]
    },
    nandaPriorities: [
      {
        rank: 1,
        label: "Impaired gas exchange",
        priorityLevel: "ABC - B (Breathing / Oxygenation)",
        rationaleAr: "تراكم المخاط وتضيق الشعب قد يقللان التهوية ويزيدان عدم تطابق التهوية والتروية في الحالات الشديدة أو المزمنة.",
        legacyExamNoteAr: "ملاحظة للامتحانات: قد تجد تشخيص Ineffective airway clearance في ملخصات سابقة؛ تم تطبيقه هنا ضمن خطة التدخلات لأنه غير مدرج في ملف NANDA 2024-2026 المرفوع."
      },
      {
        rank: 2,
        label: "Ineffective breathing pattern",
        priorityLevel: "ABC - B (Breathing)",
        rationaleAr: "ضيق الشعب والسعال المتكرر يرفعان جهد التنفس خاصة أثناء النوبات الحادة."
      },
      {
        rank: 3,
        label: "Hyperthermia",
        priorityLevel: "Maslow - Physiological",
        rationaleAr: "واردة في الالتهاب الحاد المعدي وتتطلب متابعة الحرارة والترطيب."
      },
      {
        rank: 4,
        label: "Decreased activity tolerance",
        priorityLevel: "Maslow - Physiological",
        rationaleAr: "السعال المستمر وضيق النفس يحدان من القدرة على بذل المجهود."
      },
      {
        rank: 5,
        label: "Inadequate health knowledge",
        priorityLevel: "Maslow - Cognitive / Self-Management",
        rationaleAr: "حاجة المريض لفهم الفرق بين العدوى الفيروسية والبكتيرية وطرق استخدام البخاخات والإقلاع عن التدخين."
      }
    ],
    nursingInterventions: [
      {
        action: "High-Fowler's or Semi-Fowler's position with controlled coughing and deep breathing",
        rationale: "يحسن توسع الرئتين ويسهل طرد البلغم."
      },
      {
        action: "Encourage oral fluids (unless fluid-restricted) and monitor sputum color/amount",
        rationale: "يرقق الإفرازات السميكة ويكشف أي علامة لعدوى بكتيرية ثانوية."
      },
      {
        action: "Monitor VS, SpO2, and breath sounds before and after Salbutamol",
        rationale: "يتحقق من فعالية موسع الشعب ويكشف التدهور مبكراً."
      },
      {
        action: "Smoking cessation counseling and irritant avoidance",
        rationale: "يمنع تطور الالتهاب المزمن ويقلل تكرار النوبات."
      }
    ],
    redFlags: [
      "Worsening dyspnea at rest or SpO2 below target",
      "Persistent high fever or shaking chills (suspect pneumonia)",
      "Hemoptysis or severe pleuritic chest pain",
      "Confusion or severe drowsiness (suspect hypercapnia in chronic cases)"
    ],
    dischargeTeaching: [
      "Stop smoking and avoid dust, fumes, and secondhand smoke",
      "Stay well hydrated and use cool-mist humidity if helpful",
      "Practice effective coughing; avoid routine cough suppressants for productive cough",
      "Complete antibiotics only if prescribed for bacterial infection",
      "Return promptly for high fever, bloody sputum, or worsening shortness of breath"
    ],
    contradictionRuleIds: [
      "resp_productive_cough_suppressant",
      "resp_normal_spo2_acute_hypoxemia"
    ]
  },

  // --------------------------------------------------------------------------
  // 8. Emphysema
  // --------------------------------------------------------------------------
  {
    id: "emphysema",
    order: 8,
    system: "respiratory",
    nameAr: "النفاخ الرئوي",
    nameEn: "Emphysema",
    definitionAr:
      "تلف دائم في جدران الحويصلات الهوائية وفقدان مرونتها، مما يقلل المساحة السطحية لتبادل الغازات ويسبب احتباس الهواء داخل الرئتين وصعوبة الزفير.",
    definitionEn:
      "Permanent destruction of alveolar walls and loss of lung elasticity, reducing gas-exchange surface area and causing air trapping with impaired expiration.",
    pathophysiologyAr:
      "تدمير الحويصلات الهوائية يؤدي إلى اندماجها في فراغات هوائية كبيرة (Bullae) وانهيار الشعب الهوائية الصغيرة أثناء الزفير، مما يسبب احتباس الهواء، تسطح الحجاب الحاجز، وفرط انتفاخ الرئتين.",
    riskFactors: [
      "Long-term cigarette smoking (primary cause)",
      "Alpha-1 antitrypsin deficiency (genetic)",
      "Occupational dust and chemical fumes",
      "Secondhand smoke and severe air pollution",
      "Age >= 40 years"
    ],
    symptoms: {
      subjective: [
        "Progressive dyspnea (initially on exertion, later at rest)",
        "Chronic fatigue and lower-limb muscle weakness",
        "Chest tightness",
        "Anorexia and unintentional weight loss from high work of breathing",
        "Minimal or less prominent sputum compared with chronic bronchitis"
      ],
      objective: [
        "Barrel chest (increased anteroposterior diameter)",
        "Pursed-lip breathing and tripod positioning",
        "Accessory muscle use during breathing",
        "Decreased/diminished breath sounds with prolonged expiration",
        "Hyperresonance on percussion",
        "SpO2 baseline often 88-92% in advanced disease"
      ]
    },
    vitalsPattern: {
      temp: "Usually normal unless concurrent infection",
      hr: "Normal to mild tachycardia from chronic hypoxia or Salbutamol",
      rr: "Elevated with prolonged expiratory phase",
      spo2Target: "88-92% (controlled low-flow O2 to avoid CO2 retention)"
    },
    labPatterns: [
      { test: "ABGs - pH", normal: "7.35-7.45", expected: "Normal/low-normal (compensated) or < 7.35 during acute exacerbation" },
      { test: "ABGs - PaO2", normal: "80-100 mmHg", expected: "Decreased (chronic hypoxemia)" },
      { test: "ABGs - PaCO2", normal: "35-45 mmHg", expected: "Elevated (chronic CO2 retention / air trapping)" },
      { test: "ABGs - HCO3", normal: "22-27 mEq/L", expected: "Elevated (> 27 mEq/L) from renal compensation in chronic acidosis" },
      { test: "RBC / Hb", normal: "RBC M 4.7-6.1 / F 4.2-5.4 x10^12/L; Hb M 13-18 / F 12-16 g/dL", expected: "May be elevated (secondary polycythemia) due to chronic hypoxemia" }
    ],
    diagnostics: {
      specific: [
        "Spirometry / PFTs: demonstrates airflow obstruction and air trapping",
        "Chest X-ray (CXR): hyperinflated lungs, flattened diaphragm, increased retrosternal air space",
        "Chest CT scan: quantifies alveolar destruction and large air spaces (bullae)"
      ],
      supportive: [
        "ABGs and pulse oximetry (SpO2)",
        "CBC (polycythemia from chronic hypoxia; WBC during flare-ups)",
        "Baseline KFT / CRP during exacerbations"
      ]
    },
    management: {
      coreInScope: [
        "Salbutamol (Ventolin): bronchodilator for reversible bronchospasm; monitor HR, tremor, anxiety",
        "Controlled low-flow O2 therapy (target SpO2 88-92%)"
      ],
      conditionalOrSupportive: [
        "Ceftriaxone (Rocephin) / Metronidazole (Flagyl): only if bacterial exacerbation coexists",
        "Furosemide (Lasix): only if associated fluid overload or cor pulmonale/heart failure",
        "Acetaminophen (Paracetamol): for fever or discomfort as needed"
      ],
      outOfScopeExamNotes: [
        "Out of core ward list: anticholinergics (Ipratropium, Tiotropium), LABAs, corticosteroids.",
        "Severe cases may be evaluated for bullectomy or lung transplantation."
      ]
    },
    nandaPriorities: [
      {
        rank: 1,
        label: "Impaired gas exchange",
        priorityLevel: "ABC - B (Oxygenation & Ventilation)",
        rationaleAr: "تلف الحويصلات يقلل مساحة الانتشار ويسبب نقص الأكسجة واحتباس ثاني أكسيد الكربون."
      },
      {
        rank: 2,
        label: "Ineffective breathing pattern",
        priorityLevel: "ABC - B (Breathing Mechanics)",
        rationaleAr: "فقدان مرونة الرئة وتسطح الحجاب الحاجز يرفعان عمل التنفس ويطيلان الزفير."
      },
      {
        rank: 3,
        label: "Decreased activity tolerance",
        priorityLevel: "Maslow - Physiological",
        rationaleAr: "نقص الأكسجين وزيادة الجهد التنفسي يقللان القدرة على الحركة والمهام اليومية."
      },
      {
        rank: 4,
        label: "Inadequate nutritional intake",
        priorityLevel: "Maslow - Physiological",
        rationaleAr: "زيادة استهلاك السعرات بسبب التنفس المجهد وفقدان الشهية يؤديان لنقص الوزن وهزال العضلات."
      },
      {
        rank: 5,
        label: "Excessive fatigue burden",
        priorityLevel: "Maslow - Physiological",
        rationaleAr: "التنفس المستمر بالعضلات المساعدة يسبب إنهاكاً مزمناً."
      }
    ],
    nursingInterventions: [
      {
        action: "Teach pursed-lip breathing and tripod / High-Fowler's positioning",
        rationale: "يبقي القصبات الصغيرة مفتوحة أثناء الزفير ويقلل احتباس الهواء."
      },
      {
        action: "Titrate low-flow O2 to maintain SpO2 88-92% and monitor mentation/ABGs",
        rationale: "يعوض نقص الأكسجة دون تثبيط محفز التنفس أو رفع PaCO2."
      },
      {
        action: "Provide small, frequent, high-calorie high-protein meals and rest before eating",
        rationale: "يقلل الجهد التنفسي أثناء الأكل ويعوض الطاقة المستهلكة."
      },
      {
        action: "Space nursing activities with scheduled rest periods",
        rationale: "يحافظ على طاقة المريض ويقلل نوبات ضيق النفس."
      }
    ],
    redFlags: [
      "Sudden severe dyspnea or chest pain (possible pneumothorax from ruptured bulla)",
      "Drowsiness, confusion, or rising PaCO2 with pH < 7.35 (acute respiratory acidosis)",
      "High-flow O2 administration pushing SpO2 inappropriately high with worsening lethargy",
      "Signs of acute respiratory infection (fever, purulent sputum)"
    ],
    dischargeTeaching: [
      "Absolute smoking cessation and avoidance of irritants",
      "Daily pursed-lip breathing and energy conservation techniques",
      "Strict adherence to prescribed O2 flow rate (never increase without medical order)",
      "Stay current with influenza and pneumococcal vaccinations",
      "Small frequent nutrient-dense meals and adequate hydration"
    ],
    contradictionRuleIds: [
      "resp_copd_high_o2_risk",
      "resp_abg_acute_vs_chronic_copd",
      "resp_normal_abg_severe_respiratory_distress"
    ]
  },

  // --------------------------------------------------------------------------
  // 9. Pneumonia
  // --------------------------------------------------------------------------
  {
    id: "pneumonia",
    order: 9,
    system: "respiratory",
    nameAr: "الالتهاب الرئوي",
    nameEn: "Pneumonia",
    definitionAr:
      "عدوى تصيب إحدى الرئتين أو كلتيهما وتسببها بكتيريا أو فيروسات أو فطريات، مما يؤدي إلى التهاب الحويصلات الهوائية وامتلائها بالسوائل أو القيح وصعوبة تبادل الغازات.",
    definitionEn:
      "Infection of one or both lungs caused by bacteria, viruses, or fungi, inflaming the alveoli and filling them with fluid or pus, thereby impairing gas exchange.",
    pathophysiologyAr:
      "دخول الميكروبات إلى الحويصلات الهوائية يثير استجابة مناعية والتهاباً يؤدي إلى تجمع السوائل والقيح داخل الفراغات الهوائية (Consolidation)، فيعيق وصول الأكسجين للدم ويزيد عمل التنفس.",
    typesOrClassifications: [
      {
        labelAr: "حسب مكان الاكتساب",
        labelEn: "By Acquisition Setting",
        detailAr: "مجتمعي (CAP) ومكتسب من المستشفى (HAP، بعد 48 ساعة من الدخول)."
      },
      {
        labelAr: "حسب المسبب",
        labelEn: "By Etiology",
        detailAr: "نمطي (بكتيري)، لا نمطي (فيروسي أو مايكوبلازما)، استنشاقي (Aspiration)، كيميائي، غباري، إيزونوفيلي، انتهازي، مزدوج."
      },
      {
        labelAr: "حسب المنطقة المصابة",
        labelEn: "By Lung Distribution",
        detailAr: "فصي (Lobar)، متعدد الفصوص (Multilobar)، قصبي (Bronchopneumonia)، خلالي (Interstitial)."
      }
    ],
    riskFactors: [
      "Age extremes: infants (0-2 years) and adults >= 65 years",
      "Weakened immunity (pregnancy, HIV, steroids, chemotherapy)",
      "Chronic diseases (asthma, COPD, cystic fibrosis, heart failure, diabetes, sickle cell, liver/kidney disease)",
      "Hospitalization (especially mechanical ventilation) and crowded living settings",
      "Impaired swallowing/cough (stroke, head injury, dementia, Parkinson disease)",
      "Smoking, toxic fumes, and heavy alcohol or drug use"
    ],
    symptoms: {
      subjective: [
        "Cough (often productive of sputum)",
        "Fever, chills, and sweating",
        "Dyspnea (with activity or at rest)",
        "Pleuritic chest pain (worse with deep inspiration or coughing)",
        "Fatigue, loss of appetite, nausea/vomiting, headache"
      ],
      objective: [
        "Fever, tachypnea, tachycardia, and reduced SpO2",
        "Lung sounds: crackles, bronchial breath sounds, or decreased sounds",
        "Dullness on percussion over consolidated area",
        "Confusion or altered mental status (common early sign in older adults)",
        "Signs of dehydration (dry mucous membranes, reduced urine output)"
      ]
    },
    vitalsPattern: {
      temp: "Elevated (fever > 38 C); may be normal/low in older adults or severe sepsis",
      hr: "Tachycardia (fever/hypoxia)",
      rr: "Tachypnea",
      spo2Target: "> 92% (88-92% if COPD coexists)"
    },
    labPatterns: [
      { test: "WBC", normal: "4.5-11.0 x10^9/L", expected: "Elevated (leukocytosis in bacterial infection)" },
      { test: "CRP / ESR", normal: "Low baseline", expected: "Elevated (inflammation severity)" },
      { test: "ABGs - PaO2", normal: "80-100 mmHg", expected: "Decreased (hypoxemia)" },
      { test: "ABGs - PaCO2", normal: "35-45 mmHg", expected: "Decreased early (hyperventilation) or elevated with tiring/respiratory failure" },
      { test: "KFT / Urea / Creatinine", normal: "Urea 6-24 mg/dL; Cr 0.7-1.3 mg/dL", expected: "May rise with dehydration or sepsis" }
    ],
    diagnostics: {
      specific: [
        "Chest X-ray (CXR) and Chest CT: infiltrates/consolidation and complications",
        "Sputum culture and Blood culture: collect BEFORE first antibiotic dose whenever possible",
        "Pleural fluid analysis / bronchoscopy: for effusion/empyema or complex cases"
      ],
      supportive: [
        "ABGs and pulse oximetry (SpO2)",
        "CBC (WBC, baseline RBC/Hb)",
        "CRP / ESR and baseline KFT / LFT"
      ]
    },
    management: {
      coreInScope: [
        "Ceftriaxone (Rocephin) / Metronidazole (Flagyl): antibiotics for suspected or confirmed bacterial pneumonia (check allergies; collect cultures first)",
        "Acetaminophen (Paracetamol): for fever and pleuritic chest pain; monitor temperature and liver safety"
      ],
      conditionalOrSupportive: [
        "Salbutamol (Ventolin): only if bronchospasm/wheezing coexists",
        "Furosemide (Lasix): only if fluid overload/heart failure coexists",
        "O2 therapy (target SpO2 > 92%, or 88-92% with COPD)"
      ],
      outOfScopeExamNotes: [
        "Antibiotics treat bacterial pneumonia only (not viral or fungal).",
        "Avoid routine cough suppressants for productive cough so infected secretions are cleared.",
        "Out of core ward list: Ibuprofen/NSAIDs and cough medicines."
      ]
    },
    nandaPriorities: [
      {
        rank: 1,
        label: "Impaired gas exchange",
        priorityLevel: "ABC - B (Oxygenation)",
        rationaleAr: "امتلاء الحويصلات بالقيح والسوائل يعيق انتشار الأكسجين مباشرة للدم.",
        legacyExamNoteAr: "ملاحظة للامتحانات: قد تجد تشخيص Ineffective airway clearance في ملخصات سابقة؛ تم تطبيقه هنا ضمن خطة التدخلات لأنه غير مدرج في ملف NANDA 2024-2026 المرفوع."
      },
      {
        rank: 2,
        label: "Ineffective breathing pattern",
        priorityLevel: "ABC - B (Breathing)",
        rationaleAr: "الألم الجنبي والحمى يجعلان التنفس سطحياً وسريعاً مما يضعف التهوية."
      },
      {
        rank: 3,
        label: "Hyperthermia",
        priorityLevel: "Maslow - Physiological",
        rationaleAr: "الحمى ترفع استهلاك الأكسجين وفقدان السوائل وتحتاج متابعة وخفضاً آمناً."
      },
      {
        rank: 4,
        label: "Acute pain",
        priorityLevel: "Maslow - Physiological / Comfort",
        rationaleAr: "ألم الصدر الجنبي يعيق السعال والتنفس العميق."
      },
      {
        rank: 5,
        label: "Risk for inadequate fluid volume",
        priorityLevel: "Maslow - Physiological",
        rationaleAr: "الحمى والتنفس السريع وضعف الشهية ترفع خطر الجفاف."
      },
      {
        rank: 6,
        label: "Acute confusion",
        priorityLevel: "Maslow - Safety / Neuro",
        rationaleAr: "شائع عند كبار السن بسبب نقص الأكسجة أو العدوى الجهازية."
      }
    ],
    nursingInterventions: [
      {
        action: "High-Fowler's or Semi-Fowler's, deep breathing, coughing, and incentive spirometry",
        rationale: "يسهل توسع الرئة وتفريغ الإفرازات ومنع انخماص الرئة."
      },
      {
        action: "Collect sputum and blood cultures before the first antibiotic dose, then administer antibiotics on time",
        rationale: "يضمن دقة تحديد المسبب وسرعة السيطرة على العدوى."
      },
      {
        action: "Titrate O2 (target > 92%; or 88-92% if COPD) and monitor VS, Temp, SpO2, lung sounds, and mentation",
        rationale: "يكشف تطور الإنتان أو الفشل التنفسي مبكراً."
      },
      {
        action: "Maintain hydration (unless restricted), small nutritious meals, and scheduled rest",
        rationale: "يرقق البلغم ويعوض السوائل المفقودة بسبب الحمى."
      },
      {
        action: "Enforce infection control (hand hygiene) and aspiration precautions if at risk",
        rationale: "يمنع انتقال العدوى أو استنشاق الطعام والسوائل للرئة."
      }
    ],
    redFlags: [
      "Hypotension, tachycardia, altered mentation (suspect septicemia / sepsis)",
      "Severe worsening dyspnea or SpO2 dropping despite O2",
      "Unilateral decreased breath sounds with severe pleuritic pain (pleural effusion / empyema)",
      "Hemoptysis or persistent high fever despite antibiotics"
    ],
    dischargeTeaching: [
      "Complete the full prescribed antibiotic course even when feeling better",
      "Stop smoking and avoid lung irritants",
      "Receive influenza and pneumococcal vaccines",
      "Adequate fluids, rest, balanced nutrition, and breathing exercises",
      "Seek urgent ER care for worsening dyspnea, high fever, severe chest pain, confusion, or hemoptysis"
    ],
    contradictionRuleIds: [
      "resp_pneumonia_antibiotic_before_culture",
      "resp_viral_pneumonia_antibiotics_only",
      "resp_productive_cough_suppressant",
      "resp_normal_spo2_acute_hypoxemia"
    ]
  },

  // --------------------------------------------------------------------------
  // 10. Tuberculosis (TB)
  // --------------------------------------------------------------------------
  {
    id: "tuberculosis",
    order: 10,
    system: "respiratory",
    nameAr: "السل الرئوي",
    nameEn: "Tuberculosis (TB)",
    definitionAr:
      "عدوى بكتيرية معدية تسببها بكتيريا المتفطرة السلية (Mycobacterium tuberculosis) تصيب الرئتين غالباً وقد تصيب أعضاء أخرى. يمكن أن تكون كامنة غير معدية أو نشطة معدية وتسبب تلفاً في نسيج الرئة.",
    definitionEn:
      "A bacterial infectious disease caused by Mycobacterium tuberculosis that primarily affects the lungs (pulmonary TB) but can involve any organ. Exists as non-contagious latent TB or contagious active TB.",
    pathophysiologyAr:
      "تنتقل البكتيريا عبر الرذاذ المحمول في الهواء إلى الحويصلات الهوائية، حيث قد تبقى خاملة محصورة مناعياً (سل كامن) دون أعراض أو عدوى للآخرين، أو تنشط وتتكاثر مسببة التهاباً مزمناً وتنخراً وتكهفات في نسيج الرئة (سل نشط).",
    typesOrClassifications: [
      {
        labelAr: "السل الكامن",
        labelEn: "Latent TB",
        detailAr: "بدون أعراض، صورة صدر طبيعية، غير معدٍ للآخرين، يحتاج علاجاً وقائياً لمنع تحوله لنشط."
      },
      {
        labelAr: "السل النشط",
        labelEn: "Active TB",
        detailAr: "أعراض واضحة وتغييرات في صورة الصدر، وهو الوحيد القادر على نقل العدوى، يحتاج علاجاً مركباً صارماً."
      }
    ],
    riskFactors: [
      "Close contact with a person who has active pulmonary TB",
      "Weakened immunity (HIV, cancer therapy, steroids, organ transplant)",
      "Crowded or poorly ventilated settings (shelters, prisons, nursing homes)",
      "Malnutrition, low body weight, smoking, heavy alcohol or drug use",
      "Diabetes mellitus, chronic kidney disease, and age extremes"
    ],
    symptoms: {
      subjective: [
        "Persistent productive cough >= 2-3 weeks (may include hemoptysis)",
        "Fever, chills, and night sweats",
        "Fatigue and generalized weakness",
        "Anorexia and unintended weight loss",
        "Latent TB: completely asymptomatic"
      ],
      objective: [
        "Low-grade fever, weight loss / low BMI, cachexia in chronic active TB",
        "Breath sounds: crackles, bronchial, or decreased sounds",
        "Sputum appearance (mucopurulent or blood-streaked)",
        "Diagnostic confirmation via AFB smear/culture/PCR and CXR infiltrates or cavities"
      ]
    },
    vitalsPattern: {
      temp: "Often low-grade fever, especially afternoon/evening with night sweats",
      hr: "Normal to elevated if febrile, anemic, or hypoxic",
      rr: "Normal to mildly elevated with extensive parenchymal involvement",
      spo2Target: "> 92% (88-92% if COPD coexists)"
    },
    labPatterns: [
      { test: "Sputum AFB Smear / Culture / PCR", normal: "Negative", expected: "Positive in active pulmonary TB (culture is gold standard)" },
      { test: "TST (Mantoux) / IGRA", normal: "Negative", expected: "Positive in TB infection (does NOT distinguish latent from active)" },
      { test: "LFTs (AST / ALT / Bilirubin)", normal: "ALT 7-55 U/L; AST 8-48 U/L; Total Bilirubin 0.1-1.2 mg/dL", expected: "Baseline mandatory before hepatotoxic anti-TB drugs; monitor for drug-induced elevation" },
      { test: "CBC", normal: "Hb M 13-18 / F 12-16 g/dL; WBC 4.5-11.0 x10^9/L", expected: "Possible mild anemia of chronic disease; WBC may rise with secondary infection" }
    ],
    diagnostics: {
      specific: [
        "TB Skin Test (Mantoux / TST) and Blood Test (IGRA): detect infection only, not latent vs active",
        "Sputum AFB smear, culture, and PCR: confirm active pulmonary TB and drug resistance (culture = gold standard)",
        "Chest X-ray (CXR): normal in latent TB; infiltrates, nodules, or cavities in active TB"
      ],
      supportive: [
        "ABGs and pulse oximetry (SpO2) in extensive pulmonary disease",
        "Baseline LFTs, KFT, CBC, and CRP/ESR before starting anti-TB therapy"
      ]
    },
    management: {
      coreInScope: [
        "Latent TB preventive regimen: antibiotic once weekly for 12 weeks OR daily for 9 months",
        "Active TB regimen: combination anti-TB therapy taken strictly for 6-9 months (DOT when ordered)",
        "Acetaminophen (Paracetamol): conditional for fever or pain while closely monitoring LFTs"
      ],
      conditionalOrSupportive: [
        "O2 therapy if hypoxic",
        "High-protein, high-calorie nutrition support"
      ],
      outOfScopeExamNotes: [
        "First-line RIPE drugs (outside core ward list): Rifampicin (orange-red body fluids), Isoniazid (monitor peripheral neuropathy), Pyrazinamide, Ethambutol (monitor visual changes); monitor LFTs for hepatotoxicity.",
        "Corticosteroids may be prescribed depending on affected organs.",
        "Never skip or stop TB medications early to prevent multidrug-resistant TB."
      ]
    },
    nandaPriorities: [
      {
        rank: 1,
        label: "Risk for communicable disease transmission",
        priorityLevel: "ABC / Safety - Infection Control",
        rationaleAr: "السل النشط ينتقل عبر الهواء وقد يصيب المرضى والكوادر الطبية فوراً ما لم تُطبق احتياطات العزل التنفسي الهوائي.",
        legacyExamNoteAr: "ملاحظة للامتحانات: قد تجد Ineffective airway clearance في ملخصات قديمة؛ أُدرجت إجراءات التنظيف والتنفس ضمن التدخلات لتوافقها مع ملف NANDA 2024-2026 المرفوع."
      },
      {
        rank: 2,
        label: "Impaired gas exchange",
        priorityLevel: "ABC - B (Oxygenation)",
        rationaleAr: "تضرر الحويصلات أو التكهفات في السل النشط الواسع قد يقلل الأكسجة."
      },
      {
        rank: 3,
        label: "Inadequate nutritional intake",
        priorityLevel: "Maslow - Physiological",
        rationaleAr: "فقدان الشهية ونقص الوزن المزمن يضعفان المناعة ويعيقان التعافي."
      },
      {
        rank: 4,
        label: "Risk for multidrug-resistant organism transmission",
        priorityLevel: "Maslow - Safety",
        rationaleAr: "عدم الالتزام الكامل بمدة العلاج (6-9 أشهر) يولد سلالات مقاومة للأدوية."
      },
      {
        rank: 5,
        label: "Hyperthermia",
        priorityLevel: "Maslow - Physiological",
        rationaleAr: "الحمى والتعرق الليلي المستمران يسببان فقدان سوائل وإجهاداً عاماً."
      },
      {
        rank: 6,
        label: "Inadequate health knowledge",
        priorityLevel: "Maslow - Cognitive / Self-Management",
        rationaleAr: "ضرورة فهم العزل المنزلي، الأعراض الجانبية للأدوية، والالتزام بالخطة كاملة."
      }
    ],
    nursingInterventions: [
      {
        action: "Initiate airborne precautions immediately for suspected/active TB (negative-pressure room, N95 respirator for staff, surgical mask for patient during transport)",
        rationale: "يمنع انتشار الرذاذ الحامل للمتفطرة السلية عبر الهواء."
      },
      {
        action: "Collect early-morning sputum AFB samples properly (before meds when possible) and educate on cough etiquette",
        rationale: "يرفع دقة التشخيص ومتابعة زوال العدوى ويحد من انتشار الرذاذ."
      },
      {
        action: "Verify strict anti-TB adherence (DOT if ordered) and monitor LFTs, vision, numbness/tingling, and orange-red fluid discoloration",
        rationale: "يكشف سمية الكبد والأعراض الجانبية مبكراً ويمنع المقاومة الدوائية."
      },
      {
        action: "Provide small, frequent, high-protein, high-calorie meals and adequate hydration",
        rationale: "يعوض فقدان الوزن ويعزز المناعة ويرقق الإفرازات."
      },
      {
        action: "Position High-Fowler's/Semi-Fowler's and administer O2 if hypoxic",
        rationale: "يسهل التنفس ويعوض نقص الأكسجين في الإصابات الرئوية الواسعة."
      }
    ],
    redFlags: [
      "Frank hemoptysis (coughing blood)",
      "Jaundice, dark urine, severe nausea/vomiting (possible drug-induced hepatotoxicity)",
      "Visual acuity or color changes (possible Ethambutol toxicity) or peripheral numbness (Isoniazid)",
      "Worsening dyspnea, severe chest pain, or breach in airborne isolation"
    ],
    dischargeTeaching: [
      "Strict adherence to full 6-9 month regimen; never stop early",
      "Maintain ventilation, cough etiquette, and reduced close contact until cleared as non-infectious",
      "Avoid alcohol and immediately report jaundice, dark urine, numbness, or vision changes",
      "Ensure close-contact screening and high-protein/calorie balanced diet",
      "Go immediately to ER for hemoptysis, worsening dyspnea, chest pain, severe vomiting, or jaundice"
    ],
    contradictionRuleIds: [
      "resp_latent_tb_isolation_mismatch",
      "resp_tb_incomplete_regimen",
      "resp_tb_normal_cxr_active_cavitary"
    ]
  },

  // --------------------------------------------------------------------------
  // 11. Bronchial Asthma
  // --------------------------------------------------------------------------
  {
    id: "asthma",
    order: 11,
    system: "respiratory",
    nameAr: "الربو الشعبي",
    nameEn: "Bronchial Asthma",
    definitionAr:
      "حالة التهابية مزمنة في الشعب الهوائية تسبب تهيجها وتورمها وزيادة إفراز المخاط وتضيقاً قابلاً للارتداد (Reversible) في مجرى الهواء مما يؤدي لصعوبة التنفس.",
    definitionEn:
      "A chronic inflammatory airway disease causing bronchial hyperresponsiveness, mucosal edema, excess viscous mucus, and reversible airway narrowing.",
    pathophysiologyAr:
      "عند التعرض لمحفز، تنقبض العضلات الملساء للشعب (تشنج قصبي) وتتورم بطانتها ويزداد المخاط اللزج مما يضيق مجرى الهواء وخصوصاً أثناء الزفير. في النوبات الشديدة غير المستجيبة للموسعات تتطور الحالة إلى حالة ربوية طارئة (Status Asthmaticus).",
    typesOrClassifications: [
      { labelAr: "ربو تحسسي", labelEn: "Allergic Asthma", detailAr: "يُثار بمسببات الحساسية مثل الغبار وحبوب اللقاح ووبر الحيوانات." },
      { labelAr: "ربو غير تحسسي", labelEn: "Non-allergic Asthma", detailAr: "يهيج مع الطقس البارد أو الحار، التوتر، أو نزلات البرد." },
      { labelAr: "ربو محفز بالمجهود", labelEn: "Exercise-induced Asthma", detailAr: "يحدث مع تنفس هواء جاف أثناء التمرين وتبدأ الأعراض خلال دقائق وقد تدوم 10-15 دقيقة بعد التوقف." },
      { labelAr: "ربو ليلي", labelEn: "Nocturnal Asthma", detailAr: "تزداد فيه الأعراض سوءاً أثناء الليل." },
      { labelAr: "ربو مهني", labelEn: "Occupational Asthma", detailAr: "يصيب العاملين قرب الأبخرة الكيميائية والغبار والمهيجات المهنية." },
      { labelAr: "ربو محفز بالأسبرين", labelEn: "Aspirin-induced Asthma", detailAr: "يُثار بالأسبرين وغالباً يصاحبه سيلان أنف وعطاس وضغط بالجيوب وسعال." }
    ],
    riskFactors: [
      "Family history and genetic predisposition",
      "Allergies and atopic conditions",
      "Triggers: pollen, dust mites, mold spores, pet dander, cockroach waste, smoke, cold air, respiratory infections, GERD, stress, sulfites/preservatives",
      "Medications: beta-blockers, aspirin, and NSAIDs",
      "Obesity and occupational chemical/dust exposure"
    ],
    symptoms: {
      subjective: [
        "Coughing (especially at night or early morning)",
        "Dyspnea and chest tightness/pressure (band-like squeezing rather than sharp pain)",
        "Trouble sleeping due to breathing symptoms",
        "History of triggers and bronchodilator relief"
      ],
      objective: [
        "High-pitched expiratory wheezing (may be audible without stethoscope during flares)",
        "Tachypnea and accessory muscle use",
        "Reduced Peak Expiratory Flow (PEF < 400 L/min or drop from personal best)",
        "WARNING - Silent Chest: absent/inaudible breath sounds and wheezing due to severe airflow blockage (emergency, NOT improvement)"
      ]
    },
    vitalsPattern: {
      temp: "Normal unless associated respiratory infection",
      hr: "Tachycardia (anxiety, hypoxia, or Salbutamol)",
      rr: "Elevated during attacks; dropping abruptly with fatigue signals impending arrest",
      spo2Target: "> 92%"
    },
    labPatterns: [
      { test: "PEF (Peak Expiratory Flow)", normal: "> 400 L/min (baseline dependent)", expected: "Reduced during flare-ups" },
      { test: "ABGs - PaCO2", normal: "35-45 mmHg", expected: "Decreased early (hyperventilation); NORMALIZING OR RISING PaCO2 in severe attack is an ominous fatigue/failure warning" },
      { test: "ABGs - PaO2", normal: "80-100 mmHg", expected: "Decreased in moderate-to-severe exacerbations" },
      { test: "CBC / Sputum Eosinophils", normal: "WBC 4.5-11.0 x10^9/L", expected: "Elevated eosinophils in allergic asthma; high WBC if concurrent infection" }
    ],
    diagnostics: {
      specific: [
        "Spirometry / PFTs: measures airflow narrowing and bronchodilator reversibility",
        "Peak Flow Meter: bedside monitoring of PEF (repeat 3 times at same time daily; record best)",
        "Allergy testing and sputum eosinophils",
        "Chest X-ray (CXR) / CT: rules out other causes"
      ],
      supportive: [
        "ABGs and pulse oximetry (SpO2)",
        "CBC (eosinophils / WBC) and baseline CRP / KFT"
      ]
    },
    management: {
      coreInScope: [
        "Salbutamol (Ventolin): short-acting beta-2 agonist (SABA) for acute bronchospasm and wheezing; reassess breathing/SpO2/wheezing after administration and monitor HR, tremor, anxiety"
      ],
      conditionalOrSupportive: [
        "O2 therapy (target SpO2 > 92%)",
        "Acetaminophen (Paracetamol): for fever/pain as needed (AVOID aspirin and NSAIDs in aspirin-sensitive asthma)",
        "Ceftriaxone / Metronidazole: only if concurrent bacterial infection exists"
      ],
      outOfScopeExamNotes: [
        "Status asthmaticus is a life-threatening medical emergency.",
        "Out of core ward list: inhaled/oral/IV corticosteroids, LABAs, and Theophylline (monitor serum level if asked on exams)."
      ]
    },
    nandaPriorities: [
      {
        rank: 1,
        label: "Impaired gas exchange",
        priorityLevel: "ABC - B (Oxygenation)",
        rationaleAr: "التشنج القصبي والوذمة المخاطية قد يعيقان التهوية ويسببان نقص أكسجة خطيراً في النوبات الشديدة.",
        legacyExamNoteAr: "ملاحظة للامتحانات: قد تجد Ineffective airway clearance في ملخصات قديمة؛ أُدرجت إجراءات فتح وتنظيف المجرى ضمن التدخلات لتوافقها مع ملف NANDA 2024-2026 المرفوع."
      },
      {
        rank: 2,
        label: "Ineffective breathing pattern",
        priorityLevel: "ABC - B (Breathing)",
        rationaleAr: "ضيق التنفس والصفير واستخدام العضلات المساعدة واضحة أثناء النوبة الحادة."
      },
      {
        rank: 3,
        label: "Impaired spontaneous ventilation",
        priorityLevel: "ABC - B (Emergency / Status Asthmaticus)",
        rationaleAr: "أولوية قصوى عند ظهور الصدر الصامت أو فشل الاستجابة للموسعات أو احتباس CO2."
      },
      {
        rank: 4,
        label: "Excessive anxiety",
        priorityLevel: "Maslow - Psychosocial (affects breathing)",
        rationaleAr: "الشعور بالاختناق يثير قلقاً شديداً يزيد من تسارع التنفس واستهلاك الأكسجين."
      },
      {
        rank: 5,
        label: "Ineffective sleep pattern",
        priorityLevel: "Maslow - Physiological",
        rationaleAr: "نوبات السعال وضيق النفس الليلي تقطع النوم بشكل متكرر."
      },
      {
        rank: 6,
        label: "Decreased activity tolerance",
        priorityLevel: "Maslow - Physiological",
        rationaleAr: "المجهود البدني يثير التشنج القصبي ويقلل القدرة على التمرين."
      }
    ],
    nursingInterventions: [
      {
        action: "Position High-Fowler's and provide calm, reassuring coaching",
        rationale: "يسهل توسع الصدر ويخفض القلق المصاحب للنوبة."
      },
      {
        action: "Administer O2 (target SpO2 > 92%) and Salbutamol; REASSESS wheezing, air entry, RR, and SpO2 after dose",
        rationale: "يؤكد التحسن أو يكشف مبكراً فشل الاستجابة واحتمال الحالة الربوية (Status Asthmaticus)."
      },
      {
        action: "Monitor VS, SpO2, breath sounds, and watch closely for Silent Chest",
        rationale: "اختفاء الصفير مع سوء التنفس يعني انسداداً شبه تام وليس تحسناً."
      },
      {
        action: "Maintain hydration and watch for fatigue or rising PaCO2",
        rationale: "يرقق الإفرازات ويكشف الإرهاق التنفسي قبل التوقف."
      }
    ],
    redFlags: [
      "Silent Chest (absent breath sounds and wheezing during severe distress)",
      "Poor or absent response to Salbutamol (Status Asthmaticus)",
      "Cyanotic lips/nail beds or inability to speak in full sentences",
      "Normalizing or rising PaCO2 in a tiring patient during severe asthma attack"
    ],
    dischargeTeaching: [
      "Avoid known triggers (dust, smoke, pollen, cold air, aspirin/NSAIDs if sensitive)",
      "Master correct inhaler technique and adhere to prescribed regimen",
      "Follow a written asthma action plan and track Peak Flow readings at the same time daily",
      "Go immediately to ER for unrelieved dyspnea, poor inhaler response, or bluish lips"
    ],
    contradictionRuleIds: [
      "resp_silent_chest_mismatch",
      "resp_asthma_aspirin_nsaid_conflict",
      "resp_normal_abg_severe_respiratory_distress"
    ]
  },

  // --------------------------------------------------------------------------
  // 12. COPD (Chronic Obstructive Pulmonary Disease)
  // --------------------------------------------------------------------------
  {
    id: "copd",
    order: 12,
    system: "respiratory",
    nameAr: "مرض الانسداد الرئوي المزمن",
    nameEn: "Chronic Obstructive Pulmonary Disease (COPD)",
    definitionAr:
      "مجموعة من الأمراض الرئوية تسبب انسداداً مزمناً في تدفق الهواء ومشاكل تنفسية مستمرة، وتشمل النفاخ الرئوي (Emphysema) والتهاب الشعب الهوائية المزمن (Chronic Bronchitis).",
    definitionEn:
      "A group of progressive lung conditions causing chronic airflow blockage and breathing difficulty, encompassing emphysema and chronic bronchitis.",
    pathophysiologyAr:
      "يجمع بين تلف الحويصلات الهوائية وفقدان مرونتها (احتباس الهواء) مع التهاب وتورم مزمنين في الشعب وفرط إفراز المخاط، مما يؤدي إلى انسداد دائم وتقدمي في مجرى الهواء، نقص أكسجة مزمن، واحتباس ثاني أكسيد الكربون.",
    riskFactors: [
      "Smoking (primary risk factor; up to 75% of patients)",
      "Secondhand smoke and air pollution",
      "Chemical fumes and workplace dust",
      "Age >= 40 years",
      "Genetics (Alpha-1 antitrypsin deficiency / family history)",
      "History of asthma"
    ],
    symptoms: {
      subjective: [
        "Chronic productive cough with excess mucus",
        "Progressive dyspnea (especially with activity)",
        "Chest tightness",
        "Frequent respiratory infections (colds/flu)",
        "Severe disease: fatigue, lower-muscle weakness, weight loss"
      ],
      objective: [
        "Wheezing/whistling or decreased breath sounds",
        "Barrel chest and accessory muscle use",
        "Ankle/leg edema in severe cases (cor pulmonale)",
        "SpO2 baseline 88-92%"
      ]
    },
    vitalsPattern: {
      temp: "Normal unless acute exacerbation/infection",
      hr: "Normal to mild tachycardia",
      rr: "Elevated with prolonged expiration",
      spo2Target: "88-92% (low-flow controlled O2 strictly)"
    },
    labPatterns: [
      { test: "ABGs - pH", normal: "7.35-7.45", expected: "Low-normal/normal in chronic compensation; < 7.35 in acute exacerbation" },
      { test: "ABGs - PaO2", normal: "80-100 mmHg", expected: "Decreased (hypoxemia)" },
      { test: "ABGs - PaCO2", normal: "35-45 mmHg", expected: "Elevated (chronic hypercapnia / respiratory acidosis)" },
      { test: "ABGs - HCO3", normal: "22-27 mEq/L", expected: "Elevated (chronic renal compensation)" },
      { test: "RBC / Hb", normal: "RBC M 4.7-6.1 / F 4.2-5.4 x10^12/L; Hb M 13-18 / F 12-16 g/dL", expected: "May show secondary polycythemia; elevated WBC during infection" }
    ],
    diagnostics: {
      specific: [
        "Spirometry / PFTs: measures airflow blockage and disease severity",
        "Chest X-ray (CXR): hyperinflation, flattened diaphragm, bullae, rules out other causes",
        "Chest CT scan: assesses emphysema damage and bullae"
      ],
      supportive: [
        "ABGs and pulse oximetry (SpO2)",
        "CBC (polycythemia / infection)",
        "Sputum culture and baseline CRP / KFT during exacerbations"
      ]
    },
    management: {
      coreInScope: [
        "Salbutamol (Ventolin): beta-2 agonist bronchodilator for bronchospasm and wheezing; monitor HR, tremor, anxiety",
        "Low-flow controlled O2 therapy (target SpO2 88-92%) to prevent CO2 retention and respiratory drive suppression"
      ],
      conditionalOrSupportive: [
        "Ceftriaxone (Rocephin) / Metronidazole (Flagyl): only if bacterial exacerbation coexists",
        "Furosemide (Lasix): if ankle/leg edema or heart failure coexists",
        "Acetaminophen (Paracetamol): for fever or pain as needed"
      ],
      outOfScopeExamNotes: [
        "Out of core ward list: corticosteroids (Hydrocortisone, Prednisolone), anticholinergics, LABAs.",
        "Long-term pillars: flu/pneumococcal vaccines, pulmonary rehabilitation, and surgery (bullectomy/transplant in severe cases)."
      ]
    },
    nandaPriorities: [
      {
        rank: 1,
        label: "Impaired gas exchange",
        priorityLevel: "ABC - B (Oxygenation & Ventilation)",
        rationaleAr: "الانسداد المزمن وتلف الحويصلات يسببان نقص أكسجة واحتباس CO2 بشكل مستمر أو متفاقم.",
        legacyExamNoteAr: "ملاحظة للامتحانات: قد تجد Ineffective airway clearance كأولوية أولى في ملخصات قديمة؛ تم تضمين إجراءات تنظيف المجرى ضمن التدخلات لتوافقها مع ملف NANDA 2024-2026 المرفوع."
      },
      {
        rank: 2,
        label: "Ineffective breathing pattern",
        priorityLevel: "ABC - B (Breathing Mechanics)",
        rationaleAr: "الزفير الطويل واستخدام العضلات المساعدة والصدر البرميلي يعكسون صعوبة ميكانيكية التنفس."
      },
      {
        rank: 3,
        label: "Decreased activity tolerance",
        priorityLevel: "Maslow - Physiological",
        rationaleAr: "ضيق النفس مع المجهود وضعف عضلات الساقين يحدان من الحركة والاستقلالية."
      },
      {
        rank: 4,
        label: "Inadequate nutritional intake",
        priorityLevel: "Maslow - Physiological",
        rationaleAr: "فرط عمل التنفس وفقدان الشهية يؤديان إلى نقص الوزن وفقدان الكتلة العضلية."
      },
      {
        rank: 5,
        label: "Risk for infection",
        priorityLevel: "Maslow - Safety",
        rationaleAr: "تراكم المخاط وتلف الأهداب يزيدان خطر الالتهابات التنفسية المتكررة."
      }
    ],
    nursingInterventions: [
      {
        action: "High-Fowler's / Tripod position and pursed-lip breathing",
        rationale: "يطيل الزفير ويقلل احتباس الهواء ويسهل التنفس."
      },
      {
        action: "Controlled low-flow O2 (target SpO2 88-92%) with serial VS, SpO2, ABGs, and breath sounds",
        rationale: "يعوض الأكسجة دون تثبيط التنفس أو رفع PaCO2."
      },
      {
        action: "Administer Salbutamol and encourage effective coughing / airway clearance techniques",
        rationale: "يوسع الشعب ويساعد على طرد البلغم."
      },
      {
        action: "Adequate hydration, small frequent meals, scheduled rest periods, and daily weight / edema check",
        rationale: "يرقق الإفرازات ويحافظ على الطاقة ويكشف مبكراً احتباس السوائل أو فشل القلب الأيمن."
      }
    ],
    redFlags: [
      "Worsening dyspnea, fever, or sudden change in sputum color/volume (acute exacerbation)",
      "Excessive O2 flow causing rising PaCO2, lethargy, or acute confusion",
      "Rapid weight gain or worsening ankle/leg edema (suspect cor pulmonale)",
      "Severe drop in SpO2 below 88% despite controlled O2"
    ],
    dischargeTeaching: [
      "Smoking cessation and avoidance of all respiratory irritants (most important step to slow progression)",
      "Correct inhaler technique and medication adherence",
      "Regular influenza and pneumococcal vaccinations",
      "Pulmonary rehabilitation and small balanced meals",
      "Go immediately to ER for worsening dyspnea, fever, or changed sputum"
    ],
    contradictionRuleIds: [
      "resp_copd_high_o2_risk",
      "resp_abg_acute_vs_chronic_copd",
      "resp_productive_cough_suppressant",
      "resp_normal_abg_severe_respiratory_distress"
    ]
  }
);

/* ============================================================================
   Respiratory Physiological Contradiction & Safety Rules (12 Rules)
============================================================================ */
MISHKAH_CONTRADICTION_RULES.push(
  {
    id: "resp_silent_chest_mismatch",
    system: "respiratory",
    severity: "critical",
    condition: "Severe asthma distress/hypoxia (SpO2 < 90% or accessory muscle use) paired with absent/normal/cleared breath sounds.",
    alertAr: "تحذير حرج: اختفاء الأزيز أو خفوت أصوات التنفس مع استمرار الضيق الشديد لا يعني تحسناً، بل ينذر بـ الصدر الصامت (Silent Chest) وانسداد شبه تام في مجرى الهواء — حالة طارئة مهددة للحياة."
  },
  {
    id: "resp_copd_high_o2_risk",
    system: "respiratory",
    severity: "critical",
    condition: "COPD or Emphysema patient receiving high-flow O2 or SpO2 target > 94% alongside rising PaCO2 or drowsiness.",
    alertAr: "تناقض علاجي خطر: رفع الأكسجين بتدفق عالٍ لمريض COPD أو النفاخ الرئوي قد يسبب احتباس CO2 وحماضاً تنفسياً وتثبيط محفز التنفس. الهدف الصحيح SpO2 بين 88% و 92% فقط."
  },
  {
    id: "resp_latent_tb_isolation_mismatch",
    system: "respiratory",
    severity: "high",
    condition: "Latent TB selected together with active symptoms (hemoptysis, night sweats, persistent cough) or flagged as contagious.",
    alertAr: "تناقض سريري: السل الكامن (Latent TB) لا يسبب أعراضاً ولا تغييرات في صورة الصدر وغير معدٍ نهائياً. وجود الأعراض أو العدوى يعني اشتباهاً بالسل النشط (Active TB)."
  },
  {
    id: "resp_tb_normal_cxr_active_cavitary",
    system: "respiratory",
    severity: "high",
    condition: "Latent TB paired with cavitary/infiltrative CXR or positive AFB smear/culture, OR active TB marked non-contagious without treatment.",
    alertAr: "تناقض تشخيصي: التكهفات أو ارتشاحات الرئة أو إيجابية AFB تعني سلاً نشطاً يحتاج عزلاً هوائياً فورياً، بينما تكون صورة الصدر طبيعية في السل الكامن."
  },
  {
    id: "resp_tb_incomplete_regimen",
    system: "respiratory",
    severity: "high",
    condition: "Active TB treated with short antibiotic duration (e.g., 7-14 days instead of 6-9 months).",
    alertAr: "خطر مقاومة دوائية: السل النشط يحتاج خطة دوائية مركبة وصارمة لمدة 6 إلى 9 أشهر كاملة. إيقاف العلاج مبكراً يولد بكتيريا مقاومة للأدوية."
  },
  {
    id: "resp_pneumonia_antibiotic_before_culture",
    system: "respiratory",
    severity: "medium",
    condition: "Bacterial pneumonia with IV antibiotic started before sputum/blood cultures are documented.",
    alertAr: "تنبيه تسلسل سريري: يُفضّل جمع عينات مزرعة الدم والبلغم قبل الجرعة الأولى من المضاد الحيوي لضمان دقة تحديد المسبب وعدم ظهور نتائج سلبية كاذبة."
  },
  {
    id: "resp_viral_pneumonia_antibiotics_only",
    system: "respiratory",
    severity: "medium",
    condition: "Viral or fungal pneumonia selected with antibiotics listed as primary definitive treatment.",
    alertAr: "تناقض دوائي: المضادات الحيوية تعالج الالتهاب الرئوي البكتيري فقط ولا تقضي على الفيروسات أو الفطريات."
  },
  {
    id: "resp_productive_cough_suppressant",
    system: "respiratory",
    severity: "medium",
    condition: "Productive cough with copious sputum (pneumonia, chronic bronchitis, COPD) paired with routine cough suppressant.",
    alertAr: "تنبيه تمريضي: يجب تجنب تثبيط السعال المنتج للبلغم لأن السعال هو الوسيلة الأساسية لتفريغ الإفرازات المصابة ومنع انخماص الرئة."
  },
  {
    id: "resp_asthma_aspirin_nsaid_conflict",
    system: "respiratory",
    severity: "critical",
    condition: "Asthma (especially aspirin-sensitive asthma) paired with Aspirin or NSAID administration.",
    alertAr: "تحذير دوائي حرج: الأسبرين ومضادات الالتهاب غير الستيرويدية قد تثير تشنجاً قصبياً حاداً ونوبة ربو خطيرة لدى المرضى الحساسين لها."
  },
  {
    id: "resp_abg_acute_vs_chronic_copd",
    system: "respiratory",
    severity: "medium",
    condition: "High PaCO2 (> 45 mmHg) + high HCO3 (> 27 mEq/L) labeled as acute uncompensated acidosis, OR normal HCO3 with pH < 7.35 labeled chronic compensated.",
    alertAr: "عدم تطابق غازات الدم: ارتفاع PaCO2 مع ارتفاع HCO3 و pH قريب من الطبيعي يدل على حماض تنفسي مزمن معوّض، بينما هبوط pH تحت 7.35 مع HCO3 طبيعي يدل على حالة حادة غير معوّضة."
  },
  {
    id: "resp_normal_spo2_acute_hypoxemia",
    system: "respiratory",
    severity: "high",
    condition: "SpO2 >= 96% paired with ABG PaO2 < 60 mmHg, OR SpO2 < 85% with calm patient and PaO2 > 90 mmHg.",
    alertAr: "تناقض قياسات: يوجد فرق غير منطقي بين تشبع الأكسجين (SpO2) وغازات الدم الشرياني (PaO2) — تحقق من موضع المجس، تروية الأطراف، طلاء الأظافر، أو توقيت العينة."
  },
  {
    id: "resp_normal_abg_severe_respiratory_distress",
    system: "respiratory",
    severity: "high",
    condition: "RR > 30 with accessory muscle use and inability to speak full sentences paired with completely normal ABGs.",
    alertAr: "تحذير تقييم: العلامات السريرية تدل على ضيق تنفسي شديد قد يسبق الإرهاق التنفسي؛ أعد التحقق من صحة غازات الدم أو أعد الفحص فوراً ولا تعتمد على رقم واحد قديم."
  }
);

/* ============================================================================
   Respiratory Bedside Assessment Tools Reference
   (from Respiratory System evaluation slides)
============================================================================ */
const MISHKAH_RESP_TOOLS = {
  peakFlowMeter: {
    nameAr: "مقياس ذروة التدفق الزفيري",
    nameEn: "Peak Flow Meter (PEF)",
    normalValue: "> 400 L/min (effort dependent)",
    instructions: [
      "Take a deep inspiration",
      "Seal lips around mouthpiece",
      "Perform a forced, strong expiration",
      "Repeat 3 times at the same time each day and record the BEST reading"
    ],
    reducedIn: ["Asthma", "COPD", "Upper airway obstruction", "Advanced restrictive lung disease", "Chest wall abnormalities (scoliosis)"]
  },
  incentiveSpirometer: {
    nameAr: "مقياس التنفس التحفيزي",
    nameEn: "Incentive Spirometer",
    indication: "Postoperative: every 2 hours for 5-10 minutes",
    advantages: [
      "Strengthens inspiratory respiratory muscles",
      "Helps mobilize secretions",
      "Restores slow, deep normal breathing pattern (vs rapid, shallow post-op breathing)"
    ],
    instructions: [
      "Take a slow, deep inspiration aiming to raise the three balls",
      "Hold breath briefly (inspiratory pause)"
    ]
  },
  spirometryPrep: {
    nameAr: "تحضيرات فحص وظائف الرئة",
    nameEn: "Spirometry Preparation Guidelines",
    avoidBeforeTest: [
      "Smoking for 24 hours",
      "Alcohol for 4 hours",
      "Vigorous exercise for 30 minutes",
      "Food for 2 hours",
      "Tight clothing"
    ],
    holdForReversibilityTest: [
      "No short-acting bronchodilators for 4 hours",
      "No long-acting bronchodilators for 12 hours",
      "No sustained-release oral bronchodilators for 24 hours"
    ],
    routineCopdMonitoring: "Take all regular medications as usual."
  }
};
MISHKAH_CASES.forEach(function (c, idx) {
  var seq = idx + 1;
  c.number = seq;
  c.order = seq;

  if (!c.keyConcept && c.definitionAr) c.keyConcept = c.definitionAr;
  if (!c.definitionAr && c.keyConcept) c.definitionAr = c.keyConcept;

  if (!c.expectedVitals && c.vitalsPattern) {
    c.expectedVitals = {
      bp: c.vitalsPattern.bp || '',
      hr: c.vitalsPattern.hr || '',
      rr: c.vitalsPattern.rr || '',
      temp_oral: c.vitalsPattern.temp || '',
      spo2: c.vitalsPattern.spo2Target || ''
    };
  }
  if (!c.vitalsPattern && c.expectedVitals) {
    c.vitalsPattern = {
      bp: c.expectedVitals.bp || '',
      hr: c.expectedVitals.hr || '',
      rr: c.expectedVitals.rr || '',
      temp: c.expectedVitals.temp_oral || '',
      spo2Target: c.expectedVitals.spo2 || ''
    };
  }

  if (!c.keyLabs && Array.isArray(c.labPatterns)) {
    c.keyLabs = c.labPatterns.map(function (lp) {
      return {
        key: lp.test,
        pattern: lp.expected + (lp.normal ? ' (الطبيعي: ' + lp.normal + ')' : '')
      };
    });
  }
  if (!c.labPatterns && Array.isArray(c.keyLabs)) {
    c.labPatterns = c.keyLabs.map(function (kl) {
      return { test: kl.key, normal: '', expected: kl.pattern };
    });
  }

  if (!c.otherTests && c.diagnostics) {
    c.otherTests = []
      .concat(c.diagnostics.specific || [])
      .concat(c.diagnostics.supportive || []);
  }

  if (c.symptoms && !Array.isArray(c.symptoms)) {
    if (!c.physicalAssessment) {
      c.physicalAssessment = (c.symptoms.objective || []).slice();
    }
    c.symptomsList = []
      .concat(c.symptoms.subjective || [])
      .concat(c.symptoms.objective || []);
  } else {
    c.symptomsList = Array.isArray(c.symptoms) ? c.symptoms.slice() : [];
  }

  if (!c.medications && c.management) {
    var meds = [];
    if (Array.isArray(c.management.coreInScope) && c.management.coreInScope.length) {
      meds.push({
        class: 'Core In-Scope Management',
        drugs: c.management.coreInScope.slice(),
        role: 'علاج أساسي',
        moa: '',
        nursing: (c.management.outOfScopeExamNotes || []).join(' | '),
        sideEffects: '',
        contraindications: ''
      });
    }
    if (Array.isArray(c.management.conditionalOrSupportive) && c.management.conditionalOrSupportive.length) {
      meds.push({
        class: 'Conditional / Supportive',
        drugs: c.management.conditionalOrSupportive.slice(),
        role: 'داعم / عند اللزوم',
        moa: '',
        nursing: '',
        sideEffects: '',
        contraindications: ''
      });
    }
    c.medications = meds;
  }

  if (!c.nandaDiagnoses && Array.isArray(c.nandaPriorities)) {
    var mappedInterventions = Array.isArray(c.nursingInterventions)
      ? c.nursingInterventions.map(function (iv) {
          return iv.action + (iv.rationale ? ' — ' + iv.rationale : '');
        })
      : [];
    c.nandaDiagnoses = c.nandaPriorities.map(function (np) {
      return {
        priority: np.rank,
        pillar: np.priorityLevel || '',
        label: np.label,
        domain: '',
        r_t: np.rationaleAr || '',
        goals: '',
        interventions: np.rank === 1 ? mappedInterventions : [],
        legacyExamNoteAr: np.legacyExamNoteAr || ''
      };
    });
  }
  if (!c.nandaPriorities && Array.isArray(c.nandaDiagnoses)) {
    c.nandaPriorities = c.nandaDiagnoses.map(function (nd) {
      return {
        rank: nd.priority,
        label: nd.label,
        priorityLevel: nd.pillar || '',
        rationaleAr: nd.r_t || ''
      };
    });
  }

  if (!c.nursingInterventions && Array.isArray(c.nandaDiagnoses)) {
    var allIv = [];
    c.nandaDiagnoses.forEach(function (nd) {
      (nd.interventions || []).forEach(function (txt) {
        allIv.push({ action: txt, rationale: '' });
      });
    });
    c.nursingInterventions = allIv;
  }

  if (!Array.isArray(c.contradictionRuleIds)) c.contradictionRuleIds = [];
  if (!Array.isArray(c.caseContradictions)) c.caseContradictions = [];
});

// =====================================================================
// 2) توحيد حقول مصفوفة قواعد التناقض (25 قاعدة) دون المساس بالخطورة
// =====================================================================
MISHKAH_CONTRADICTION_RULES.forEach(function (r) {
  if (!r.msgAr && r.alertAr) r.msgAr = r.alertAr;
  if (!r.alertAr && r.msgAr) r.alertAr = r.msgAr;
  if (!r.check && r.condition) r.check = r.condition;
  if (!r.condition && r.check) r.condition = r.check;
});

// =====================================================================
// 3) محوّل الوحدات المخبرية بالاعتماد على MISHKAH_LAB_REFS
// =====================================================================
function findMishkahLabRef(labKey) {
  var groups = Object.keys(MISHKAH_LAB_REFS);
  for (var i = 0; i < groups.length; i++) {
    var group = MISHKAH_LAB_REFS[groups[i]];
    if (group && Object.prototype.hasOwnProperty.call(group, labKey)) {
      return group[labKey];
    }
  }
  return null;
}

function normalizeMishkahUnit(u) {
  return String(u || '')
    .trim()
    .replace(/µ/g, 'u')
    .replace(/μ/g, 'u')
    .toLowerCase();
}

function convertMishkahLabUnit(labKey, value, fromUnit, toUnit) {
  var num = Number(value);
  if (!isFinite(num)) return null;
  var ref = typeof labKey === 'object' ? labKey : findMishkahLabRef(labKey);
  if (!ref) return null;

  var baseNorm = normalizeMishkahUnit(ref.unit);
  var fromNorm = normalizeMishkahUnit(fromUnit || ref.unit);
  var toNorm = normalizeMishkahUnit(toUnit || ref.unit);
  if (fromNorm === toNorm) return num;

  var factorMap = {};
  if (ref.altUnits) {
    Object.keys(ref.altUnits).forEach(function (k) {
      factorMap[normalizeMishkahUnit(k)] = ref.altUnits[k];
    });
  }

  var inBase;
  if (fromNorm === baseNorm) {
    inBase = num;
  } else if (factorMap[fromNorm]) {
    inBase = num / factorMap[fromNorm];
  } else {
    return null;
  }

  if (toNorm === baseNorm) return inBase;
  if (factorMap[toNorm]) return inBase * factorMap[toNorm];
  return null;
}

// =====================================================================
// 4) محرك كشف التناقضات الفسيولوجية والمخبرية والدوائية (25 قاعدة)
// =====================================================================
function evaluateMishkahContradictions(ctx) {
  ctx = ctx || {};
  var alerts = [];
  var seen = {};

  function addRuleAlert(ruleId, fallbackSeverity, fallbackMsg) {
    if (seen[ruleId]) return;
    seen[ruleId] = true;
    var found = null;
    for (var i = 0; i < MISHKAH_CONTRADICTION_RULES.length; i++) {
      if (MISHKAH_CONTRADICTION_RULES[i].id === ruleId) {
        found = MISHKAH_CONTRADICTION_RULES[i];
        break;
      }
    }
    var msg = found ? (found.msgAr || found.alertAr || fallbackMsg) : fallbackMsg;
    alerts.push({
      id: ruleId,
      severity: found ? (found.severity || fallbackSeverity) : fallbackSeverity,
      msgAr: msg,
      alertAr: msg
    });
  }

  function num(v) {
    if (v === '' || v === null || v === undefined) return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }

  var sbp = num(ctx.sbp);
  var dbp = num(ctx.dbp);
  var hr = num(ctx.hr);
  var rr = num(ctx.rr);
  var spo2 = num(ctx.spo2);
  var pao2 = num(ctx.pao2);
  var paco2 = num(ctx.paco2);
  var ph = num(ctx.ph);
  var hco3 = num(ctx.hco3);
  var potassium = num(ctx.potassium);
  var hemoglobin = num(ctx.hemoglobin);
  var directBili = num(ctx.direct_bilirubin);
  var totalBili = num(ctx.total_bilirubin);

  // قواعد الدفعة الأولى
  if (sbp !== null && dbp !== null && dbp >= sbp) {
    addRuleAlert('c_bp_inverted', 'error', 'تناقض قياس: ضغط الدم الانبساطي لا يمكن أن يساوي أو يتجاوز الانقباضي.');
  }
  if (spo2 !== null && pao2 !== null && spo2 >= 96 && pao2 < 60) {
    addRuleAlert('c_spo2_pao2_mismatch', 'warn', 'تناقض فسيولوجي: SpO2 مرتفع بينما PaO2 أقل من 60 mmHg.');
  } else if (spo2 !== null && pao2 !== null && spo2 < 85 && pao2 > 90) {
    addRuleAlert('resp_normal_spo2_acute_hypoxemia', 'high', 'فرق غير منطقي بين SpO2 وPaO2.');
  }
  if (sbp !== null && sbp > 0 && hr !== null && (hr / sbp) > 0.9) {
    addRuleAlert('c_shock_index_high', 'critical', 'إنذار إجهاد ديناميكي دموي (Shock Index > 0.9).');
  }
  if (sbp !== null && hr !== null && sbp < 90 && hr < 55) {
    addRuleAlert('c_low_bp_brady', 'critical', 'هبوط ضغط مع بطء قلب — تحقق من الأسباب القلبية أو الدوائية فوراً.');
  }
  if (sbp !== null && sbp > 180 && (ctx.neuroDeficit || ctx.chestPain || ctx.acuteDyspnea)) {
    addRuleAlert('c_high_bp_no_symp_vs_organ', 'critical', 'طوارئ ارتفاع ضغط الدم مع أذية عضو هدف محتملة.');
  }
  if (potassium !== null && (potassium > 6.0 || potassium < 2.8) && ctx.ecgNormal) {
    addRuleAlert('c_k_ecg_mismatch', 'warn', 'اضطراب بوتاسيوم حرج مع تخطيط طبيعي — أعد التحقق وراقب القلب.');
  }
  if (hemoglobin !== null && spo2 !== null && hemoglobin < 7.0 && spo2 >= 97) {
    addRuleAlert('c_anemia_normal_spo2', 'info', 'SpO2 طبيعي لا يستبعد نقص الأكسجة النسيجية في فقر الدم الشديد.');
  }
  if (ph !== null && paco2 !== null && hco3 !== null &&
      ((ph < 7.35 && paco2 < 35 && hco3 > 27) || (ph > 7.45 && paco2 > 45 && hco3 < 22))) {
    addRuleAlert('c_ph_direction', 'error', 'تناقض في اتجاه غازات الدم الشرياني (ABG).');
  }
  if (directBili !== null && totalBili !== null && directBili > totalBili) {
    addRuleAlert('c_bili_direct_gt_total', 'error', 'البيليروبين المباشر لا يمكن أن يتجاوز البيليروبين الكلي.');
  }
  if ((ctx.crackles && ctx.jvd && ctx.edema) && (ctx.poorSkinTurgor && ctx.dryMucosa)) {
    addRuleAlert('c_fluid_overload_vs_deficit', 'warn', 'إشارات متعارضة في تقييم السوائل.');
  }
  if (ctx.inferiorMI && ctx.nitratesGiven && sbp !== null && sbp < 90) {
    addRuleAlert('c_mi_right_vent', 'critical', 'هبوط ضغط شديد بعد النيترات في احتشاء سفلي — اشتباه إصابة البطين الأيمن.');
  }
  if (ctx.dvtSuspected && ctx.calfMassagePlanned) {
    addRuleAlert('c_dvt_massage_contraindicated', 'critical', 'ممنوع تدليك الساق المصابة بالخثار الوريدي العميق.');
  }
  if (ctx.macrocyticAnemia && ctx.folateGiven && !ctx.b12Checked) {
    addRuleAlert('c_folate_without_b12', 'warn', 'لا تعطِ الفولات وحدها قبل استبعاد نقص B12.');
  }

  // قواعد الدفعة الثانية (الجهاز التنفسي)
  if (ctx.isAsthma && ((spo2 !== null && spo2 < 90) || ctx.accessoryMuscles) && ctx.silentChest) {
    addRuleAlert('resp_silent_chest_mismatch', 'critical', 'تحذير حرج: اشتباه الصدر الصامت (Silent Chest).');
  }
  if ((ctx.isCopd || ctx.isEmphysema) &&
      (ctx.spo2TargetHigh || (ctx.highFlowO2 && ((paco2 !== null && paco2 > 45) || ctx.drowsiness)))) {
    addRuleAlert('resp_copd_high_o2_risk', 'critical', 'هدف SpO2 في COPD والنفاخ الرئوي هو 88–92% فقط.');
  }
  if (ctx.isLatentTB && (ctx.activeTbSymptoms || ctx.flaggedContagious)) {
    addRuleAlert('resp_latent_tb_isolation_mismatch', 'high', 'السل الكامن غير عرضي وغير معدٍ.');
  }
  if ((ctx.isLatentTB && (ctx.cavitaryCxr || ctx.positiveAfb)) || (ctx.isActiveTB && ctx.markedNonContagious)) {
    addRuleAlert('resp_tb_normal_cxr_active_cavitary', 'high', 'تناقض بين تصنيف السل ونتائج الأشعة أو مسحة AFB.');
  }
  if (ctx.isActiveTB && ctx.shortAntibioticRegimen) {
    addRuleAlert('resp_tb_incomplete_regimen', 'high', 'السل النشط يحتاج علاجاً مركباً لمدة 6–9 أشهر.');
  }
  if (ctx.isBacterialPneumonia && ctx.antibioticBeforeCulture) {
    addRuleAlert('resp_pneumonia_antibiotic_before_culture', 'medium', 'يفضّل أخذ مزرعة الدم والبلغم قبل أول جرعة مضاد حيوي.');
  }
  if (ctx.isViralOrFungalPneumonia && ctx.antibioticsPrimary) {
    addRuleAlert('resp_viral_pneumonia_antibiotics_only', 'medium', 'المضادات الحيوية تعالج الالتهاب الرئوي البكتيري فقط.');
  }
  if (ctx.productiveCough && ctx.coughSuppressantPlanned) {
    addRuleAlert('resp_productive_cough_suppressant', 'medium', 'تجنب تثبيط السعال المنتج للبلغم.');
  }
  if (ctx.isAsthma && ctx.aspirinOrNsaidGiven) {
    addRuleAlert('resp_asthma_aspirin_nsaid_conflict', 'critical', 'الأسبرين وNSAIDs قد تثير نوبة ربو حادة.');
  }
  if ((paco2 !== null && hco3 !== null && paco2 > 45 && hco3 > 27 && ctx.labeledAcuteUncompensated) ||
      (ph !== null && hco3 !== null && ph < 7.35 && hco3 >= 22 && hco3 <= 27 && ctx.labeledChronicCompensated)) {
    addRuleAlert('resp_abg_acute_vs_chronic_copd', 'medium', 'عدم تطابق بين تفسير غازات الدم المزمنة والحادة.');
  }
  if (rr !== null && rr > 30 && ctx.accessoryMuscles && ctx.normalAbg) {
    addRuleAlert('resp_normal_abg_severe_respiratory_distress', 'high', 'ضيق تنفسي شديد مع ABG طبيعية — أعد الفحص والتحقق فوراً.');
  }

  return alerts;
}