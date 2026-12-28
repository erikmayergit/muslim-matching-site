// Draws the garden strip of the store pictures (store/screenshots/2026-12-21-story-set/store.mjs in the
// app repo) as one SVG that repeats sideways without a seam. Run: node src/make-garden.mjs
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const W = 1760, H = 300; // 20 stones of 88
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const f1 = (n) => n.toFixed(1);
const TAU = Math.PI * 2;
const blob = (cx, cy, rx, ry) => { const p = []; const k = 7; for (let i = 0; i < k; i++) { const a = (i / k) * TAU + 0.25; const r = 0.88 + rnd() * 0.2; p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); }
  let d = ""; for (let i = 0; i < k; i++) { const a = p[i], b = p[(i + 1) % k]; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; d += i ? `Q${f1(a[0])} ${f1(a[1])} ${f1(m[0])} ${f1(m[1])}` : `M${f1(m[0])} ${f1(m[1])}`; } const a = p[0], b = p[1]; return d + `Q${f1(a[0])} ${f1(a[1])} ${f1((a[0] + b[0]) / 2)} ${f1((a[1] + b[1]) / 2)}Z`; };
// k whole waves over the width, so the left and right edge meet.
const wave = (y, amp, k, ph) => (x) => y + amp * Math.sin((x / W) * TAU * k + ph);
const hill = (fn, fill) => { let d = `M0 ${H}L0 ${f1(fn(0))}`; for (let x = 20; x <= W; x += 20) d += `L${x} ${f1(fn(x))}`; return `<path d="${d}L${W} ${H}Z" fill="${fill}"/>`; };
const bush = (x, y, s, c) => [[0, 0, 46], [-42, 14, 34], [42, 12, 36], [-18, -22, 32], [22, -20, 30]].map(([a, b, r]) => `<circle cx="${f1(x + a * s)}" cy="${f1(y + b * s)}" r="${f1(r * s)}" fill="${c}"/>`).join("");
const flower = (x, y, s, c) => Array.from({ length: 5 }, (_, i) => { const a = (i / 5) * TAU - 1.57; return `<circle cx="${f1(x + Math.cos(a) * 6 * s)}" cy="${f1(y + Math.sin(a) * 6 * s)}" r="${f1(4.6 * s)}" fill="${c}"/>`; }).join("") + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(3.4 * s)}" fill="#F0AE4E"/>`;
const grass = (x, y) => `<path d="M${f1(x)} ${f1(y)}q-9 -5 -8 -14q8 4 8 14q-2 -12 2 -19q5 8 2 19q2 -9 9 -13q1 9 -9 13z" fill="#4E9B3C"/>`;
const pathY = wave(206, 20, 2, 0.4);
let far = "", near = "";
for (let x = 20; x < W; x += 118) far += bush(x + rnd() * 50, 56 + rnd() * 26, 0.85 + rnd() * 0.5, ["#17806B", "#126B5E", "#1F9070"][Math.floor(rnd() * 3)]);
for (let x = 44; x < W; x += 88) { const y = pathY(x); near += `<path d="${blob(x, y + 6, 41, 25)}" fill="#D9AE4E"/>`; seed = Math.floor(x * 13 + 991) + 400; near += `<path d="${blob(x, y, 41, 25)}" fill="#FFDB82"/>`; seed = Math.floor(x * 7 + 77) + 900; }
for (let x = 12; x < W; x += 47) near += grass(x + rnd() * 24, rnd() > 0.5 ? 136 + rnd() * 18 : 274 + rnd() * 18);
for (let x = 40; x < W; x += 96) near += flower(x + rnd() * 40, rnd() > 0.45 ? 130 + rnd() * 16 : 270 + rnd() * 16, 1 + rnd() * 0.4, rnd() > 0.5 ? "#FFF6E6" : "#FFB9C6");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
  + hill(wave(44, 22, 3, 0.6), "#0F7A66")
  + `<g id="f">${far}</g><use href="#f" x="-${W}"/><use href="#f" x="${W}"/>`
  + hill(wave(102, 14, 4, 2), "#8FC23C") + hill(wave(156, 10, 3, 1), "#86BA36")
  + `<g id="n">${near}</g><use href="#n" x="-${W}"/><use href="#n" x="${W}"/></svg>`;
writeFileSync(join(ROOT, "assets/garden/garden.svg"), svg);
console.log("garden.svg", svg.length, "bytes");
