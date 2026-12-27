// Data statis dari vault: 02-Areas/Gym-Log/*, 02-Areas/Kesehatan.md, 07-AI/Summaries/audit-gym-*.md
// Angka per 27 Des 2026 (setelah Day 4).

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

export const WEIGHTS: { date: string; kg: number; note: string }[] = [
  { date: "2025-09-13", kg: 80, note: "MCU pra-kerja" },
  { date: "2026-11-30", kg: 78.55, note: "Body Comp" },
  { date: "2026-12-20", kg: 79, note: "Timbangan rumah" },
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
  "RPE, istirahat, durasi sesi, kardio: 4 sesi berturut-turut kosong.",
  "Berat belum ditimbang ulang sejak 22 Des (80,75 kg).",
  "Variasi gerakan tinggi (4 keluar-masuk per sesi) — perbandingan antar sesi tidak apple-to-apple.",
];

export const fmtKg = (n: number) => n.toLocaleString("id-ID") + " kg";
export const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" });
export const fmtDateLong = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
