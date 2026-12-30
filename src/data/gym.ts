// Data statis dari vault: 02-Areas/Gym-Log/*, 02-Areas/Kesehatan.md, 07-AI/Summaries/audit-gym-*.md
// Angka per 27 Des 2026 (setelah Day 4); komposisi tubuh alat gym 21 Des 2026.

export const PROFILE = {
  nama: "Faaza Bil Amri",
  lahir: "24 Agustus 2001",
  usia: 25,
  tinggi: 163,
  berat: 80.75,
  beratTanggal: "22 Des 2026",
  bmi: 30.39,
  bmiKategori: "Obesitas II",
  lingkarPerut: 90,
  td: "112 / 74",
  nadi: 98,
  aktivitas: "Kerja kantor (duduk), jalan kaki 4 km/hari",
  riwayatOlahraga: "1×/minggu sebelum Des 2026",
  merokok: "Tidak",
  alkohol: "Tidak",
  gym: "Always Fit",
  daftar: "21 Des 2026",
  biaya: "Rp 3.150.000 / 13 bulan",
  mulai: "22 Des 2026",
};

export const MCU = {
  tanggal: "13 Sep 2025",
  tempat: "Tirta Medical Centre",
  kategori: "Fit With Notes",
  temuan: [
    { nama: "Obesitas Grade II", detail: "BMI 30,11 · berat 80 kg" },
    { nama: "Dislipidemia", detail: "HDL 29 mg/dL ↓ · LDL 141 mg/dL ↑ · rasio LDL/HDL 4,9" },
  ],
  normal: [
    ["Gula darah puasa", "94 mg/dL"],
    ["HbA1c", "5,6 %"],
    ["Asam urat", "5,6 mg/dL"],
    ["Kreatinin", "0,9 mg/dL"],
    ["eLFG", "119 mL/min"],
    ["SGOT / SGPT", "17 / 20 U/L"],
    ["Trigliserid", "95 mg/dL"],
    ["Kolesterol total", "199 mg/dL"],
    ["EKG", "Normal"],
    ["Rontgen thorax", "Normal"],
    ["Spirometri", "FVC 87,75% · FEV1 88,89%"],
  ],
  saran: [
    "Olahraga 3–5×/pekan, intensitas sedang 30–45 menit",
    "Makanan rendah karbohidrat dan lemak",
    "Target berat 58,45 kg",
    "Konsul dokter spesialis penyakit dalam",
  ],
};

export const BODYCOMP = {
  tanggal: "30 Nov 2026",
  alat: "Body Comp RD-953AS (bioimpedance, 20:22)",
  items: [
    { label: "Berat", value: "78,55 kg" },
    { label: "Body fat", value: "32,9 %", note: "obese" },
    { label: "Massa otot", value: "49,95 kg", note: "high" },
    { label: "BMI alat", value: "30,7", note: "tinggi alat 160 cm — seharusnya 163" },
    { label: "Visceral fat", value: "13,0", note: "slightly high" },
    { label: "BMR", value: "1531 kcal" },
    { label: "Metabolic age", value: "40 th", note: "umur 25" },
    { label: "Air tubuh", value: "45,0 %" },
  ],
  hitung: "Lemak 25,8 kg · lean 52,7 kg. Target 58,45 kg = body fat ±9,8% (terlalu rendah) → target realistis 62–65 kg.",
};

