// Writes the blog posts we write ourselves (src/posts/*.html) into /blog/<slug>/index.html
// in the same shell as the posts Cadence's seo-publish made, and keeps their cards on the
// blog front page. Run by hand: `node src/make-posts.mjs`, then `npm run build`
// (the build adds the menu, footer, "Keep reading" box and the grouped front page list).
//
// A post file starts with a JSON block, then the article HTML (h2/h3/p/ul/table):
//   <!--meta
//   { "slug": "...", "title": "...", "description": "...", "published": "2026-12-30T09:00:00.000Z" }
//   -->
// An existing post (same slug) keeps its address and first publish date: only the title,
// description, "Updated" date and text change.

import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { postJsonLd } from "./blog-shared.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://muslim-matching.com";
const SHELL_SLUG = "muslim-marriage-apps"; // any post in the current shell works as the mould
const POSTS = join(ROOT, "src/posts");

const esc = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (x) => String(x).replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();
const longDate = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const PREFACE = `<!-- deen:preface -->
<p>﷽</p>
<p><em>In the name of Allah, the Most Merciful, the Bestower of Mercy.</em></p>
<p><em>We try to follow and explain from the Qur&#39;an and the authentic Hadith, upon the understanding of the three rightly-guided generations (the Salaf as-Salih). All good is from Allah alone, and any mistake or shortcoming is from ourselves.</em></p>
<!-- /deen:preface -->`;

// Questions under the "Frequently asked questions" heading become a FAQPage label, so
// search engines and AI answers can read each question with its answer.
function faqNode(body, url) {
  const i = body.search(/<h2[^>]*>\s*Frequently asked questions\s*<\/h2>/i);
  if (i < 0) return null;
  const qa = [];
  for (const m of body.slice(i).matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>\s*((?:<p>[\s\S]*?<\/p>\s*)+)/g)) qa.push({ "@type": "Question", name: strip(m[1]), acceptedAnswer: { "@type": "Answer", text: strip(m[2]) } });
  return qa.length ? { "@type": "FAQPage", "@id": url + "#faq", mainEntity: qa } : null;
}

function readPost(file) {
  const raw = readFileSync(join(POSTS, file), "utf8");
  const m = raw.match(/^<!--meta\s*([\s\S]*?)\s*-->\s*/);
  if (!m) throw new Error(`${file}: no <!--meta ... --> block`);
  const meta = JSON.parse(m[1]);
  for (const k of ["slug", "title", "description"]) if (!meta[k]) throw new Error(`${file}: meta.${k} is missing`);
  if (meta.title.length > 60) throw new Error(`${file}: title is ${meta.title.length} characters (60 at most)`);
  if (meta.description.length > 160) throw new Error(`${file}: description is ${meta.description.length} characters (160 at most)`);
  return { ...meta, body: raw.slice(m[0].length).trim() };
}

const setMeta = (h, attr, name, value) => h.replace(new RegExp(`(<meta ${attr}="${name}" content=")[^"]*"`), `$1${esc(value)}"`);

function build(p, shell, today) {
  const dir = join(ROOT, "blog", p.slug);
  const f = join(dir, "index.html");
  const isNew = !existsSync(f);
  let h = isNew ? shell : readFileSync(f, "utf8");
  const url = `${SITE}/blog/${p.slug}/`;
  const published = isNew ? (p.published || today) : (h.match(/<meta property="article:published_time" content="([^"]*)"/) || [])[1] || p.published || today;
  const modified = isNew ? published : (p.modified || today);
  const h1 = p.h1 || p.title;
  const mins = Math.max(3, Math.round(strip(p.body).split(" ").length / 220));

  h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(p.title)}</title>`);
  h = setMeta(h, "name", "description", p.description);
  h = h.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  h = setMeta(h, "property", "og:title", p.title);
  h = setMeta(h, "property", "og:description", p.description);
  h = setMeta(h, "property", "og:url", url);
  h = setMeta(h, "property", "article:published_time", published);
  h = setMeta(h, "name", "twitter:title", p.title);
  h = setMeta(h, "name", "twitter:description", p.description);

  const ld = postJsonLd({ slug: p.slug, title: h1, description: p.description, published, modified });
  const faq = faqNode(p.body, url);
  if (faq) ld["@graph"].push(faq);
  h = h.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">\n${JSON.stringify(ld).replace(/</g, "\\u003c")}\n</script>`);

  const line = `Guide &middot; ${mins} min read &middot; ${isNew ? "" : "Updated "}${longDate(modified)}`;
  const head = /(<div class="mono text-\[10px\][^>]*>)[^<]*(<\/div>\s*<h1 class="post-title[^>]*>)[^<]*(<\/h1>)/;
  if (!head.test(h)) throw new Error(`${p.slug}: article header not found`);
  h = h.replace(head, (w, a, b, c) => a + line + b + esc(h1) + c);

  const prose = /<div class="prose mx-auto mt-10 sm:mt-12">[\s\S]*?<\/div>(\s*)<!-- mm:related -->/;
  if (!prose.test(h)) throw new Error(`${p.slug}: article text block not found`);
  h = h.replace(prose, (w, gap) => `<div class="prose mx-auto mt-10 sm:mt-12">\n${PREFACE}\n\n${p.body}\n\n    </div>${gap}<!-- mm:related -->`);

  mkdirSync(dir, { recursive: true });
  writeFileSync(f, h);
  return { isNew, published, modified, mins, h1 };
}

// The post's card on the blog front page (the build sorts the cards into topic groups).
function card(p, r) {
  return `<a class="post-card block px-5 sm:px-8 py-6 transition-colors hover:bg-gray-50" data-slug="${p.slug}" data-date="${r.published}" href="/blog/${p.slug}/">
        <h3 class="display text-xl sm:text-2xl leading-tight" style="color:#1A1A2E">${esc(r.h1)}</h3>
        <p class="text-[15px] mt-2 leading-relaxed" style="color:#5A5A6E">${esc(p.card || p.description)}</p>
        <div class="mono text-[12px] mt-3" style="color:#5A5A6E;letter-spacing:0.06em;text-transform:uppercase">Guide &middot; ${r.mins} min read &middot; ${longDate(r.published)}</div>
      </a>`;
}

const today = (process.env.POST_DATE || new Date().toISOString().slice(0, 10)) + "T09:00:00.000Z";
const shell = readFileSync(join(ROOT, "blog", SHELL_SLUG, "index.html"), "utf8");
const indexFile = join(ROOT, "blog/index.html");
let index = readFileSync(indexFile, "utf8");
const done = [];
for (const file of readdirSync(POSTS).filter((x) => x.endsWith(".html")).sort()) {
  const p = readPost(file);
  const r = build(p, shell, today);
  const c = card(p, r);
  const old = new RegExp(`<a class="post-card[^>]*data-slug="${p.slug}"[\\s\\S]*?<\\/a>`);
  if (old.test(index)) index = index.replace(old, c);
  else if (index.includes("<!-- mm:list -->")) index = index.replace("<!-- mm:list -->", `<!-- mm:list -->\n      ${c}`);
  else throw new Error("blog/index.html: list marker not found");
  done.push(`${r.isNew ? "new    " : "updated"} /blog/${p.slug}/  (${r.mins} min, ${p.title.length}-character title)`);
}
writeFileSync(indexFile, index);
console.log(done.join("\n"));
