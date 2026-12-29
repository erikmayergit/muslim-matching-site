// Page content for the static marketing pages of muslim-matching.com.
//
// VOICE (v5, 26 Dec 2026, locked 25 Dec Strategy Manifesto + L-05 + GL-007).
// Plain, concrete words, full sentences, zero praise words (no "best", "serious", "safe", "clean"),
// zero em dashes, zero en dashes. Every core page frames the middle path: Path 1 (photo and chat
// apps, even with a chaperone) vs Path 2 (profile straight to her walī) vs Path 3 (Muslim Matching:
// compatibility first, attraction and chemistry last in person with her walī).
//
// FACTS (must match the live app): 18+. You never upload a photo (drawn, eyeless figures). No open
// chat, no calls. Up to 5 requests every 12 hours free (25 every 12 hours with Premium). Mutual
// request = match, full profiles unlock.
// Live v2 vetting (GameStages.tsx): 5 stages in order (deal breakers, worldview, marriage views,
// lifestyle, next steps). In each round, you pick 3 questions for your match to answer in writing
// (from our list or your own, max 60 chars), and your match picks 3 for you. You never answer your
// own questions. Rate each answer privately good / neutral / bad on a 24-hour clock. Automated rules
// and AI check every written submission before delivery and block flirting, phone numbers, social
// handles, links, plans to meet, or anything explicit or abusive. After stage 5: review notes and
// decide; only when both say yes does the brother receive her walī's name and phone number. Invite
// link (/v/...) lets two people who met offline run the same five stages. Report + block. No ads,
// no tracking in the app. 8 languages.
// PRICING POLICY (approved 26 Dec 2026): US Premium prices ($14.99 to $99.99) appear ONLY on /faq/
// and /is-muslim-matching-legit/ for search and AI transparency; no prices on other pages.
// Competitor names only on /compare-muslim-marriage-apps/ and src/rivals.mjs. No invented numbers.
// HADITH: only checked sources per GL-007, with exact reference.

import { rivalPages, RIVAL_LINKS } from "./rivals.mjs";
import { growthPages } from "./growth-pages.mjs";
import { wave2Pages } from "./wave2-pages.mjs";
import { moneyPages, MONEY_PAGE_LINKS } from "./money-pages.mjs";
import { toolPages, TOOL_LINKS } from "./tools-pages.mjs";
import { wave5ToolPages, WAVE5_TOOL_LINKS } from "./wave5-tools.mjs";
import { wave6ToolPages, WAVE6_TOOL_LINKS } from "./wave6-tools.mjs";
import { wave6GlossaryPages } from "./wave6-glossary.mjs";
import { wave7ToolPages, WAVE7_TOOL_LINKS } from "./wave7-tools.mjs";
import { wave7EidPages } from "./wave7-eid.mjs";
import { wave7GuidePages } from "./wave7-guides.mjs";
import { wave8ToolPages, WAVE8_TOOL_LINKS } from "./wave8-tools.mjs";
import { wave8GuidePages } from "./wave8-guides.mjs";
import { wave9ToolPages, WAVE9_TOOL_LINKS } from "./wave9-tools.mjs";
import { wave9GlossaryPages } from "./wave9-glossary.mjs";
import { wave9GuidePages, WAVE9_MONEY_LINKS } from "./wave9-guides.mjs";
import {
  SITE, BRAND, WEB_APP, APP_STORE_ID, IOS_LIVE, PLATFORM_FREE, esc, storeButtons, faqBlock, faqSchema, ctaBand, pageHero,
  breadcrumbSchema, arrowIcon, appStoreUrl, playUrl, webAppUrl, sparkles, heroGlow,
} from "./layout.mjs";

// Old picture names point at the pages of the new app design (final pass, 29 Dec 2026).
const NEW_SCREEN = { "01-browse": "browse", "02-matches": "matches", "03-full-profile": "profile", "04-avatar": "nos", "05-safety": "safety", "06-features": "order", "game-answer": "answer", "game-ask": "pick", "game-map": "map", "game-notes": "notes", "game-rate": "read", "game-round-done": "round", "game-wali": "wali" };
const IMG = (name, alt, cls = "", eager = false) =>
  `<img src="/assets/garden/${NEW_SCREEN[name] || name}.webp" alt="${esc(alt)}" width="660" height="1434" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" class="block w-full h-auto ${cls}" />`;
// Pages of the new app design (final pass, 29 Dec 2026; made by its shoot.mjs), 660 x 1434.
const GIMG = (name, alt, eager = false) =>
  `<img src="/assets/garden/${name}.webp" alt="${esc(alt)}" width="660" height="1434" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" class="block w-full h-auto" />`;
const PIECE = (name, alt) => `<img src="/assets/pieces/${name}.webp" alt="${esc(alt)}" loading="lazy" decoding="async" />`;

const check = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E3FF5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="shrink-0 mt-0.5"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;

// One app, one company, one website: every page points at the same @id, so search engines see
// a single app instead of one per page (schema skill review, 3 Dec 2026).
const ORG_ID = SITE + "/#org";
const PLAY_PAGE = "https://play.google.com/store/apps/details?id=com.muslimmatching.app";
const APP_SCHEMA = {
  "@type": ["MobileApplication", "WebApplication"],
  "@id": SITE + "/#app",
  name: BRAND,
  alternateName: "Muslim Matching: Nikah App",
  sameAs: [PLAY_PAGE, ...(IOS_LIVE ? [`https://apps.apple.com/app/id${APP_STORE_ID}`] : [])],
  operatingSystem: "iOS, Android, Web",
  applicationCategory: "LifestyleApplication",
  url: SITE + "/",
  publisher: { "@id": ORG_ID },
  downloadUrl: [...(IOS_LIVE ? [`https://apps.apple.com/app/id${APP_STORE_ID}`] : []), "https://play.google.com/store/apps/details?id=com.muslimmatching.app", WEB_APP],
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: "The middle path between photo dating apps and cold calls to a stranger's father. You never upload a photo, there is no open chat, AI checks every written message before delivery, and her walī’s contact unlocks only after both say yes.",
  inLanguage: ["en", "ar", "ur", "tr", "id", "fr", "es", "de"],
};
const ORG_SCHEMA = {
  "@type": "Organization", "@id": ORG_ID, name: BRAND, url: SITE + "/",
  logo: { "@type": "ImageObject", url: SITE + "/assets/logo.png", width: 240, height: 240 },
  email: "support@muslim-matching.com",
  legalName: "Boring Businesses, LLC",
  address: { "@type": "PostalAddress", streetAddress: "131 Continental Dr, Suite 305", addressLocality: "Newark", addressRegion: "DE", postalCode: "19713", addressCountry: "US" },
  sameAs: [PLAY_PAGE, "https://www.youtube.com/@muslimmatching"],
};
const SITE_SCHEMA = { "@type": "WebSite", "@id": SITE + "/#website", name: BRAND, alternateName: "muslim-matching.com", url: SITE + "/", publisher: { "@id": ORG_ID } };

// Real topics from the app's question list (src/features/vetting/schema.ts, p1..p5 presets).
const ROUNDS = [
  ["Deal breakers", ["polygyny", "hijra", "living with in-laws", "when to have children", "career or home", "the mahr"]],
  ["Worldview", ["which hadith you accept", "scholars you follow", "who decides what in a marriage", "friends and non-mahrams", "feminism"]],
  ["Marriage views", ["how many kids, and when", "who does what at home", "the families you come from", "views on divorce"]],
  ["Lifestyle", ["money and work", "kids' schooling", "social media at home", "family visits", "travel"]],
  ["Next steps", ["how the walī gets involved", "wedding style", "nikah conditions", "telling the families", "the timing"]],
];

// ── Home blocks (look v3: the 9dcreatornetwork.com landing page, light mode) ──
const checkSm = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1E3FF5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const checkLi = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E3FF5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="shrink-0 mt-1"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const checks = (items, cls = "text-base text-ink/65") =>
  `<ul class="mt-6 space-y-3">${items.map((t) => `<li class="flex items-start gap-3 ${cls}">${checkLi}<span>${t}</span></li>`).join("")}</ul>`;
const sep = `<div aria-hidden="true" class="mx-auto h-px max-w-6xl" style="background:linear-gradient(90deg,transparent,rgba(11,13,16,.1),transparent)"></div>`;

// Centered section head, as on the 9D page.
const sectionHead = (eyebrow, title, sub) => `<div class="mx-auto max-w-3xl text-center" data-reveal>
    <p class="eyebrow">${eyebrow}</p>
    <h2 class="h-sec mt-3">${title}</h2>
    ${sub ? `<p class="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-ink/55" style="text-wrap:pretty">${sub}</p>` : ""}
  </div>`;

// A phone on the store-picture colour with the garden under it, clipped at the bottom, with an optional floating card.
// g = one of the 21 Dec app pages in assets/garden; s = which slice of the blue-to-rose colour (s1..s4).
const phoneStage = (img, alt, piece, pieceAlt, { tilt = "0deg", card = "left-4 bottom-8 w-[62%]", cardTilt = "-3deg", h = "h-[440px] sm:h-[480px]", g = false, s = "s1", cardHtml = "" } = {}) => `<div class="stage ${s} ${h}">
    <div class="absolute left-1/2 top-10 w-[230px] sm:w-[250px] -translate-x-1/2" style="transform:translateX(-50%) rotate(${tilt})"><div class="phone ${g ? "np" : ""}">${g ? GIMG(img, alt) : IMG(img, alt)}</div></div>
    ${cardHtml ? `<div class="float-card ${card}" style="transform:rotate(${cardTilt})">${cardHtml}</div>` : piece ? `<div class="float-card ${card}" style="transform:rotate(${cardTilt})">${PIECE(piece, pieceAlt)}</div>` : ""}
  </div>`;

const appWindow = (title, inner) => `<div class="window"><div class="window-bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span>${title}</span></div>${inner}</div>`;

// One row: text on one side, picture on the other. Rows alternate the background.
const row = ({ eyebrow, num, badge, meta, title, h = "h3", body = "", points, visual, flip = false, alt = false, id = "" }) => `<section ${id ? `id="${id}" ` : ""}class="py-14 sm:py-16 ${alt ? "bg-alt" : ""}">
  <div class="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
    <div class="min-w-0 ${flip ? "lg:order-2" : ""}" data-reveal>
      <div class="flex flex-wrap items-center gap-3">${num ? `<span class="num" aria-hidden="true">${num}</span><span class="sr-only">${eyebrow}</span>` : `<p class="eyebrow">${eyebrow}</p>`}${badge ? `<span class="badge">${badge}</span>` : ""}${meta ? `<span class="text-xs text-ink/45">${meta}</span>` : ""}</div>
      <${h} class="h-row mt-4">${title}</${h}>
      ${body}
      ${points ? checks(points) : ""}
    </div>
    <div class="min-w-0 ${flip ? "lg:order-1" : ""}" data-reveal="2">${visual}</div>
  </div>
</section>`;

const appleSm = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.14-2.77.83-3.49.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.72c1.25-.02 2.04-1.13 2.8-2.25.88-1.29 1.24-2.54 1.26-2.6-.03-.01-2.42-.93-2.45-3.71zM14.07 5.85c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.77-.97 2.82 1.03.08 2.07-.52 2.71-1.28z"/></svg>`;
const androidSm = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 9.48l1.84-3.18a.38.38 0 0 0-.66-.38l-1.86 3.22a11.5 11.5 0 0 0-9.84 0L5.22 5.92a.38.38 0 0 0-.66.38l1.84 3.18A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"/></svg>`;
const globeSm = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`;
const osIcon = (svg) => `<span class="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 text-white">${svg}</span>`;

// Home top, in the look of store picture 1 and 2: the colour, the couple in the sun on the garden path,
// the app's stage map in a tilted phone. The words are the ones approved on 26 Dec.
const hero = () => `<section id="top" class="hero grad garden-b under-nav">
  <div class="wrap grid items-end gap-x-8 lg:grid-cols-[1.22fr_.78fr]">
    <div class="hero-copy text-center lg:text-left">
      <h1 class="font-display font-bold text-white text-[2.5rem] leading-[1] sm:text-7xl lg:text-[4rem] xl:text-[4.5rem]" style="letter-spacing:-0.04em">Check <em class="k">compatibility</em> first.<span class="mt-4 sm:mt-5 block text-[1.3rem] leading-[1.16] sm:text-4xl lg:text-[2.1rem]" style="letter-spacing:-0.03em;text-wrap:balance">Leave attraction and chemistry for in person, with her <em class="k">walī</em>.</span></h1>
      <p class="mx-auto lg:mx-0 mt-5 sm:mt-6 max-w-xl text-[15px] sm:text-lg leading-relaxed text-white/85" style="text-wrap:pretty">Muslim Matching is the middle path between photo dating apps and cold calls to a stranger's father. You never upload a photo and there is no open chat. Matched users ask and answer guided written questions checked by AI before delivery, and her walī's number is shared only after both say yes.</p>
      <div class="mt-7 sm:mt-8 on-brand"><div class="lg:hidden">${storeButtons("hero", { center: true })}</div><div class="hidden lg:block">${storeButtons("hero_d")}</div></div>
      <p class="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-white/75">${osIcon(appleSm)}${osIcon(androidSm)}${osIcon(globeSm)} <span>${PLATFORM_FREE} All five stages to her walī's number are free. 18+.</span></p>
      <p class="mt-3 text-sm text-white/75">Not ready to join yet? <a href="/tools/" class="font-bold text-white underline underline-offset-4 decoration-white/50 hover:decoration-white">Try our free pre-marriage tools &rarr;</a></p>
    </div>
    <div class="hero-art" data-reveal>
      <div class="sun hero-sun" aria-hidden="true"></div>
      <img class="hero-couple" src="/assets/garden/couple-walk.webp" alt="A drawn brother and sister, without faces, walking a garden path side by side" width="528" height="900" fetchpriority="high" decoding="async" />
      <div class="hero-phone"><div class="phone np">${GIMG("map", "The five stages of the vetting in the app, drawn as a garden path from deal breakers to nikah", true)}</div></div>
    </div>
  </div>
</section>`;

const FACTS = [
  ["0", "photos uploaded", "You never upload a photo. Profiles show a drawn, eyeless figure built from real details: covering or beard, height, build, hair and skin."],
  ["0", "open chat", "No open chat and no calls. Matched users communicate only through guided written Q&amp;A checked by AI before delivery."],
  ["1st", "compatibility", "Stage 1 puts deal breakers on the table immediately: polygyny, hijra, children, living with in-laws, work and home, and the mahr."],
  ["Last", "attraction &amp; walī", "Her walī's number is shared only after both say yes. Attraction and chemistry are checked in person with her family."],
];
const STEPS3 = [
  ["matches", "s1", "Match", "No photos. When you both send a request, it is a match.", "The matches list in the app"],
  ["read", "s2", "Vet", "Five stages of written questions. You rate each answer in private.", "Reading a written answer in the app and rating it"],
  ["wali", "s4", "Connect", "Both say yes, and her walī’s contact unlocks. You write to him.", "The app page that shows her walī’s contact after both said yes"],
];
const facts = `<div class="wrap py-10 sm:py-14">
  <ol class="grid gap-4 sm:gap-5 md:grid-cols-3">
  ${STEPS3.map(([img, sl, w, d, alt], i) => `<li class="card overflow-hidden !p-0 flex md:block" data-reveal="${i + 1}">
    <div class="stage ${sl} !rounded-none shrink-0 w-[128px] h-[150px] md:w-auto md:h-[250px]"><div class="absolute left-1/2 top-4 md:top-7 w-[96px] md:w-[190px] -translate-x-1/2"><div class="phone np">${GIMG(img, alt)}</div></div></div>
    <div class="p-5 md:p-7 flex flex-col justify-center"><div class="flex items-center gap-3"><span class="num" aria-hidden="true">${i + 1}</span><h2 class="font-display font-bold text-ink text-3xl md:text-4xl" style="letter-spacing:-0.04em">${w}</h2></div><p class="mt-3 text-[15px] md:text-base leading-relaxed text-ink/70">${d}</p></div>
  </li>`).join("\n  ")}
  </ol>
</div>`;

// The three paths (locked strategy, 25 Dec): two broken orders, then ours. The order lists under each
// name are the manifesto's own steps in a few words.
const xMark = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
const okMark = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const order = (steps, ours = false) => `<ol class="order ${ours ? "ours" : ""}">${steps.map((t, i) => `<li${!ours && i === steps.length - 1 ? ' class="bad"' : ""}><span>${ours ? (i === steps.length - 1 ? okMark : i + 1) : i === steps.length - 1 ? xMark : i + 1}</span>${t}</li>`).join("")}</ol>`;
const broke = `<section class="pt-6 pb-16 sm:pt-10 sm:pb-24">
  <div class="wrap">
    <div class="max-w-3xl" data-reveal>
      <p class="eyebrow">Why most searches break down</p>
      <h2 class="h-sec mt-4">Practising Muslims are stuck between two broken options. We built the <em class="k">middle path</em>.</h2>
    </div>
    <div class="mt-12 grid gap-5 lg:grid-cols-3 lg:items-stretch">
      <div class="card p-7 flex flex-col" data-reveal="1">
        <p class="text-xs font-bold uppercase tracking-wider text-rose">Path 1 · Backwards order</p>
        <h3 class="mt-3 font-display text-2xl font-bold tracking-tight">Photo and chat apps, even with a chaperone</h3>
        ${order(["Photos", "Open chat", "Months of talking", "Deal breakers come up late"])}
        <p class="mt-5 text-[15px] leading-relaxed text-ink/65">Dating-style apps run marriage backwards. They start with photos and open chat, so two people judge attraction first and burn months talking before deal breakers come up. Even when a walī sits in an open chat, a blank text box leaves most Muslims unsure what to ask or how to vet.</p>
      </div>
      <div class="card p-7 flex flex-col" data-reveal="2">
        <p class="text-xs font-bold uppercase tracking-wider text-rose">Path 2 · Skips vetting</p>
        <h3 class="mt-3 font-display text-2xl font-bold tracking-tight">Profile straight to her walī</h3>
        ${order(["A short profile", "Straight to her walī", "A cold call from zero"])}
        <p class="mt-5 text-[15px] leading-relaxed text-ink/65">Cutting out messaging completely creates a different wall. Neither side knows where the other stands, so two strangers end up on an awkward cold call from zero. Worse, a sister cannot hand her father's phone number to dozens of unvetted men.</p>
      </div>
      <div class="grad rounded-3xl p-7 flex flex-col lg:-my-4 lg:py-11" style="box-shadow:0 30px 60px -28px rgba(30,63,245,.7)" data-reveal="3">
        <p><span class="pill">Path 3 · The middle path</span></p>
        <h3 class="mt-4 flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight text-white"><img src="/assets/logo.png" alt="" width="34" height="34" class="h-[34px] w-auto rounded-lg bg-white p-0.5" />${BRAND}</h3>
        ${order(["Deal breakers first", "Five guided written stages", "Both say yes", "Her walī’s contact unlocks", "Attraction and chemistry, in person"], true)}
        <p class="mt-5 text-[15px] leading-relaxed text-white/90">Compatibility comes first so nobody wastes months. Attraction and chemistry come last, in person, with her walī involved. No photos and no open chat. Matched users communicate only through guided written stages checked by AI before messages go out, and her walī’s contact unlocks only after both confirm yes.</p>
      </div>
    </div>
    <div class="mt-12 sm:mt-16 max-w-2xl border-l-4 border-sun pl-5" data-reveal>
      <p class="text-[15px] sm:text-base leading-relaxed text-ink/70">The Prophet ﷺ said that when a man marries, he has fulfilled half of the religion.</p>
      <p class="mt-2 text-xs text-ink/45">Mishkat al-Masabih 3096, graded sound by al-Albani (Sahih al-Targhib 1916).</p>
    </div>
  </div>
</section>`;

const STORY = [
  ["browse", "Browse", "Browse without photos", "You never upload a photo. Profiles show a drawn, eyeless figure built from real details (covering or beard, height, build, hair and skin), paired with deen, family, roots and background. Send up to 5 requests every 12 hours for free.", "following", "What she follows", "-3deg", true],
  ["matches", "Match", "When both send a request, it is a match", "No stranger can message you out of nowhere. When both people send each other a request, it is a match and full profiles open.", null, null, "3deg", false],
  ["pick", "Five stages", "Five guided written stages checked by AI", "You move through five stages in order: deal breakers, worldview, marriage views, lifestyle and next steps. In each round, you pick 3 questions for your match to answer in writing (from our list or your own), and your match picks 3 for you. You never answer your own questions. Rate each answer privately as good, neutral or bad on a 24-hour clock. Before any written message is delivered, AI checks it and blocks flirting, phone numbers, social handles, links, plans to meet, or anything explicit or abusive.", null, null, "-3deg", false],
  ["wali", "The walī", "Her walī’s contact unlocks only after both say yes", "After stage 5, both sides review their notes and decide. Only when both say yes does the brother receive her walī's name and phone number. Compatibility is settled, and attraction and chemistry are checked in person with her family.", null, null, "3deg", true],
];
const waliCard = `<div class="flex items-center gap-3"><span class="inline-flex w-10 h-10 rounded-full items-center justify-center text-white text-lg shrink-0" style="background:#1E3FF5">&#10003;</span><div><div class="font-semibold text-[15px]">Stage 5 done, you're both sure</div><div class="text-[13px] text-ink/50">Over to her walī</div></div></div>`;

const ctaRow = (spot, line) => `<div class="wrap py-14 text-center" data-reveal>
  <p class="font-display text-2xl sm:text-3xl font-bold tracking-tight">${line}</p>
  <div class="mt-6">${storeButtons(spot, { center: true })}</div>
</div>`;

const story = (heading = "How it works, from the first profile to her walī", spot = "after_steps") => `<section id="how" class="pt-6 sm:pt-10 pb-4">
  <div class="wrap">${sectionHead("How it works", heading)}</div>
</section>
${STORY.map(([img, badge, t, d, piece, alt, r, g], i) =>
  row({
    eyebrow: `Step ${i + 1}`,
    num: i + 1,
    badge,
    title: t,
    body: `<p class="lead mt-5 max-w-lg">${d}</p>`,
    flip: i % 2 === 1,
    alt: false,
    visual: phoneStage(img, t, null, null, { g: true, s: "s" + (i + 1), tilt: i % 2 ? "-3deg" : "3deg", cardTilt: r, card: i % 2 ? "right-4 bottom-8 w-[64%]" : "left-4 bottom-8 w-[64%]" }),
  }).replace('class="py-14 sm:py-16 "', 'class="py-8 sm:py-10"'),
).join("\n")}
${ctaRow(spot, "Ready to start? It's free.")}`;