// Alat body composition gym, diukur 21 Des 2026 21:19 — tinggi input 160 cm (profil 163 cm)
export const BODYCOMP_GYM = {
  tanggal: "21 Des 2026",
  waktu: "21:19",
  alat: "Alat body composition gym — tinggi input 160 cm",
  items: [
    { label: "Berat", value: "80,8 kg", note: "BMI alat 31,5 · 30,4 di 163 cm" },
    { label: "Lemak tubuh", value: "40,7 %", note: "32,9 kg · obese (target 10–20%)" },
    { label: "Massa otot", value: "44,4 kg", note: "otot rangka 26,4 kg" },
    { label: "Air tubuh", value: "35,0 kg", note: "43,3 % · ICW 21,9 · ECW 13,0" },
    { label: "BMR", value: "1.402 kcal", note: "Katch-McArdle · lean 47,8 kg" },
    { label: "VFAL", value: "13", note: "tinggi (rentang 1–9)" },
    { label: "Skor", value: "55", note: "body age 17 (angka cetak alat)" },
    { label: "Kontrol", value: "−24,4 kg", note: "lemak · otot 0 · berat ideal 56,3 kg" },
  ],
  komposisi: [
    ["Berat", "80,8 kg", "47,9–64,7"],
    ["Air tubuh", "35,0 kg", "31,6–38,6"],
    ["Body fat", "32,9 kg", "6,8–13,6"],
    ["Protein", "9,4 kg", "8,4–10,3"],
    ["Massa otot", "44,4 kg", "40,6–55,8"],
    ["Skeletal muscle", "26,4 kg", "23,8–29,1"],
    ["Mineral", "3,4 kg", "2,9–3,5"],
    ["Bone", "2,7 kg", "2,4–3,0"],
    ["Remove fat", "47,8 kg", "41,1–51,1"],
    ["Water ICW", "21,9 kg", "19,6–24,0"],
    ["Water ECW", "13,0 kg", "12,0–14,7"],
    ["Cell", "31,4 kg", "28,1–34,3"],
    ["Subskin fat", "29,3 kg", ""],
  ] as [string, string, string][],
  segmen: [
    ["Kaki kiri", "7,3", "4,5", "375,0 %"],
    ["Kaki kanan", "7,2", "4,5", "375,0 %"],
    ["Trunk", "21,5", "17,0", "485,7 %"],
    ["Lengan kiri", "2,3", "1,8", "450,0 %"],
    ["Lengan kanan", "2,3", "1,8", "450,0 %"],
  ] as [string, string, string, string][],
  obesitas: [
    ["BMI", "31,5", "18,5–23,0"],
    ["Fat rate", "40,7 %", "10,0–20,0"],
    ["WHR", "1,0", "0,8–0,9"],
    ["VFAL", "13", "1,0–9,0"],
    ["Obesity", "143,0 %", "90,0–110,0"],
    ["BMR", "1.402 kcal", "1.703–2.000"],
    ["Subskin fat rate", "36,3 %", "8,6–16,7"],
    ["Muscle rate", "55,0 %", ""],
  ] as [string, string, string][],
  saran: [
    ["Body type", "Fat muscle", ""],
    ["DCI", "1.822 kcal", ""],
    ["Score", "55", ""],
    ["Body age", "17", ""],
    ["Ideal weight", "56,3 kg", ""],
    ["Weight control", "−24,4 kg", ""],
    ["Fat control", "−24,4 kg", ""],
    ["Muscle control", "0,0 kg", ""],
  ] as [string, string, string][],
  hitung:
    "Lemak 32,9 kg · lean 47,8 kg. BMI 31,5 di input 160 cm; di 163 cm 30,4. BMR 1.402 = Katch-McArdle (370 + 21,6 × 47,8). DCI 1.822 ≈ BMR × 1,3. Berat ideal 56,3 kg = BMI 22 di 160 cm — di 163 cm 58,45 kg (sama dengan target MCU).",
  banding:
    "Banding 30 Nov (alat berbeda): lemak 32,9 % / 25,8 kg → 40,7 % / 32,9 kg (+7,1 kg); otot 49,95 → 44,4 kg (−5,6 kg); air 35,3 → 35,0 kg. Lonjakan lemak +7 kg dalam 3 pekan tidak fisiologis → kemungkinan beda alat/metode. Pakai satu alat untuk tren, jangan bandingkan lintas alat.",
};

export const WEIGHTS: { date: string; kg: number; note: string }[] = [
  { date: "2025-09-13", kg: 80, note: "MCU pra-kerja" },
  { date: "2026-11-30", kg: 78.55, note: "Body Comp" },
  { date: "2026-12-20", kg: 79, note: "Timbangan rumah" },
  { date: "2026-12-21", kg: 80.8, note: "Body composition (alat gym)" },
  { date: "2026-12-22", kg: 80.75, note: "Day 1" },
];

export type Exercise = {
  name: string;
  load: number; // kg; untuk assist = kg bantuan
  sets: number;
  reps: number | null; // null = belum tercatat
  assist?: boolean;
  perSide?: boolean;
  note?: string;
  bodyweight?: boolean;
};

export type Session = {
  id: string;
  day: number | null;
  date: string;
  title: string;
  focus: string;
  type: "strength" | "assessment";
  bw: number | null;
  exercises: Exercise[];
  cardio?: string;
  note?: string;
  partial?: boolean;
};

