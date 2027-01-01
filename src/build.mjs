// Builds the static marketing pages, sitemap.xml and robots.txt.
// Run: npm run build   (then commit the output; GitHub Pages serves the repo as is)
//
// Owns: /index.html and the folders of the pages in pages.mjs, sitemap.xml, robots.txt,
// assets/site.css. Never touches the words of /blog (Cadence's seo-publish writes there) or of
// the legal pages: both only get the site menu, footer and CSS (src/reskin-blog.mjs).
// Never touches 404.html (invite page) or .well-known.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import QRCode from "qrcode";
import { page, SITE } from "./layout.mjs";
import { buildPages } from "./pages.mjs";
import { reskinBlog, reskinLegal } from "./reskin-blog.mjs";
import { REDIRECTS, redirectPage } from "./redirects.mjs";
import { writeExtras } from "./extras.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

// Newest 3 blog cards, read from the blog index that seo-publish keeps up to date.
function readBlogCards(n = 3) {
  const f = join(ROOT, "blog/index.html");
  if (!existsSync(f)) return [];
  const html = readFileSync(f, "utf8");
  const cards = [];
  const re = /<a class="post-card[^"]*"[^>]*data-date="([^"]*)"[^>]*href="([^"]+)">\s*<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/g;
  let m;
  while ((m = re.exec(html))) cards.push({ date: m[1], href: m[2], title: m[3].trim(), blurb: m[4].trim() });
  // Place pages ("Muslim population of ...") come in batches of many. They have their own group on
  // the blog page and never take the three cards on the home page.
  return cards.filter((c) => !/\/blog\/muslim-population-/.test(c.href)).sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);
}

const qrSvg = (
  await QRCode.toString(`${SITE}/download/?utm_source=qr`, { type: "svg", margin: 0, color: { dark: "#1A1A2E", light: "#0000" } })
).replace("<svg ", '<svg role="img" aria-label="QR code to get the app" width="100%" height="100%" ');

const pages = buildPages({ blogCards: readBlogCards(), qrSvg });

// Cache-busting tag for the stylesheet: hash of the page sources.
const cssv = createHash("sha1").update(readFileSync(join(ROOT, "src/pages.mjs")) + readFileSync(join(ROOT, "src/rivals.mjs")) + readFileSync(join(ROOT, "src/growth-pages.mjs")) + readFileSync(join(ROOT, "src/wave2-pages.mjs")) + readFileSync(join(ROOT, "src/money-pages.mjs")) + readFileSync(join(ROOT, "src/tools-pages.mjs")) + readFileSync(join(ROOT, "src/wave5-tools.mjs")) + readFileSync(join(ROOT, "src/wave6-tools.mjs")) + readFileSync(join(ROOT, "src/wave6-glossary.mjs")) + readFileSync(join(ROOT, "src/wave7-tools.mjs")) + readFileSync(join(ROOT, "src/wave7-eid.mjs")) + readFileSync(join(ROOT, "src/wave7-guides.mjs")) + readFileSync(join(ROOT, "src/wave8-tools.mjs")) + readFileSync(join(ROOT, "src/wave8-guides.mjs")) + readFileSync(join(ROOT, "src/wave9-tools.mjs")) + readFileSync(join(ROOT, "src/wave9-glossary.mjs")) + readFileSync(join(ROOT, "src/wave9-guides.mjs")) + readFileSync(join(ROOT, "src/layout.mjs")) + readFileSync(join(ROOT, "src/site.css")) + readFileSync(join(ROOT, "src/reskin-blog.mjs")) + readFileSync(join(ROOT, "src/link-map.mjs"))).digest("hex").slice(0, 8);

// lastmod: keep the date from the last sitemap when a page did not change, so Google
// sees a real "changed on" date instead of today's date on every build.
const oldLastmod = {};
if (existsSync(join(ROOT, "sitemap.xml"))) {
  for (const m of readFileSync(join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)) oldLastmod[m[1]] = m[2];
}
const today = new Date().toISOString().slice(0, 10);
const changedOn = {};
const strip = (h) => h.replace(/\?v=[0-9a-f]{8}/g, "");
for (const p of pages) {
  const out = p.path === "/" ? join(ROOT, "index.html") : join(ROOT, p.path, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  const html = page(p).replace("__CSSV__", cssv);
  const same = existsSync(out) && strip(readFileSync(out, "utf8")) === strip(html);
  changedOn[SITE + p.path] = same && oldLastmod[SITE + p.path] ? oldLastmod[SITE + p.path] : today;
  writeFileSync(out, html);
}

// Merged posts: a forwarding page at each old address.
for (const [from, to] of Object.entries(REDIRECTS)) {
  if (!existsSync(join(ROOT, "blog", to, "index.html"))) throw new Error(`redirects.mjs: /blog/${to}/ does not exist`);
  mkdirSync(join(ROOT, "blog", from), { recursive: true });
  writeFileSync(join(ROOT, "blog", from, "index.html"), redirectPage(to));
}

const reskinned = reskinBlog(ROOT, cssv);
const legalDone = reskinLegal(ROOT, cssv);

// ── sitemap.xml: marketing pages + legal pages + every blog post folder ────
const urls = pages.filter((p) => !p.noindex).map((p) => ({ loc: SITE + p.path, lastmod: changedOn[SITE + p.path], pri: p.priority || (p.path === "/" ? "1.0" : "0.8") }));
for (const legal of ["privacy", "terms", "eula", "child-safety", "support"]) {
  if (existsSync(join(ROOT, legal + ".html"))) urls.push({ loc: `${SITE}/${legal}`, lastmod: null, pri: "0.3" });
}
const blogDir = join(ROOT, "blog");
if (existsSync(blogDir)) {
  urls.push({ loc: `${SITE}/blog/`, lastmod: ([...readFileSync(join(blogDir, "index.html"), "utf8").matchAll(/data-date="(\d{4}-\d\d-\d\d)/g)].map((m) => m[1]).sort().pop() || today), pri: "0.7" });
  for (const slug of readdirSync(blogDir).sort()) {
    const f = join(blogDir, slug, "index.html");
    if (!existsSync(f) || Object.hasOwn(REDIRECTS, slug)) continue;
    const html = readFileSync(f, "utf8");
    const mod = (html.match(/"dateModified":"([^"]+)"/) || html.match(/article:published_time" content="([^"]+)"/) || [])[1];
    urls.push({ loc: `${SITE}/blog/${slug}/`, lastmod: mod ? mod.slice(0, 10) : statSync(f).mtime.toISOString().slice(0, 10), pri: "0.6" });
  }
}
writeFileSync(
  join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}<priority>${u.pri}</priority></url>`).join("\n")}
</urlset>
`,
);

writeFileSync(
  join(ROOT, "robots.txt"),
  `User-agent: *
Allow: /
Disallow: /v/
Disallow: /src/

Sitemap: ${SITE}/sitemap.xml
`,
);

writeExtras(ROOT, pages);

console.log(`Built ${pages.length} pages, updated ${reskinned} blog pages and ${legalDone} legal pages, sitemap with ${urls.length} URLs.`);
