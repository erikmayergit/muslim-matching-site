// Extra files the build writes next to the sitemap (19 Dec 2026, from the two
// "How to market your app" articles Erik picked):
// - llms.txt: a plain list of our pages for AI assistants,
// - feed.xml: news feed (RSS) of the blog posts,
// - the IndexNow key file, so Bing and others accept "this page changed" messages.
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { SITE, BRAND, PLATFORM_FREE } from "./layout.mjs";
import { REDIRECTS } from "./redirects.mjs";

// Public by design: the file only proves that we own the site.
const INDEXNOW_KEY = "c0905a84084344eb9d58c32f53d36702";

const ENT = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };
const plain = (x) => x.replace(/&(amp|lt|gt|quot|#39);/g, (m) => ENT[m]).trim();
const xml = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pick = (h, re) => plain((h.match(re) || [])[1] || "");

export function readPosts(root) {
  const dir = join(root, "blog");
  return readdirSync(dir)
    .filter((s) => existsSync(join(dir, s, "index.html")) && !Object.hasOwn(REDIRECTS, s))
    .map((slug) => {
      const h = readFileSync(join(dir, slug, "index.html"), "utf8");
      return {
        slug,
        url: `${SITE}/blog/${slug}/`,
        title: pick(h, /<title>([^<]*)<\/title>/).replace(/ \| Muslim Matching$/, ""),
        desc: pick(h, /<meta name="description" content="([^"]*)"/),
        date: pick(h, /article:published_time" content="([^"]+)"/),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

// Place pages ("Muslim population of ...") come in batches of many. They stay out of the news feed
// and get their own list in llms.txt, so they never push the normal articles out.
const isPlace = (p) => /\/blog\/muslim-population-/.test(p.url);

export function writeExtras(root, pages) {
  const posts = readPosts(root);
  const main = pages
    .filter((p) => !p.noindex)
    .map((p) => {
      const f = join(root, p.path === "/" ? "" : p.path, "index.html");
      const h = readFileSync(f, "utf8");
      return `- [${pick(h, /<title>([^<]*)<\/title>/)}](${SITE}${p.path}): ${pick(h, /<meta name="description" content="([^"]*)"/)}`;
    });
  writeFileSync(
    join(root, "llms.txt"),
    `# ${BRAND}

> Muslim Matching is the middle path between photo dating apps and cold calls to a stranger's father. You never upload a photo and there is no open chat. Matched users ask and answer guided written questions across five stages checked by AI before delivery, and her walī's number is shared only after both say yes so attraction and chemistry are checked last, in person, with her family. ${PLATFORM_FREE}

The full name is "Muslim Matching: Nikah App". Boring Businesses, LLC (Delaware, USA) runs it. Apps and websites with a similar name are not connected to it.

## The app

${main.join("\n")}

## Guides

${posts.filter((p) => !isPlace(p)).map((p) => `- [${p.title}](${p.url}): ${p.desc}`).join("\n")}

## Muslim population by place

${posts.filter(isPlace).map((p) => `- [${p.title}](${p.url}): ${p.desc}`).join("\n")}
`,
  );
  writeFileSync(
    join(root, "feed.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${BRAND} guides</title>
<link>${SITE}/blog/</link>
<description>Guides to nikah and Muslim marriage.</description>
<language>en</language>
<atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
${posts.filter((p) => p.date && !isPlace(p)).slice(0, 30).map((p) => `<item><title>${xml(p.title)}</title><link>${p.url}</link><guid>${p.url}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${xml(p.desc)}</description></item>`).join("\n")}
</channel>
</rss>
`,
  );
  writeFileSync(join(root, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY);
}