// The round board: what actually gets asked.
const checkSun = checkLi.replace('stroke="#1E3FF5"', 'stroke="#FFDB6E"');
const rounds = `<section class="grad garden-b mt-10" style="--gh:150px">
  <div class="wrap pt-20 sm:pt-24 pb-[210px]">
    <div class="mx-auto max-w-3xl text-center" data-reveal>
      <p class="eyebrow">The five stages</p>
      <h2 class="h-sec mt-4 text-white">What you ask each other in <em class="k">5 stages</em> before nikah</h2>
      <p class="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-white/85" style="text-wrap:pretty">Questions most people only ask after months of texting come up in stage 1, so compatibility is settled before attachment or a cold call to her walī.</p>
    </div>
    <div class="mx-auto mt-10 grid max-w-4xl gap-x-8 gap-y-3 sm:grid-cols-2" data-reveal>
      ${["You move through the five stages in order, starting with deal breakers.", "In each round, you pick 3 questions for your match (from our list or your own), and your match picks 3 for you. You never answer your own.", "AI checks every written message before delivery and blocks flirting, contact details, links and plans to meet.", "Rate each answer privately as good, neutral or bad on a 24-hour clock."].map((t) => `<div class="flex items-start gap-3 text-[15px] text-white/90">${checkSun}<span>${t}</span></div>`).join("")}
    </div>
    <ol class="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      ${ROUNDS.map(([name, topics], i) => `<li class="rounded-3xl bg-white p-6 text-ink" style="box-shadow:0 18px 34px -12px rgba(10,10,42,.45)" data-reveal="${(i % 3) + 1}">
        <div class="flex items-center gap-3"><span class="num" aria-hidden="true">${i + 1}</span><div><p class="text-xs font-semibold text-ink/50">Stage ${i + 1}</p><h3 class="font-display text-2xl font-bold tracking-tight leading-none mt-0.5">${name}</h3></div></div>
        <ul class="mt-5 flex flex-wrap gap-2">${topics.map((q) => `<li class="rounded-full bg-sunk border border-line px-3 py-1 text-xs font-semibold text-ink/75">${q}</li>`).join("")}<li class="rounded-full border border-dashed border-line2 px-3 py-1 text-xs font-medium text-ink/50">+ your own question</li></ul>
      </li>`).join("\n      ")}
      <li class="rounded-3xl p-6 flex items-center gap-4" style="background:#FFDB6E;color:#1A1A2E;box-shadow:0 18px 34px -12px rgba(10,10,42,.45)" data-reveal="3">
        <img src="/assets/logo.png" alt="" width="56" height="56" class="h-14 w-auto rounded-2xl bg-white p-1.5" />
        <div><h3 class="font-display text-2xl font-bold tracking-tight leading-none">Then her walī</h3><p class="mt-1.5 text-sm font-semibold" style="color:rgba(26,26,46,.7)">Both say yes, and the brother gets her walī's number. Nikah, in sha Allah.</p></div>
      </li>
    </ol>
  </div>
</section>
${ctaRow("after_rounds", "Pick your first 3 questions in the app.")}`;

const sides = `<section class="bg-alt py-16 sm:py-20">
  <div class="wrap">
    ${sectionHead("For sisters and brothers", "How the middle path works on each side")}
    <div class="mt-12 grid gap-5 lg:grid-cols-2">
      <div class="card p-7 sm:p-8 flex flex-col" data-reveal>
        <p><span class="inline-flex rounded-full px-3 py-1 text-[13px] font-bold text-white" style="background:#E84A78">For sisters</span></p>
        <h3 class="mt-4 font-display text-2xl sm:text-[1.7rem] font-bold tracking-tight leading-tight">You never upload a photo. Your walī never gets flooded with strangers.</h3>
        ${checks(["You never upload a photo. Your profile shows a drawn, eyeless figure with your covering.", "There is no open chat to manage. Before any written message reaches you, AI checks it and blocks flirting, phone numbers, social handles, links and plans to meet.", "Your phone number is never shared. Your walī's number is shared only with a brother you confirmed yes to after stage 5.", "You check compatibility first on your own terms, and bring a brother to your walī only when attraction and chemistry are the last things left to check."], "text-[15px] text-ink/70")}
        <div class="mt-auto pt-7"><a href="/for-sisters/" class="btn-ghost">More for sisters ${arrowIcon}</a></div>
      </div>
      <div class="card p-7 sm:p-8 flex flex-col" data-reveal>
        <p><span class="inline-flex rounded-full px-3 py-1 text-[13px] font-bold text-white bg-ultra">For brothers</span></p>
        <h3 class="mt-4 font-display text-2xl sm:text-[1.7rem] font-bold tracking-tight leading-tight">Stop getting written off from a photo or stuck guessing in an awkward cold call</h3>
        ${checks(["Guard your gaze from the first screen with drawn, eyeless profiles instead of endless selfies.", "Skip months of texting before deal breakers on polygyny, kids, housing, work and mahr surface.", "Five guided written stages checked by AI give you clear limits and clear questions, so you never guess what to ask.", "Send 5 requests every 12 hours for free (25 every 12 hours with Premium), and call her walī prepared once both say yes."], "text-[15px] text-ink/70")}
        <div class="mt-auto pt-7"><a href="/for-brothers/" class="btn-ghost">More for brothers ${arrowIcon}</a></div>
      </div>
    </div>
  </div>
</section>`;

const chatTrap = row({
  eyebrow: "Why no open chat",
  title: "Why there is no open chat, even with a chaperone",
  h: "h2",
  alt: true,
  body: `<p class="lead mt-5 max-w-lg">Open chat runs marriage backwards. Texting every day builds attachment before deal breakers come up, and even when a walī sits in a chat room, a blank text box leaves most practising Muslims unsure what to ask or how to vet.</p>
      <p class="lead mt-4 max-w-lg">In ${BRAND}, matched users communicate only inside guided written Q&amp;A. Before any message goes out, AI checks it and blocks flirting, phone numbers, social handles, links, plans to meet, or anything explicit or abusive.</p>`,
  visual: phoneStage("checked", "The app page that shows a message held back before it is sent, because it has a social handle and a plan to meet", null, null, { g: true, s: "s3", tilt: "-3deg" }),
});

const invite = row({
  eyebrow: "Already met someone?",
  title: "Already met someone? Send a vetting link.",
  h: "h2",
  flip: true,
  body: `<p class="lead mt-5 max-w-lg">If you met a prospect through family, at the masjid or at a wedding, you can still use the five stages. Share a vetting link so both sides go through the same AI-checked written questions together, without open texting or awkward small talk.</p>`,
  visual: phoneStage("invite", "The app page for someone you already met: make an invite link and walk the five stages together", null, null, { g: true, s: "s4", tilt: "3deg" }),
});

// Short form (Erik, 29 Dec 2026: "ok on both"): one line and a link; the full list of what AI blocks stays in the five stages.
const safety = `<section class="py-10 sm:py-12 bg-alt">
  <div class="wrap">
    <div class="card flex flex-col gap-5 p-6 sm:p-8 md:flex-row md:items-center md:justify-between" data-reveal>
      <div class="min-w-0"><p class="eyebrow">Protection &amp; AI check</p><h2 class="h-row mt-3 !text-2xl sm:!text-3xl">No photos. No open chat. AI checks every written message before delivery.</h2></div>
      <a href="/safety/" class="btn-ghost shrink-0">Read how protection &amp; AI checks work ${arrowIcon}</a>
    </div>
  </div>
</section>`;

const wali = `<section class="py-16 sm:py-20">
  <div class="wrap">
    ${sectionHead("For walīs and families", "No endless chats to monitor. No screening dozens of strangers from zero.")}
    <div class="mt-14 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
      <div class="relative overflow-hidden rounded-3xl p-7 sm:p-9 flex flex-col" style="background:#0F7A66" data-reveal>
        <div class="hidden sm:block absolute -right-4 -bottom-14 text-[14rem] leading-none text-white/10 font-serif select-none pointer-events-none" aria-hidden="true" lang="ar">وليّ</div>
        <p class="relative text-lg sm:text-xl leading-relaxed text-white">Everything before your call stays inside limited, guided written Q&amp;A with no photos, no open chat and AI checking every message before delivery. By the time your phone rings, compatibility and the hard deal breakers are already settled on both sides. The only thing left is meeting in person to see if attraction and chemistry are there.</p>
        <div class="relative mt-auto pt-8"><a href="/for-walis/" class="inline-flex items-center gap-1.5 text-sm font-bold text-sun hover:opacity-80">Send this to her walī ${arrowIcon}</a></div>
      </div>
      <div class="space-y-3">
        ${["No photos and no open chat before your call", "AI checks every written message before delivery", "Her walī's phone number stays hidden until both confirm yes after stage 5", "Attraction and chemistry are checked last, in person, with her family"].map((t, i) => `<div class="card flex items-center gap-3 px-4 py-4" data-reveal="${i + 1}"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style="background:rgba(30,63,245,.1)">${checkLi.replace("mt-1", "")}</span><p class="text-sm font-semibold">${t}</p></div>`).join("\n        ")}
      </div>
    </div>
  </div>
</section>`;

const web = row({
  eyebrow: "No download needed",
  title: "Use it in your browser, no download needed",
  h: "h2",
  alt: true,
  flip: true,
  body: `<p class="lead mt-5 max-w-lg">${IOS_LIVE ? "The web app is the same app, with the same profiles, matches and stages. You can start on your laptop and carry on later from your phone." : "The web app is the same app, with the same profiles, matches and stages. iPhone users and laptop users run it straight in the browser, and Android users can use Google Play or the browser."}</p>
      <div class="mt-8"><a data-cta="webapp" data-spot="web_band" href="${esc(webAppUrl("web_band"))}" class="btn-primary">Open app.muslim-matching.com ${arrowIcon}</a></div>`,
  visual: appWindow("app.muslim-matching.com", `<div class="stage s2 !rounded-none flex justify-center pt-8 h-[340px] sm:h-[380px] overflow-hidden"><div class="relative w-[210px] sm:w-[230px]"><div class="phone np">${GIMG("browse", "The browse screen in the web app")}</div></div></div>`),
});

const LANGS = ["English", "العربية", "اردو", "Türkçe", "Bahasa Indonesia", "Français", "Español", "Deutsch"];
const langs = `<section class="py-16 sm:py-20" aria-label="Languages">
  <div class="wrap">
    ${sectionHead("In your language", "Use it in your own language")}
    <div class="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3" data-reveal>${LANGS.map((l) => `<span class="card !rounded-full px-5 py-2.5 font-display text-lg font-bold tracking-tight">${l}</span>`).join("")}<span class="pill !text-base !px-5 !py-2.5">More languages on the way</span></div>
  </div>
</section>`;

const free = `<section class="bg-alt py-16 sm:py-20">
  <div class="wrap">
    ${sectionHead("Price", "Everything you need to get to her walī is free", "We make money from Premium. But you can browse, match, do all five stages and reach the walī without paying anything.")}
    <div class="mx-auto mt-12 max-w-3xl rounded-3xl border-2 bg-white p-6 sm:p-8 grid gap-8 sm:grid-cols-2" style="border-color:#1E3FF5;box-shadow:0 8px 0 #1832C8" data-reveal>
      <div class="sm:border-r sm:border-line sm:pr-8">
        <p class="text-sm font-semibold">${BRAND}</p>
        <p class="mt-3 font-display text-7xl font-bold tracking-tight text-ultra">Free</p>
        <p class="mt-3 text-sm text-ink/55">Browse, match, do all five stages and reach the walī.</p>
        <a href="/download/" data-cta="download" data-spot="free_card" class="btn-primary mt-6 w-full">Start free ${arrowIcon}</a>
      </div>
      <div>
        <p class="text-xs font-semibold text-ink/45">Always free</p>
        ${checks(["Browse every profile", "5 requests every 12 hours", "All five stages", "The walī step", "A match when you both say yes"], "text-sm text-ink/75").replace("mt-6", "mt-3")}
      </div>
    </div>
    <div class="mx-auto mt-4 max-w-3xl card p-6" data-reveal="2">
      <p class="text-sm font-semibold">Premium, if you want to go faster</p>
      <div class="mt-3 grid gap-2 sm:grid-cols-2">${["See who sent you a request, and accept it", "25 requests every 12 hours", "More filters", "A Premium badge on your profile", "A second try after a match closes"].map((t) => `<div class="flex items-start gap-2.5 text-sm text-ink/65">${checkLi}<span>${t}</span></div>`).join("")}</div>
    </div>
  </div>
</section>`;

const blog = (cards) =>
  cards.length
    ? `<section class="py-16 sm:py-20">
  <div class="wrap">
    <div class="flex items-end justify-between gap-6" data-reveal>
      <div><p class="eyebrow">From the blog</p><h2 class="h-row mt-3">Worth reading before you start</h2></div>
      <a href="/blog/" class="btn-ghost shrink-0">All articles ${arrowIcon}</a>
    </div>
    <div class="mt-10 grid gap-5 md:grid-cols-3">
      ${cards.map((c, i) => `<a href="${c.href}" class="card p-6 block transition hover:-translate-y-0.5" data-reveal="${i + 1}">
        <h3 class="font-display text-lg font-bold leading-snug tracking-tight">${c.title}</h3>
        <p class="mt-3 text-sm leading-relaxed text-ink/55 line-clamp-3">${c.blurb}</p>
      </a>`).join("\n      ")}
    </div>
  </div>
</section>`
    : "";

// US prices of the five Premium plans. Source: store/pricing/2026-11-22-web-billing-prices.csv in the
// app repo, and the range on the live Google Play page (read 19 Dec 2026). Change here when a price changes.
const PLANS = [["1 week", "$14.99"], ["1 month", "$24.99"], ["3 months", "$49.99"], ["6 months", "$69.99"], ["1 year", "$99.99"]];
const PRICE_LINE = "In the US, Premium costs $14.99 for a week, $24.99 for a month, $49.99 for 3 months, $69.99 for 6 months or $99.99 for a year. Other countries have their own prices, and you see yours before you pay.";

// ── FAQ ────────────────────────────────────────────────────────────────────
const FAQ_HOME = [
  ["Is it free?", "Yes. Browsing, 5 requests every 12 hours, all five stages and the walī step are free. Premium is optional if you want to see incoming requests or send up to 25 requests every 12 hours. You do not need Premium to get married."],
  ["Why no photos?", "A good marriage needs both compatibility and attraction, and the order matters. Photo apps make two people judge attraction first and burn months talking before deal breakers come up. On Muslim Matching, you never upload a photo. You check compatibility first in writing, and leave attraction and chemistry for last, in person, with her walī involved."],
  ["Why no open chat?", "Open chat builds attachment before deal breakers surface, and even when a walī sits in a chat room, a blank text box leaves most people unsure what to ask or how to vet. Instead, matched users use guided written Q&amp;A where AI checks every message before delivery and blocks flirting, phone numbers, social handles, links and plans to meet."],
  ["How do the stages work?", "There are five stages in order: deal breakers, worldview, marriage views, lifestyle and next steps. In each round, you pick 3 questions for your match to answer in writing (from our list or your own), and your match picks 3 for you. You never answer your own questions. Rate each answer privately as good, neutral or bad on a 24-hour clock. After stage 5, both decide."],
  ["Who sees my answers?", "Only you and your match. Your good, neutral and bad marks are private to you. Her walī does not receive your written answers from the app, though he can ask the brother about any topic when they speak."],
  ["Can I end a match?", "Yes. Write a short reason and close the match at any stage."],
  ["Is it halal?", "We do not issue fatwas. What we built is plain: you never upload a photo, there is no open chat or calls, AI checks every written message before delivery, and her walī's number is shared only after both say yes. Ask a scholar you trust if you are unsure."],
  ["When does the walī come in?", "After stage 5, only when both confirm yes. The brother receives her walī's name and phone number, and attraction and chemistry are checked in person with her family outside the app."],
  ["I already know someone. Can we use it?", "Yes. Send a vetting link so both sides go through all five AI-checked written stages together."],
  ["Do I need to download anything?", `No. <a class="text-ultra underline" href="${WEB_APP}">app.muslim-matching.com</a> is the same app in your browser on iPhone or desktop. You can also explore our <a class="text-ultra underline" href="/tools/">free pre-marriage tools</a> before joining.`],
  ["Who is it for?", "Practising Muslims aged 18 or older who want to check compatibility first before involving her walī."],
];

