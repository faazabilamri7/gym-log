import { useEffect, useMemo, useState } from "react";
import { Activity, ChevronDown, Dumbbell, HeartPulse, Moon, Sun, Target as TargetIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  BODYCOMP,
  BODYCOMP_GYM,
  GAPS,
  MCU,
  PLAN_DAY6,
  PROFILE,
  RULES,
  SESSIONS,
  TARGETS,
  WEIGHTS,
  exTonase,
  fmtDate,
  fmtDateLong,
  fmtKg,
  loadText,
  tonase,
  totalSets,
  type Session,
} from "@/data/gym";

type Tab = "ringkasan" | "sesi" | "kondisi" | "target";
const TABS: [Tab, string, typeof Activity][] = [
  ["ringkasan", "Ringkasan", Activity],
  ["sesi", "Sesi", Dumbbell],
  ["kondisi", "Kondisi badan", HeartPulse],
  ["target", "Target & rencana", TargetIcon],
];

const KEY = "gym:v2";

export default function GymApp() {
  const [tab, setTab] = useState<Tab>("ringkasan");
  const [dark, setDark] = useState(false);
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
      setDark(!!raw.dark);
      setDone(Array.isArray(raw.done) ? raw.done : []);
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify({ dark, done }));
    document.documentElement.classList.toggle("dark", dark);
  }, [dark, done, ready]);

  const strength = SESSIONS.filter((s) => s.type === "strength");
  const last = strength[strength.length - 1];
  const prev = strength[strength.length - 2];

  return (
    <div className="container-page pb-16">
      <div className="sticky top-0 z-20 -mx-5 border-b bg-background/90 px-5 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex items-center gap-1 overflow-x-auto py-2">
          {TABS.map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              aria-pressed={tab === id}
              className={cn(
                "flex h-10 shrink-0 items-center gap-1.5 rounded-lg px-3.5 text-sm font-medium transition-colors",
                tab === id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              <Icon className="size-4" /> {label}
            </button>
          ))}
          <div className="ml-auto pl-2">
            <Button variant="ghost" size="icon" aria-label={dark ? "Mode terang" : "Mode gelap"} onClick={() => setDark((v) => !v)}>
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
          </div>
        </div>
      </div>

      {tab === "ringkasan" && <Ringkasan last={last} prev={prev} />}
      {tab === "sesi" && <SesiPanel />}
      {tab === "kondisi" && <KondisiPanel />}
      {tab === "target" && <TargetPanel done={done} setDone={setDone} />}
    </div>
  );
}