export const SESSIONS: Session[] = [
  {
    id: "d1",
    day: 1,
    date: "2026-12-22",
    title: "Full Body — Day 1",
    focus: "Adaptasi otot, teknik, stamina",
    type: "strength",
    bw: 80.75,
    exercises: [
      { name: "Chin-Up Assist", load: 65, sets: 2, reps: 10, assist: true },
      { name: "Dip Assist", load: 60, sets: 2, reps: 10, assist: true },
      { name: "Rotary Torso", load: 10, sets: 2, reps: 10, perSide: true },
      { name: "Biceps Curl", load: 5, sets: 2, reps: 12 },
      { name: "Triceps Pulldown", load: 10, sets: 2, reps: 12 },
      { name: "Glute Extension", load: 5, sets: 1, reps: null },
      { name: "Prone Leg Curl", load: 5, sets: 1, reps: 10 },
    ],
    cardio: "Elliptical 5:07 · level 1 · ±53 kcal",
    note: "Baseline. Belum ada dada, paha depan, bahu.",
  },
  {
    id: "d2",
    day: 2,
    date: "2026-12-24",
    title: "Assessment PT — Day 2",
    focus: "Baseline: squat 1 menit, push-up — banyak gagal",
    type: "assessment",
    bw: null,
    exercises: [],
    note: "Bukan latihan beban terstruktur. Detail angka belum tercatat — minta hasil ke trainer.",
  },
  {
    id: "d3",
    day: 3,
    date: "2026-12-25",
    title: "Full Body — Day 3",
    focus: "Full body pertama yang lengkap",
    type: "strength",
    bw: 80.75,
    exercises: [
      { name: "Chin-Up Assist", load: 65, sets: 2, reps: 10, assist: true },
      { name: "Chest Press", load: 5, sets: 2, reps: 12 },
      { name: "Pec Fly", load: 15, sets: 2, reps: 12 },
      { name: "Rear Delt", load: 15, sets: 2, reps: 12 },
      { name: "Glute Extension", load: 5, sets: 2, reps: 10, perSide: true },
      { name: "Rotary Torso", load: 10, sets: 2, reps: 12, perSide: true },
      { name: "Leg Extension", load: 10, sets: 3, reps: 12 },
      { name: "Prone Leg Curl", load: 10, sets: 3, reps: 12 },
    ],
    cardio: "Sepeda statis level 2 · 5 menit",
    note: "Dada + paha depan + rear delt masuk.",
  },
  {
    id: "d4",
    day: 4,
    date: "2026-12-27",
    title: "Full Body — Day 4",
    focus: "Kekuatan, teknik, konsistensi, daya tahan",
    type: "strength",
    bw: 80.75,
    exercises: [
      { name: "Prone Leg Curl", load: 15, sets: 2, reps: 12 },
      { name: "Dip Assist", load: 60, sets: 2, reps: 12, assist: true },
      { name: "Chin Assist", load: 60, sets: 2, reps: 12, assist: true },
      { name: "Glute Extension", load: 10, sets: 2, reps: 12, perSide: true },
      { name: "Leg Press", load: 10, sets: 2, reps: 12 },
      { name: "Rotary Torso", load: 15, sets: 2, reps: 12, perSide: true },
      { name: "Rear Delt", load: 15, sets: 2, reps: 12 },
      { name: "Pec Fly", load: 15, sets: 2, reps: 12 },
    ],
    cardio: "Belum tercatat (rencana: sepeda statis 10–15 menit, level 1–2)",
    note: "Leg Press baru. RPE, istirahat, durasi, kardio kosong. Gap: tarik horizontal + shoulder press.",
  },
  {
    id: "d5",
    day: 5,
    date: "2026-12-30",
    title: "PT Upper Body — Day 5",
    focus: "Sesi dengan personal trainer — upper body (data parsial)",
    type: "strength",
    bw: 80.75,
    partial: true,
    exercises: [{ name: "Chest Press", load: 7.5, sets: 4, reps: 12 }],
    note: "Baru tercatat Chest Press 7,5 kg 4×12. Barbell + gerakan lain belum disebut; RPE/istirahat/durasi/kardio kosong. Bukan Full Body rencana Day 5.",
  },
];