// ── Pages ──────────────────────────────────────────────────────────────────
export function buildPages({ blogCards, qrSvg }) {
  const pages = [];

  pages.push({
    path: "/",
    title: "Muslim Marriage App: Compatibility First, No Photos, No Chat | Muslim Matching",
    description: "The middle path between photo dating apps and cold calls to a stranger's father. No photos, no open chat, AI-checked written vetting, then her walī. Free.",
    schema: [ORG_SCHEMA, SITE_SCHEMA, APP_SCHEMA],
    body: `${hero()}
${facts}
${broke}
${story()}
${rounds}
${sides}
${invite}
${safety}
${wali}
${web}
${langs}
${free}
${faqBlock(FAQ_HOME, { heading: "Questions people ask" })}
${blog(blogCards)}
${ctaBand("footer_band", "Check compatibility first, before her walī gets the call", PLATFORM_FREE)}`,
  });

  // HOW IT WORKS
  const FAQ_HOW = [
    ["Who picks the questions?", "You both do. In each round, you pick 3 questions for your match to answer in writing (from our list or your own), and your match picks 3 for you. You never answer your own questions."],
    ["Can I ask my own question?", "Yes. Pick from our list or write your own, up to 60 characters."],
    ["Do we answer the same questions?", "No. You pick 3 questions for your match to answer, and your match picks 3 questions for you. You never answer your own questions, and AI checks every written submission before delivery."],
    ["What does the AI check block?", "Before any written question or answer is delivered, automated checks and AI block flirting, phone numbers, social handles, links, plans to meet, or anything explicit or abusive."],
    ["What do the good, neutral and bad marks do?", "They are your private notes on each answer, and only you see them. At stage 5 they help you review what you thought of every answer before deciding."],
    ["How long does a round take?", "Each turn has a 24-hour clock. That gives both sides time to write honest answers without the match drifting for weeks."],
    ["What if it is not right?", "Either side can end the match at any stage. Because there was no open chat, walking away stays straightforward."],
  ];
  pages.push({
    path: "/how-it-works/",
    title: "How Muslim Matching Works: Five AI-Checked Written Stages, Then Her Wali",
    description: "Check compatibility first through five guided written stages checked by AI before delivery, with no photos and no open chat. Her wali’s contact unlocks only after both say yes.",
    schema: [APP_SCHEMA, breadcrumbSchema("How it works", "/how-it-works/")],
    body: `${pageHero({ eyebrow: "How it works", h1: "Guided written vetting from first profile to her walī", lead: "Muslim Matching is the middle path between photo dating apps and cold calls to a stranger's father. Check compatibility first through five AI-checked written stages, then leave attraction and chemistry for in person with her walī.", spot: "how_hero" })}
${story("Step by step")}
${rounds}
<section class="wrap pb-16">
  <div class="card p-7 sm:p-8 flex flex-wrap items-center justify-between gap-4" data-reveal>
    <div>
      <p class="eyebrow">Explore by role</p>
      <p class="mt-2 text-base text-ink/70">See how the middle path works for <a class="text-ultra underline" href="/for-sisters/">sisters</a>, <a class="text-ultra underline" href="/for-brothers/">brothers</a>, and <a class="text-ultra underline" href="/for-walis/">walīs and families</a>, read about <a class="text-ultra underline" href="/safety/">protection and AI checks</a>, or try our <a class="text-ultra underline" href="/tools/">free pre-marriage tools</a>.</p>
    </div>
  </div>
</section>
${faqBlock(FAQ_HOW, { heading: "About the stages" })}
${ctaBand("how_footer", "Check compatibility first, before her walī gets the call", PLATFORM_FREE)}`,
  });

  // FOR WALIS
  const FAQ_WALI = [
    ["Does the walī need an account?", "No. Her walī is reached by phone only after both confirm yes at stage 5. Everything after that happens with the families, off the app."],
    ["What is already settled when the brother calls?", "Five stages of guided written Q&amp;A: deal breakers, worldview, marriage views, lifestyle, and next steps like the mahr, wedding and timing. Attraction and chemistry are the last things left to check in person with her family."],
    ["Can my daughter chat privately with men on the app?", "No. There is no open chat and no calls. Matched users communicate only through guided written Q&amp;A, and AI checks every message before delivery to block flirting, phone numbers, social handles, links and plans to meet."],
    ["Will my phone number be shown on her profile?", "No. Your number never sits on a profile and is never handed out on first interest. Only a brother your daughter confirmed yes to after all five stages receives it."],
  ];
  pages.push({
    path: "/for-walis/",
    title: "For Walis: No Chats to Monitor, No Cold Calls From Zero | Muslim Matching",
    description: "For walis and families: no photos, no open chat, AI checks every written message before delivery, and your phone rings only after compatibility is settled.",
    schema: [faqSchema(FAQ_WALI), breadcrumbSchema("For walīs and families", "/for-walis/")],
    body: `${pageHero({ eyebrow: "For walīs and families", h1: "No endless chats to monitor. No screening dozens of strangers from zero.", lead: "Everything before your call stays inside limited, guided written Q&amp;A with no photos, no open chat and AI checking every message before delivery. By the time your phone rings, compatibility and the hard deal breakers are already settled on both sides. The only thing left is meeting in person to see if attraction and chemistry are there." })}
<section class="wrap mt-14 grid lg:grid-cols-[1.4fr_1fr] gap-12">
  <div class="prose-page max-w-2xl" data-reveal>
    <h2>What the app refuses to allow</h2>
    <ul>
      <li><strong>No photos uploaded.</strong> Your daughter never uploads a photo, so no face picture exists on the app to screenshot or share.</li>
      <li><strong>No open chat and no calls.</strong> No one asks you to sit inside a live chat room or monitor late-night messaging.</li>
      <li><strong>AI blocks contact details and flirting before delivery.</strong> Phone numbers, social handles, links, flirting, plans to meet, and anything explicit or abusive are blocked before messages go out.</li>
      <li><strong>No cold calls from strangers.</strong> Your phone number never sits on a profile and never goes out on first interest.</li>
    </ul>
    <h2>How compatibility gets checked before your call</h2>
    <p>Two people who mutually match move through five guided written stages in order: deal breakers, worldview, marriage views, lifestyle and next steps. In each round, your daughter picks 3 questions for the brother to answer in writing, and he picks 3 for her. Each person answers only the other's questions, and AI checks every written submission before delivery.</p>
    <p>The topics are the ones families actually care about: polygyny, hijra, living with in-laws, which scholars they follow, children, finances, schooling, the mahr, the wedding and the timing. Read our <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage in Islam</a> or try our <a href="/wali-intro-template/">walī introduction templates</a> and <a href="/tools/">free pre-marriage tools</a>.</p>
    <h2>Where you come in</h2>
    <p>Only after stage 5, when both confirm yes, does the brother receive your name and phone number. You speak to a man whose answers on the hard deal breakers are already settled, so you can ask him directly about any topic and arrange an in-person meeting to see if attraction and chemistry are there.</p>
    <p>Read also: <a href="/for-sisters/">how it works for sisters</a>, <a href="/for-brothers/">how it works for brothers</a>, and <a href="/safety/">protection and AI checks</a>.</p>
  </div>
  <aside class="panel p-7 h-fit lg:sticky lg:top-24" data-reveal="2">
    <h2 class="display text-2xl">Share this with your daughter or son</h2>
    <p class="mt-3 text-[15px] text-muted leading-relaxed">Share this page with your daughter, sister or son to help check compatibility first before bringing a prospect to the family.</p>
    <button type="button" data-share data-cta="share" data-spot="wali_aside" class="btn-primary mt-6 w-full">Share this page <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"/></svg></button>
    <p class="mt-5 text-xs font-semibold text-ink/45">Or start free</p>
    <div class="mt-2">${storeButtons("wali_aside")}</div>
  </aside>
</section>
${faqBlock(FAQ_WALI, { heading: "Questions from families" })}
${ctaBand("wali_footer", "Share the middle path with your family", PLATFORM_FREE)}`,
  });

  // FOR SISTERS
  const FAQ_SIS = [
    ["Will men see my photo?", "You never upload a photo. Nobody on Muslim Matching has a photo; profiles show a drawn, eyeless figure with your covering."],
    ["Can a brother message me whenever he wants?", "No. There is no open chat and no calls. Matched users communicate only through guided written Q&amp;A, and AI checks every message before delivery to block flirting, phone numbers, social handles, links and plans to meet."],
    ["Who picks the questions?", "In each round, you pick 3 questions for him to answer in writing (from our list or your own), and he picks 3 for you. You never answer your own questions."],
    ["Who sees my answers?", "Only you and your match read the written answers in your stages. Your good, neutral and bad marks stay private to you. Your walī does not receive your answers from the app, and he can ask the brother anything when they speak."],
    ["When does my walī come in?", "After stage 5, only when both of you confirm yes. Your walī never gets flooded with unvetted strangers, and attraction and chemistry are checked last in person with your family."],
  ];
  pages.push({
    path: "/for-sisters/",
    title: "For Sisters: Never Upload a Photo, Protect Your Wali | Muslim Matching",
    description: "You never upload a photo, your phone number is never shared, AI checks every written message before delivery, and your wali’s contact unlocks only after compatibility is settled.",
    schema: [faqSchema(FAQ_SIS), breadcrumbSchema("For sisters", "/for-sisters/")],
    body: `${pageHero({ eyebrow: "For sisters", h1: "You never upload a photo. Your walī never gets flooded with strangers.", lead: "Your phone number is never shared, and there is no open chat to manage. Before any written answer reaches you, AI checks it and blocks flirting, contact details, links and plans to meet. You check compatibility first on your own terms, and bring a brother to your walī only when attraction and chemistry are the last things left to check.", spot: "sisters_hero" })}
<section class="wrap mt-16 grid md:grid-cols-3 gap-5">
  ${[
    ["You never upload a photo", "Your profile uses a drawn, eyeless figure with your covering. No picture of your face ever sits on our servers or gets saved."],
    ["AI checks every message before delivery", "There is no open chat and no calls. Flirting, phone numbers, social handles, links, plans to meet, and anything explicit or abusive are blocked before delivery."],
    ["Your walī’s contact unlocks only after both say yes", "You check deal breakers and compatibility in writing first, so your father or guardian never screens dozens of unvetted men from zero."],
  ].map(([t, d], i) => `<div class="panel p-7" data-reveal="${i + 1}"><h2 class="display text-2xl">${t}</h2><p class="mt-3 text-[16px] leading-relaxed text-muted">${d}</p></div>`).join("\n  ")}
</section>
<section class="wrap mt-16 grid md:grid-cols-2 gap-12 items-center">
  <div class="mx-auto w-full max-w-[300px]" data-reveal><div class="phone">${IMG("05-safety", "Report and block menu on a profile")}</div></div>
  <div class="prose-page max-w-lg" data-reveal="2">
    <h2 class="!mt-0">Compatibility first. Attraction and chemistry last, with your family.</h2>
    <p>Photo apps put attraction first and pull sisters into months of talking before deal breakers come up. Profile-to-walī apps skip vetting altogether and force you to hand your father's number to unvetted strangers. Muslim Matching is the middle path.</p>
    <p>Over five guided written stages, you ask directly about deen, polygyny, children, housing, finances and timeline. You rate every answer privately on a 24-hour clock. Only when both confirm yes does the brother receive your walī's number so your family can arrange an in-person meeting.</p>
    <p>Read next: <a class="text-ultra underline" href="/for-walis/">send the walī guide to your father</a>, <a class="text-ultra underline" href="/safety/">how protection and AI checks work</a>, <a class="text-ultra underline" href="/for-brothers/">what brothers see on their side</a>, our <a class="text-ultra underline" href="/tools/">free pre-marriage tools</a>, or <a class="text-ultra underline" href="/blog/how-to-find-a-muslim-husband/">how to find a Muslim husband without dating</a>.</p>
  </div>
</section>
${faqBlock(FAQ_SIS, { heading: "Questions from sisters" })}
${ctaBand("sisters_footer", "Check compatibility first, before involving your walī", PLATFORM_FREE)}`,
  });

  // FOR BROTHERS (new core Layer 2 page)
  const FAQ_BRO = [
    ["When do I see what she looks like?", "You never browse photos on Muslim Matching, which helps you guard your gaze from the first screen. Once both confirm yes after stage 5, you receive her walī's number so both families can arrange an in-person meeting (nazrah) to check attraction and chemistry."],
    ["How many requests can I send for free?", "You can browse profiles, send up to 5 requests every 12 hours, complete all five written stages on a mutual match and receive her walī's phone number for free. Optional Premium increases the limit to 25 requests every 12 hours and lets you see incoming requests."],
    ["How do the five written stages work?", "You move through five stages in order: deal breakers, worldview, marriage views, lifestyle and next steps. In each round, you pick 3 questions for her to answer in writing (from our list or your own), and she picks 3 for you. You never answer your own questions, and each turn runs on a 24-hour clock."],
    ["What does the AI check block?", "Before any written question or answer is delivered, automated rules and AI block flirting, phone numbers, social handles, links, plans to meet, or anything explicit or abusive."],
    ["What happens when both of us say yes after stage 5?", "You receive her walī's name and phone number inside the app. From there you call him honourably, with the hard compatibility questions already settled, and take it forward with her family."],
  ];
  pages.push({
    path: "/for-brothers/",
    title: "For Brothers: Check Compatibility First, Then Call Her Wali | Muslim Matching",
    description: "Built for practising Muslim brothers: guard your gaze with zero photos, skip endless texting and awkward cold calls, vet in five AI-checked written stages, then call her wali prepared.",
    schema: [faqSchema(FAQ_BRO), breadcrumbSchema("For brothers", "/for-brothers/")],
    body: `${pageHero({ eyebrow: "For brothers", h1: "Stop getting written off from a photo or stuck guessing in an awkward cold call.", lead: "Guard your gaze from the first screen, skip months of texting before deal breakers surface, and never wonder what to ask a stranger. Five guided written stages checked by AI give you clear limits and clear questions, so you call her walī prepared and ready to step up as a husband.", spot: "brothers_hero" })}
<section class="wrap mt-16 grid md:grid-cols-3 gap-5">
  ${[
    ["Guard your gaze from screen one", "You never scroll through face photos. Profiles use drawn, eyeless figures paired with deen, roots, covering, languages and family background."],
    ["Clear limits and clear questions", "No blank chat box and no guessing what to say. Pick 3 guided written questions per round on a 24-hour clock, with AI checking every message before delivery."],
    ["Call her walī prepared", "When both confirm yes after stage 5, you receive her walī's number with compatibility settled, leaving attraction and chemistry for an in-person family meeting."],
  ].map(([t, d], i) => `<div class="panel p-7" data-reveal="${i + 1}"><h2 class="display text-2xl">${t}</h2><p class="mt-3 text-[16px] leading-relaxed text-muted">${d}</p></div>`).join("\n  ")}
</section>
<section class="wrap mt-16 grid md:grid-cols-2 gap-12 items-center">
  <div class="mx-auto w-full max-w-[300px]" data-reveal><div class="phone">${IMG("game-wali", "Her walī's name and number unlocked after both confirm yes at stage 5")}</div></div>
  <div class="prose-page max-w-lg" data-reveal="2">
    <h2 class="!mt-0">Step into qiwamah with compatibility settled first</h2>
    <p>Photo-first apps judge brothers on a picture and trap matches in weeks of open chat that fizzle out the moment marriage roles, nafaqah, housing or family come up. Profile-to-walī sites skip vetting completely and push you onto a cold call with a stranger's father knowing almost nothing about his daughter.</p>
    <p>Muslim Matching gives brothers the middle path. You settle deal breakers, worldview, household roles, finances and timeline in five AI-checked written stages. When you call her walī, you know where both sides stand and can focus on meeting in person with her family.</p>
    <p>Prepare for the call: use our <a class="text-ultra underline" href="/wali-intro-template/">walī introduction templates</a>, <a class="text-ultra underline" href="/mahr-calculator/">mahr calculator</a>, and <a class="text-ultra underline" href="/tools/">all free pre-marriage tools</a>. Read our <a class="text-ultra underline" href="/muslim-marriage-app-for-brothers/">full brothers marriage app guide</a>, <a class="text-ultra underline" href="/for-walis/">guide for walīs</a>, <a class="text-ultra underline" href="/for-sisters/">guide for sisters</a>, or <a class="text-ultra underline" href="/blog/how-to-find-a-muslim-wife/">how to find a Muslim wife</a>.</p>
  </div>
</section>
${faqBlock(FAQ_BRO, { heading: "Questions from brothers" })}
${ctaBand("brothers_footer", "Guard your gaze and check compatibility first", PLATFORM_FREE)}`,
  });

  // SAFETY (Protection & AI check)
  pages.push({
    path: "/safety/",
    title: "Protection & AI Check on Muslim Matching: No Photos, No Open Chat",
    description: "You never upload a photo, there is no open chat or calls, and AI checks every written message before delivery to block flirting, contact details, links and plans to meet.",
    schema: [breadcrumbSchema("Protection & AI check", "/safety/")],
    body: `${pageHero({ eyebrow: "Protection &amp; AI check", h1: "No photos. No open chat. AI checks every written message before delivery.", lead: "We do not ask you to trust a promise. We removed photo uploads, open chat and calls from the app, and every written submission is screened by automated rules and AI before the other person ever sees it.", spot: "safety_hero" })}
<section class="wrap mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
  ${[
    ["You never upload a photo", "Profiles show a drawn, eyeless figure instead of a face picture, so nobody can collect, screenshot or misuse photos of you."],
    ["No open chat, no calls", "There is no open messaging box and no audio or video calling, removing late-night texting and pressure to move off the app."],
    ["AI checks every message before delivery", "Automated rules and AI review every written question and answer before delivery, blocking flirting, phone numbers, social handles, links, plans to meet, or anything explicit or abusive."],
    ["Report or block immediately", "Report or block any profile at any time from the profile menu. Reporting blocks the other person immediately."],
    ["18+ only, zero ads", "Only adults aged 18 or older can join. There are no ads and no tracking inside the app."],
    ["Her walī’s contact unlocks only after both say yes", "Nothing moves off the app until both complete all five stages and confirm yes, unlocking her walī's phone number for the brother."],
  ].map(([t, d], i) => `<div class="panel p-7" data-reveal="${(i % 3) + 1}"><h2 class="font-semibold text-[18px]">${t}</h2><p class="mt-2 text-[16px] leading-relaxed text-muted">${d}</p></div>`).join("\n  ")}
</section>
<section class="wrap mt-16 prose-page max-w-2xl" data-reveal>
  <h2>Something not right?</h2>
  <p>Open the profile, tap the menu, and choose <strong>Report</strong> or <strong>Block</strong>. You can also write to <a href="mailto:support@muslim-matching.com">support@muslim-matching.com</a>, and we read every message.</p>
  <h2>What we do not check</h2>
  <p>We do not check IDs and we do not run background checks, so we cannot confirm that what people write about themselves is true. Involve your family and her walī before any commitment, verify references offline, and never send money to a match. Read our <a href="/muslim-marriage-red-flags/">marriage red flags guide</a>, <a href="/is-muslim-matching-legit/">who runs Muslim Matching and what it costs</a>, and <a href="/for-walis/">our page for walīs and families</a>.</p>
  <p>For legal details, read our <a href="/child-safety">child protection standards</a> and our <a href="/privacy">privacy policy</a>.</p>
</section>
${ctaBand("safety_footer", "Check compatibility first, before her walī gets the call", PLATFORM_FREE)}`,
  });

  // FAQ
  const FAQ_ALL = [
    ...FAQ_HOME,
    ...FAQ_HOW.slice(1),
    ["What does Premium add?", "See who sent you a request and accept it, 25 requests every 12 hours instead of 5, a Premium badge, and a second try after a vetting closes. It is a subscription that renews unless you cancel at least 24 hours before the period ends."],
    ["How much does Premium cost?", `${PRICE_LINE} Sisters who cannot afford it can get Premium for free in the app.`],
    ["Who makes Muslim Matching?", `Boring Businesses, LLC, a company registered in Delaware, USA. You will see the same name on our Google Play page. More on <a class="text-ultra underline" href="/is-muslim-matching-legit/">who we are and what we cannot promise</a>.`],
    ["How do I delete my account?", `In the app's settings. Stuck? Write to <a class="text-ultra underline" href="mailto:support@muslim-matching.com">support@muslim-matching.com</a>.`],
  ];
  pages.push({
    path: "/faq/",
    title: "FAQ: Muslim Matching, the Muslim Marriage App",
    description: "Is it free, why no photos and no open chat, how AI checks messages before delivery, who picks the questions, when her wali’s contact unlocks, the web app and Premium.",
    schema: [faqSchema(FAQ_ALL), breadcrumbSchema("FAQ", "/faq/")],
    body: `${pageHero({ eyebrow: "FAQ", h1: "Frequently asked questions", lead: "Answers to what sisters, brothers and walīs ask most before joining.", spot: "faq_hero" })}
${faqBlock(FAQ_ALL, { heading: "All questions", id: "all" })}
${ctaBand("faq_footer", "Check compatibility first, before her walī gets the call", PLATFORM_FREE)}`,
  });

  // DOWNLOAD (smart: sends phones to their store)
  pages.push({
    path: "/download/",
    title: "Get the Muslim Matching App: Android or Web (Including iPhone)",
    description: IOS_LIVE ? "Download Muslim Matching on the App Store or Google Play, or use it straight away in your browser." : "Get Muslim Matching on Google Play, or use the exact same app straight away in the browser on your iPhone or laptop.",
    noindex: true,
    body: `<section class="grad garden-b under-nav" style="--gh:150px">
  <div class="mx-auto max-w-3xl px-6 pt-[130px] sm:pt-[160px] pb-[210px] text-center">
    <p class="eyebrow">Start free</p>
    <h1 class="mt-4 font-display font-bold text-5xl sm:text-6xl tracking-tight text-white">Start free on Muslim Matching</h1>
    <p class="mx-auto mt-5 max-w-xl text-lg text-white/85">${IOS_LIVE ? "It is the same app on iPhone, Android and the web. Start on one device and carry on from another." : "Get the app on Google Play, or use the exact same app in your browser on iPhone or desktop. Start on one device and carry on from another."}</p>
    <div class="mt-10 on-brand">${storeButtons("download_page", { center: true })}</div>
    <div class="hidden lg:flex mt-12 justify-center">
      <div class="card p-4 flex items-center gap-5 text-left text-ink"><div class="w-[120px] h-[120px] rounded-xl bg-white p-2 border border-line">${qrSvg}</div><p class="text-sm text-ink/60 max-w-[14rem]"><b class="text-ink">On a laptop?</b><br/>Scan this with your phone's camera to open the right option.</p></div>
    </div>
  </div>
</section>
<script>
(function(){
  var q=new URLSearchParams(location.search); if(q.has("stay")) return;
  var ua=navigator.userAgent||"";
  var ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  var android=/Android/.test(ua);
  var spot=q.get("utm_source")==="qr"?"qr":"download_redirect";
  if(window.gtag&&(ios||android)){
    var aiSrc="",land=location.pathname;
    try{aiSrc=sessionStorage.getItem("mm_ai_src")||"";land=sessionStorage.getItem("mm_land")||land;}catch(e){}
    gtag("event","cta_click",{cta:ios?"${IOS_LIVE ? "appstore" : "webapp_ios"}":"play",spot:spot,visitor_os:ios?"ios":"android",landing_page:land,click_page:location.pathname,ai_source:aiSrc||"none"});
  }
  if(ios) location.replace(${JSON.stringify(appStoreUrl("download_redirect"))}.replace("download_redirect",spot));
  else if(android) location.replace(${JSON.stringify(playUrl("download_redirect"))}.replace("download_redirect",spot));
})();
</script>`,
  });

  // PAGES FOR AI ANSWERS AND SEARCH (15 Dec 2026)
  // The comparison page (Erik, 15 Dec 2026: "a is fine") and the pages in rivals.mjs (Erik, 19 Dec:
  // "wheres my competitor pages?") are the only pages that may name other apps.
  // Facts only, each with a link to that app's own page. Recheck every few months and change CHECKED.
  const CHECKED = "15 December 2026";
  const src = (href, label) => `<a href="${href}" target="_blank" rel="noopener nofollow">${label}</a>`;
  const table = (head, rows, caption) => `<div class="cmp-wrap" tabindex="0" role="region" aria-label="${esc(caption)}"><table class="cmp"><caption class="sr-only">${caption}</caption><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr${r.us ? ' class="us"' : ""}><th scope="row">${r.name}</th>${r.cells.map((c) => `<td>${c}</td>`).join("")}</tr>`)
    .join("")}</tbody></table></div>`;
  const articleSchema = (headline, path, date = "2026-12-15", description = "", dateMod = null) => ({
    "@type": "Article", headline, ...(description ? { description } : {}), image: SITE + "/assets/og.jpg",
    mainEntityOfPage: SITE + path, datePublished: date, dateModified: dateMod || date,
    author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID },
  });
  const byline = `<p class="!mt-0 !text-sm">By the Muslim Matching team. Checked on ${CHECKED}.</p>`;

  const FAQ_NOPHOTO = [
    ["Is there a Muslim marriage app without photos?", "Yes. On Muslim Matching you never upload a photo. Profiles show a drawn, eyeless figure paired with deen, family and background."],
    ["Is there a Muslim marriage app without chat?", "Yes. Muslim Matching has no open chat and no calls. Matched users go through five guided written stages, and AI checks every message before delivery."],
    ["How do you know if you find each other attractive?", "A good marriage needs both compatibility and attraction, in the right order. You settle compatibility first in writing, and leave attraction and chemistry for last, in person, with her walī involved."],
    ["Can I hide my photo on other apps instead?", `Some apps let you blur it, and some hide it until a match. Our <a class="text-ultra underline" href="/compare-muslim-marriage-apps/">comparison of Muslim marriage apps</a> shows which ones.`],
    ["Is it free?", "Browsing, 5 requests every 12 hours, all five stages and the walī step are free. Premium is optional."],
  ];
  pages.push({
    path: "/muslim-marriage-app-no-photos/",
    title: "Muslim Marriage App Without Photos or Chat | Muslim Matching",
    description: "Yes, there is a Muslim marriage app without photos or open chat. On Muslim Matching you never upload a photo, AI checks every written message before delivery, then her wali’s contact unlocks.",
    schema: [APP_SCHEMA, articleSchema("A Muslim marriage app without photos or chat", "/muslim-marriage-app-no-photos/"), faqSchema(FAQ_NOPHOTO), breadcrumbSchema("App without photos or chat", "/muslim-marriage-app-no-photos/")],
    body: `${pageHero({ eyebrow: "No photos, no open chat", h1: "A Muslim marriage app without photos or open chat", lead: "Yes, it exists. On Muslim Matching you never upload a photo, and there is no open chat and no calls. Matched users check compatibility first through five AI-checked written stages, and her walī’s contact unlocks only after both say yes.", spot: "kw_nophoto_hero" })}
<section class="wrap mt-16 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
  <div class="prose-page max-w-2xl min-w-0" data-reveal>${byline}
<h2>How it works without photos</h2>
<p>You never upload a photo. Every profile shows a drawn, eyeless figure built from real details (covering or beard, height, build, hair and skin), paired with deen, family, roots and background. Compatibility comes first, and attraction and chemistry are checked last in person with her walī involved.</p>
<h2>How it works without open chat</h2>
<p>There is no open chat box. When both people send each other a request, full profiles open and you move through five guided written stages in order:</p>
<ol>
  <li><strong>Deal breakers.</strong> Polygyny, hijra, children, living with in-laws, work and home, the mahr.</li>
  <li><strong>Worldview.</strong> Which scholars you follow and how you practise.</li>
  <li><strong>Marriage views.</strong> Who does what at home, raising children, views on divorce.</li>
  <li><strong>Lifestyle.</strong> Money, schooling, family visits, travel.</li>
  <li><strong>Next steps.</strong> Her walī, the wedding and the timing.</li>
</ol>
<p>In each round, you pick 3 questions for your match to answer in writing (from our list or your own), and your match picks 3 for you. You never answer your own questions. Before any written submission is delivered, AI checks it and blocks flirting, phone numbers, social handles, links, plans to meet, or anything explicit or abusive. You can also report or block any profile at any time.</p>
<h2>Photos and chat on most apps, and here</h2>
${table(["", "Most marriage apps", "Muslim Matching"], [
  { name: "What you see first", cells: ["A photo", "A drawn, eyeless figure, deen and family details"] },
  { name: "How you communicate", cells: ["Open chat after a match", "Guided written Q&amp;A checked by AI before delivery"] },
  { name: "Your photo", cells: ["Uploaded and controlled by privacy settings", "You never upload a photo"] },
  { name: "When her walī’s contact unlocks", cells: ["Optional, or cold contact without vetting", "Only after both finish stage 5 and confirm yes"] },
], "Photos and chat on most marriage apps and on Muslim Matching")}
<p>The names and the sources are in our <a href="/compare-muslim-marriage-apps/">comparison of Muslim marriage apps</a>.</p>
<h2>Who it does not suit</h2>
<p>If you want to judge face photos first or message freely before deal breakers are settled, this app is not built for that. We are also newer and smaller than the giant apps, so in some cities you will find fewer profiles. Read <a href="/is-muslim-matching-legit/">who runs Muslim Matching and what it costs</a>.</p>
<p>Read next: <a href="/blog/what-is-a-wali/">what a walī is and what he does</a>, <a href="/tools/">our free pre-marriage tools</a>, and <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage in Islam</a>.</p></div>
  <div class="mx-auto w-full max-w-[290px] lg:sticky lg:top-24" data-reveal="2"><div class="phone">${IMG("01-browse", "A profile on Muslim Matching with an avatar, roots, languages and what she follows")}</div></div>
</section>
<div class="mt-20"></div>
${faqBlock(FAQ_NOPHOTO, { heading: "About marriage apps without photos" })}
${ctaBand("kw_nophoto_footer", "Check compatibility first, before her walī gets the call", PLATFORM_FREE)}`,
  });

  // MORE PAGES LIKE NO-PHOTOS (28 Dec 2026): Erik, 28 Dec: "lets make more like this", about the
  // no-photos page (5 clicks from 46 views, the best rate on the site). One app feature per page,
  // plain words, facts only from the pages above. The app asks for no location (checked in the app code 28 Dec).
  const CHECKED_28 = "28 December 2026";
  const byline28 = `<p class="!mt-0 !text-sm">By the Muslim Matching team. Checked on ${CHECKED_28}.</p>`;
  const FIVE_STAGES = `<ol>
  <li><strong>Deal breakers.</strong> Polygyny, hijra, children, the in-laws, the mahr.</li>
  <li><strong>Worldview.</strong> Which scholars you follow and how you practise.</li>
  <li><strong>Marriage views.</strong> Who does what at home, raising children, divorce.</li>
  <li><strong>Lifestyle.</strong> Money, schooling, family visits, travel.</li>
  <li><strong>Next steps.</strong> The walī, the wedding and the timing.</li>
