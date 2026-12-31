// Blog parts shared by the site build (reskin-blog.mjs) and Cadence's seo-publish
// (exported to mm-shell.ts by export-cadence.mjs). Point 54, 3 Dec 2026:
// - the blog loads the site's own CSS and fonts (no Tailwind CDN, no old fonts),
// - every post ends with a "Keep reading" box (3 close posts + one main page),
// - the blog front page has a keyword title and posts grouped by topic.
// The functions must not use anything outside themselves: they are copied to TypeScript as text.

export const BLOG_FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin /><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Amiri:wght@400;700&display=swap" rel="stylesheet" />`;

export const BLOG_STYLE = `<style>
  .display{font-family:'Plus Jakarta Sans',system-ui,sans-serif;font-weight:800;letter-spacing:-0.035em;}
  .serif{font-family:'Amiri',Georgia,serif;}
  .mono{font-family:ui-monospace,Menlo,monospace;}
  @media (min-width:640px){ .post-title{max-width:20ch;} }
  .prose{max-width:68ch;}
  .prose>*:first-child{margin-top:0;}
  .prose p{margin-top:1.2em;font-size:1.075rem;line-height:1.78;color:rgba(26,26,46,.68);}
  .prose strong{color:#1A1A2E;font-weight:700;}
  .prose em{font-style:italic;}
  .prose h2{font-family:'Plus Jakarta Sans',system-ui,sans-serif;font-weight:800;letter-spacing:-0.035em;font-size:clamp(1.5rem,3vw,2rem);line-height:1.15;margin-top:1.9em;color:#1A1A2E;}
  .prose h3{font-weight:700;font-size:1.2rem;line-height:1.3;margin-top:1.5em;color:#1A1A2E;}
  .prose ul,.prose ol{margin-top:1.2em;padding-left:1.35em;color:rgba(26,26,46,.68);}
  .prose ul{list-style:disc;} .prose ol{list-style:decimal;}
  .prose li{margin-top:.5em;font-size:1.075rem;line-height:1.7;}
  .prose li::marker{color:#1E3FF5;}
  .prose a{color:#1E3FF5;text-decoration:underline;text-underline-offset:2px;text-decoration-thickness:1px;}
  .prose a:hover{opacity:.8;}
  .prose blockquote{margin:1.7em 0;padding:1em 1.25em;background:#F4EFE3;border-left:3px solid #E84A78;border-radius:0 1rem 1rem 0;}
  .prose blockquote p{font-family:'Amiri',Georgia,serif;font-size:1.35rem;line-height:1.5;color:#1A1A2E;margin-top:0;}
  .prose blockquote p+p{margin-top:.5em;}
  .prose code{font-family:ui-monospace,Menlo,monospace;font-size:.88em;background:#F4EFE3;padding:.12em .4em;border-radius:6px;color:#1A1A2E;}
  .prose pre{background:#1A1A2E;color:#fff;padding:1.1em 1.3em;border-radius:1rem;overflow-x:auto;margin:1.5em 0;font-size:.86rem;}
  .prose pre code{background:none;padding:0;color:inherit;}
  .prose hr{border:none;border-top:1px solid #EAE3D3;margin:2.4em 0;}
  .prose img{border-radius:18px;margin:1.8em 0;}
  .prose table{width:100%;margin-top:1.5em;border-collapse:collapse;font-size:.95rem;}
  .prose th,.prose td{border-bottom:1px solid #EAE3D3;padding:.6em .5em;text-align:left;vertical-align:top;}
  .hadith{background:#F4EFE3;border-left:3px solid #E84A78;border-radius:1rem;padding:1.25rem 1.4rem;margin:1.7em 0;}
  .hadith .ar{font-family:'Amiri',Georgia,serif;direction:rtl;text-align:right;font-size:1.6rem;line-height:2.1;color:#1A1A2E;}
  .hadith .tr{font-style:italic;font-size:1.05rem;margin-top:.75rem;color:#1A1A2E;}
  .hadith .src{font-size:.75rem;letter-spacing:.04em;margin-top:.55rem;color:rgba(26,26,46,.55);}
  .post-list > .post-card + .post-card,#post-list > .post-card + .post-card{border-top:1px solid #EAE3D3;}
</style>`;

export const BLOG_INDEX = {
  title: "Nikah & Muslim Marriage Guides | Muslim Matching",
  desc: "Guides to nikah, mahr, walima and Muslim marriage, plus how to find a spouse the halal way. Written for Muslims who want to get married.",
  eyebrow: "Guides",
  h1: "Guides to nikah and Muslim marriage",
};

