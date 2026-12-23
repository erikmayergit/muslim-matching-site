// Kourosh / RomeoSEO Weekly Automated SEO Loop for muslim-matching.com.
// Reads Google Search Console CSV exports (Queries.csv + Pages.csv) from gsc-exports/
// and generates docs/weekly-seo-loop-report.md with prioritized weekly actions:
//   1. Striking-distance wins (positions 11-35 with high impressions -> push onto Page 1)
//   2. Low-CTR top-10 pages (pos <= 10 and <3% CTR -> title/meta test)
//   3. Striking-distance queries (pos 5-35 -> H2/FAQ refresh)
//   4. Unmatched query gaps (queries with impressions & no dedicated page in sitemap.xml)
//   5. Branded demand check (Muslim Matching brand searches)
//
// Usage:
//   1. In Google Search Console -> Performance -> Export -> Download CSV -> unzip into gsc-exports/
//   2. Run: npm run seo:loop
//   3. Test CSV parser + report end-to-end: npm run seo:loop -- --self-test

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const GSC_DIR = join(ROOT, "gsc-exports");
const OUT = join(ROOT, "docs/weekly-seo-loop-report.md");
const SELF_TEST = process.argv.includes("--self-test");
const BRAND_RE = /muslim\s*-?\s*matching/i;
const KEEP_SHORT = new Set(["uk", "us", "usa", "uae", "app", "dua", "30"]);

function parseCsv(text) {
  const clean = String(text || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").trim();
  const lines = clean.split("\n");
  if (lines.length < 2) return [];
  const splitRow = (line) => {
    const out = [];
    let cur = "", inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; continue; }
      if (ch === '"') { inQ = !inQ; continue; }
      if (ch === "," && !inQ) { out.push(cur); cur = ""; continue; }
      cur += ch;
    }
    out.push(cur);
    return out;
  };
  const headers = splitRow(lines[0]).map((h) => h.replace(/^\uFEFF/, "").trim().toLowerCase());
  return lines.slice(1).filter(Boolean).map((line) => {
    const cols = splitRow(line);
    const row = {};
    headers.forEach((h, idx) => { row[h] = (cols[idx] || "").trim(); });
    return row;
  });
}

function parseNum(v) {
  const s = String(v || "").trim().replace(/\s+/g, "");
  if (!s) return 0;
  // Handle European decimal comma (e.g. "14,5") vs English thousands comma ("1,200")
  const norm = /^\d+,\d{1,2}$/.test(s) ? s.replace(",", ".") : s.replace(/,/g, "");
  return parseFloat(norm.replace(/%/g, "")) || 0;
}

function parseCtrPct(v) {
  const s = String(v || "").trim();
  if (!s) return 0;
  if (s.includes("%")) return parseNum(s);
  const n = parseNum(s);
  return n > 0 && n <= 1 ? n * 100 : n;
}

function normalizeRows(rows, kind) {
  if (!rows.length) return [];
  const keys = Object.keys(rows[0]);
  const hasMetric = keys.some((k) => k === "clicks" || k === "impressions" || k === "position");
  if (!hasMetric) {
    throw new Error(`Unexpected ${kind} CSV headers (${keys.join(", ")}). Export in English from Google Search Console (Top queries/Top pages, Clicks, Impressions, CTR, Position).`);
  }
  return rows.map((r) => ({
    key: r["top queries"] || r["query"] || r["top pages"] || r["page"] || Object.values(r)[0] || "",
    clicks: parseNum(r.clicks),
    impr: parseNum(r.impressions),
    ctr: parseCtrPct(r.ctr),
    pos: parseNum(r.position),
  }));
}

function readSitemaps() {
  const xml = readFileSync(join(ROOT, "sitemap.xml"), "utf8");
  return [...xml.matchAll(/<loc>https:\/\/muslim-matching\.com([^<]+)<\/loc>/g)].map((m) => m[1]);
}