function Stat({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent?: boolean }) {
  return (
    <Card className="gap-1.5 p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={cn("text-2xl font-semibold tabular tracking-tight", accent && "text-primary")}>{value}</p>
      {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
    </Card>
  );
}

function Ringkasan({ last, prev }: { last: Session; prev: Session }) {
  const strength = SESSIONS.filter((s) => s.type === "strength");
  const delta = tonase(last) - tonase(prev);
  const pct = Math.round((delta / tonase(prev)) * 100);
  return (
    <div className="space-y-5 pt-6">
      <div>
        <Badge variant="secondary" className="font-normal">Always Fit · mulai 22 Des 2026</Badge>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">Gym Faaza — 5 hari pertama</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Full Body 3×/pekan · progres beban, komposisi tubuh, dan rencana sesi berikutnya.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Sesi beban" value={`${strength.length}`} sub="+ 1 assessment PT" />
        <Stat label="Tonase terakhir" value={fmtKg(tonase(last))} sub={last.partial ? `Day ${last.day} · parsial — 1 gerakan tercatat` : `Day ${last.day} · ${delta >= 0 ? "+" : ""}${fmtKg(delta)} (${pct >= 0 ? "+" : ""}${pct}%)`} accent />
        <Stat label="Total set" value={`${SESSIONS.reduce((t, s) => t + totalSets(s), 0)}`} sub="5 sesi tercatat" />
        <Stat label="Berat" value={`${PROFILE.berat.toLocaleString("id-ID")} kg`} sub={`BMI ${PROFILE.bmi.toLocaleString("id-ID")} · ${PROFILE.bmiKategori}`} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="gap-4 p-5">
          <div className="flex items-baseline justify-between">
            <h3 className="font-semibold">Tonase per sesi</h3>
            <span className="text-xs text-muted-foreground">kg · basis 2 sisi</span>
          </div>
          <TonaseChart />
          <p className="text-xs text-muted-foreground">
            Day 1 1.540 → Day 3 2.555 (+65,9%) → Day 4 3.516 (+37,6%) → Day 5 360 (parsial, 1 gerakan). Day 2 = assessment, tanpa tonase.
          </p>
        </Card>
        <Card className="gap-4 p-5">
          <div className="flex items-baseline justify-between">
            <h3 className="font-semibold">Berat badan</h3>
            <span className="text-xs text-muted-foreground">target 62–65 kg</span>
          </div>
          <WeightChart />
          <p className="text-xs text-muted-foreground">
            Terakhir ditimbang 22 Des (80,75 kg). Timbang pagi sebelum makan, bandingkan tren.
          </p>
        </Card>
      </div>

      <Card className="gap-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">Sesi berikutnya — Day 6</h3>
          <Badge variant="outline">Kamis 31 Des atau Jumat 1 Jan (puasa)</Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          {PLAN_DAY6.length} gerakan · {PLAN_DAY6.reduce((t, e) => t + e.sets, 0)} set · RPE 7–8 · istirahat 60–90 dtk.
          Prioritas: Shoulder Press + Seated Row (dua gap yang belum pernah terisi) + kaki (Day 5 upper body).
        </p>
        <div className="flex flex-wrap gap-2">
          {PLAN_DAY6.slice(0, 5).map((e) => (
            <span key={e.name} className="rounded-full border px-3 py-1 text-xs">
              {e.name} · {loadText(e)}
            </span>
          ))}
          <span className="rounded-full border border-dashed px-3 py-1 text-xs text-muted-foreground">+{PLAN_DAY6.length - 5} lagi</span>
        </div>
      </Card>

      <Card className="gap-3 p-5">
        <h3 className="font-semibold">Gap yang masih terbuka</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {GAPS.slice(0, 4).map((g) => (
            <li key={g} className="flex gap-2">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-gold" />
              {g}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function TonaseChart() {
  const data = SESSIONS.filter((s) => s.type === "strength");
  const max = Math.max(...data.map(tonase));
  return (
    <div className="flex items-end gap-4 px-2">
      {data.map((s) => {
        const v = tonase(s);
        return (
          <div key={s.id} className="flex flex-1 flex-col items-center gap-1.5">
            <span className="text-xs font-medium tabular">{fmtKg(v)}</span>
            <div className="flex h-28 w-full max-w-16 items-end">
              <div
                className="w-full rounded-t-lg bg-primary transition-all"
                style={{ height: `${Math.max(6, (v / max) * 100)}%` }}
                title={`${s.title}: ${fmtKg(v)}`}
              />
            </div>
            <span className="text-xs text-muted-foreground">Day {s.day}</span>
          </div>
        );
      })}
    </div>
  );
}

function WeightChart() {
  const w = 320;
  const h = 120;
  const pad = 8;
  const px = 26;
  const vals = WEIGHTS.map((x) => x.kg);
  const min = Math.min(...vals) - 1;
  const max = Math.max(...vals) + 1;
  const x = (i: number) => px + (i * (w - px * 2)) / (WEIGHTS.length - 1);
  const y = (v: number) => pad + ((max - v) / (max - min)) * (h - pad * 2);
  const path = WEIGHTS.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.kg).toFixed(1)}`).join(" ");
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-40 w-full" role="img" aria-label="Grafik berat badan">
        <line x1={pad} x2={w - pad} y1={y(65)} y2={y(65)} stroke="currentColor" strokeDasharray="3 3" className="text-brand-gold" opacity="0.6" />
        <text x={w - pad} y={y(65) - 4} textAnchor="end" className="fill-brand-gold text-[9px]">target atas 65</text>
        <path d={path} fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary" />
        {WEIGHTS.map((p, i) => (
          <g key={p.date}>
            <circle cx={x(i)} cy={y(p.kg)} r="4" className="fill-primary" />
            <text x={x(i)} y={y(p.kg) - 8} textAnchor="middle" className="fill-foreground text-[9px]">{p.kg.toLocaleString("id-ID")}</text>
          </g>
        ))}
      </svg>
      <div className="flex justify-between px-1 text-[10px] text-muted-foreground">
        {WEIGHTS.map((p) => (
          <span key={p.date}>{p.date.slice(5).replace("-", "/")}</span>
        ))}
      </div>
    </div>
  );
}

function SesiPanel() {
  return (
    <div className="space-y-5 pt-6">
      <h2 className="text-2xl font-semibold tracking-tight">Log sesi</h2>
      {SESSIONS.map((s, idx) => (
        <SessionCard key={s.id} s={s} prev={idx > 0 ? SESSIONS[idx - 1] : null} />
      ))}
    </div>
  );
}

function SessionCard({ s, prev }: { s: Session; prev: Session | null }) {
  const [open, setOpen] = useState(s.day === 5);
  const delta = prev && prev.type === "strength" && s.type === "strength" && !s.partial ? tonase(s) - tonase(prev) : null;
  return (
    <Card className="gap-0 overflow-hidden p-0">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 p-4 text-left hover:bg-accent/50 sm:p-5"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold">{s.title}</span>
            {s.type === "assessment" ? <Badge variant="secondary">Assessment</Badge> : <Badge variant="secondary">{totalSets(s)} set</Badge>}
            {s.partial && <Badge variant="outline">Parsial</Badge>}
            {delta !== null && (
              <Badge variant="outline" className={cn(delta >= 0 ? "text-primary" : "text-destructive")}>
                {delta >= 0 ? "+" : ""}
                {fmtKg(delta)}
              </Badge>
            )}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {fmtDateLong(s.date)} · {s.focus}
          </p>
        </div>
        <ChevronDown className={cn("size-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="space-y-4 border-t p-4 sm:p-5">
          {s.exercises.length === 0 ? (
            <p className="text-sm text-muted-foreground">{s.note}</p>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-xs text-muted-foreground">
                      <th className="py-2 pr-2 font-medium">Gerakan</th>
                      <th className="py-2 pr-2 font-medium">Beban</th>
                      <th className="py-2 pr-2 text-right font-medium">Set × Rep</th>
                      <th className="py-2 text-right font-medium">Tonase</th>
                    </tr>
                  </thead>
                  <tbody>
                    {s.exercises.map((e) => (
                      <tr key={e.name} className="border-b last:border-0">
                        <td className="py-2 pr-2">{e.name}</td>
                        <td className="py-2 pr-2 text-muted-foreground">
                          {loadText(e)}
                          {e.assist && s.bw ? <span className="block text-[10px]">efektif {fmtKg(s.bw - e.load)}</span> : null}
                        </td>
                        <td className="py-2 pr-2 text-right tabular">
                          {e.sets} × {e.reps ?? "—"}
                          {e.perSide ? <span className="text-[10px] text-muted-foreground">/sisi</span> : null}
                        </td>
                        <td className="py-2 text-right tabular text-muted-foreground">{exTonase(s, e) ? fmtKg(exTonase(s, e)) : "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="font-medium">
                      <td className="pt-2">Total</td>
                      <td />
                      <td className="pt-2 text-right tabular">{totalSets(s)} set</td>
                      <td className="pt-2 text-right tabular">{fmtKg(tonase(s))}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              {s.cardio && (
                <p className="text-sm">
                  <span className="text-muted-foreground">Kardio: </span>
                  {s.cardio}
                </p>
              )}
              {s.note && <p className="text-sm text-muted-foreground">{s.note}</p>}
            </>
          )}
          <p className="text-xs text-muted-foreground">Dicatat {fmtDate(s.date)} · sumber: vault Gym-Log</p>
        </div>
      )}
    </Card>
  );
}

function DetailRows({ rows }: { rows: [string, string, string][] }) {
  return (
    <div className="grid gap-x-6 sm:grid-cols-2">
      {rows.map(([k, v, r]) => (
        <div key={k} className="flex justify-between gap-2 border-b py-1 text-sm">
          <span className="text-muted-foreground">{k}</span>
          <span className="tabular">
            {v}
            {r && <span className="ml-1 text-xs text-muted-foreground">{r}</span>}
          </span>
        </div>
      ))}
    </div>
  );
}

function KondisiPanel() {
  return (
    <div className="space-y-5 pt-6">
      <h2 className="text-2xl font-semibold tracking-tight">Profil & kondisi badan</h2>

      <Card className="gap-4 p-5">
        <h3 className="font-semibold">Profil</h3>
        <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
          {[
            ["Nama", PROFILE.nama],
            ["Lahir", `${PROFILE.lahir} (${PROFILE.usia} th)`],
            ["Tinggi", `${PROFILE.tinggi} cm`],
            ["Berat", `${PROFILE.berat} kg (${PROFILE.beratTanggal})`],
            ["BMI", `${PROFILE.bmi} — ${PROFILE.bmiKategori}`],
            ["Lingkar perut", `${PROFILE.lingkarPerut} cm`],
            ["Tekanan darah", `${PROFILE.td} mmHg · nadi ${PROFILE.nadi}×/mnt`],
            ["Aktivitas", PROFILE.aktivitas],
            ["Riwayat olahraga", PROFILE.riwayatOlahraga],
            ["Merokok / alkohol", `${PROFILE.merokok} / ${PROFILE.alkohol}`],
            ["Gym", `${PROFILE.gym} — daftar ${PROFILE.daftar}`],
            ["Biaya", `${PROFILE.biaya} ≈ Rp 242.308/bln`],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-0.5 border-b pb-2 last:border-0">
              <dt className="text-xs text-muted-foreground">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card className="gap-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">MCU — {MCU.tanggal}</h3>
          <Badge variant="secondary">{MCU.kategori}</Badge>
        </div>
        <p className="text-xs text-muted-foreground">{MCU.tempat}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {MCU.temuan.map((t) => (
            <div key={t.nama} className="rounded-xl border border-brand-gold/40 bg-brand-gold-soft p-3">
              <p className="font-medium">{t.nama}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.detail}</p>
            </div>
          ))}
        </div>
        <div>
          <p className="mb-2 text-sm font-medium">Normal</p>
          <div className="grid gap-x-4 gap-y-1 text-sm sm:grid-cols-2">
            {MCU.normal.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-2 border-b py-1 last:border-0">
                <span className="text-muted-foreground">{k}</span>
                <span className="tabular">{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium">Saran dokter</p>
          <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
            {MCU.saran.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <p className="rounded-lg bg-destructive/5 p-3 text-xs text-muted-foreground">
          Catatan risiko: HDL rendah + LDL tinggi + lingkar perut 90 cm = risiko kardiometabolik. Pantau tekanan darah & gula.
        </p>
      </Card>

      <Card className="gap-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">Komposisi tubuh — {BODYCOMP.tanggal}</h3>
          <span className="text-xs text-muted-foreground">{BODYCOMP.alat}</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {BODYCOMP.items.map((it) => (
            <div key={it.label} className="rounded-xl border p-3">
              <p className="text-xs text-muted-foreground">{it.label}</p>
              <p className="mt-0.5 text-lg font-semibold tabular">{it.value}</p>
              {it.note && <p className="text-[10px] text-muted-foreground">{it.note}</p>}
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{BODYCOMP.hitung}</p>
        <p className="text-xs text-muted-foreground">Bioimpedance, bukan DEXA — pakai untuk tren, error ±3–5%.</p>
      </Card>

      <Card className="gap-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">Komposisi tubuh — {BODYCOMP_GYM.tanggal}</h3>
          <span className="text-xs text-muted-foreground">
            {BODYCOMP_GYM.alat} · {BODYCOMP_GYM.waktu}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {BODYCOMP_GYM.items.map((it) => (
            <div key={it.label} className="rounded-xl border p-3">
              <p className="text-xs text-muted-foreground">{it.label}</p>
              <p className="mt-0.5 text-lg font-semibold tabular">{it.value}</p>
              {it.note && <p className="text-[10px] text-muted-foreground">{it.note}</p>}
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{BODYCOMP_GYM.hitung}</p>
        <details className="rounded-xl border p-3">
          <summary className="cursor-pointer text-sm font-medium">
            Detail cetak alat — komposisi, segmen, obesitas, saran
          </summary>
          <div className="mt-4 space-y-4">
            <div>
              <p className="mb-1 text-xs font-medium">Komposisi</p>
              <DetailRows rows={BODYCOMP_GYM.komposisi} />
            </div>
            <div>
              <p className="mb-1 text-xs font-medium">Segmen</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-xs text-muted-foreground">
                      <th className="py-1.5 font-medium">Bagian</th>
                      <th className="py-1.5 text-right font-medium">Otot</th>
                      <th className="py-1.5 text-right font-medium">Lemak</th>
                      <th className="py-1.5 text-right font-medium">Fat rate*</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BODYCOMP_GYM.segmen.map(([b, o, l, r]) => (
                      <tr key={b} className="border-b last:border-0">
                        <td className="py-1.5">{b}</td>
                        <td className="py-1.5 text-right tabular">{o} kg</td>
                        <td className="py-1.5 text-right tabular">{l} kg</td>
                        <td className="py-1.5 text-right tabular text-muted-foreground">{r}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-1 text-[10px] text-muted-foreground">
                *rasio cetak alat, bukan % lemak tubuh. Jumlah segmen lebih kecil dari total karena kepala tidak diukur.
              </p>
            </div>
            <div>
              <p className="mb-1 text-xs font-medium">Obesitas</p>
              <DetailRows rows={BODYCOMP_GYM.obesitas} />
            </div>
            <div>
              <p className="mb-1 text-xs font-medium">Saran &amp; skor alat</p>
              <DetailRows rows={BODYCOMP_GYM.saran} />
            </div>
          </div>
        </details>
        <p className="rounded-lg bg-brand-gold-soft p-3 text-xs text-muted-foreground">{BODYCOMP_GYM.banding}</p>
      </Card>

      <Card className="gap-3 p-5">
        <h3 className="font-semibold">Riwayat berat</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs text-muted-foreground">
                <th className="py-2 font-medium">Tanggal</th>
                <th className="py-2 text-right font-medium">Berat</th>
                <th className="py-2 pl-3 font-medium">Catatan</th>
              </tr>
            </thead>
            <tbody>
              {WEIGHTS.map((w) => (
                <tr key={w.date + w.note} className="border-b last:border-0">
                  <td className="py-2">{w.date}</td>
                  <td className="py-2 text-right tabular">{w.kg.toLocaleString("id-ID")} kg</td>
                  <td className="py-2 pl-3 text-muted-foreground">{w.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function TargetPanel({ done, setDone }: { done: string[]; setDone: (fn: (d: string[]) => string[]) => void }) {
  const totalSetsPlan = useMemo(() => PLAN_DAY6.reduce((t, e) => t + e.sets, 0), []);
  const toggle = (name: string) => setDone((d) => (d.includes(name) ? d.filter((x) => x !== name) : [...d, name]));
  return (
    <div className="space-y-5 pt-6">
      <h2 className="text-2xl font-semibold tracking-tight">Target & rencana</h2>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {TARGETS.map((t) => (
          <Card key={t.label} className="gap-1 p-4">
            <p className="text-xs text-muted-foreground">{t.label}</p>
            <p className="text-lg font-semibold tabular">{t.value}</p>
            <p className="text-xs text-muted-foreground">{t.note}</p>
          </Card>
        ))}
      </div>

      <Card className="gap-3 p-5">
        <h3 className="font-semibold">Aturan progressive overload</h3>
        <ul className="list-inside list-disc space-y-1.5 text-sm text-muted-foreground">
          {RULES.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Card>

      <Card className="gap-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">Rencana Day 6</h3>
          <span className="text-xs text-muted-foreground">
            {done.length}/{PLAN_DAY6.length} gerakan · {totalSetsPlan} set
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          Day 5 (30 Des) = sesi PT upper body. Rencana ini untuk Day 6 — isi gap yang belum pernah jalan. Centang saat dikerjakan — tersimpan di perangkat ini.
        </p>
        <ul className="space-y-2">
          {PLAN_DAY6.map((e) => {
            const on = done.includes(e.name);
            return (
              <li key={e.name}>
                <button
                  onClick={() => toggle(e.name)}
                  aria-pressed={on}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left text-sm transition-colors",
                    on ? "border-primary/40 bg-primary/5" : "hover:bg-accent/50",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className={cn("grid size-5 place-items-center rounded-md border", on && "border-primary bg-primary text-primary-foreground")}>
                      {on ? "✓" : ""}
                    </span>
                    <span>
                      <span className={cn("font-medium", on && "text-muted-foreground line-through")}>{e.name}</span>
                      {e.note && <span className="block text-xs text-muted-foreground">{e.note}</span>}
                    </span>
                  </span>
                  <span className="shrink-0 text-right tabular text-muted-foreground">
                    {loadText(e)} · {e.sets}×{e.reps}
                    {e.perSide ? "/sisi" : ""}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="text-xs text-muted-foreground">
          Kalau RPE ≥9 di gerakan yang naik: turunkan 1 langkah. Wajib catat RPE, istirahat, durasi, kardio.
        </p>
      </Card>

      <Card className="gap-3 p-5">
        <h3 className="font-semibold">Gap yang masih terbuka</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {GAPS.map((g) => (
            <li key={g} className="flex gap-2">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-gold" />
              {g}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