// The blog front page list, grouped by topic. cards: [{ slug, html }] in date order.
export function groupedPostList(cards) {
  const order = ["Finding a spouse", "Nikah and the wedding", "Marriage in Islam", "Learning about Islam", "Muslim population by place"];
  const groups = {};
  for (const c of cards) {
    const s = " " + String(c.slug).toLowerCase().replace(/-/g, " ") + " ";
    const t = /^ muslim population /.test(s) ? order[4]
      : / (apps?|matchmak\w*|matchmakers|salams|muslima|single|date|dating|chat|find|meeting|serious) /.test(s) ? order[0]
      : / (nikah|walima|mahr|dowry|wedding|ceremony|dua|dress|gifts) /.test(s) ? order[1]
      : / (marriage|marry|married|wife|love|mahram) /.test(s) ? order[2] : order[3];
    (groups[t] = groups[t] || []).push(c.html);
  }
  return order.filter((t) => groups[t]).map((t) => `<section class="mt-12 first:mt-0">
      <h2 class="display text-2xl sm:text-3xl px-1">${t}</h2>
      <div class="post-list panel mt-5 overflow-hidden">
      ${groups[t].join("\n      ")}
      </div>
    </section>`).join("\n    ");
}

// "Keep reading" box at the end of a post: the 3 closest posts + the main page for the topic.
// posts: [{ slug, title }] (titles already HTML-escaped, as in the blog index cards).
export function relatedBlock(slug, title, posts) {
  // Place pages ("Muslim population of ..."): the page builder names three places of the same country on
  // the page's card in the blog list (data-near). City pages (data-place="city") come in batches of many,
  // so other posts never show one here just because a word matches.
  const isPlace = /^muslim-population-/.test(String(slug));
  const own = posts.find((q) => q.slug === slug);
  const near = isPlace && own && own.html ? ((/data-near="([^"]*)"/.exec(own.html) || [])[1] || "").split(" ").filter(Boolean) : [];
  if (near.length) posts = posts.filter((q) => near.includes(q.slug));
  else if (!isPlace) posts = posts.filter((q) => !/data-place="city"/.test(q.html || ""));
  const toks = (x) => new Set(String(x).toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !["islam", "muslim", "muslims", "guide", "what", "with", "your", "from", "about", "clear"].includes(w)));
  const mine = toks(slug + " " + title);
  const scored = posts
    .filter((p) => p.slug !== slug)
    .map((p) => { let n = 0; for (const w of toks(p.slug + " " + p.title)) if (mine.has(w)) n++; return { p, n }; })
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n || a.p.slug.localeCompare(b.p.slug))
    .slice(0, 3);
  const s = " " + String(slug).toLowerCase().replace(/-/g, " ") + " ";
  const main = / (date|dating|chat|haram|halal) /.test(s) ? ["/halal-dating/", "What to do instead of halal dating"]
    : / (rishta|contract|nama|matchmak\w*|matchmakers|single|muslima|salams|apps?) /.test(s) ? ["/muslim-matrimony/", "A Muslim matrimony app that goes further than a biodata"]
    : / (nikah|walima|mahr|dowry|wedding|ceremony|dua|dress|gifts) /.test(s) ? ["/nikah-app/", "A nikah app that asks about the things that matter"]
    : ["/muslim-marriage-app/", "A Muslim marriage app made to get you married"];
  const items = scored.map(({ p }) => `<li><a class="card block px-5 py-4 font-semibold leading-snug hover:border-line2" href="/blog/${p.slug}/">${p.title}</a></li>`).join("\n      ");
  return `<!-- mm:related -->
<aside class="mt-12 mx-auto" style="max-width:68ch">
  <h2 class="display text-2xl">Keep reading</h2>
  ${items ? `<ul class="mt-5 grid gap-3">\n      ${items}\n  </ul>` : ""}
  <p class="mt-5 text-[15px] leading-relaxed text-ink/60">Looking for a spouse yourself? <a class="font-semibold text-ultra underline underline-offset-2" href="${main[0]}">${main[1]}</a>, or see <a class="font-semibold text-ultra underline underline-offset-2" href="/how-it-works/">how Muslim Matching works</a>.</p>
</aside>
<!-- /mm:related -->`;
}

// Google labels for one post: a BlogPosting tied to the site's one company (#org) and
// website (#website), plus the Home > Blog > post breadcrumb.
export function postJsonLd(o) {
  const site = "https://muslim-matching.com";
  const url = site + "/blog/" + o.slug + "/";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": url + "#post",
        headline: o.title,
        description: o.description,
        datePublished: o.published,
        dateModified: o.modified || o.published,
        inLanguage: "en",
        author: { "@id": site + "/#org" },
        publisher: { "@type": "Organization", "@id": site + "/#org", name: "Muslim Matching", logo: { "@type": "ImageObject", url: site + "/assets/logo.png", width: 240, height: 240 } },
        image: site + "/assets/og.jpg",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        isPartOf: { "@type": "Blog", "@id": site + "/blog/#blog", name: "Muslim Matching guides", url: site + "/blog/" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Muslim Matching", item: site + "/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: site + "/blog/" },
          { "@type": "ListItem", position: 3, name: o.title, item: url },
        ],
      },
    ],
  };
}