function runLoop(queries, pages, sitePaths) {
  const slugWords = sitePaths.map((p) => p.replace(/\//g, " ").replace(/-/g, " ").trim().toLowerCase());

  const strikingQueries = queries
    .filter((q) => q.pos >= 5 && q.pos <= 35 && q.impr >= 20)
    .sort((a, b) => b.impr - a.impr)
    .slice(0, 15);

  const lowCtrPages = pages
    .filter((p) => p.pos <= 10 && p.impr >= 30 && p.ctr < 3.0)
    .sort((a, b) => b.impr - a.impr)
    .slice(0, 10);

  const strikingPages = pages
    .filter((p) => p.pos > 10 && p.pos <= 35 && p.impr >= 25)
    .sort((a, b) => b.impr - a.impr)
    .slice(0, 12);

  const stop = new Set(["muslim", "muslims", "islam", "islamic", "what", "does", "with", "that", "from", "for", "the", "and", "how", "are"]);
  const queryGaps = queries
    .filter((q) => {
      if (q.impr < 25 || BRAND_RE.test(q.key)) return false;
      const words = q.key.toLowerCase().split(/[^a-z0-9]+/).filter((w) => (w.length > 3 || KEEP_SHORT.has(w)) && !stop.has(w));
      if (!words.length) return false;
      return !slugWords.some((s) => words.every((w) => s.includes(w)));
    })
    .sort((a, b) => b.impr - a.impr)
    .slice(0, 15);

  const brandQueries = queries.filter((q) => BRAND_RE.test(q.key));
  const totalClicks = pages.reduce((s, p) => s + p.clicks, 0);
  const totalImpr = pages.reduce((s, p) => s + p.impr, 0);

  return `# Weekly SEO & AEO Loop Report (${new Date().toISOString().slice(0, 10)})

- **Totals in export:** ${totalClicks} clicks · ${totalImpr} impressions · ${sitePaths.length} live sitemap URLs
- **Branded queries ("muslim matching"):** ${brandQueries.reduce((s, q) => s + q.clicks, 0)} clicks · ${brandQueries.reduce((s, q) => s + q.impr, 0)} impressions

## 1. Striking-distance pages (Pos 11–35 — push onto Page 1)
${strikingPages.length ? strikingPages.map((p) => `- \`${p.key}\` — pos **${p.pos.toFixed(1)}**, ${p.impr} impr, ${p.clicks} clicks → add 2–3 internal links, sharpen H2 direct answers, check FAQ schema.`).join("\n") : "- None in this export."}

## 2. High-impression, low-CTR top-10 pages (Rewrite title & meta)
${lowCtrPages.length ? lowCtrPages.map((p) => `- \`${p.key}\` — pos **${p.pos.toFixed(1)}**, ${p.impr} impr, **${p.ctr.toFixed(1)}% CTR** → test sharper query-first title + clear answer in meta description.`).join("\n") : "- None in this export."}

## 3. Striking-distance queries (Pos 5–35)
${strikingQueries.length ? strikingQueries.map((q) => `- **"${q.key}"** — pos ${q.pos.toFixed(1)}, ${q.impr} impr, ${q.clicks} clicks (${q.ctr.toFixed(1)}% CTR)`).join("\n") : "- None in this export."}

## 4. Potential new page gaps (Queries without an exact slug match)
${queryGaps.length ? queryGaps.map((q) => `- **"${q.key}"** — ${q.impr} impr, pos ${q.pos.toFixed(1)}`).join("\n") : "- None in this export."}

## 5. Weekly Kourosh checklist
1. Pick the top 2 striking-distance pages above and add standalone 40–80 word AI-citable answers under their main H2s.
2. Check \`npm run links\` (0 broken, 0 pages under 4 inbound links) and \`npm run seo:monitor\`.
3. Ping Bing IndexNow for every refreshed URL and log changes before pushing live.
`;
}

const sitePaths = readSitemaps();

if (SELF_TEST) {
  // Test actual CSV parsing with UTF-8 BOM, quoted commas, % CTR, and decimal CTR
  const rawQ = "\uFEFFTop queries,Clicks,Impressions,CTR,Position\n\"ramadan 2027, london\",4,\"1,420\",0.95%,18.2\nmuslim-matching app,6,45,0.133,2.1\nhalal engagement uk,0,95,0%,22.0\n";
  const rawP = "\uFEFFTop pages,Clicks,Impressions,CTR,Position\nhttps://muslim-matching.com/blog/ramadan-2027/,5,580,0.86%,24.4\nhttps://muslim-matching.com/blog/muslim-population-texas/,3,210,0.0143,7.2\n";
  const qRows = normalizeRows(parseCsv(rawQ), "Queries");
  const pRows = normalizeRows(parseCsv(rawP), "Pages");
  const report = runLoop(qRows, pRows, sitePaths);
  if (qRows[0].impr !== 1420 || Math.abs(qRows[1].ctr - 13.3) > 0.1 || !report.includes("ramadan-2027") || !report.includes("muslim-population-texas") || !report.includes("halal engagement uk")) {
    console.error("Self-test failed!", { qRows, pRows });
    process.exit(1);
  }
  console.log("SEO loop self-test passed (BOM + CSV + decimal/pct CTR verified across " + sitePaths.length + " sitemap URLs).");
  process.exit(0);
}

const qFile = join(GSC_DIR, "Queries.csv");
const pFile = join(GSC_DIR, "Pages.csv");
if (!existsSync(qFile) || !existsSync(pFile)) {
  console.log("No Google Search Console CSV export found yet.");
  console.log("To run the weekly loop:");
  console.log("  1. Open Google Search Console -> Performance -> Export -> Download CSV");
  console.log("  2. Place Queries.csv and Pages.csv in gsc-exports/");
  console.log("  3. Run: npm run seo:loop");
  process.exit(0);
}

const normQ = normalizeRows(parseCsv(readFileSync(qFile, "utf8")), "Queries");
const normP = normalizeRows(parseCsv(readFileSync(pFile, "utf8")), "Pages");

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, runLoop(normQ, normP, sitePaths));
console.log(`Weekly SEO loop report written -> docs/weekly-seo-loop-report.md (${normQ.length} queries, ${normP.length} pages).`);