</ol>`;
  const HALAL_SET = [["/halal-dating-app/", "Halal dating apps"], ["/halal-dating-rules/", "Halal dating rules"], ["/halal-relationship-before-marriage/", "Halal relationship before marriage"], ["/talking-stage-in-islam/", "The talking stage"], ["/love-before-marriage-in-islam/", "Love before marriage"], ["/chaperone-in-islam/", "Chaperone in Islam"], ["/taaruf/", "Taaruf"], ["/how-to-propose-in-islam/", "How to propose"], ["/how-to-get-to-know-someone-for-marriage-in-islam/", "Getting to know someone"], ["/muslim-widow-marriage/", "Marrying again as a widow"], ["/is-texting-haram-before-marriage/", "Texting before marriage"], ["/is-it-haram-to-have-a-girlfriend/", "Girlfriends in Islam"], ["/how-to-talk-to-a-girl-in-islam/", "Talking to a girl"], ["/halal-way-to-find-a-spouse/", "Halal ways to find a spouse"], ["/muslim-marriage-app-no-photos/", "App without photos"], ["/free-muslim-marriage-app/", "Free marriage app"], ["/muslim-marriage-app-without-swiping/", "App without swiping"], ["/private-muslim-marriage-app/", "Private marriage app"]];
  const MORE_LIKE = (skip) => `<p>More about how it works: ${[
    ["/muslim-marriage-app-no-photos/", "an app without photos or chat"],
    ["/free-muslim-marriage-app/", "what is free"],
    ["/muslim-marriage-app-without-swiping/", "an app without swiping"],
    ["/private-muslim-marriage-app/", "a private marriage app"],
  ].filter(([p]) => p !== skip).map(([p, t]) => `<a href="${p}">${t}</a>`).join(", ")}.</p>`;

  // 1. FREE
  const FREE_PATH = "/free-muslim-marriage-app/";
  const FAQ_FREE = [
    ["Is there a free Muslim marriage app?", "Yes. On Muslim Matching you can browse, send 5 requests every 12 hours, and when someone accepts, do all five stages and reach her walī without paying. Seeing and accepting requests sent to you is part of Premium."],
    ["What does Premium add?", `Premium shows you who sent you a request and lets you accept it. It also gives you 25 requests every 12 hours. You see the price for your country before you pay.`],
    ["Can sisters get Premium for free?", "Yes. Sisters who can't afford Premium can get it for free in the app."],
    ["Are there ads?", "No. There are no ads, and we don't sell your data."],
  ];
  pages.push({
    path: FREE_PATH,
    title: "Free Muslim Marriage App: What You Get Without Paying",
    description: "Muslim Matching is a free Muslim marriage app. Browse, send 5 requests every 12 hours, do all five stages and reach her walī without paying.",
    schema: [APP_SCHEMA, articleSchema("A free Muslim marriage app", FREE_PATH, "2026-12-28"), faqSchema(FAQ_FREE), breadcrumbSchema("Free Muslim marriage app", FREE_PATH)],
    body: `${pageHero({ eyebrow: "Free to use", h1: "A free Muslim marriage app", lead: "Without paying, you can send requests, and when someone accepts, do all five stages and reach her walī's number. To see and accept requests sent to you, you need Premium.", spot: "kw_free_hero" })}
<section class="wrap mt-16 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
  <div class="prose-page max-w-2xl min-w-0" data-reveal>${byline28}
<h2>What is free</h2>
<ul>
  <li>Making a profile and browsing everyone.</li>
  <li>Sending 5 requests every 12 hours. When someone accepts yours, you match.</li>
  <li>All five stages of questions with every match.</li>
  <li>The last step: when you're both sure, the brother gets her walī's number.</li>
</ul>
<h2>What Premium adds</h2>
<p>Premium shows you who sent you a request and lets you accept it. It also gives you 25 requests every 12 hours instead of 5.</p>
<p>You see the price for your country in the app before you pay, and Premium renews until you cancel. All prices are in our <a href="/faq/">FAQ</a>. Sisters who can't afford Premium can get it for free in the app.</p>
<h2>How a match works</h2>
<p>There are no photos, no chat and no calls. When you both say yes to each other's profile, you answer five stages of questions in writing:</p>
${FIVE_STAGES}
<h2>Free, but not for everyone</h2>
<p>There's no chat and nobody has a photo. That is on purpose. We're also new and small, so in some cities you'll find only a few people. Here is <a href="/is-muslim-matching-legit/">who runs Muslim Matching</a>.</p>
${MORE_LIKE(FREE_PATH)}
<p class="!text-sm">Getting to know someone the halal way: ${HALAL_SET.slice(0, 14).map(([p, t]) => `<a href="${p}">${t}</a>`).join(" · ")}</p></div>
  <div class="mx-auto w-full max-w-[290px] lg:sticky lg:top-24" data-reveal="2"><div class="phone">${IMG("01-browse", "Browsing profiles on Muslim Matching for free, with avatars instead of photos")}</div></div>
</section>
<div class="mt-20"></div>
${faqBlock(FAQ_FREE, { heading: "About a free Muslim marriage app" })}
${ctaBand("kw_free_footer", "Start for free", "On iPhone, Android and in your browser.")}`,
  });

  // 2. WITHOUT SWIPING
  const SWIPE_PATH = "/muslim-marriage-app-without-swiping/";
  const FAQ_SWIPE = [
    ["Is there a Muslim marriage app without swiping?", "Yes. On Muslim Matching you read a profile and send a request. There's no swiping and no photos to judge in a second."],
    ["How many requests can I send?", "5 every 12 hours for free, or 25 with Premium. The limit makes you choose with care."],
    ["What happens after a match?", "You answer five stages of questions in writing. When you're both sure, the brother gets her walī's number."],
    ["Is there chat after a match?", "No. There's no chat and no calls. Every answer is checked before it's sent."],
  ];
  pages.push({
    path: SWIPE_PATH,
    title: "Muslim Marriage App Without Swiping | Muslim Matching",
    description: "A Muslim marriage app without swiping: read who someone is, send one of 5 requests, answer five stages of questions, then he calls her walī.",
    schema: [APP_SCHEMA, articleSchema("A Muslim marriage app without swiping", SWIPE_PATH, "2026-12-28"), faqSchema(FAQ_SWIPE), breadcrumbSchema("App without swiping", SWIPE_PATH)],
    body: `${pageHero({ eyebrow: "No swiping", h1: "A Muslim marriage app without swiping", lead: "Swiping turns people into faces you judge in a second. On Muslim Matching you read who someone is, and you only get 5 requests every 12 hours, so you choose with care.", spot: "kw_swipe_hero" })}
<section class="wrap mt-16 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
  <div class="prose-page max-w-2xl min-w-0" data-reveal>${byline28}
<h2>What you do instead of swiping</h2>
<p>Every profile has an avatar, not a photo. You read how the person practises, their family and background, where they live and what they're looking for. If it fits, you send a request.</p>
<p>You get 5 requests every 12 hours for free. That's few on purpose. It makes you read before you ask.</p>
<h2>After you both say yes</h2>
<p>There's no chat. You answer five stages of questions in writing:</p>
${FIVE_STAGES}
<p>You write your own answer before you can see theirs. When you're both sure, the brother gets her walī's number, and the families take it from there.</p>
<h2>Swiping apps and Muslim Matching</h2>
${table(["", "Swiping apps", "Muslim Matching"], [
  { name: "How you choose", cells: ["A photo, in a second", "Their deen, family and goals"] },
  { name: "How many you can ask", cells: ["Often no limit", "5 every 12 hours, or 25 with Premium"] },
  { name: "After a match", cells: ["Private chat", "Five stages of written questions"] },
  { name: "Where it ends", cells: ["Up to you", "Her walī"] },
], "Swiping apps and Muslim Matching")}
<h2>Who it doesn't suit</h2>
<p>If you want to see many faces fast, this isn't the app for you. We're also new and small, so in some cities you'll find only a few people.</p>
${MORE_LIKE(SWIPE_PATH)}</div>
  <div class="mx-auto w-full max-w-[290px] lg:sticky lg:top-24" data-reveal="2"><div class="phone">${IMG("03-full-profile", "A full profile on Muslim Matching: deen, roots and goals instead of a photo to swipe")}</div></div>
</section>
<div class="mt-20"></div>
${faqBlock(FAQ_SWIPE, { heading: "About marriage apps without swiping" })}
${ctaBand("kw_swipe_footer", "Read first, then ask", "It's free on iPhone, Android and in your browser.")}`,
  });

  // 3. PRIVATE
  const PRIV_PATH = "/private-muslim-marriage-app/";
  const FAQ_PRIV = [
    ["Is there a private Muslim marriage app?", "Yes. On Muslim Matching nobody has a photo, so people from your masjid or work can't recognise your face. There's no chat, and the app asks for your country, not your city."],
    ["Can people I know find me?", "They can't see your face. They see an avatar and what you write. Leave out details that would give you away, like your job title or your street."],
    ["Does the app track where I am?", "No. It asks for your country only and doesn't use your location."],
    ["Who sees my phone number?", "Nobody. The only number the app shares is her walī's, given to the brother at the end. Numbers and links in answers get blocked."],
    ["What happens to my data?", "Our database is in Ireland. We don't sell your data and there are no ads. You can delete your account in the settings at any time."],
  ];
  pages.push({
    path: PRIV_PATH,
    title: "Private Muslim Marriage App: No Photos, No Chat | Muslim Matching",
    description: "A private Muslim marriage app: no photo for people you know to spot, no chat, country only. When you're both sure, he calls her walī.",
    schema: [APP_SCHEMA, articleSchema("A private Muslim marriage app", PRIV_PATH, "2026-12-28"), faqSchema(FAQ_PRIV), breadcrumbSchema("Private Muslim marriage app", PRIV_PATH)],
    body: `${pageHero({ eyebrow: "Private", h1: "A private Muslim marriage app", lead: "Worried someone from your masjid, your work or your family will see you on a marriage app? On Muslim Matching nobody has a photo, there's no chat, and the app asks for your country, not your city.", spot: "kw_private_hero" })}
<section class="wrap mt-16 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
  <div class="prose-page max-w-2xl min-w-0" data-reveal>${byline28}
<h2>Nobody sees your face</h2>
<p>Every profile has an avatar, which is a drawn figure. There's no photo of you on the app, so there's nothing to recognise, save or share.</p>
<h2>No city, no location</h2>
<p>The app asks for your country only. It doesn't use your location. To stay private, leave out details that would give you away, like your job title or your street.</p>
<h2>No chat, no numbers</h2>
<p>There's no chat and no calls. Matches answer five stages of questions in writing. Each answer is checked before it's sent, and phone numbers, links, flirting and plans to meet get blocked. No check catches everything, so you can report or block someone at any time.</p>
<p>The only number the app ever shares is her walī's. The brother gets it when you're both sure.</p>
<h2>Your data</h2>
<p>Our database is in Ireland. We don't sell your data and there are no ads. An AI model checks what you write before others see it. It gets only the text, not your account. You can delete your account in the settings at any time. Our <a href="/privacy">privacy policy</a> has the details.</p>
<h2>What we can't promise</h2>
<p>We don't check IDs, and what people write may not be true. Tell your walī from the first day, and let him ask about the man. We're also new and small, so in some cities you'll find only a few people.</p>
${MORE_LIKE(PRIV_PATH)}</div>
  <div class="mx-auto w-full max-w-[290px] lg:sticky lg:top-24" data-reveal="2"><div class="phone">${IMG("05-safety", "Safety and privacy on Muslim Matching: no photos, no chat, report and block")}</div></div>
</section>
<div class="mt-20"></div>
${faqBlock(FAQ_PRIV, { heading: "About a private Muslim marriage app" })}
${ctaBand("kw_private_footer", "Look for a spouse in private", "It's free on iPhone, Android and in your browser.")}`,
  });

  // HALAL DATING AND "GETTING TO KNOW" PAGES (28 Dec 2026). Erik, 28 Dec: "maybe even 10 time more pages like
  // these" and "a lot around halal dating or things like that". Topics from Google's own search suggestions.
  // Store rule (Erik, 27 Dec): we may target "halal dating", but the app is never called a dating app.
  // Rulings (Erik, 30 Dec 2026, L-86): no islamqa. The Salafi scholars by name, each with a link to his own words
  // (al-fatawa.com, binbaz.org.sa, abukhadeejah.com). No private talk, call or chat without her walī. Hadith word for word from sunnah.com.
  const G = (o) => {
    pages.push({
      path: o.path, title: o.title, description: o.desc,
      schema: [APP_SCHEMA, articleSchema(o.h1, o.path, "2026-12-28"), faqSchema(o.faq), breadcrumbSchema(o.crumb, o.path)],
      body: `${pageHero({ eyebrow: o.eyebrow, h1: o.h1, lead: o.lead, spot: o.spot + "_hero" })}
<section class="wrap mt-16 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
  <div class="prose-page max-w-2xl min-w-0" data-reveal>${byline28}
${o.body}
${o.app === false ? "" : `<h2>How Muslim Matching does it</h2>
<p>Muslim Matching is a marriage app, not a dating app. Nobody has a photo, and there's no chat and no calls. Two people who both say yes answer five stages of questions in writing. When both are sure, the brother gets her walī's number. Our advice to every sister: tell your walī before you join. It's free to start.</p>`}
<p>Read next: ${o.next.map(([p, t]) => `<a href="${p}">${t}</a>`).join(", ")}.</p>
<p class="!text-sm">More on getting to know someone the halal way: ${HALAL_SET.filter(([p]) => p !== o.path).map(([p, t]) => `<a href="${p}">${t}</a>`).join(" · ")}</p></div>
  <div class="mx-auto w-full max-w-[290px] lg:sticky lg:top-24" data-reveal="2"><div class="phone">${IMG(o.img, o.alt)}</div></div>
</section>
<div class="mt-20"></div>
${faqBlock(o.faq, { heading: o.faqHeading })}
${ctaBand(o.spot + "_footer", o.cta || "Get to know someone the halal way", "It's free on iPhone, Android and in your browser.")}`,
    });
  };
  // The note on every page here that names scholars (same words as on the five pages rewritten first).
  const SCHOLARS_NOTE = `<p class="!text-sm">This page gives the rulings of the scholars it names, each with a link to his own words. For your own case, ask a scholar you trust.</p>`;

  G({ path: "/halal-dating-app/", crumb: "Halal dating app", spot: "kw_hdapp", eyebrow: "Halal dating app",
    title: "Halal Dating App for Muslims: the Marriage Way",
    desc: "Looking for a halal dating app? Muslim Matching is a marriage app: no photos, no chat, five stages of written questions, then her walī.",
    h1: "Looking for a halal dating app?",
    lead: "Most \"halal dating apps\" are dating apps with a crescent on top: photos, swipes and private chat. If you want to get married the halal way, you need something different. Here's what to look for.",
    body: `<h2>What makes an app halal</h2>
<p>What matters is what an app makes you do. The scholars forbid being alone with a stranger of the other gender (<a href="/glossary/khalwah/">khalwah</a>), private talk and chat between the two, and a "relationship" before the nikah. Shaykh al-Fawzan says correspondence between a man and a woman <a href="https://al-fatawa.com/fatwa/1061673">without her walī is haram</a>. So ask these questions about any app:</p>
<ul>
  <li><strong>Is the goal marriage?</strong> Or does the app make money from you staying single and chatting?</li>
  <li><strong>Is there private chat?</strong> Shaykh <a href="https://al-fatawa.com/fatwa/5395">Ibn Uthaymeen</a> and Shaykh <a href="https://al-fatawa.com/fatwa/1061673">al-Fawzan</a> do not allow it between a man and a woman who are not mahram, also when they want to marry.</li>
  <li><strong>Does the walī come in?</strong> And when: at the start, at the end, or never?</li>
  <li><strong>Are there photos?</strong> A photo is not the look Islam allows. That look is at a meeting with her mahram present.</li>
</ul>
<h2>Dating apps and a marriage app</h2>
${table(["", "Most \"halal dating\" apps", "Muslim Matching"], [
  { name: "Photos", cells: ["Yes, sometimes blurred", "None. Everyone has an avatar."] },
  { name: "Contact", cells: ["Private chat, often calls", "No chat and no calls. Set questions, answered in writing and checked"] },
  { name: "The walī", cells: ["Optional", "At the end of every match that goes ahead"] },
  { name: "The goal", cells: ["Up to you", "A yes or no to marriage"] },
], "Halal dating apps and Muslim Matching")}
<p>The app names and sources are in our <a href="/compare-muslim-marriage-apps/">comparison of Muslim marriage apps</a>.</p>`,
    faq: [
      ["Is there a halal dating app?", "Dating is not halal, with or without a plan to marry, so no app can make it halal. What exists are marriage apps with limits. Muslim Matching has no photos and no chat, and it ends with her walī."],
      ["Is Muslim Matching a dating app?", "No. It's a marriage app for Muslims aged 18 or older. You answer questions about marriage in writing, then the brother calls her walī."],
      ["Is it free?", "You can browse, send 5 requests every 12 hours, and when someone accepts, do all five stages and reach her walī without paying. Seeing and accepting requests sent to you needs Premium."],
      ["Are Muslim dating apps haram?", "An app with photos and private chat leads to private talk, flirting and meeting alone. Shaykh al-Fawzan was asked about marriage websites where men and women enter their details. He said this is not from the ways of Islam: it can lead to evil and it goes past the women's guardians. The way of Islam, he said, is to ask for her from her walī and her family, not through the internet. For any app, ours too, ask a scholar you trust. What you can see for yourself: is there private chat, are photos shown, and does it lead to her walī or go around him?"],
    ],
    faqHeading: "About halal dating apps", img: "01-browse", alt: "Browsing profiles on Muslim Matching, a marriage app with avatars instead of photos",
    next: [["/halal-dating-rules/", "halal dating rules"], ["/halal-dating/", "what to do instead of halal dating"], ["/free-muslim-marriage-app/", "what is free on Muslim Matching"]] });

  G({ path: "/halal-dating-rules/", crumb: "Halal dating rules", spot: "kw_hdrules", eyebrow: "The rules",
    title: "Halal Dating Rules in Islam: 7 Limits Before Marriage",
    desc: "Halal dating rules in plain words: marriage as the goal, her walī first, no private talk, no khalwah, no touching and a time limit. With the scholars' rulings.",
    h1: "Halal dating rules: 7 limits before marriage",
    lead: "People say \"halal dating\" for the way to marriage within Islam's limits. Here are the seven limits in plain words, with the scholars' rulings.",
    body: `<p class="!text-sm">This page gives the rulings of the scholars it names, each with a link to his own words. For your own case, ask a scholar you trust.</p>
<h2>The 7 rules</h2>
<ol>
  <li><strong>Marriage is the goal.</strong> You look for a husband or a wife, not for company or a "relationship".</li>
  <li><strong>Her walī first.</strong> A man who wants to marry goes to her <a href="/blog/what-is-a-wali/">walī</a>. Shaykh Ibn Uthaymeen says the lawful way is <a href="https://al-fatawa.com/fatwa/5395">to propose to her through her family</a>.</li>
  <li><strong>No private talk.</strong> No private calls, chats or messages between the two. Shaykh al-Fawzan says correspondence between a man and a woman <a href="https://al-fatawa.com/fatwa/1061673">without her walī is haram</a>.</li>
  <li><strong>No being alone together.</strong> No <a href="/glossary/khalwah/">khalwah</a>: you meet only with her walī or mahram in the room.</li>
  <li><strong>No touching.</strong> Not before the nikah, and no handshake. The Permanent Committee of scholars says <a href="https://al-fatawa.com/fatwa/108033">she is a stranger to him until the contract</a>.</li>
  <li><strong>Lower your gaze.</strong> A look to decide about marriage (<a href="/glossary/nazrah/">nazrah</a>) is allowed. The Permanent Committee says <a href="https://al-fatawa.com/fatwa/108033">he sees her with her mother, her father or another person present</a>. Photos do not replace it.</li>
  <li><strong>Keep it short.</strong> Our advice: decide in weeks, not years. A long wait brings <a href="/glossary/fitna/">fitna</a>.</li>
</ol>
<h2>What "halal dating" is not</h2>
<p>It isn't a boyfriend or girlfriend with fewer sins. A plan to marry does not make private talk or meetings allowed. The way goes through her walī.</p>
<h2>A simple test</h2>
<p>Does her walī know, and does every step go through him? If not, stop and go to him.</p>`,
    faq: [
      ["What is halal dating?", "People use the words for the way to marriage within Islam's limits: marriage as the goal, her walī first, no private talk and no being alone together."],
      ["Is halal dating allowed in Islam?", "Looking for a husband or a wife through her walī is allowed. Dating, private chats and a relationship before the nikah are not."],
      ["Can we text if we want to get married?", "No. Shaykh Ibn Uthaymeen and Shaykh al-Fawzan do not allow private messages between a man and a woman who are not mahram, also when they want to marry. He goes to her walī. See our page on texting before marriage."],
      ["How long should it take from the first step to the nikah?", "As short as you can. Our advice: weeks, not years. The longer it runs, the harder it gets to keep the limits."],
    ],
    faqHeading: "About halal dating rules", img: "game-map", alt: "The five stages of written questions in Muslim Matching",
    next: [["/is-texting-haram-before-marriage/", "is texting haram before marriage?"], ["/talking-stage-in-islam/", "the talking stage in Islam"], ["/halal-dating-app/", "halal dating apps"]] });

  G({ path: "/halal-relationship-before-marriage/", crumb: "Halal relationship before marriage", spot: "kw_hrel", eyebrow: "Before the nikah",
    title: "Halal Relationship Before Marriage: What Islam Allows",
    desc: "Can you have a halal relationship before marriage? No. The only halal relationship is marriage. What Islam allows before the nikah, with the scholars' rulings.",
    h1: "A halal relationship before marriage: what Islam allows",
    lead: "In Islam the only halal relationship between a man and a woman who aren't mahram is marriage. Before the nikah there is no relationship, also not a \"halal\" one. What Islam gives is a short way to marriage, and it goes through her walī.",
    body: `${SCHOLARS_NOTE}
