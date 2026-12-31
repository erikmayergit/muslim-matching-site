// Gives the blog pages (written by Cadence's seo-publish) the new site menu, footer,
// end-of-article box and download buttons. Safe to run again: each block is wrapped in
// <!-- mm:x --> markers after the first run and replaced in place next time.
// Only the shell changes. Article text is never touched.

import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { header, footer, CTA_SCRIPT, storeButtons, APP_STORE_ID, IOS_LIVE, PLATFORM_FREE } from "./layout.mjs";
import { fixArticleLinks } from "./link-map.mjs";
import { REDIRECTS, fixMergedLinks } from "./redirects.mjs";
import { BLOG_FONTS, BLOG_STYLE, BLOG_INDEX, groupedPostList, relatedBlock, postJsonLd } from "./blog-shared.mjs";

const HEADER = `<!-- mm:header -->\n${header("/blog/")}\n<!-- /mm:header -->`;
const FOOTER = `<!-- mm:footer -->\n${footer()}\n<!-- /mm:footer -->`;
const SCRIPT = `<!-- mm:script -->\n${CTA_SCRIPT}\n<!-- /mm:script -->`;
const HEAD = (cssv) =>
  `<!-- mm:head -->${BLOG_FONTS}<link rel="stylesheet" href="/assets/site.css?v=${cssv}" />${IOS_LIVE ? `<meta name="apple-itunes-app" content="app-id=${APP_STORE_ID}" />` : ""}<!-- /mm:head -->`;

const POST_CTA = `<!-- mm:cta -->
<aside class="mt-12 mx-auto" style="max-width:68ch">
  <div class="panel p-8 sm:p-10 text-center">
    <div class="eyebrow">Muslim Matching</div>
    <h3 class="display text-2xl sm:text-3xl leading-tight mt-2">Check compatibility first, before her walī gets the call</h3>
    <p class="text-[15px] sm:text-base leading-relaxed mt-3 mx-auto text-muted" style="max-width:54ch">Muslim Matching is the middle path between photo dating apps and cold calls to a stranger's father. You never upload a photo, there is no open chat, AI checks every written message before delivery, and her walī's number is shared only after both say yes. ${PLATFORM_FREE}</p>
    <div class="mt-6">${storeButtons("blog_post_end", { center: true })}</div>
  </div>
</aside>
<!-- /mm:cta -->`;

// Blog front page top in the garden look (same block as pageHero in layout.mjs; <main> has side padding, so it is pulled out to the edges).
const INDEX_HERO = `<!-- mm:hero --><section class="page-hero grad garden-b under-nav -mx-4 sm:-mx-6" style="--gh:120px">
  <div class="mx-auto max-w-4xl px-6 pt-[124px] sm:pt-[150px] pb-[150px] sm:pb-[170px] text-center">
    <span class="pill">${BLOG_INDEX.eyebrow}</span>
    <h1 class="mt-5 font-display font-bold text-[2.2rem] leading-[1.05] sm:text-6xl text-white" style="text-wrap:balance;letter-spacing:-0.035em">${BLOG_INDEX.h1}</h1>
    <p class="mx-auto mt-5 sm:mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/85" style="text-wrap:pretty">${BLOG_INDEX.desc}</p>
    <div class="mt-8 on-brand">${storeButtons("blog_index", { center: true })}</div>
  </div>
</section><!-- /mm:hero -->`;

const INDEX_BUTTONS = `<!-- mm:index-cta --><div class="mt-7">${storeButtons("blog_index", { center: true })}</div><!-- /mm:index-cta -->`;

function swap(html, name, firstRunRe, block) {
  const marked = new RegExp(`<!-- mm:${name} -->[\\s\\S]*?<!-- /mm:${name} -->`);
  if (marked.test(html)) return html.replace(marked, block);
  return firstRunRe.test(html) ? html.replace(firstRunRe, block) : html;
}