export const PLAN_DAY5: Exercise[] = [
  { name: "Leg Press", load: 20, sets: 2, reps: 12, note: "10 kg/sisi" },
  { name: "Chest Press", load: 7.5, sets: 2, reps: 12 },
  { name: "Shoulder Press", load: 10, sets: 2, reps: 10 },
  { name: "Seated Row", load: 15, sets: 2, reps: 12 },
  { name: "Chin Assist", load: 60, sets: 2, reps: 12, assist: true },
  { name: "Leg Extension", load: 12.5, sets: 2, reps: 12 },
  { name: "Prone Leg Curl", load: 15, sets: 2, reps: 12 },
  { name: "Glute Extension", load: 10, sets: 2, reps: 12, perSide: true },
  { name: "Plank", load: 0, sets: 2, reps: 30, bodyweight: true, note: "30 dtk" },
];

export const PLAN_DAY6: Exercise[] = [
  { name: "Shoulder Press", load: 10, sets: 2, reps: 10, note: "belum pernah — bahu depan/samping" },
  { name: "Seated Row", load: 15, sets: 2, reps: 12, note: "belum pernah — tarik horizontal" },
  { name: "Leg Press", load: 20, sets: 2, reps: 12, note: "10 kg/sisi" },
  { name: "Leg Extension", load: 12.5, sets: 2, reps: 12 },
  { name: "Plank", load: 0, sets: 2, reps: 30, bodyweight: true, note: "30 dtk" },
];

export const TARGETS = [
  { label: "Berat realistis", value: "62–65 kg", note: "6–7 bulan · 0,5 kg/pekan" },
  { label: "Target dokter", value: "58,45 kg", note: "terlalu rendah kalau otot dipertahankan" },
  { label: "Kalori", value: "1.900–2.100 kcal", note: "jangan di bawah 1.500" },
  { label: "Protein", value: "100–130 g/hari", note: "1,6–2 g/kg berat target" },
  { label: "Frekuensi", value: "3×/pekan", note: "Full Body, 45–55 menit" },
  { label: "Tidur", value: "≥ 6 jam", note: "sekarang 3,5 jam — bottleneck terbesar" },
];

export const RULES = [
  "Semua set kena target rep di RPE ≤8 → naik beban 2,5–5 kg (atau +1 set) sesi berikutnya.",
  "RPE ≥9 atau rep gagal → beban tetap, ulangi.",
  "Istirahat 60–90 detik antar set. Catat RPE, istirahat, durasi, kardio tiap sesi.",
  "Tiap pekan ke-4: deload (volume 50%).",
  "Timbang pagi sebelum makan, catat; bandingkan tren, bukan satu angka.",
];

export function tonase(s: Session): number {
  if (s.type !== "strength") return 0;
  return s.exercises.reduce((t, e) => {
    if (e.reps == null) return t;
    const eff = e.assist ? Math.max(0, (s.bw ?? 0) - e.load) : e.load;
    return t + eff * e.sets * e.reps * (e.perSide ? 2 : 1);
  }, 0);
}

export function totalSets(s: Session): number {
  return s.exercises.reduce((t, e) => t + e.sets, 0);
}

export function exTonase(s: Session, e: Exercise): number {
  if (e.reps == null || e.bodyweight) return 0;
  const eff = e.assist ? Math.max(0, (s.bw ?? 0) - e.load) : e.load;
  return eff * e.sets * e.reps * (e.perSide ? 2 : 1);
}

export const loadText = (e: Exercise) =>
  e.bodyweight ? "bodyweight" : `${e.load.toLocaleString("id-ID")} kg${e.assist ? " bantuan" : ""}`;

export const GAPS = [
  "Tarik horizontal (Seated Row) belum pernah ada — punggung baru chin/dip (vertikal).",
  "Shoulder Press belum pernah ada — bahu depan/samping 0 set langsung.",
  "Paha depan hampir tidak terlatih: Leg Extension keluar, Leg Press baru 10 kg total.",
  "RPE, istirahat, durasi sesi, kardio: 5 sesi berturut-turut kosong.",
  "Berat belum ditimbang ulang sejak 22 Des (80,75 kg).",
  "Day 5 hanya upper body (PT) — kaki + core kosong; data Day 5 parsial (barbell & gerakan lain belum tercatat).",
  "Variasi gerakan tinggi (4 keluar-masuk per sesi) — perbandingan antar sesi tidak apple-to-apple.",
];

export const fmtKg = (n: number) => n.toLocaleString("id-ID") + " kg";
export const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" });
export const fmtDateLong = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