<h2>Is there a halal relationship before marriage?</h2>
<p>No. Abu Khadeejah writes that <a href="https://abukhadeejah.com/fornication-adultery-and-pornography/">Islam has no boyfriend and girlfriend relationship</a>. The Permanent Committee of scholars says friendship between a woman and men who are not her mahram, or the other way round, is <a href="https://al-fatawa.com/fatwa/108708">among the gravest of forbidden things</a>. A plan to marry does not make private talk or meetings allowed.</p>
<h2>A relationship, or the way to marriage?</h2>
${table(["", "A \"relationship\"", "The way to marriage"], [
  { name: "Goal", cells: ["Being together", "A yes or no to nikah"] },
  { name: "How long", cells: ["Months or years", "As short as it takes to decide"] },
  { name: "Family", cells: ["Often kept secret", "He goes to her walī first"] },
  { name: "Contact", cells: ["Private chats, calls and meetings", "He speaks to her walī. The two speak only when they meet with her walī or mahram present"] },
  { name: "Being alone", cells: ["Normal", "Never"] },
], "A relationship and the way to marriage")}
<h2>What you can do before the nikah</h2>
<ol>
  <li><strong>He goes to her walī.</strong> Shaykh Ibn Uthaymeen says the lawful way for a man who wants a woman is <a href="https://al-fatawa.com/fatwa/5395">to propose to her through her family and then marry her</a>.</li>
  <li><strong>Both sides ask about each other.</strong> Family, friends, the imam, people at work.</li>
  <li><strong>You meet with her walī or mahram in the room.</strong> He may look at her, and both ask their questions there.</li>
  <li><strong>Both make <a href="/blog/istikhara/">istikhāra</a>.</strong> Then a yes or a no.</li>
</ol>
<p>There are no private talks, calls or chats between the two. Shaykh al-Fawzan says correspondence between a man and a woman <a href="https://al-fatawa.com/fatwa/1061673">without her walī is haram</a>. All the limits are in our <a href="/halal-dating-rules/">halal dating rules</a>.</p>
<h2>When it becomes a halal relationship</h2>
<p>At the nikah. Before that, an <a href="/halal-engagement-rules-in-islam/">engagement</a> is a promise, not a marriage, so the same limits still apply. The Permanent Committee says <a href="https://al-fatawa.com/fatwa/108033">she is a stranger to him until the contract</a>.</p>`,
    faq: [
      ["Is a halal relationship before marriage possible?", "No. The only halal relationship between a man and a woman who are not mahram is marriage. A man who wants to marry goes to her walī."],
      ["Is being engaged a halal relationship?", "No. An engagement is a promise to marry. The Permanent Committee of scholars says that before the contract he may not be alone with her, shake her hand or go out with her, because she is still a stranger to him."],
      ["Can we keep it secret from our families?", "No. Her walī is the first person a serious man speaks to, and the nikah needs him. If someone asks you to keep it secret, stop."],
    ],
    faqHeading: "About halal relationships before marriage", img: "game-answer", alt: "Answering a marriage question in writing on Muslim Matching",
    next: [["/halal-dating-rules/", "halal dating rules"], ["/halal-engagement-rules-in-islam/", "engagement rules in Islam"], ["/love-before-marriage-in-islam/", "love before marriage in Islam"]] });

  G({ path: "/talking-stage-in-islam/", crumb: "Talking stage in Islam", spot: "kw_talking", eyebrow: "The talking stage",
    title: "The Talking Stage in Islam: Is It Haram? What to Do Instead",
    desc: "Is the talking stage haram? Yes. What the scholars say about talking to someone before marriage, and the way Islam gives instead.",
    h1: "The talking stage in Islam",
    lead: "The \"talking stage\" is the time two people chat and call before they decide about marriage. Islam has no such stage. A man who wants to marry goes to her walī.",
    body: `<p class="!text-sm">This page gives the rulings of the scholars it names, each with a link to his own words. For your own case, ask a scholar you trust.</p>
<h2>Is the talking stage haram?</h2>
<p>Yes. Shaykh Ibn Uthaymeen says the lawful way for a man who wants a woman is <a href="https://al-fatawa.com/fatwa/5395">to propose to her through her family and then marry her</a>. Letters, messages and phone calls between the two are not allowed, he says, because of the temptation in them. Shaykh al-Fawzan was asked if a man may call or message a woman to get to know her for marriage when her walī allows it. He said that as long as she has a walī, <a href="https://al-fatawa.com/fatwa/1104881">he speaks with her walī and not with her</a>. Shaykh Ibn Baz told a young man who loved a girl <a href="https://al-fatawa.com/fatwa/93035">not to talk to her on the phone, and to ask for her from her walī</a>.</p>
<h2>What Islam gives instead</h2>
<ol>
  <li><strong>He speaks to her walī.</strong> Our <a href="/wali-intro-template/">walī intro template</a> gives you the words.</li>
  <li><strong>Both sides ask about each other.</strong> Family, friends, the imam, people at work.</li>
  <li><strong>You meet with her walī or mahram in the room.</strong> He may look at her, and the Permanent Committee of scholars says <a href="https://al-fatawa.com/fatwa/108035">he may speak to her at the viewing</a>, without being alone with her.</li>
  <li><strong>Both pray istikhara.</strong> Then a yes or a no.</li>
</ol>
<h2>Questions for the meeting</h2>
<p>Start with our <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>, or make a list with the <a href="/nikah-question-generator/">marriage question generator</a>. Children, where to live, polygyny, past marriages and the mahr come first.</p>
<h2>How long should it take?</h2>
<p>As short as you can make it. Once the big questions are answered, the next step is the nikah, not more waiting.</p>`,
    faq: [
      ["Is the talking stage haram in Islam?", "Yes. Shaykh Ibn Uthaymeen and Shaykh al-Fawzan do not allow private talks, calls or chats between a man and a woman who are not mahram, also when they want to marry. He goes to her walī."],
      ["How do we get to know each other then?", "Through her walī. Both sides ask about each other, and you meet with her walī or mahram in the room and ask your questions there."],
      ["What should we ask at the meeting?", "Deen, family, money, children, where to live and the mahr."],
    ],
    faqHeading: "About the talking stage in Islam", img: "game-ask", alt: "Choosing marriage questions to ask on Muslim Matching",
    next: [["/muslim-marriage-app-no-chat/", "an app with no chat"], ["/is-texting-haram-before-marriage/", "texting before marriage"], ["/how-to-get-to-know-someone-for-marriage-in-islam/", "getting to know someone for marriage"]] });

  G({ path: "/love-before-marriage-in-islam/", crumb: "Love before marriage in Islam", spot: "kw_love", eyebrow: "Love and marriage",
    title: "Love Before Marriage in Islam: Is a Love Marriage Allowed?",
    desc: "Is love before marriage haram? Is a love marriage allowed in Islam? Feelings, actions and how to turn love into a halal nikah.",
    h1: "Love before marriage in Islam",
    lead: "Can Muslims fall in love before marriage? Is a love marriage allowed? The answer has two parts: the feeling is one thing, what you do with it is another.",
    body: `${SCHOLARS_NOTE}
<h2>The feeling, and what you do with it</h2>
<p>Shaykh Ibn Uthaymeen says a man may <a href="https://al-fatawa.com/fatwa/2944">ask Allah to make marriage to a certain woman easy</a>, and he warns against an attachment that leads to temptation. What is haram is what often comes with it: time alone, private talk and touch before the nikah.</p>
<h2>Is a love marriage allowed?</h2>
<p>Yes, when both agree and her walī gives her in marriage. What isn't allowed is the haram on the way: a secret relationship, private talks, calls and chats, being alone together, touching. If there was haram contact before, Shaykh Ibn Baz says <a href="https://al-fatawa.com/fatwa/84585">both must repent of what was haram between them</a>.</p>
<h2>How to turn it into a nikah</h2>
<p>Shaykh Ibn Uthaymeen says the lawful way for a man who loves a woman is <a href="https://al-fatawa.com/fatwa/5395">to propose to her through her family</a>, with no letters and no calls. Shaykh Ibn Baz told a young man who loved a girl <a href="https://al-fatawa.com/fatwa/93035">not to talk to her on the phone, and to ask for her from her walī</a>.</p>
<ol>
  <li>Stop the contact: no private talks, calls or chats.</li>
  <li>The brother goes to her <a href="/blog/what-is-a-wali/">walī</a>, or his family does. Our <a href="/wali-intro-template/">walī intro template</a> helps.</li>
  <li>Both sides ask about each other.</li>
  <li>You meet with her walī or mahram in the room, and ask your questions there.</li>
  <li>Make <a href="/blog/istikhara/">istikhāra</a>, then decide.</li>
