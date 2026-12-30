import { test, expect } from "bun:test";
import { SESSIONS, tonase, totalSets } from "./gym";

// Angka acuan dari dokumen vault: Day 1 1.540 · Day 3 2.555 · Day 4 3.516 kg (basis 2 sisi)
test("tonase per sesi cocok dengan dokumen vault", () => {
  const byDay = Object.fromEntries(SESSIONS.filter((s) => s.type === "strength").map((s) => [s.day, tonase(s)]));
  expect(byDay[1]).toBe(1540);
  expect(byDay[3]).toBe(2555);
  expect(byDay[4]).toBe(3516);
  expect(byDay[5]).toBe(360); // Day 5 parsial: Chest Press 7,5 × 4 × 12
});

test("total set", () => {
  const byDay = Object.fromEntries(SESSIONS.filter((s) => s.type === "strength").map((s) => [s.day, totalSets(s)]));
  expect(byDay[1]).toBe(12);
  expect(byDay[3]).toBe(18);
  expect(byDay[4]).toBe(16);
  expect(byDay[5]).toBe(4);
});
