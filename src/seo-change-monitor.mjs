// Kourosh / RomeoSEO "seo-change-monitor" for muslim-matching.com.
// Snapshots every page in sitemap.xml (title, meta description length, canonical, robots, H1, JSON-LD types)
// and diffs against docs/seo-snapshot.json so regressions never ship silently.
// Usage:
//   npm run seo:monitor                    (compare current build against snapshot)
//   npm run seo:monitor -- --save          (write/update docs/seo-snapshot.json)
//   npm run seo:monitor -- --allow-remove  (allow intentionally removed URLs)

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SNAP = join(ROOT, "docs/seo-snapshot.json");
const SAVE = process.argv.includes("--save");
const ALLOW_REMOVE = process.argv.includes("--allow-remove");
const LEGAL = new Set(["/privacy", "/terms", "/eula", "/child-safety", "/support"]);

const sitemap = readFileSync(join(ROOT, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>https:\/\/muslim-matching\.com([^<]+)<\/loc>/g)].map((m) => m[1]);

const current = {};
const issues = [];

for (const path of urls) {
  const file = path === "/" ? join(ROOT, "index.html") : path.endsWith("/") ? join(ROOT, path, "index.html") : join(ROOT, path + ".html");
  if (!existsSync(file)) {
    issues.push(`MISSING FILE for sitemap URL: ${path}`);
    continue;
  }
  const html = readFileSync(file, "utf8");
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || "";
  const robots = (html.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || "";
  const h1 = ((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const schemas = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const obj = JSON.parse(m[1]);
      const items = obj["@graph"] ? obj["@graph"] : [obj];
      for (const it of items) {
        if (it["@type"]) schemas.push(Array.isArray(it["@type"]) ? it["@type"].join("+") : it["@type"]);
      }
    } catch {
      issues.push(`INVALID JSON-LD on ${path}`);
    }
  }
  const isLegal = LEGAL.has(path);
  if (/noindex/i.test(robots)) issues.push(`NOINDEX on sitemap URL: ${path}`);
  if (!title) issues.push(`MISSING TITLE on ${path}`);
  if (!isLegal && !desc) issues.push(`MISSING META DESCRIPTION on ${path}`);
  if (!isLegal && !canonical) issues.push(`MISSING CANONICAL on ${path}`);
  if (canonical && !isLegal && canonical !== `https://muslim-matching.com${path}`) {
    issues.push(`CANONICAL MISMATCH on ${path}: ${canonical}`);
  }
  if (!isLegal && !h1) issues.push(`MISSING H1 on ${path}`);
  current[path] = { title, descLen: desc.length, canonical, robots, h1, schemas: [...new Set(schemas)].sort() };
}

if (SAVE || !existsSync(SNAP)) {
  mkdirSync(dirname(SNAP), { recursive: true });
  writeFileSync(SNAP, JSON.stringify({ generatedAt: new Date().toISOString().slice(0, 10), count: urls.length, pages: current }, null, 2) + "\n");
  console.log(`SEO snapshot saved: ${urls.length} URLs -> docs/seo-snapshot.json. Issues: ${issues.length}`);
} else {
  const prev = JSON.parse(readFileSync(SNAP, "utf8")).pages || {};
  const added = urls.filter((u) => !prev[u]);
  const removed = Object.keys(prev).filter((u) => !current[u]);
  const changed = [];
  for (const u of urls) {
    if (!prev[u]) continue;
    const a = prev[u], b = current[u];
    const diffs = [];
    if (a.title !== b.title) diffs.push("title");
    if (a.descLen !== b.descLen) diffs.push("desc");
    if (a.canonical !== b.canonical) diffs.push("canonical");
    if (a.robots !== b.robots) diffs.push("robots");
    if (a.h1 !== b.h1) diffs.push("h1");
    if ((a.schemas || []).join(",") !== (b.schemas || []).join(",")) diffs.push("schema");
    if (diffs.length) changed.push(`${u} (${diffs.join(", ")})`);
  }
  if (removed.length && !ALLOW_REMOVE) {
    issues.push(`REMOVED SITEMAP URLS (${removed.length}) without --allow-remove: ${removed.join(", ")}`);
  }
  console.log(`SEO Change Monitor: ${urls.length} URLs checked. Added: ${added.length}, Removed: ${removed.length}, Changed: ${changed.length}, Issues: ${issues.length}`);
  if (added.length) console.log("  Added:", added.join(", "));
  if (removed.length) console.log("  Removed:", removed.join(", "));
  if (changed.length) console.log("  Changed:", changed.slice(0, 20).join("; "));
}

if (issues.length) {
  console.error("ISSUES:\n" + issues.map((x) => "  - " + x).join("\n"));
  process.exit(1);
}