</ol>
<h2>If the families say no</h2>
<p>Listen to the reason first. If you think it's unfair, ask a scholar or an imam both sides respect to help. A no is never a reason to keep the contact going, or to marry in secret without her walī.</p>`,
    faq: [
      ["Is love before marriage haram?", "Shaykh Ibn Uthaymeen says a man may ask Allah to make marriage to a certain woman easy, and he warns against an attachment that leads to temptation. What is haram is a secret relationship, private talk, time alone and touch before the nikah."],
      ["Is a love marriage allowed in Islam?", "Yes, when both agree and her walī gives her in marriage. If there was haram contact before, Shaykh Ibn Baz says both must repent of it."],
      ["Can a Muslim fall in love with a Christian?", `Feelings can happen to anyone. Who a Muslim may marry is a separate question. See <a class="text-ultra underline" href="/blog/can-a-muslim-marry-a-christian/">can a Muslim marry a Christian?</a>`],
    ],
    faqHeading: "About love before marriage in Islam", img: "game-wali", alt: "The walī step at the end of a match on Muslim Matching",
    next: [["/how-to-propose-in-islam/", "how to propose in Islam"], ["/halal-relationship-before-marriage/", "a halal relationship before marriage"], ["/dua-for-marriage/", "dua for marriage"]] });

  G({ path: "/chaperone-in-islam/", crumb: "Chaperone in Islam", spot: "kw_chaperone", eyebrow: "The third person",
    title: "Chaperone in Islam: Who Can Be One and When You Need One",
    desc: "What a chaperone is in Islam, who can be one (her walī or a mahram), and why a man and a woman never meet alone before the nikah.",
    h1: "A chaperone in Islam",
    lead: "When a man and a woman meet to decide about marriage, they are never alone. A chaperone is the third person in the room: her walī or her mahram.",
    body: `${SCHOLARS_NOTE}
<h2>Why a chaperone</h2>
<p>A man and a woman who aren't <a href="/blog/mahram/">mahram</a> to each other may not be alone together (<a href="/glossary/khalwah/">khalwah</a>). That holds when they want to marry too. The Permanent Committee of scholars says that before the contract <a href="https://al-fatawa.com/fatwa/108033">she is still a stranger to him</a>, and that he sees her with her mother, her father or another person present.</p>
<p>The chaperone is there for the meeting, where he may look at her and both ask their questions. He does not open the door to calls, chats or going out together.</p>
<h2>Who can be the chaperone</h2>
<ul>
  <li>Her father, brother or another <a href="/blog/what-is-a-wali/">walī</a>. Abu Khadeejah writes that a meeting between a man and a woman for marriage <a href="https://abukhadeejah.com/there-is-no-place-for-trickery-and-deception-in-a-meeting-between-a-couple-for-marriage/">must include her guardian</a>, normally her father.</li>
  <li>Her mother or another of her family can sit with them too, next to her walī.</li>
  <li>Family from both sides, with her walī there.</li>
</ul>
<p>Not sure who counts as mahram? Use our <a href="/mahram-checker/">mahram checker</a>.</p>
<h2>What about online?</h2>
<p>A chaperone is for a meeting in a room. There is no chaperone for a chat. Shaykh al-Fawzan was asked about a man who speaks to the woman when her walī allows it. He said that as long as she has a walī, <a href="https://al-fatawa.com/fatwa/1104881">he speaks with her walī and does not go past him to her</a>. So her walī is not someone who reads along. He is the one the man speaks to.</p>
<p>Calls are closed in the same way. Shaykh Ibn Uthaymeen says that even after the proposal <a href="https://al-fatawa.com/fatwa/67665">he does not talk to her on the phone</a>, and that he asks her family what he wants to know.</p>
<h2>A first meeting with a chaperone</h2>
<p>Meet with her walī or mahram in the room, for example at her family's home. He may look at her, and the Permanent Committee says <a href="https://al-fatawa.com/fatwa/108035">he may speak to her at the viewing</a>, without being alone with her. Bring your questions. Our guide to the <a href="/blog/first-meeting-for-marriage/">first meeting for marriage</a> has a list.</p>`,
    faq: [
      ["Do you need a chaperone to meet for marriage?", "Yes. A man and a woman who are not mahram may not be alone together, also when they want to marry. Her walī or another mahram is in the room."],
      ["Can a friend be a chaperone?", "Abu Khadeejah writes that a meeting between a man and a woman for marriage must include her guardian, normally her father. So her walī is the one to be there. For your own case, ask a scholar you trust."],
      ["Do I need a chaperone online?", "There is no chaperone for a chat. Shaykh al-Fawzan says that as long as she has a walī, the man speaks with her walī and does not go past him to her. So there is no private chat or call between the two, also not when her walī reads along."],
    ],
    faqHeading: "About a chaperone in Islam", img: "05-safety", alt: "Safety on Muslim Matching: no private chat, report and block",
    next: [["/halal-dating-rules/", "halal dating rules"], ["/blog/first-meeting-for-marriage/", "the first meeting for marriage"], ["/muslim-marriage-app-with-wali/", "an app that leads to her walī"]] });

  G({ path: "/taaruf/", crumb: "Taaruf", spot: "kw_taaruf", eyebrow: "Ta'āruf",
    title: "Taaruf Meaning: How Ta'aruf for Marriage Works, Step by Step",
    desc: "Taaruf (ta'āruf) means getting to know each other for marriage. What it means, the steps, the CV, the meeting, and how long it takes.",
    h1: "Taaruf: getting to know each other for marriage",
    lead: "Ta'āruf is an Arabic word for getting to know each other. In Indonesia, Malaysia and Singapore, \"taaruf\" is the name for the way to marriage without dating: through the family and her walī, with no private talk between the two.",
    body: `${SCHOLARS_NOTE}
<h2>The steps of taaruf</h2>
<ol>
  <li><strong>The CV.</strong> Both write a short marriage CV: deen, family, education, work, what you're looking for. Our <a href="/blog/muslim-marriage-cv/">marriage CV maker</a> and <a href="/muslim-marriage-biodata-examples/">biodata examples</a> help.</li>
  <li><strong>Through her walī.</strong> A teacher, an ustadh or family passes the CVs on, and the man's side speaks to her <a href="/blog/what-is-a-wali/">walī</a>. The two do not write to each other or call each other. Shaykh al-Fawzan says the man <a href="https://al-fatawa.com/fatwa/1107139">corresponds with her walī, not with her</a>.</li>
  <li><strong>Asking about each other.</strong> Each side asks the people who know the other: family, friends, the imam, people at work.</li>
  <li><strong>The meeting.</strong> They meet with her walī or mahram in the room. He may look at her (<a href="/glossary/nazrah/">nazrah</a>), and both ask their questions there.</li>
  <li><strong>The proposal.</strong> Both pray <a href="/blog/istikhara/">istikhara</a>. If both say yes, the <a href="/glossary/khitbah/">khitbah</a>, then the nikah.</li>
</ol>
<h2>How long does taaruf take?</h2>
<p>Often a few weeks to a few months. Either side can say no at any step, without hard feelings.</p>
<h2>Taaruf and dating</h2>
<p>Dating has no end point and often no family. Taaruf has one goal, a yes or no to marriage. Her walī is there from the start, and the two have no private talks, calls or chats.</p>
<p>The name does not make it halal. Chatting on an app or meeting for a coffee and calling it taaruf is dating with a new name. Shaykh al-Fawzan says correspondence between a man and a woman <a href="https://al-fatawa.com/fatwa/1061673">without her walī is haram</a>.</p>`,
    faq: [
      ["What does taaruf mean?", "Ta'āruf is Arabic for getting to know each other. In Southeast Asia it is the name for the way to marriage without dating: through the family and her walī, with no private talk between the two."],
      ["Is there a taaruf app?", "Several apps call themselves that. Muslim Matching has no photos, no chat and no calls. Matched users answer written questions in five stages, then the brother gets her walī's contact. The app is in Indonesian, English and six other languages."],
      ["Can you see each other during taaruf?", "Yes. He may look at her to decide (the nazrah), with her walī or mahram in the room. Shaykh Ibn Uthaymeen says a photo of her does not do what the look does."],
    ],
    faqHeading: "About taaruf", img: "03-full-profile", alt: "A Muslim Matching profile that works like a taaruf CV: deen, roots and goals",
    next: [["/blog/muslim-marriage-cv/", "make a marriage CV"], ["/glossary/khitbah/", "khitbah, the proposal"], ["/how-to-get-to-know-someone-for-marriage-in-islam/", "getting to know someone for marriage"]] });

  G({ path: "/how-to-propose-in-islam/", crumb: "How to propose in Islam", spot: "kw_propose", eyebrow: "The proposal",
    title: "How to Propose in Islam: the Islamic Way, Step by Step",
    desc: "How to propose in Islam, for brothers and sisters: who to ask, what to say to her walī, and what happens after a yes.",
    h1: "How to propose in Islam",
    lead: "In Islam a proposal (khitbah) goes to her walī, not to her in private. Here's how to do it as a brother, and how a sister can do it too.",
    body: `${SCHOLARS_NOTE}
<h2>For brothers: propose to her walī</h2>
<p>Shaykh Ibn Uthaymeen says the lawful way for a man who wants a woman is <a href="https://al-fatawa.com/fatwa/5395">to propose to her through her family and then marry her</a>. So your first serious word goes to her walī, not to her.</p>
<ol>
  <li><strong>Find out who her walī is.</strong> Usually her father. See <a href="/blog/what-is-a-wali/">what a walī is</a>.</li>
  <li><strong>Make contact.</strong> Call him, or ask your father or an imam to. Our <a href="/wali-intro-template/">walī intro template</a> gives you the words.</li>
  <li><strong>Tell him who you are.</strong> Your deen, family, work and plans. Bring a <a href="/blog/muslim-marriage-cv/">marriage CV</a>.</li>
  <li><strong>Expect questions.</strong> Here are the <a href="/muslim-marriage-questions-for-wali/">questions a walī often asks</a>.</li>
  <li><strong>See her with her walī or mahram in the room.</strong> You may look at her, and both of you ask your questions there.</li>
  <li><strong>Give them time.</strong> They will ask about you and make istikhāra.</li>
</ol>
<h2>For sisters: you can propose too</h2>
<p>A woman may start it too, through her walī. Shaykh Ibn Baz says that a woman who wishes to marry a man <a href="https://al-fatawa.com/fatwa/93035">tells her guardians and asks them to look into it</a> in the lawful way. Her walī then speaks to the man or his family.</p>
<h2>After a yes</h2>
<p>The families agree on the <a href="/blog/mahr-islam/">mahr</a>, the date and the <a href="/nikah-nama-conditions-builder/">conditions</a>. An engagement is a promise, so the <a href="/halal-engagement-rules-in-islam/">engagement rules</a> still apply until the nikah.</p>
<p>A yes does not open calls or chats between the two. The Permanent Committee of scholars says <a href="https://al-fatawa.com/fatwa/108033">she is a stranger to him until the contract</a>. Shaykh al-Albani told an engaged woman who wanted to fix the wedding date to <a href="https://al-fatawa.com/fatwa/8141">let her guardian do the talking</a>. What has to be arranged, he arranges with her walī.</p>`,
    faq: [
      ["How do you propose to a girl the Islamic way?", "Go to her walī, usually her father, yourself or through your family or an imam. Tell him who you are and that you want to marry her. Don't propose to her in a private message."],
      ["Can a woman propose to a man in Islam?", "Yes, through her walī. Shaykh Ibn Baz says that a woman who wishes to marry a man tells her guardians and asks them to look into it. Her walī then speaks to the man or his family."],
      ["Do I need a ring to propose?", "No. A ring is a custom, not part of the Islamic proposal."],
    ],
    faqHeading: "About proposing in Islam", img: "game-wali", alt: "On Muslim Matching the brother gets her walī's number when both are sure",
    next: [["/questions-to-ask-her-wali/", "questions to ask her walī"], ["/halal-engagement-rules-in-islam/", "engagement rules"], ["/nikah-checklist/", "the nikah checklist"]] });

  G({ path: "/how-to-get-to-know-someone-for-marriage-in-islam/", crumb: "Getting to know someone for marriage", spot: "kw_gettoknow", eyebrow: "Before you say yes",
    title: "How to Get to Know Someone for Marriage in Islam",
    desc: "How to get to know someone before marriage in Islam: who to ask about the person, what to ask, and the red flags to watch for.",
    h1: "How to get to know someone for marriage in Islam",
    lead: "Islam does not ask you to marry a stranger, and it does not allow dating or private talk. So how do you get to know someone for marriage in Islam? Through her walī, the people who know the person, and a meeting with her walī in the room.",
    body: `${SCHOLARS_NOTE}
<h2>First, he goes to her walī</h2>
<p>A man does not get to know a woman through private talk. Shaykh Ibn Uthaymeen says the lawful way for a man who wants a woman is <a href="https://al-fatawa.com/fatwa/5395">to propose to her through her family and then marry her</a>. Letters, messages and phone calls between the two are not allowed, he says, because of the temptation in them. So his first serious word goes to her walī, not to her.</p>
<h2>Ask around before you say yes</h2>
<p>What someone writes or says about themselves is only half the picture. The other half comes from people who know the person. Shaykh Ibn Baz says that the prayer alone is not enough to judge a man: <a href="https://binbaz.org.sa/fatwas/11197/%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%8A%D8%A7%D8%B7-%D9%81%D9%8A-%D8%A7%D9%84%D8%B3%D9%88%D8%A7%D9%84-%D8%B9%D9%86-%D8%AF%D9%8A%D9%86-%D8%A7%D9%84%D8%AE%D8%A7%D8%B7%D8%A8-%D9%88%D8%A7%D8%AE%D9%84%D8%A7%D9%82%D9%87-%D9%88%D8%AC%D9%84%D8%B3%D8%A7%D9%89%D9%87">ask fully about his conduct, his deeds and who he sits with</a>.</p>
<ul>
  <li><strong>The imam or a teacher.</strong> How does the person practise, and how do others see them?</li>
  <li><strong>Friends and colleagues.</strong> Honest, reliable, kind under stress?</li>
  <li><strong>Family.</strong> How does the person treat parents and siblings?</li>
  <li><strong>Past marriages.</strong> If there was one, ask kindly what happened.</li>
</ul>
<h2>What to ask the people you ask</h2>
<p>Keep it to facts: prayer, work, debts, temper, how the person treats family. The people asked should answer honestly.</p>
<h2>Ask your own questions at the meeting</h2>
<p>You meet with her walī or mahram in the room. He may look at her, and the Permanent Committee of scholars says <a href="https://al-fatawa.com/fatwa/108035">he may speak to her at the viewing</a>, without being alone with her. Start with the deal breakers. Here are <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.</p>
<p>There are no calls or chats between the two, before or after the meeting. See <a href="/talking-stage-in-islam/">the talking stage in Islam</a>.</p>
<h2>Red flags</h2>
<p>Pushing to keep it secret, avoiding the walī, pushing for private chats, calls or photos, or asking for money. More in our <a href="/muslim-marriage-red-flags/">list of marriage red flags</a>.</p>`,
    faq: [
      ["How do you get to know someone before marriage in Islam?", "Through her walī. Both sides ask the people who know the other, and you meet with her walī or mahram in the room and ask your questions there. Private talks, calls and chats are not the way."],
      ["Is it allowed to ask others about someone for marriage?", "Yes. Shaykh Ibn Baz says to ask fully about a man's conduct, his deeds and who he sits with, because the prayer alone is not enough to judge him. The people asked should answer honestly."],
      ["What questions should I ask?", "At the meeting, start with deal breakers: children, where to live, polygyny, past marriages and the mahr. Then deen, roles at home and money."],
    ],
    faqHeading: "About getting to know someone for marriage", img: "game-notes", alt: "Private notes on a match's written answers in Muslim Matching",
    next: [["/talking-stage-in-islam/", "the talking stage in Islam"], ["/taaruf/", "taaruf"], ["/islamic-marriage-compatibility-quiz/", "the deal-breaker check"]] });

  G({ path: "/muslim-widow-marriage/", crumb: "Muslim widow marriage", spot: "kw_widow", eyebrow: "Marrying again",
    title: "Muslim Widow Marriage: Remarrying After Your Spouse Dies",
    desc: "Remarriage for Muslim widows and widowers: the iddah, what Islam says, how to talk about children and the past, and a marriage app without photos.",
    h1: "Marrying again as a Muslim widow or widower",
    lead: "Losing a spouse is hard, and thinking about marriage again can feel strange. Islam allows it. Here's what to know.",
    body: `<h2>The iddah first</h2>
<p>A widow waits an <a href="/glossary/iddah/">iddah</a> before she can marry again: <a href="https://quran.com/2/234">four months and ten days</a>, or until she gives birth if she's pregnant. Our <a href="/iddah-calculator/">iddah calculator</a> works out the date.</p>
<h2>What to settle early</h2>
<p>Raise these through her walī and at the meeting with him or her mahram in the room:</p>
<ul>
  <li><strong>Children.</strong> Who they live with, and how a new spouse fits in.</li>
  <li><strong>The late spouse's family.</strong> How close you stay.</li>
  <li><strong>Money and inheritance.</strong> What belongs to the children.</li>
  <li><strong>Where to live.</strong> Your home, or a new one.</li>
</ul>
<h2>Her walī</h2>
<p>A widow still needs her walī for the nikah, usually her father or brother. The Prophet ﷺ said: "There is no marriage without the permission of a guardian." (<a href="https://sunnah.com/abudawud:2085">Sunan Abi Dawud 2085</a>, Sahih (al-Albani)). She must be asked too: "A matron should not be given in marriage except after consulting her; and a virgin should not be given in marriage except after her permission." (<a href="https://sunnah.com/bukhari:5136">Sahih al-Bukhari 5136</a>). A man who wants to marry her goes to her walī, as with any woman. Having been married before does not open the door to private talks, calls or chats.</p>
<h2>On Muslim Matching</h2>
<p>The first stage of questions covers past marriages and children, so it comes up early, not months in. More for sisters in <a href="/remarriage-for-muslim-women/">remarriage for Muslim women</a>.</p>`,
    faq: [
      ["Can a Muslim widow remarry?", "Yes. After her iddah of four months and ten days, she may marry again."],
      ["Does a widow need a walī to remarry?", "Yes. The Prophet ﷺ said: \"There is no marriage without the permission of a guardian.\" (Sunan Abi Dawud 2085). She must be consulted too (Sahih al-Bukhari 5136)."],
      ["Can widowers use Muslim Matching?", "Yes. It's for any Muslim aged 18 or older looking for marriage."],
    ],
    faqHeading: "About remarrying as a widow or widower", img: "game-map", alt: "The first stage of questions on Muslim Matching covers children and past marriages",
    next: [["/remarriage-for-muslim-women/", "remarriage for Muslim women"], ["/muslim-marriage-app-for-single-parents/", "for single parents"], ["/iddah-calculator/", "the iddah calculator"]] });

  G({ app: false, path: "/is-texting-haram-before-marriage/", crumb: "Is texting haram before marriage?", spot: "kw_texting", eyebrow: "Texting",
    title: "Is Texting Haram Before Marriage? Texting a Girl or Boy in Islam",
    desc: "Is it haram to text a girl you want to marry? Yes. What the scholars say about texting the opposite gender, and what to do instead.",
    h1: "Is texting haram before marriage?",
    lead: "Is it haram to text a girl or a boy you want to marry? Yes. The scholars close the door of private messages, also when the goal is marriage. Here is the ruling, and what to do instead.",
    body: `<p class="!text-sm">This page gives the rulings of the scholars it names, each with a link to his own words. For your own case, ask a scholar you trust.</p>
<h2>The ruling</h2>
<p>Private messages between a man and a woman who are not mahram are not allowed. Shaykh Ibn Uthaymeen says <a href="https://al-fatawa.com/fatwa/1028805">correspondence between young men and women is forbidden</a>, because it is a short road to immorality, and that whoever wants to marry a woman goes to her family to propose. Shaykh al-Fawzan says correspondence between a man and a woman <a href="https://al-fatawa.com/fatwa/1061673">without her walī is haram</a>, because it leads to evil.</p>
<h2>"But we only text about marriage"</h2>
<p>The goal does not open the door. Shaykh al-Fawzan was asked about getting to know women in online chat with the intention to marry. He said <a href="https://al-fatawa.com/fatwa/1083536">it is not allowed</a>. A man who has got to know a girl this way may still propose through her family, and Shaykh Ibn Uthaymeen advises him <a href="https://al-fatawa.com/fatwa/1040143">to stop talking to women by phone</a>.</p>
<h2>What to do instead</h2>
<ol>
  <li>Stop the private chat.</li>
  <li>Go to her walī. Our <a href="/wali-intro-template/">walī intro template</a> gives you the words.</li>
  <li>Meet with her walī or mahram in the room, and ask your questions there.</li>
</ol>
<h2>After the proposal is accepted</h2>
<p>The rule stays. The Permanent Committee of scholars says <a href="https://al-fatawa.com/fatwa/108033">she is a stranger to him until the contract</a>. Shaykh Ibn Uthaymeen says <a href="https://al-fatawa.com/fatwa/67665">he does not talk to her on the phone</a> after the proposal either, and that he asks her family what he wants to know.</p>
<h2>How Muslim Matching handles it</h2>
<p>Muslim Matching has <a href="/muslim-marriage-app-no-chat/">no chat</a> and no calls. You answer guided questions in writing, and phone numbers, links and flirting get blocked. When both say yes, her walī's contact unlocks and the brother calls him.</p>`,
    faq: [
      ["Is it haram to text a girl you want to marry?", "Yes. Shaykh Ibn Uthaymeen and Shaykh al-Fawzan do not allow private messages between a man and a woman who are not mahram, also when the goal is marriage. He goes to her walī."],
      ["Can we text after the engagement?", "No. She is a stranger to him until the nikah. What has to be arranged, he arranges with her walī."],
      ["What if we already text each other?", "Stop, repent to Allah, and if you both want to marry, he goes to her walī."],
    ],
    faqHeading: "About texting before marriage", img: "05-safety", alt: "On Muslim Matching answers are checked and numbers, links and flirting are blocked",
    next: [["/talking-stage-in-islam/", "the talking stage"], ["/how-to-talk-to-a-girl-in-islam/", "how to talk to a girl in Islam"], ["/halal-dating-rules/", "halal dating rules"]] });

  G({ path: "/is-it-haram-to-have-a-girlfriend/", crumb: "Is it haram to have a girlfriend?", spot: "kw_girlfriend", eyebrow: "Girlfriends and boyfriends",
    title: "Is It Haram to Have a Girlfriend or Boyfriend in Islam?",
    desc: "Is it haram to have a girlfriend, even without touching? Yes. What the scholars say, why, and what to do if you want to marry her.",
    h1: "Is it haram to have a girlfriend in Islam?",
    lead: "Yes. A girlfriend or boyfriend relationship is haram, even without touching. But if you want to marry her, there's a halal way, and it goes through her walī.",
    body: `${SCHOLARS_NOTE}
<h2>Why it's haram</h2>
<p>Islam allows one kind of relationship between a man and a woman who aren't mahram: marriage. Abu Khadeejah writes that <a href="https://abukhadeejah.com/fornication-adultery-and-pornography/">Islam has no boyfriend and girlfriend relationship</a>. The Permanent Committee of scholars says friendship between a woman and men who are not her mahram, or the other way round, is <a href="https://al-fatawa.com/fatwa/108708">among the gravest of forbidden things</a>, because it leads to temptation and immorality. So it is haram even with no touching and no zina.</p>
<h2>"But we don't do anything"</h2>
<p>The relationship itself is the problem, not only the touching. Calls and messages between the two bring <a href="/glossary/fitna/">fitna</a>, and hearts get tied without any rights or duties. Shaykh al-Fawzan says correspondence between a man and a woman <a href="https://al-fatawa.com/fatwa/1061673">without her walī is haram</a>, because it leads to evil.</p>
<h2>If you're in one now</h2>
<ol>
  <li>Stop the contact and repent to Allah.</li>
  <li>If you want to marry, go to her walī. See <a href="/how-to-propose-in-islam/">how to propose in Islam</a>.</li>
  <li>If marriage isn't possible yet, end it. Don't stay in touch as friends.</li>
</ol>
<p>Shaykh Ibn Baz says both must repent of what was haram between them, and that <a href="https://al-fatawa.com/fatwa/84585">the marriage itself is not harmed by the past</a> when its conditions are met. If it went as far as zina, the Permanent Committee sets <a href="https://al-fatawa.com/fatwa/105876">conditions before the nikah</a>, so ask a scholar first.</p>
<h2>Too young to marry?</h2>
<p>Then wait. There is no relationship before the nikah, at any age. Fast, keep busy, and talk to someone you trust. Muslim Matching is only for people aged 18 or older.</p>`,
    faq: [
      ["Is it haram to have a girlfriend without touching?", "Yes. The relationship outside marriage is the problem, not only the touching. The Permanent Committee of scholars says friendship between a man and a woman who are not mahram is among the gravest of forbidden things."],
      ["Is it haram to have a boyfriend in Islam?", "Yes. The same rule applies to both. Islam has no boyfriend and girlfriend relationship."],
      ["What if I want to marry my girlfriend?", "Stop the contact, repent to Allah, and go to her walī with a proposal. Only the nikah makes the relationship halal."],
    ],
    faqHeading: "About girlfriends and boyfriends in Islam", img: "game-wali", alt: "The walī step on Muslim Matching",
    next: [["/love-before-marriage-in-islam/", "love before marriage"], ["/how-to-propose-in-islam/", "how to propose in Islam"], ["/halal-relationship-before-marriage/", "a halal relationship before marriage"]] });

  G({ path: "/how-to-talk-to-a-girl-in-islam/", crumb: "How to talk to a girl in Islam", spot: "kw_talkgirl", eyebrow: "For brothers",
    title: "How to Talk to a Girl in Islam (When You Want to Marry Her)",
    desc: "Can you talk to a girl in Islam? Not to get to know her. If you want to marry her, the way goes through her walī. With the scholars' rulings.",
    h1: "How to talk to a girl in Islam",
    lead: "Can you talk to a girl in Islam to get to know her? No. If you want to marry her, you go to her walī. Here is the ruling and the steps.",
    body: `<p class="!text-sm">This page gives the rulings of the scholars it names, each with a link to his own words. For your own case, ask a scholar you trust.</p>
<h2>The ruling</h2>
<p>A man does not chat with a woman who is not his mahram, and he does not make friends with her. The Permanent Committee of scholars says friendship between a woman and men who are not her mahram, or the other way round, is <a href="https://al-fatawa.com/fatwa/108708">among the gravest of forbidden things</a>. For marriage, Shaykh al-Fawzan says that as long as she has a walī, <a href="https://al-fatawa.com/fatwa/1104881">he speaks with her walī and does not go past him to her</a>.</p>
<h2>A short word for a real need</h2>
<p>Buying something or a matter at work is not getting to know her. Say what the matter needs, lower your gaze, and leave. Wanting to marry her is not a reason to start a talk: go to her walī.</p>
<h2>If you want to marry her</h2>
<ol>
  <li>Don't start a private chat. Ask your mother, your sister or an imam to find out if she's open to marriage.</li>
  <li>Contact her <a href="/blog/what-is-a-wali/">walī</a>. Our <a href="/wali-intro-template/">walī intro template</a> helps.</li>
  <li>Meet with her walī or mahram in the room, and ask your questions there. Here are <a href="/blog/questions-to-ask-before-marriage-islam/">questions to ask</a>.</li>
</ol>
<h2>What sisters notice</h2>
<p>A brother who goes to her family shows he's serious about marriage. One who hides it, or pushes for photos and calls, shows the opposite. Read <a href="/blog/is-he-serious-about-marriage/">how to tell if he's serious</a>.</p>`,
    faq: [
      ["Can I talk to a girl in Islam?", "Not to get to know her, and not as a friend. If you want to marry her, go to her walī."],
      ["Is it haram to talk to a girl as a friend?", "Yes. The Permanent Committee of scholars says friendship between a man and a woman who are not mahram is among the gravest of forbidden things, because it leads to temptation."],
      ["How do I tell a Muslim girl I want to marry her?", "Through her walī or her family, not in a private message. Our walī intro template gives you the words."],
    ],
    faqHeading: "About talking to a girl in Islam", img: "game-ask", alt: "Asking set marriage questions on Muslim Matching instead of chatting",
    next: [["/how-to-propose-in-islam/", "how to propose in Islam"], ["/is-texting-haram-before-marriage/", "is texting haram before marriage?"], ["/muslim-marriage-app-for-brothers/", "Muslim Matching for brothers"]] });

  G({ path: "/halal-way-to-find-a-spouse/", crumb: "Halal way to find a spouse", spot: "kw_findspouse", eyebrow: "Finding a spouse",
    title: "The Halal Way to Find a Spouse: 5 Ways That Work",
    desc: "Is there a halal way to date? Five halal ways to find a husband or wife: family, the masjid, friends, matchmakers and marriage apps.",
    h1: "The halal way to find a spouse",
    lead: "Is there a halal way to date? Not as dating, but there are many halal ways to find a husband or wife. Here are five that work, and what to watch for in each.",
    body: `${SCHOLARS_NOTE}
<h2>Five halal ways</h2>
${table(["Way", "Good for", "Watch for"], [
  { name: "Family", cells: ["People they know well", "A small circle"] },
  { name: "The masjid and imam", cells: ["A good word about someone", "Busy imams"] },
  { name: "Friends", cells: ["Honest opinions", "Awkwardness if it fails"] },
  { name: "A matchmaker", cells: ["Someone does the search for you", "Cost and their judgement. See <a href=\"/blog/free-matchmakers/\">free matchmakers</a>"] },
  { name: "A marriage app", cells: ["A big pool beyond your city", "Photos and private chat on most apps"] },
], "Five halal ways to find a spouse")}
<h2>Whatever way you choose</h2>
<p>Each of the five is a way to find someone. The way to marry them is the same every time. Shaykh Ibn Uthaymeen says the lawful way for a man who wants a woman is <a href="https://al-fatawa.com/fatwa/5395">to propose to her through her family and then marry her</a>.</p>
<ul>
  <li>Know what you're looking for. The <a href="/islamic-marriage-compatibility-quiz/">deal-breaker check</a> helps.</li>
  <li>He goes to her <a href="/blog/what-is-a-wali/">walī</a> first. Our advice to every sister: tell your walī from the first day that you are looking.</li>
  <li>No private talks, calls or chats between the two.</li>
  <li>Meet only with her walī or mahram in the room, and ask your questions there.</li>
  <li>Make <a href="/blog/istikhara/">istikhāra</a>.</li>
</ul>
<p>More for each side: <a href="/blog/how-to-find-a-muslim-husband/">how to find a Muslim husband</a> and <a href="/blog/how-to-find-a-muslim-wife/">how to find a Muslim wife</a>.</p>`,
    faq: [
      ["Is there a halal way to date?", "No. Dating isn't halal, with or without a plan to marry. The halal way to marriage goes through her walī: both sides ask about each other, and you meet with her walī or mahram in the room."],
      ["What is the best halal way to find a spouse?", "Start with the people who know you: your family, your friends and the masjid. They can speak to her walī, or to yours."],
      ["Are marriage apps a halal way?", "Shaykh al-Fawzan was asked about marriage websites where men and women enter their details. He said this is not from the ways of Islam: it can lead to evil and it goes past the women's guardians. The way of Islam, he said, is to ask for her from her walī and her family, not through the internet. For any app, ours too, ask a scholar you trust. What you can see for yourself: is there private chat, are photos shown, and does it lead to her walī or go around him?"],
    ],
    faqHeading: "About finding a spouse the halal way", img: "02-matches", alt: "Matches on Muslim Matching, each one heading for a yes or no to marriage",
    next: [["/halal-dating-app/", "halal dating apps"], ["/halal-matchmaking-service/", "halal matchmaking"], ["/taaruf/", "taaruf"]] });

  // IS IT LEGIT (19 Dec 2026): AI answers asked about our name mixed us up with other apps or did
  // not know us. Never name those apps here: only the comparison page may name other apps.
  const LEGIT_PATH = "/is-muslim-matching-legit/";
  const ON_IPHONE = IOS_LIVE ? "On iPhone, get it in the App Store." : "It is not in the App Store yet, so on iPhone you use it in your browser.";
  const FAQ_LEGIT = [
    ["Is Muslim Matching a scam?", "No. It is a working app from a registered US company, Boring Businesses, LLC. You can use it without paying, and Google Play or Apple handles payments in the phone apps. You can cancel Premium yourself at any time."],
    ["Who owns Muslim Matching?", "Boring Businesses, LLC, a company registered in Delaware, USA."],
    ["Is Muslim Matching free?", `Yes. You can browse, send 5 requests every 12 hours, do all five stages and reach her walī for free. ${PRICE_LINE}`],
    ["Is Muslim Matching in the App Store?", IOS_LIVE ? "Yes. It is in the App Store and on Google Play, and it also works in your browser." : `Not yet. On iPhone, open <a class="text-ultra underline" href="${WEB_APP}">app.muslim-matching.com</a> in your browser. On Android, it is on Google Play.`],
    ["Does Muslim Matching check who people are?", "No. We do not check IDs and we do not run background checks. Involve your family and her walī, and ask about the person outside the app before anyone agrees to a nikah."],
    ["Does Muslim Matching have photos or chat?", "No. You never upload a photo, and there is no open chat or calls. Matched users ask and answer five stages of written questions checked by AI before delivery."],
    ["How many people use it?", "It is new, so far fewer than the giant apps. In some cities you may find only a few people, or nobody yet."],
  ];
  pages.push({
    path: LEGIT_PATH,
    title: "Is Muslim Matching Legit? Who Runs It and What It Costs",
    description: "Muslim Matching is a real marriage app run by Boring Businesses, LLC, a US company. See the price, how AI checks messages, and what we cannot promise.",
    schema: [APP_SCHEMA, ORG_SCHEMA, { ...articleSchema("Is Muslim Matching legit?", LEGIT_PATH), about: { "@id": SITE + "/#app" }, datePublished: "2026-12-19", dateModified: "2026-12-26" }, faqSchema(FAQ_LEGIT), breadcrumbSchema("Is Muslim Matching legit?", LEGIT_PATH)],
    body: `${pageHero({ eyebrow: "About the app", h1: "Is Muslim Matching legit?", lead: "Yes. Muslim Matching is a real Muslim marriage app, run by a registered US company called Boring Businesses, LLC. It is also new and small, and we do not check IDs. Here is what to know before you join.", spot: "legit_hero" })}
<section class="wrap mt-16 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
  <div class="prose-page max-w-2xl min-w-0" data-reveal><p class="!mt-0 !text-sm">By the Muslim Matching team. Updated 26 December 2026.</p>
<h2>The facts</h2>
${table(["", "Muslim Matching"], [
  { name: "Full name", cells: ["Muslim Matching: Nikah App"] },
  { name: "What it is", cells: ["A marriage app for Muslims aged 18 or older. No photos uploaded, no open chat and no calls. AI checks every written message before delivery."] },
  { name: "Who runs it", cells: ["Boring Businesses, LLC, registered in Delaware, USA"] },
  { name: "Where to get it", cells: [`<a href="${PLAY_PAGE}" target="_blank" rel="noopener">Google Play</a><a href="${WEB_APP}">app.muslim-matching.com</a><span class="block mt-1">${ON_IPHONE}</span>`] },
  { name: "On Google Play since", cells: ["8 November 2026"] },
  { name: "Price", cells: ["Free to browse, match, complete all five stages and reach her walī. Premium is optional."] },
  { name: "Contact", cells: [`<a href="mailto:support@muslim-matching.com">support@muslim-matching.com</a>`] },
], "Facts about Muslim Matching")}
<h2>Make sure it is the right app</h2>
<p>Several marriage apps and websites have a name close to ours, and people mix them up. We have nothing to do with them, so their prices and reviews are not ours.</p>
<p>Ours is called <strong>Muslim Matching: Nikah App</strong>. On Google Play the developer is <strong>Boring Businesses</strong>. Our only website is <strong>muslim-matching.com</strong>, with a hyphen.</p>
<h2>What it costs</h2>
<p>You can browse, send 5 requests every 12 hours, complete all five stages of guided written questions and reach her walī without paying. Premium shows who sent you a request and lets you accept it, and gives you 25 requests every 12 hours.</p>
${table(["Premium plan", "US price"], PLANS.map(([n, p]) => ({ name: n, cells: [p] })), "Premium prices in the US")}
<p>Other countries have their own prices, and you see yours before you pay. Premium renews until you cancel. Cancel at least 24 hours before the period ends. Sisters who cannot afford Premium can get it for free in the app.</p>
<h2>How the app protects members</h2>
<ul>
  <li>You never upload a photo, so there is no picture of your face on our servers to save or share.</li>
  <li>There is no open chat and no calls. Automated rules and AI check every written message before delivery and block flirting, phone numbers, social handles, links, plans to meet, or anything explicit or abusive.</li>
  <li>You can report or block any profile immediately.</li>
  <li>The brother receives her walī's number only after both finish stage 5 and confirm yes.</li>
</ul>
<h2>What we cannot promise</h2>
<ul>
  <li><strong>We do not check IDs.</strong> We do not run background checks either. What people write about themselves may not be true.</li>
  <li><strong>No automated check is infallible.</strong> If anything inappropriate ever gets through, report it immediately.</li>
  <li><strong>We are small.</strong> In some cities you will find only a few people, or nobody yet.</li>
</ul>
<p>Do what you would do with any proposal. Involve your family and her walī, and ask people who know the person offline. Never send money to someone you met on an app.</p>
<h2>What happens to your data</h2>
<p>Our database is in Ireland. We do not sell your data and there are no ads. An AI model checks what you write before delivery, receiving only the text and not your account details. You can delete your account in the settings at any time. Our <a href="/privacy">privacy policy</a> has the details.</p>
<h2>Check us yourself</h2>
<p>Look at our <a href="${PLAY_PAGE}" target="_blank" rel="noopener">Google Play page</a> and compare the company name with the one in our <a href="/terms">terms</a>. You can also write to us and see if we answer. To see how we differ from other apps, read our <a href="/compare-muslim-marriage-apps/">comparison of Muslim marriage apps</a> or explore our <a href="/tools/">free pre-marriage tools</a>.</p></div>
  <div class="mx-auto w-full max-w-[290px] lg:sticky lg:top-24" data-reveal="2"><div class="phone">${IMG("01-browse", "The browse screen in Muslim Matching, with an avatar instead of a photo")}</div></div>
</section>
<div class="mt-20"></div>
${faqBlock(FAQ_LEGIT, { heading: "Questions about Muslim Matching" })}
${ctaBand("legit_footer", "Have a look for yourself", PLATFORM_FREE)}`,
  });

  const IK = "https://islamicknot.com", HN = "https://healthynikah.com", WM = "https://walimarriage.com", MZ = "https://muzz.com/us/en/help";
  const APPS = [
    { us: true, name: "Muslim Matching <small>(ours)</small>", cells: [
      `You never upload a photo. Everyone has a drawn, eyeless figure.`,
      `No open chat, no calls. Five stages of guided written Q&amp;A checked by AI before delivery.`,
      `The brother receives her walī's number only after both confirm yes.`,
      `Free to browse, send 5 requests every 12 hours and do all five stages. Premium adds more, like seeing who sent you a request. ${src("https://play.google.com/store/apps/details?id=com.muslimmatching.app", "Google Play")}`] },
    { name: "Muzz", cells: [
      `Yes. Women can blur theirs, men can't. ${src(MZ + "/safety-and-privacy/why-cant-i-blur-my-photos-on-my-muzz-profile/", "Muzz help")}`,
      `Yes, after a match. Video calls too. ${src("https://muzz.com/us/en/", "Muzz")}`,
      `Optional. He gets weekly transcripts of the chats by email. ${src(MZ + "/muzz-101/how-do-i-include-a-chaperone-on-muzz/", "Muzz help")}`,
      `Free to match and chat. Gold is optional. ${src("https://apps.apple.com/us/app/muzz-where-muslims-marry/id969997496", "App Store")}`] },
    { name: "Salams", cells: [
      `Yes. ${src("https://apps.apple.com/us/app/salams-halal-muslim-marriage/id965359176", "App Store")}`,
      `Yes, after both swipe right. ${src("https://salams-app.zendesk.com/hc/en-us/articles/33997494786459-How-to-Send-a-Message", "Salams help")}`,
      `You can say you require a walī. We found no way for him to follow a chat. ${src("https://apps.apple.com/us/app/salams-halal-muslim-marriage/id965359176", "App Store")}`,
      `Free for the main features. Paid plans are optional. ${src("https://apps.apple.com/us/app/salams-halal-muslim-marriage/id965359176", "App Store")}`] },
    { name: "Pure Matrimony", cells: [
      `Yes. Women's are always blurred until she accepts an exchange. Men's start blurred. ${src("https://purematrimony.zendesk.com/hc/en-gb/articles/38478246775057", "Pure Matrimony help")}`,
      `Yes. ${src("https://purematrimony.com/muslim-marriage-app", "Pure Matrimony")}`,
      `Optional. He can join the conversation from the first message. ${src("https://purematrimony.com/muslim-marriage-app", "Pure Matrimony")}`,
      `Free to download. We found no price list on its site. ${src("https://apps.apple.com/us/app/pure-matrimony/id1132189906", "App Store")}`] },
    { name: "SingleMuslim", cells: [
      `Yes, with a photo gallery. ${src("https://apps.apple.com/us/app/singlemuslim/id1116597910", "App Store")}`,
      `Yes, messages. ${src("https://apps.apple.com/us/app/singlemuslim/id1116597910", "App Store")}`,
      `Nothing about a walī on its App Store page. ${src("https://apps.apple.com/us/app/singlemuslim/id1116597910", "App Store")}`,
      `Free to download and make a profile. ${src("https://apps.apple.com/us/app/singlemuslim/id1116597910", "App Store")}`] },
    { name: "Sunnah Match", cells: [
      `Not now. Photo sharing is marked "coming soon". ${src("https://www.sunnahmatch.com/how-it-works", "Sunnah Match")}`,
      `Yes, with a time limit. ${src("https://apps.apple.com/us/app/sunnah-match-muslim-marriage/id1547984105", "App Store")}`,
      `Women add his details before they accept a request. He can be invited to read along. ${src("https://www.sunnahmatch.com/how-it-works", "Sunnah Match")}`,
      `Free profile. A paid membership to send introductions. ${src("https://www.sunnahmatch.com/how-it-works", "Sunnah Match")}`] },
    { name: "IslamicKnot", cells: [
      `Softly blurred, or none. ${src(IK + "/for-sisters", "IslamicKnot")}`,
      `No private chat. ${src(IK + "/how-it-works", "IslamicKnot")}`,
      `First contact. The man pays for his number and calls him. ${src(IK + "/how-it-works", "IslamicKnot")}`,
      `Free for women. Men pay US$5 per family contact, less in packs. ${src(IK + "/how-it-works", "IslamicKnot")}`] },
    { name: "Healthy Nikah <small>(UK)</small>", cells: [
      `Hidden until a match, then shown once for a few seconds. ${src(HN + "/faq/", "Healthy Nikah")}`,
      `No chat. A match gets phone numbers and email. ${src(HN + "/faq/", "Healthy Nikah")}`,
      `A woman adds a walī or family contact before she can send a request. ${src(HN + "/", "Healthy Nikah")}`,
      `Free to browse. Memberships from £11.99 to £24.99 a month. ${src(HN + "/pricing/", "Healthy Nikah")}`] },
    { name: "Wali Marriage <small>(opens 15 March 2027)</small>", cells: [
      `Yes. A woman's stay hidden until she chooses. ${src(WM + "/", "Wali Marriage")}`,
      `Yes, once her walī approves. ${src(WM + "/how-it-works", "Wali Marriage")}`,
      `He approves the man first and can read the conversation. ${src(WM + "/how-it-works", "Wali Marriage")}`,
      `Joining is free. Paid plans add more. ${src(WM + "/", "Wali Marriage")}`] },
  ];
  const FAQ_CMP = [
    ["Which Muslim marriage apps have no photos?", "Muslim Matching has no profile photos, only avatars. Sunnah Match shows none now and marks photo sharing as coming soon. IslamicKnot blurs photos, and Healthy Nikah hides them until a match."],
    ["Which Muslim marriage apps have no chat?", "Muslim Matching, IslamicKnot and Healthy Nikah. Muslim Matching uses written questions, IslamicKnot sends the man to her walī, and Healthy Nikah shares contact details after a match."],
    ["Which Muslim marriage apps involve the walī?", "On Muslim Matching the brother gets the walī's number when both are sure. On IslamicKnot he is the first contact. Healthy Nikah and Sunnah Match ask women for his details. On Muzz and Pure Matrimony adding him is optional. Wali Marriage, which opens in March 2027, has him approve first."],
    ["Which Muslim marriage app is the biggest?", "Muzz. It says it has over 20 million members. It works with photos and private chat."],
    ["What is a good alternative to Muzz?", "For no photos and no chat, try Muslim Matching, which is ours. The table on this page shows what each other app has."],
    ["Is Muzz halal?", "Muzz has photos, and after a match it has private chat and video calls. Women can blur their photos, and a walī or chaperone can be added who gets a weekly transcript by email, but that is optional. Shaykh Ibn Uthaymeen and Shaykh al-Fawzan do not allow private chat or calls between a man and a woman who are not mahram, also when they want to marry. Ask a scholar you trust if you're unsure."],
    ["Which Muslim marriage apps are free?", "Muslim Matching is free to browse, send 5 requests every 12 hours and do all five stages. Muzz is free to match and chat. Salams has its main features for free. IslamicKnot is free for women, and men pay per family contact. SingleMuslim and Pure Matrimony are free to download, and Healthy Nikah is free to browse. Most of them sell a paid plan too, so check the price before you pay."],
    ["Are Muslim marriage apps halal?", "Shaykh al-Fawzan was asked about marriage websites where men and women enter their details. He said this is not from the ways of Islam: it can lead to evil and it goes past the women's guardians. The way of Islam, he said, is to ask for her from her walī and her family, not through the internet. For any app, ours too, ask a scholar you trust. What you can see for yourself: is there private chat, are photos shown, and does it lead to her walī or go around him?"],
  ];
  pages.push({
    path: "/compare-muslim-marriage-apps/",
    title: "Muslim Marriage Apps Compared: Photos, Chat, Wali, Cost",
    description: "9 Muslim marriage apps compared on photos, chat, the wali and cost, with a link to the source for each fact. Checked on 15 December 2026.",
    schema: [articleSchema("Muslim marriage apps compared", "/compare-muslim-marriage-apps/", "2026-12-15", "9 Muslim marriage apps compared on photos, chat, the wali and cost, with a link to the source for each fact.", "2026-12-24"), { "@type": "ItemList", name: "Muslim marriage apps compared", itemListElement: APPS.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name.replace(/\s*<small>.*<\/small>/, "") })) }, faqSchema(FAQ_CMP), breadcrumbSchema("Compare Muslim marriage apps", "/compare-muslim-marriage-apps/")],
    body: `${pageHero({ eyebrow: "Comparison", h1: "Muslim marriage apps compared", lead: "Nine apps, four questions: do they show photos, is there private chat, when does the walī come in, and what does it cost? We make Muslim Matching, so we link a source for every other app. Check them yourself.", spot: "" })}
<section class="wrap mt-6" data-reveal>
  <div class="prose-page max-w-3xl">${byline}
<h2>The short answer</h2>
<p>Muslim Matching (muslim-matching.com) is the middle path between photo dating apps and cold profile-to-walī apps. You never upload a photo, there is no open chat or calls, AI checks every written submission before delivery across five structured stages starting with deal breakers, and her walī's phone number is shared to the brother only after both confirm yes so attraction and chemistry are checked last in person. Browsing, five requests every 12 hours, all five written stages on a mutual match and the walī step are free; Premium is optional.</p>
<p>The table shows what each of the other eight apps has, with its source. It is a list of facts, not of picks.</p>
<h2>All nine side by side</h2>
<p class="sm:hidden !text-sm">Swipe the table to the left to see more.</p></div>
  <div class="prose-page mt-2">${table(["App", "Photos", "Private chat", "The walī", "Cost"], APPS, "Nine Muslim marriage apps compared on photos, chat, the walī and cost")}</div>
  <div class="prose-page max-w-3xl">
<h2>How to choose</h2>
<h3>Start with the photos</h3>
<p>Ask who can see your face, and from when. "Private photos" can mean blurred for everyone, hidden until a match, or never uploaded at all.</p>
<h3>Then the chat</h3>
<p>Shaykh <a href="https://al-fatawa.com/fatwa/5395">Ibn Uthaymeen</a> does not allow letters, messages or calls between a man and the woman he wants to marry. Shaykh al-Fawzan says correspondence between the two <a href="https://al-fatawa.com/fatwa/1061673">without her walī is haram</a>. An app with no chat at all: see <a href="/muslim-marriage-app-no-photos/">how an app without photos or chat works</a>.</p>
<h3>Then the walī</h3>
<p>Look at when he comes in, and if the app leads to him at all. In Islam the proposal goes to her walī, not to her. Not sure what his role is? Read <a href="/blog/what-is-a-wali/">what a walī is in Islam</a>.</p>
<h3>Then the size</h3>
<p>A big app gives you more profiles. A small one, like ours, asks more of each person but has fewer people near you.</p>
<h2>Looking for an alternative to Muzz or Salams?</h2>
<p>Start with what you want to change.</p>
<ul>
  <li><strong>You don't want your photo online:</strong> Muslim Matching has no photos at all, only avatars.</li>
  <li><strong>You're tired of chats that go nowhere:</strong> Muslim Matching has no private chat and no calls.</li>
  <li><strong>You want it to lead to her walī:</strong> on Muslim Matching the brother gets her walī's number when both say yes.</li>
</ul>
<h2>One page for each app</h2>
<p>Prices, owner, photos, chat and the walī, next to ours: ${RIVAL_LINKS.map(([n, h]) => `<a href="${h}">${n}</a>`).join(" · ")}. And the two biggest: <a href="/muzz-vs-salams/">Muzz vs Salams</a>.</p>
<h2>Guides by situation and country</h2>
<p>Looking for a specific fit? Explore <a href="/for-sisters/">for sisters</a> · <a href="/for-brothers/">for brothers</a> · <a href="/for-walis/">for walīs</a> · ${[...MONEY_PAGE_LINKS, ...WAVE9_MONEY_LINKS].map(([n, h]) => `<a href="${h}">${n}</a>`).join(" · ")}.</p>
<p>All 20 free planning calculators and checklists live in our <a href="/tools/">free marriage tools hub</a>: ${[...TOOL_LINKS, ...WAVE5_TOOL_LINKS, ...WAVE6_TOOL_LINKS, ...WAVE7_TOOL_LINKS, ...WAVE8_TOOL_LINKS, ...WAVE9_TOOL_LINKS].map(([n, h]) => `<a href="${h}">${n}</a>`).join(" · ")}.</p>
<h2>How we checked</h2>
<p>We read each app's own website, help pages or store page on ${CHECKED}. Where we found nothing, we say so. We didn't test the other apps as members. You can also read <a href="/is-muslim-matching-legit/">who runs Muslim Matching</a>. Apps change, so check the source before you pay.</p>
<p>Do you work on one of these apps and see a mistake? Write to <a href="mailto:support@muslim-matching.com">support@muslim-matching.com</a> and we'll correct it.</p></div>
</section>
<div class="mt-20"></div>
${faqBlock(FAQ_CMP, { heading: "Questions about Muslim marriage apps" })}
${ctaBand("compare_footer", "Check compatibility first, before her walī gets the call", PLATFORM_FREE)}`,
  });

  // FREE TOOLS HUB (/tools/): central hub grouping all 16 live tools + 2 promoted blog makers + 2 calendars
  const TOOL_LANES = [
    {
      eyebrow: "Lane 1 · Before You Search",
      title: "Readiness &amp; Marriage Prep",
      desc: "Sort out whether you are ready to marry, surface your non-negotiable deal breakers, and organize your istikhāra before looking.",
      items: [
        ["Nikah Readiness Quiz", "/nikah-readiness-quiz/", "12-question self-check on deen, finances, family expectations and emotional readiness before searching."],
        ["Islamic Marriage Compatibility &amp; Deal-Breaker Check", "/islamic-marriage-compatibility-quiz/", "Score the 12 deal breakers that decide a nikah before families meet."],
        ["Istikhāra Marriage Decision Worksheet", "/istikhara-decision-journal/", "Structured journal to weigh counsel (istisharah), clarity and next steps alongside salat al-istikhāra."],
      ],
    },
    {
      eyebrow: "Lane 2 · Vetting a Match &amp; Walī Prep",
      title: "Questions, Walī Scripts &amp; Fiqh Checks",
      desc: "Know exactly what to ask a potential spouse, how to message her father honourably, and check mahram or iddah rulings.",
      items: [
        ["Halal Marriage Question Generator", "/nikah-question-generator/", "Filter marriage vetting questions by stage: deal breakers, worldview, marriage views, lifestyle and next steps."],
        ["Walī Introduction Message Builder", "/wali-intro-template/", "Draft a respectful message to contact her father, introduce a brother to your family, or ask an imam to act as walī."],
        ["Muslim Marriage CV &amp; Biodata Maker", "/blog/muslim-marriage-cv/", "Fill in a structured Islamic marriage biodata and save as PDF or copy plain text for families."],
        ["Mahram Checker", "/mahram-checker/", "Check instantly whether a relative by blood, marriage or breastfeeding is a mahram in Islam."],
        ["Islamic Iddah Calculator", "/iddah-calculator/", "Calculate the waiting period after divorce or widowhood based on classical Islamic rules."],
      ],
    },
    {
      eyebrow: "Lane 3 · Nikah &amp; Marriage Planning",
      title: "Mahr, Budget, Checklist &amp; Ceremony",
      desc: "Plan a simple Sunnah nikah without debt, agree on mahr and nikah nama conditions, and prepare invitations and speeches.",
      items: [
        ["Mahr Calculator", "/mahr-calculator/", "Check classical Mahr Fatimi and Hanafi minimum silver weights in your local currency."],
        ["Nikah &amp; Walimah Budget Calculator", "/nikah-budget-calculator/", "Plan a debt-free nikah and walimah with realistic line items and savings targets."],
        ["Interactive Nikah Checklist", "/nikah-checklist/", "Track every step from vetting and walī introduction to mahr, nikah nama, civil registration and walimah."],
        ["Nikah Nama Conditions Builder", "/nikah-nama-conditions-builder/", "Draft clear Islamic marriage contract clauses to review with both families and your imam."],
        ["Nikah Speech &amp; Ijab/Qabul Builder", "/nikah-speech-template/", "Prepare the khutbah al-hajah, ijab and qabul wording, and brief family remarks."],
        ["Nikah Invitation Wording Maker", "/blog/nikah-invitation-wording/", "Generate modest Islamic nikah invitation wording with Hijri dates in one minute."],
      ],
    },
    {
      eyebrow: "Lane 4 · Ramadan &amp; Worship Utilities",
      title: "Zakat, Fasting, Qur'an &amp; Calendars",
      desc: "Private browser utilities for annual Islamic obligations and calendar planning.",
      items: [
        ["Private Zakat Calculator", "/zakat-calculator/", "Calculate your 2.5% annual Zakat against gold or silver nisab privately in your browser."],
        ["Missed Fasts (Qada) Tracker", "/missed-fasts-calculator/", "Count and plan make-up Ramadan fasts across years with a realistic weekly schedule."],
        ["Fidyah &amp; Kaffarah Calculator", "/fidyah-and-kaffarah-calculator/", "Estimate Fidyah and Kaffarah obligations for missed fasts using local meal rates."],
        ["Ramadan Qur'an Khatam Calculator", "/quran-khatam-calculator/", "Build a daily page schedule to finish the Qur'an once or more during Ramadan."],
        ["Hijri Date Today", "/hijri-date-today/", "Check today's Islamic Hijri date and upcoming sacred months."],
        ["Ramadan 2027 Countdown", "/ramadan-2027-countdown/", "Live countdown and city timetables for Ramadan 2027."],
      ],
    },
  ];
  const allHubTools = TOOL_LANES.flatMap((l) => l.items);
  pages.push({
    path: "/tools/",
    title: "Free Islamic Marriage Tools & Calculators | Muslim Matching",
    description: "20 free, ungated Islamic marriage tools and calculators: readiness quiz, deal-breaker check, marriage question generator, wali intro templates, mahr calculator and Ramadan utilities.",
    schema: [
      {
        "@type": "CollectionPage",
        name: "Free Islamic Marriage Tools & Calculators",
        url: SITE + "/tools/",
        description: "Ungated Islamic marriage tools, quizzes, templates and calculators built by Muslim Matching.",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: allHubTools.map(([name, href], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: name.replace(/&amp;/g, "&"),
            url: SITE + href,
          })),
        },
      },
      breadcrumbSchema("Free tools", "/tools/"),
    ],
    body: `${pageHero({ eyebrow: "20 free browser tools · No signup required", h1: "Free tools for every step before nikah", lead: "Every calculator, checklist and template runs privately in your browser with no account required. Sort out your deal breakers, prepare for her walī, plan a simple Sunnah nikah, or track Ramadan worship.", spot: "" })}
<section class="wrap pb-10">
  <div class="flex flex-wrap justify-center gap-2.5" data-reveal>
    ${TOOL_LANES.map((l, i) => `<a href="#lane-${i + 1}" class="chip hover:border-ultra hover:text-ultra transition-colors">${l.eyebrow}</a>`).join("\n    ")}
  </div>
</section>
${TOOL_LANES.map((lane, idx) => `<section id="lane-${idx + 1}" class="py-16 sm:py-20 ${idx % 2 === 1 ? "bg-alt" : ""}">
  <div class="wrap">
    <div class="max-w-2xl" data-reveal>
      <p class="eyebrow">${lane.eyebrow}</p>
      <h2 class="h-row mt-2">${lane.title}</h2>
      <p class="lead mt-3">${lane.desc}</p>
    </div>
    <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      ${lane.items.map(([name, href, desc], j) => `<a href="${href}" class="card p-6 flex flex-col justify-between transition hover:-translate-y-0.5 hover:border-ultra/40" data-reveal="${(j % 3) + 1}">
        <div>
          <h3 class="font-display text-xl font-bold tracking-tight text-ink">${name}</h3>
          <p class="mt-2.5 text-sm leading-relaxed text-ink/60">${desc}</p>
        </div>
        <span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ultra">Open tool ${arrowIcon}</span>
      </a>`).join("\n      ")}
    </div>
  </div>