const esc = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// The old head pulled Tailwind from a CDN plus four font families. The site's own CSS
// (built with the blog in Tailwind's content list) and one font link replace them.
function slimHead(h, extra = "") {
  h = h.replace(/<link rel="preconnect" href="https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|api\.fontshare\.com)"[^>]*>\n?/g, "");
  h = h.replace(/<link href="https:\/\/api\.fontshare\.com[^>]*>\n?/g, "");
  h = h.replace(/<link href="https:\/\/fonts\.googleapis\.com\/css2\?family=Mona\+Sans[^>]*>\n?/g, "");
  h = h.replace(/<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>\n?/g, "");
  h = h.replace(/<style>\s*#post-list > \.post-card \+ \.post-card\{[^}]*\}\s*<\/style>\n?/g, "");
  h = h.replace(/<link rel="stylesheet" href="\/assets\/legal\.css[^>]*>\n?/g, "");
  const style = `<!-- mm:style -->${BLOG_STYLE}${extra}<!-- /mm:style -->`;
  if (/<!-- mm:style -->/.test(h)) return h.replace(/<!-- mm:style -->[\s\S]*?<!-- \/mm:style -->/, style);
  return h.replace(/<style>\s*:root\{ --ink:[\s\S]*?<\/style>/, style);
}

// Posts listed on the blog index: [{ slug, date, title, html }] newest first.
function readIndexCards(indexHtml) {
  const out = [];
  for (const m of indexHtml.matchAll(/<a class="post-card[\s\S]*?<\/a>/g)) {
    const html = m[0];
    const slug = (html.match(/data-slug="([^"]*)"/) || [])[1];
    const date = (html.match(/data-date="([^"]*)"/) || [])[1] || "";
    const title = ((html.match(/<h3[^>]*>([\s\S]*?)<\/h3>/) || [])[1] || "").trim();
    if (slug) out.push({ slug, date, title, html });
  }
  return out.sort((a, b) => b.date.localeCompare(a.date));
}

function upgradeIndex(h, cards) {
  const { title, desc, eyebrow, h1 } = BLOG_INDEX;
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  h = h.replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*"/g, `$1${esc(desc)}"`);
  h = h.replace(/(<meta (?:property|name)="(?:og:title|twitter:title)" content=")[^"]*"/g, `$1${esc(title)}"`);
  h = h.replace(/<div class="mono text-\[11px\] mb-3"[^>]*>[^<]*<\/div>\s*<h1[^>]*>[^<]*<\/h1>\s*<p[^>]*>[^<]*<\/p>/,
    `<div class="eyebrow">${eyebrow}</div>\n    <h1 class="display text-4xl sm:text-5xl leading-tight mt-2">${h1}</h1>\n    <p class="lead mt-4 mx-auto" style="max-width:52ch">${esc(desc)}</p>`);
  const list = `<!-- mm:list -->\n    ${groupedPostList(cards)}\n    <!-- /mm:list -->`;
  if (/<!-- mm:list -->/.test(h)) return h.replace(/<!-- mm:list -->[\s\S]*?<!-- \/mm:list -->/, list);
  return h.replace(/<div id="post-list"[^>]*>[\s\S]*?<\/a>\s*<\/div>(?=\s*<\/section>\s*<\/main>)/, list);
}

function upgradePost(h, slug, cards) {
  // Google labels: one BlogPosting tied to the site's company, plus a breadcrumb.
  h = h.replace(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/, (whole, json) => {
    let o; try { o = JSON.parse(json); } catch { return whole; }
    if (o["@graph"]) return whole;
    return `<script type="application/ld+json">\n${JSON.stringify(postJsonLd({ slug, title: o.headline, description: o.description, published: o.datePublished, modified: o.dateModified })).replace(/</g, "\\u003c")}\n</script>`;
  });
  // A one-word headline ("Nikah") becomes the page title, so the H1 says what the page is about.
  const t = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  h = h.replace(/(<h1 class="post-title[^"]*"[^>]*>)([^<]*)(<\/h1>)/, (w, a, txt, b) =>
    txt.trim().split(/\s+/).length <= 2 && t ? a + t.split(/ [|—] /)[0].trim() + b : w);
  const me = cards.find((c) => c.slug === slug);
  const block = relatedBlock(slug, me ? me.title : slug, cards);
  if (/<!-- mm:related -->/.test(h)) return h.replace(/<!-- mm:related -->[\s\S]*?<!-- \/mm:related -->/, block);
  return h.replace("<!-- mm:cta -->", `${block}\n<!-- mm:cta -->`);
}

export function reskinBlog(root, cssv) {
  const dir = join(root, "blog");
  if (!existsSync(dir)) return 0;
  const files = [join(dir, "index.html")];
  const slugs = new Set();
  for (const slug of readdirSync(dir)) {
    const f = join(dir, slug, "index.html");
    if (Object.hasOwn(REDIRECTS, slug)) continue;
    if (existsSync(f)) { files.push(f); slugs.add(slug); }
  }
  const cards = readIndexCards(readFileSync(files[0], "utf8")).filter((c) => !Object.hasOwn(REDIRECTS, c.slug));
  let n = 0;
  for (const f of files) {
    let h = readFileSync(f, "utf8");
    const before = h;
    const slug = f === files[0] ? null : f.split("/").slice(-2)[0];
    h = slimHead(h);
    h = fixArticleLinks(h, slugs);
    if (slug) h = fixMergedLinks(h);
    // Site menu: the first <header> with the old floating-nav classes (the article's own <header> stays).
    h = swap(h, "header", /<header class="px-3 sm:px-4 md:px-6 pt-3[^"]*">[\s\S]*?<\/header>/, HEADER);
    h = swap(h, "footer", /<footer class="px-3 sm:px-4 md:px-6 pb-10[^"]*">[\s\S]*?<\/footer>/, FOOTER);
    h = swap(h, "cta", /<aside class="mt-12 mx-auto" style="max-width:68ch">[\s\S]*?<\/aside>/, POST_CTA);
    h = swap(h, "index-cta", /<a href="\/" class="inline-block mt-6[^"]*"[^>]*>Subscribe[^<]*<\/a>/, INDEX_BUTTONS);
    h = /<!-- mm:head -->/.test(h)
      ? h.replace(/<!-- mm:head -->[\s\S]*?<!-- \/mm:head -->/, HEAD(cssv))
      : h.replace("</head>", `${HEAD(cssv)}\n</head>`);
    h = /<!-- mm:script -->/.test(h)
      ? h.replace(/<!-- mm:script -->[\s\S]*?<!-- \/mm:script -->/, SCRIPT)
      : h.replace("</body>", `${SCRIPT}\n</body>`);
    h = slug ? upgradePost(h, slug, cards) : upgradeIndex(h, cards);
    if (!slug) h = swap(h, "hero", /<section class="max-w-3xl mx-auto pt-12 sm:pt-16 text-center fade-up">[\s\S]*?<\/section>/, INDEX_HERO);
    if (h !== before) {
      writeFileSync(f, h);
      n++;
    }
  }
  return n;
}

// ── Legal and support pages (privacy, terms, eula, child-safety, support) ──
// Hand-written pages in the old blog template. They get the same shell as the blog:
// site menu, site footer, the site's own CSS and font. The words are never touched.
// Safe to run again (same <!-- mm:x --> markers). After editing one of these pages,
// run `npm run build`: Tailwind reads them (src/tailwind.config.cjs) for their classes.
export const LEGAL_PAGES = ["privacy", "terms", "eula", "child-safety", "support"];

const LEGAL_STYLE = `<style>
  .legal{max-width:72ch;}
  .legal h1,.legal h2,.legal h3{text-wrap:balance;}
  .legal p,.legal li{text-wrap:pretty;overflow-wrap:break-word;}
  .legal h2,.legal h3{scroll-margin-top:6rem;}
  .legal a{overflow-wrap:anywhere;}
  .legal ul{list-style:disc;}
  .legal ol{list-style:decimal;}
  .legal ul ul,.legal ol ul{list-style:circle;margin-top:.5em;}
  .legal blockquote{border-left-color:#1E3FF5;}
  .legal blockquote p{font-family:'Plus Jakarta Sans',system-ui,sans-serif;font-size:1.075rem;line-height:1.7;color:#1A1A2E;}
  .legal blockquote p+p{margin-top:.6em;}
  .legal table{width:100%;border-collapse:collapse;margin-top:1.4em;font-size:.97rem;line-height:1.6;}
  .legal th,.legal td{text-align:left;vertical-align:top;padding:.65em .75em;border-bottom:1px solid #EAE3D3;overflow-wrap:break-word;}
  .legal th{background:#F4EFE3;color:#1A1A2E;font-weight:600;}
  .legal td{color:rgba(26,26,46,.68);}
  .legal mark.open-marker{background:#FFF4CC;color:#1A1A2E;padding:.05em .3em;border-radius:4px;outline:1px dashed #C99A00;}
  @media (max-width:639px){
    .legal table,.legal thead,.legal tbody,.legal tr,.legal th,.legal td{display:block;width:100%;}
    .legal thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;}
    .legal tr{border:1px solid #EAE3D3;border-radius:14px;padding:.35em .9em;margin-top:.9em;}
    .legal td{border:none;padding:.4em 0;}
    .legal td::before{content:attr(data-label);display:block;font-family:ui-monospace,Menlo,monospace;font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;color:#1E3FF5;margin-bottom:.15em;}
  }
</style>`;

export function reskinLegal(root, cssv) {
  let n = 0;
  for (const name of LEGAL_PAGES) {
    const f = join(root, name + ".html");
    if (!existsSync(f)) continue;
    let h = readFileSync(f, "utf8");
    const before = h;
    h = slimHead(h, LEGAL_STYLE);
    h = swap(h, "header", /<header class="px-3 sm:px-4 md:px-6 pt-3[^"]*">[\s\S]*?<\/header>/, `<!-- mm:header -->\n${header("/" + name)}\n<!-- /mm:header -->`);
    h = swap(h, "footer", /<footer class="px-3 sm:px-4 md:px-6 pb-10[^"]*">[\s\S]*?<\/footer>/, FOOTER);
    h = /<!-- mm:head -->/.test(h)
      ? h.replace(/<!-- mm:head -->[\s\S]*?<!-- \/mm:head -->/, HEAD(cssv))
      : h.replace("</head>", `${HEAD(cssv)}\n</head>`);
    h = /<!-- mm:script -->/.test(h)
      ? h.replace(/<!-- mm:script -->[\s\S]*?<!-- \/mm:script -->/, SCRIPT)
      : h.replace("</body>", `${SCRIPT}\n</body>`);
    if (h !== before) {
      writeFileSync(f, h);
      n++;
    }
  }
  return n;
}
