// Link check. Run: npm run links
// Stops with an error on a broken internal link. Lists posts no article links to,
// posts with fewer than 3 links in the text, and phrases that could become a link.
// It only reports: it never changes a page.
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { readPosts } from "./extras.mjs";
import { REDIRECTS } from "./redirects.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const posts = readPosts(ROOT);
const xmlUrls = [...readFileSync(join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>https:\/\/muslim-matching\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
const fileOf = (p) => {
  const c = p.endsWith("/") ? [join(ROOT, p, "index.html")] : [join(ROOT, p), join(ROOT, p + ".html"), join(ROOT, p, "index.html")];
  return c.find((f) => existsSync(f) && statSync(f).isFile());
};
const broken = [], old = [], into = Object.fromEntries(posts.map((p) => [p.slug, new Set()])), few = [], ideas = [];
const PHRASES = { "what-is-a-wali": /\bwal[iī]\b/i, istikhara: /\bistikhara\b/i, "mahr-islam": /\bmahr\b/i, "nikah-ceremony": /\bnikah ceremony\b/i, "can-a-muslim-marry-a-christian": /\bPeople of the Book\b/i, "ramadan-2027": /\bRamadan\b/, "questions-to-ask-before-marriage-islam": /\bquestions to ask\b/i };

for (const path of xmlUrls) {
  const f = fileOf(path);
  if (!f) { broken.push(`sitemap -> ${path}`); continue; }
  const html = readFileSync(f, "utf8");
  for (const m of html.matchAll(/<a [^>]*href="(?:https:\/\/muslim-matching\.com)?(\/[^"#?]*)[^"]*"/g)) {
    if (!fileOf(m[1])) broken.push(`${path} -> ${m[1]}`);
    const s = (m[1].match(/^\/blog\/([^/]+)\//) || [])[1];
    if (s && Object.hasOwn(REDIRECTS, s)) old.push(`${path} -> ${m[1]}`);
  }
  const slug = (path.match(/^\/blog\/([^/]+)\/$/) || [])[1];
  if (!slug) continue;
  const a = html.indexOf('<div class="prose'), b = html.indexOf("<!-- mm:related -->");
  const text = html.slice(a, b > a ? b : undefined);
  const links = [...text.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]);
  for (const l of links) { const s = (l.match(/^\/blog\/([^/]+)\//) || [])[1]; if (s && s !== slug && into[s]) into[s].add(slug); }
  if (new Set(links).size < 3) few.push(`${slug} (${new Set(links).size})`);
  for (const [to, re] of Object.entries(PHRASES)) if (to !== slug && into[to] && !links.includes(`/blog/${to}/`) && re.test(text.replace(/<[^>]+>/g, " "))) ideas.push(`${slug} -> ${to}`);
}
const orphans = posts.filter((p) => !into[p.slug].size).map((p) => p.slug);
const show = (t, l) => console.log(`\n${t}: ${l.length}${l.length ? "\n  " + l.join("\n  ") : ""}`);
show("Broken links", [...new Set(broken)]);
show("Links to a moved page", [...new Set(old)]);
show("Posts no other article links to", orphans);
show("Posts with fewer than 3 links in the text", few);
show("Ideas for new links (for a person to check)", ideas);
if (broken.length) process.exit(1);