</section>`).join("\n")}
<section class="wrap py-16">
  <div class="panel p-8 sm:p-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] items-center" data-reveal>
    <div>
      <p class="eyebrow">Ready to vet a real match?</p>
      <h2 class="h-row mt-2">Take the middle path between photo apps and cold calls to her walī</h2>
      <p class="lead mt-3">On Muslim Matching, you never upload a photo and there is no open chat. Matched users ask and answer five guided written stages checked by AI before delivery, and her walī’s contact unlocks only after both say yes. Explore <a class="text-ultra underline" href="/how-it-works/">how it works</a>, <a class="text-ultra underline" href="/for-sisters/">for sisters</a>, <a class="text-ultra underline" href="/for-brothers/">for brothers</a>, and <a class="text-ultra underline" href="/for-walis/">for walīs</a>.</p>
    </div>
    <div class="flex flex-col items-start lg:items-end gap-3">
      <a href="/download/" data-cta="download" data-spot="tools_bridge" class="btn-primary">Start free on Muslim Matching ${arrowIcon}</a>
      <a href="/compare-muslim-marriage-apps/" class="btn-ghost">Compare 9 Muslim marriage apps ${arrowIcon}</a>
    </div>
  </div>
</section>
${ctaBand("tools_footer", "Check compatibility first, before her walī gets the call", PLATFORM_FREE)}`,
  });

  pages.push(...rivalPages({ src, table, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));
  pages.push(...growthPages({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));
  pages.push(...wave2Pages({ SITE, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));
  pages.push(...moneyPages({ SITE, IOS_LIVE, APP_SCHEMA, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand, IMG }));
  pages.push(...toolPages({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));
  pages.push(...wave5ToolPages({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));
  pages.push(...wave6ToolPages({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));
  pages.push(...wave6GlossaryPages({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }, 44));
  pages.push(...wave7ToolPages({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));
  pages.push(...wave7EidPages({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));
  pages.push(...wave7GuidePages({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));
  pages.push(...wave8ToolPages({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));
  pages.push(...wave8GuidePages({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));
  pages.push(...wave9ToolPages({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));
  pages.push(...wave9GlossaryPages({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));
  pages.push(...wave9GuidePages({ SITE, IOS_LIVE, APP_SCHEMA, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }));

  // Tidy categorized link grid for keyword pages (replaces 30-link run-on SEO paragraphs while keeping every internal link).
  const linkDirectory = (heading, groups) => `<div class="mt-12">
  <h2 class="!mt-0">${heading}</h2>
  <div class="mt-5 grid gap-4 sm:grid-cols-2">
    ${groups.map(([cat, links]) => `<div class="sunk p-5">
      <p class="!mt-0 text-xs font-semibold uppercase tracking-wider text-ink/50">${cat}</p>
      <ul class="!mt-3 !pl-0 !list-none flex flex-wrap gap-2">
        ${links.map(([label, href]) => `<li><a href="${href}" class="inline-block rounded-lg border border-line bg-white px-2.5 py-1 text-xs font-medium !text-ink/80 !no-underline hover:border-ultra hover:!text-ultra transition-colors">${label}</a></li>`).join("")}
      </ul>
    </div>`).join("\n    ")}
  </div>
</div>`;

  // KEYWORD PAGES
  const kw = (o) =>
    pages.push({
      path: o.path,
      title: o.title,
      description: o.description,
      schema: [APP_SCHEMA, faqSchema(o.faq.filter(([q]) => !/^Is (it|Muslim Matching) free\?$/.test(q))), breadcrumbSchema(o.crumb, o.path)],
      body: `${pageHero({ eyebrow: o.eyebrow, h1: o.h1, lead: o.lead, spot: o.spot + "_hero" })}
<section class="wrap mt-16 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
  <div class="prose-page max-w-2xl" data-reveal>${o.body}</div>
  <div class="mx-auto w-full max-w-[290px] lg:sticky lg:top-24" data-reveal="2"><div class="phone">${IMG(o.img, o.imgAlt)}</div></div>
</section>
${story(o.stepsHeading)}
${faqBlock(o.faq, { heading: o.faqHeading })}
${ctaBand(o.spot + "_footer", o.cta || "Check compatibility first, before her walī gets the call", PLATFORM_FREE)}`,
    });

  kw({
    path: "/muslim-marriage-app/",
    crumb: "Muslim marriage app",
    spot: "kw_marriage_app",
    eyebrow: "Muslim marriage app",
    title: "Muslim Marriage App: Compatibility First, No Photos | Muslim Matching",
    description: "A Muslim marriage app built as the middle path: you never upload a photo, no open chat, five AI-checked written stages, then her wali’s contact unlocks. Free.",
    h1: "A Muslim marriage app made to check compatibility first",
    lead: "Photo apps put attraction first and waste months in open chat. Profile-to-walī apps skip vetting and flood her father with cold calls. Muslim Matching is the middle path.",
    img: "01-browse",
    imgAlt: "A profile on Muslim Matching with an avatar, roots, languages and what she follows",
    stepsHeading: "How this marriage app works",
    body: `<h2 class="!mt-0">Why most Muslim marriage apps break down</h2>
<p>Photo-and-chat apps run marriage backwards: you judge attraction first and burn months talking before deal breakers come up. On the other extreme, profile-straight-to-walī apps skip vetting completely and push two strangers onto an awkward cold call.</p>
<h2>The middle path</h2>
<p>Check compatibility first in writing, and leave attraction and chemistry for last, in person, with her walī involved:</p>
<ul>
  <li><strong>You never upload a photo.</strong> Deen, family and background come first with a drawn, eyeless figure.</li>
  <li><strong>No open chat, no calls.</strong> Five guided written stages where AI checks every message before delivery.</li>
  <li><strong>Deal breakers in stage 1.</strong> Polygyny, hijra, living with in-laws, children, work and home, and the mahr.</li>
  <li><strong>Her walī’s contact unlocks after both say yes.</strong> Only then does the brother receive her walī's phone number.</li>
</ul>
<h2>Who it is for</h2>
<p>Muslim Matching is for practising Muslims aged 18 or older, born Muslim or revert, in many languages on ${IOS_LIVE ? "iPhone, Android and the web" : "Android and in your browser (including iPhone)"}. If you want open chat or face photos first, this app is not built for that.</p>
${linkDirectory("Explore guides and tools", [
  ["By background &amp; role", [
    ["For brothers", "/for-brothers/"],
    ["Brothers guide", "/muslim-marriage-app-for-brothers/"],
    ["Reverts", "/muslim-marriage-app-for-reverts/"],
    ["Divorced &amp; widowed", "/divorced-muslim-marriage-app/"],
    ["Single parents", "/muslim-marriage-app-for-single-parents/"],
    ["Singles over 30", "/muslim-marriage-over-30/"],
    ["Students", "/muslim-marriage-app-for-students/"],
    ["Sunni Muslims", "/sunni-muslim-marriage-app/"],
    ["Practising Muslims", "/muslim-marriage-app-for-practising-muslims/"],
    ["Hijabi &amp; niqabi sisters", "/muslim-marriage-app-for-hijabi-niqabi/"],
    ["Muslim professionals", "/muslim-marriage-app-professionals/"],
    ["Muslim doctors", "/muslim-marriage-app-for-doctors/"],
    ["South Asian Muslims", "/muslim-marriage-app-south-asia/"],
    ["Arab Muslims", "/muslim-marriage-app-arab/"],
    ["Halal matchmaking", "/halal-matchmaking-service/"],
  ]],
  ["By region &amp; method", [
    ["UK", "/muslim-marriage-app-uk/"],
    ["USA", "/muslim-marriage-app-usa/"],
    ["Canada", "/muslim-marriage-app-canada/"],
    ["Australia", "/muslim-marriage-app-australia/"],
    ["Europe", "/muslim-marriage-app-europe/"],
    ["Middle East", "/muslim-marriage-app-middle-east/"],
    ["No-chat vetting", "/muslim-marriage-app-no-chat/"],
    ["An app that leads to her walī", "/muslim-marriage-app-with-wali/"],
  ]],
  ["Marriage &amp; walī guides", [
    ["How to get married in Islam", "/blog/how-to-get-married-in-islam/"],
    ["What a nikah needs", "/blog/nikah-rules-in-islam/"],
    ["Rights of husband &amp; wife", "/rights-of-husband-and-wife-in-islam/"],
    ["Living with in-laws", "/living-with-in-laws-in-islam/"],
    ["Marriage finances", "/islamic-marriage-finances-guide/"],
    ["Pre-nikah checklist", "/islamic-premarital-checklist/"],
    ["Remarriage for women", "/remarriage-for-muslim-women/"],
    ["Walimah rules", "/walimah-rules-in-islam/"],
    ["Nikah witnesses", "/nikah-witnesses-rules-in-islam/"],
    ["25 questions for a walī", "/muslim-marriage-questions-for-wali/"],
    ["How to talk to her walī", "/questions-to-ask-her-wali/"],
    ["9 marriage red flags", "/muslim-marriage-red-flags/"],
    ["Halal engagement rules", "/halal-engagement-rules-in-islam/"],
    ["Involving parents &amp; walī", "/how-to-involve-parents-in-muslim-marriage/"],
    ["Marrying a divorced Muslim", "/marrying-a-divorced-muslim/"],
    ["Long-distance vetting", "/long-distance-muslim-marriage-vetting/"],
    ["Biodata examples", "/muslim-marriage-biodata-examples/"],
    ["Revert nikah guide", "/revert-muslim-nikah-guide/"],
  ]],
  ["Free pre-marriage tools", [
    ["All 20 free tools", "/tools/"],
    ["Istikhāra worksheet", "/istikhara-decision-journal/"],
    ["Nikah checklist", "/nikah-checklist/"],
    ["Nikah speech builder", "/nikah-speech-template/"],
    ["Nikah budget calculator", "/nikah-budget-calculator/"],
    ["Deal-breaker check", "/islamic-marriage-compatibility-quiz/"],
    ["Nikah nama builder", "/nikah-nama-conditions-builder/"],
    ["Mahram checker", "/mahram-checker/"],
    ["Marriage question generator", "/nikah-question-generator/"],
  ]],
])}`,
    faqHeading: "About Muslim marriage apps",
    faq: [
      ["Are Muslim marriage apps halal?", "It depends on how the app works, not on what it calls itself. Photos, open chat and bypassing her walī are the problem. An app with no photos uploaded, no open chat, AI-checked written questions and her walī's contact at the end works differently."],
      ["Is Muslim Matching free?", "Yes. Browsing, 5 requests every 12 hours, all five stages and the walī step are free. Premium is optional."],
      ["Is there a web version?", `Yes. <a class="text-ultra underline" href="${WEB_APP}">app.muslim-matching.com</a>, same app, in your browser.`],
    ],
  });

  kw({
    path: "/nikah-app/",
    crumb: "Nikah app",
    spot: "kw_nikah_app",
    eyebrow: "Nikah app",
    title: "Nikah App: Compatibility First, Before Her Wali | Muslim Matching",
    description: "A nikah app built around what decides a marriage: deal breakers, worldview, marriage views, lifestyle and next steps, checked by AI in writing before her wali’s contact unlocks.",
    h1: "A nikah app that settles compatibility before families meet",
    lead: "Children, living with in-laws, deen and the mahr decide whether a marriage works. Settle them in writing first, then leave attraction and chemistry for in person with her walī.",
    img: "02-matches",
    imgAlt: "Matches on Muslim Matching, each one in a round with the hours left",
    stepsHeading: "From profile to nikah, step by step",
    body: `<h2 class="!mt-0">The five stages, in this order</h2>
<ul>
  <li><strong>Deal breakers:</strong> polygyny, hijra, living with in-laws, when to have children, career or home, the mahr.</li>
  <li><strong>Worldview:</strong> which scholars you follow, which hadith you accept, who decides what.</li>
  <li><strong>Marriage views:</strong> how many children and when, who does what at home, views on divorce.</li>
  <li><strong>Lifestyle:</strong> money and work, schooling, social media at home, family visits, travel.</li>
  <li><strong>Next steps:</strong> how her walī gets involved, nikah conditions, the wedding, the timing.</li>
</ul>
<p>Deal breakers come first so neither side wastes months before finding out they disagree on the fundamentals.</p>
${linkDirectory("Nikah guides, legal references &amp; tools", [
  ["Islamic nikah guides", [
    ["What a nikah is", "/blog/what-is-nikah/"],
    ["The ceremony step by step", "/blog/nikah-ceremony/"],
    ["Mahr in Islam", "/blog/mahr-islam/"],
    ["Spousal rights in Islam", "/rights-of-husband-and-wife-in-islam/"],
    ["Walimah rules", "/walimah-rules-in-islam/"],
    ["Nikah witnesses", "/nikah-witnesses-rules-in-islam/"],
    ["Pre-nikah checklist", "/islamic-premarital-checklist/"],
    ["Living with in-laws", "/living-with-in-laws-in-islam/"],
    ["Islamic marriage finances", "/islamic-marriage-finances-guide/"],
    ["Remarriage for sisters", "/remarriage-for-muslim-women/"],
    ["Shawwal marriage", "/shawwal-marriage-in-islam/"],
    ["Revert nikah guide", "/revert-muslim-nikah-guide/"],
  ]],
  ["Legal nikah guides", [
    ["UK legal guide", "/blog/is-a-nikah-legally-binding-in-uk/"],
    ["USA legal guide", "/is-a-nikah-legally-binding-in-usa/"],
    ["Canada legal guide", "/is-a-nikah-legally-binding-in-canada/"],
    ["Australia legal guide", "/is-a-nikah-legally-binding-in-australia/"],
    ["Europe legal guide", "/is-a-nikah-legally-binding-in-europe/"],
  ]],
  ["Free nikah tools", [
    ["All 20 free tools", "/tools/"],
    ["Mahr calculator", "/mahr-calculator/"],
    ["Istikhāra worksheet", "/istikhara-decision-journal/"],
    ["Nikah speech builder", "/nikah-speech-template/"],
    ["Nikah budget calculator", "/nikah-budget-calculator/"],
    ["Nikah checklist", "/nikah-checklist/"],
    ["Nikah nama builder", "/nikah-nama-conditions-builder/"],
    ["Marriage question generator", "/nikah-question-generator/"],
    ["Deal-breaker check", "/islamic-marriage-compatibility-quiz/"],
    ["Walī intro template", "/wali-intro-template/"],
    ["Nikah readiness quiz", "/nikah-readiness-quiz/"],
  ]],
  ["App guides", [
    ["Sunni marriage app", "/sunni-muslim-marriage-app/"],
    ["App for practising Muslims", "/muslim-marriage-app-for-practising-muslims/"],
    ["Marriage app with a walī", "/muslim-marriage-app-with-wali/"],
    ["For brothers", "/for-brothers/"],
  ]],
])}`,
    faqHeading: "About the nikah app",
    faq: [
      ["Does the app do the nikah?", "No. The app helps two people settle compatibility in writing, and then brings in her walī. The nikah happens with her walī, the witnesses and the families, as it always has."],
      ["How long does it take?", "Each turn has a 24-hour clock, so the five stages can finish in days rather than months."],
      ["Can I use it in Arabic or Urdu?", "Yes. English, Arabic, Urdu, Turkish, Indonesian, French, Spanish and German."],
    ],
  });

  kw({
    path: "/halal-dating/",
    crumb: "Halal dating",
    spot: "kw_halal_dating",
    eyebrow: "Halal vetting",
    title: "Halal Dating: What to Do Instead | Muslim Matching",
    description: "Is halal dating a real thing? Dating is not allowed in Islam. Check compatibility first through five AI-checked written stages, then involve her wali.",
    h1: "Is there such a thing as halal dating?",
    lead: "No. Dating is not halal, with or without a plan to marry. Wanting to know who you marry still makes sense. On Muslim Matching you check compatibility first through five AI-checked written stages, and leave attraction and chemistry for in person with her walī.",
    img: "03-full-profile",
    imgAlt: "A full profile on Muslim Matching with background, faith and life details",
    stepsHeading: "How to vet for marriage the halal way",
    body: `<h2 class="!mt-0">Halal dating apps still run marriage backwards</h2>
<p>Most apps start with photos and open chat. Calling it halal does not change what happens: people judge attraction first and burn months talking before deal breakers come up, or get attached in a chat that never reaches her walī.</p>
<p>Chatting every day builds attachment without telling you whether the marriage would work.</p>
<h2>What Islam gives instead of dating</h2>
<p>A man does not get to know a woman through private talk. Shaykh Ibn Uthaymeen says the lawful way for a man who wants a woman is <a href="https://al-fatawa.com/fatwa/5395">to propose to her through her family and then marry her</a>. Shaykh al-Fawzan says correspondence between a man and a woman <a href="https://al-fatawa.com/fatwa/1061673">without her walī is haram</a>.</p>
<ol>
  <li>He goes to her <a href="/blog/what-is-a-wali/">walī</a>.</li>
  <li>Both sides ask about each other: family, friends, the imam, people at work.</li>
  <li>They meet with her walī or mahram in the room. He may look at her, and both ask their questions there.</li>
  <li>Both pray <a href="/blog/istikhara/">istikhara</a>. Then a yes or a no, and the nikah without a long wait.</li>
</ol>
${SCHOLARS_NOTE}
<h2>How Muslim Matching does it</h2>
<ul>
  <li>Read deen, family and background first. You never upload a photo.</li>
  <li>Ask the questions that decide a marriage across five guided written stages. Each side picks 3 questions per round for the other to answer in writing, checked by AI before delivery.</li>
  <li>When both confirm yes after stage 5, her walī’s contact unlocks so attraction and chemistry are checked in person with her family.</li>
</ul>
${linkDirectory("Vetting guides, glossary &amp; paths", [
  ["Vetting &amp; walī guides", [
    ["100 questions before marriage", "/blog/questions-to-ask-before-marriage-islam/"],
    ["Are Muslims allowed to date?", "/blog/are-muslim-allowed-to-date/"],
    ["25 questions for a walī", "/muslim-marriage-questions-for-wali/"],
    ["How to talk to her walī", "/questions-to-ask-her-wali/"],
    ["Halal engagement rules", "/halal-engagement-rules-in-islam/"],
    ["Marriage red flags", "/muslim-marriage-red-flags/"],
    ["Involving parents", "/how-to-involve-parents-in-muslim-marriage/"],
    ["Long-distance vetting", "/long-distance-muslim-marriage-vetting/"],
    ["Pre-nikah checklist", "/islamic-premarital-checklist/"],
    ["Halal matchmaking", "/halal-matchmaking-service/"],
    ["Mahram checker", "/mahram-checker/"],
    ["All free marriage tools", "/tools/"],
  ]],
  ["Key Islamic terms", [
    ["Islamic marriage glossary", "/glossary/"],
    ["Nazrah", "/glossary/nazrah/"],
    ["Haya", "/glossary/haya/"],
    ["Taqwa", "/glossary/taqwa/"],
    ["Adab", "/glossary/adab/"],
    ["Ghirah", "/glossary/ghirah/"],
    ["Fitna", "/glossary/fitna/"],
  ]],
  ["Guides by community &amp; role", [
    ["No-chat marriage app", "/muslim-marriage-app-no-chat/"],
    ["For brothers", "/for-brothers/"],
    ["Brothers guide", "/muslim-marriage-app-for-brothers/"],
    ["Doctors", "/muslim-marriage-app-for-doctors/"],
    ["South Asian Muslims", "/muslim-marriage-app-south-asia/"],
    ["Arab Muslims", "/muslim-marriage-app-arab/"],
    ["Students", "/muslim-marriage-app-for-students/"],
    ["Sunni Muslims", "/sunni-muslim-marriage-app/"],
    ["Practising Muslims", "/muslim-marriage-app-for-practising-muslims/"],
    ["Hijabi &amp; niqabi sisters", "/muslim-marriage-app-for-hijabi-niqabi/"],
    ["Muslim professionals", "/muslim-marriage-app-professionals/"],
    ["Reverts", "/muslim-marriage-app-for-reverts/"],
    ["Over 30", "/muslim-marriage-over-30/"],
  ]],
])}`,
    faqHeading: "About halal vetting",
    faq: [
      ["Is dating allowed in Islam?", `No. A private relationship before marriage is not allowed, and neither are private talks, calls or chats to get to know each other. The way Islam gives to marriage goes through her walī. Read <a class="text-ultra underline" href="/blog/are-muslim-allowed-to-date/">are Muslims allowed to date?</a>`],
      ["Is Muslim Matching a dating app?", "No. It is a marriage app. You never upload a photo, there is no open chat or calls, AI checks every written message before delivery, and her walī’s contact unlocks after stage 5."],
      ["Can we communicate before her walī?", "Only inside the five guided written stages, where AI checks every question and answer before delivery."],
    ],
  });

  kw({
    path: "/muslim-matrimony/",
    crumb: "Muslim matrimony",
    spot: "kw_matrimony",
    eyebrow: "Muslim matrimony",
    title: "Muslim Matrimony App: Beyond a Biodata | Muslim Matching",
    description: "A Muslim matrimony app for singles and families: deen, family and background first, no photos uploaded, five AI-checked written stages, then her wali.",
    h1: "A Muslim matrimony app that goes further than a biodata",
    lead: "A biodata tells you how people describe themselves. Five AI-checked written stages settle compatibility before families ever get on the phone.",
    img: "03-full-profile",
    imgAlt: "A full profile with roots, ethnicity, languages, sect and salah",
    stepsHeading: "A rishta, step by step",
    body: `<h2 class="!mt-0">The profile your family would ask for</h2>
<p>Profiles show roots on both sides, ethnicity, languages, country, sect, salah, studies and work. You never upload a photo; everyone uses a drawn, eyeless figure.</p>
<h2>Then the questions a biodata never settles</h2>
<p>Living with in-laws, polygyny, hijra, children, money, schooling and the mahr. You settle them in five AI-checked written stages before her walī receives a single call, so attraction and chemistry are the last things left to check in person with the families.</p>
<h2>In the language you are at home in</h2>
<p>English, Arabic, Urdu, Turkish, Indonesian, French, Spanish and German.</p>
${linkDirectory("Rishta guides, terms &amp; directories", [
  ["Rishta &amp; family guides", [
    ["What rishta means", "/glossary/rishta/"],
    ["Biodata examples", "/muslim-marriage-biodata-examples/"],
    ["Halal matchmaking service", "/halal-matchmaking-service/"],
    ["Living with in-laws", "/living-with-in-laws-in-islam/"],
    ["Islamic marriage finances", "/islamic-marriage-finances-guide/"],
    ["Remarriage for sisters", "/remarriage-for-muslim-women/"],
    ["Walimah rules", "/walimah-rules-in-islam/"],
    ["Nikah witnesses", "/nikah-witnesses-rules-in-islam/"],
    ["Marrying a divorced Muslim", "/marrying-a-divorced-muslim/"],
    ["Rights of husband &amp; wife", "/rights-of-husband-and-wife-in-islam/"],
    ["Involving parents", "/how-to-involve-parents-in-muslim-marriage/"],
    ["Long-distance vetting", "/long-distance-muslim-marriage-vetting/"],
    ["The nikah nama", "/blog/nikah-nama/"],
    ["Nikah nama builder", "/nikah-nama-conditions-builder/"],
    ["Muslim matchmaking", "/blog/matchmaking-muslim/"],
    ["All free tools", "/tools/"],
  ]],
  ["Islamic matrimony terms", [
    ["Islamic marriage glossary", "/glossary/"],
    ["Rukhsati vs nikah", "/glossary/rukhsati/"],
    ["Istisharah", "/glossary/istisharah/"],
    ["Shura", "/glossary/shura/"],
    ["Barakah", "/glossary/barakah/"],
    ["Mu'asharah bil-Ma'ruf", "/glossary/muasharah/"],
  ]],
  ["By community &amp; stage", [
    ["South Asian Muslims", "/muslim-marriage-app-south-asia/"],
    ["Arab Muslims", "/muslim-marriage-app-arab/"],
    ["Muslim doctors", "/muslim-marriage-app-for-doctors/"],
    ["Divorced &amp; widowed", "/divorced-muslim-marriage-app/"],
    ["Single parents", "/muslim-marriage-app-for-single-parents/"],
    ["For brothers", "/for-brothers/"],
    ["Brothers guide", "/muslim-marriage-app-for-brothers/"],
    ["Students", "/muslim-marriage-app-for-students/"],
    ["Muslim professionals", "/muslim-marriage-app-professionals/"],
    ["Hijabi &amp; niqabi sisters", "/muslim-marriage-app-for-hijabi-niqabi/"],
  ]],
  ["By country", [
    ["UK", "/muslim-marriage-app-uk/"],
    ["USA", "/muslim-marriage-app-usa/"],
    ["Canada", "/muslim-marriage-app-canada/"],
    ["Australia", "/muslim-marriage-app-australia/"],
    ["Europe", "/muslim-marriage-app-europe/"],
    ["Middle East", "/muslim-marriage-app-middle-east/"],
  ]],
])}`,
    faqHeading: "About Muslim matrimony",
    faq: [
      ["Can parents make the profile for their son or daughter?", "The profile belongs to the person getting married, who must be 18 or older. The family comes in at the walī step once compatibility is confirmed."],
      ["Do I need to upload a photo?", "No. You never upload a photo. Everyone has a drawn, eyeless figure."],
      ["Is it free?", "Yes. Browsing, 5 requests every 12 hours, all five stages and the walī step are free. Premium is optional."],
    ],
  });

  return pages;
}
