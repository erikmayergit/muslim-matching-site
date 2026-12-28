// Page content for the static marketing pages of muslim-matching.com.
//
// VOICE (v4, 3 Dec 2026). v3 was slogans ("Stop chatting. Start deciding."), Erik: "still not happy",
// picked "slogan tone" as the problem. Lesson L-05: plain, concrete words, full sentences, like a
// person explaining the app to a friend. Headlines say what the thing does. No punchlines, no
// "X. Y." landings, no "not X, it's Y", no metaphors, no em dashes. Islamic words used casually.
//
// FACTS (must match the app, checked 2 Dec 2026): 18+. No photos (avatars). No open chat, no calls.
// Up to 5 requests every 12 hours free (25 with Premium). Mutual request = match, full profiles unlock.
// The question game (build 8, server live 29 Nov): 5 rounds = deal breakers, worldview, marriage views,
// lifestyle, next steps. One picker per round picks 3 questions (our list, or their own, max 60 chars)
// and answers first; the other answers the same 3; answers show when both are in; each person rates
// each answer good / neutral / bad, privately; the other person picks the next round. The sister picks
// round 1 for a match made in the app. After round 5: notes, decision, concern option, then the brother
// gets her walī's number and it continues off the app. Invite link for someone met outside the app.
// Answers checked before sending (numbers, links, flirting, plans to meet blocked). Report + block.
// No ads, no tracking in the app. 8 languages. No prices on the site (Erik: "3 no").
// Competitor names only on the compare page and the pages in rivals.mjs (Erik, 15 and 19 Dec). No invented numbers.
// HADITH: only the two cleared in References/2026-06-01-scholarly-verification-hadith.md, with source.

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
  SITE, BRAND, WEB_APP, APP_STORE_ID, IOS_LIVE, esc, storeButtons, faqBlock, faqSchema, ctaBand, pageHero,
  breadcrumbSchema, arrowIcon, appStoreUrl, playUrl, webAppUrl, sparkles, heroGlow,
} from "./layout.mjs";

const IMG = (name, alt, cls = "", eager = false) =>
  `<img src="/assets/screens/${name}.webp" alt="${esc(alt)}" width="620" height="${name.startsWith("game-") ? 1344 : 1210}" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" class="block w-full h-auto ${cls}" />`;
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
  description: "A Muslim marriage app with no photos, no chat and no calls. Five stages of real questions in writing, then the walī steps in.",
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

// A phone screen on a soft stage, clipped at the bottom, with an optional floating card.
const phoneStage = (img, alt, piece, pieceAlt, { tilt = "0deg", card = "left-4 bottom-8 w-[62%]", cardTilt = "-3deg", h = "h-[420px] sm:h-[460px]" } = {}) => `<div class="stage ${h}">
    <div class="absolute left-1/2 top-10 w-[230px] sm:w-[250px] -translate-x-1/2" style="transform:translateX(-50%) rotate(${tilt})"><div class="phone">${IMG(img, alt)}</div></div>
    ${piece ? `<div class="float-card ${card}" style="transform:rotate(${cardTilt})">${PIECE(piece, pieceAlt)}</div>` : ""}
  </div>`;

const appWindow = (title, inner) => `<div class="window"><div class="window-bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span>${title}</span></div>${inner}</div>`;

// One row: text on one side, picture on the other. Rows alternate the background.
const row = ({ eyebrow, badge, meta, title, h = "h3", body = "", points, visual, flip = false, alt = false, id = "" }) => `<section ${id ? `id="${id}" ` : ""}class="py-20 sm:py-24 ${alt ? "bg-alt" : ""}">
  <div class="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
    <div class="min-w-0 ${flip ? "lg:order-2" : ""}" data-reveal>
      <div class="flex flex-wrap items-center gap-2"><p class="eyebrow">${eyebrow}</p>${badge ? `<span class="badge">${badge}</span>` : ""}${meta ? `<span class="text-xs text-ink/45">${meta}</span>` : ""}</div>
      <${h} class="h-row mt-4">${title}</${h}>
      ${body}
      ${points ? checks(points) : ""}
    </div>
    <div class="min-w-0 ${flip ? "lg:order-1" : ""}" data-reveal="2">${visual}</div>
  </div>
</section>`;

const FAN = [
  ["01-browse", "-8deg", "36px", "Browse screen with an avatar instead of a photo"],
  ["game-ask", "-4deg", "12px", "Picking 3 questions to ask, from suggestions or your own"],
  ["game-map", "0deg", "0px", "The five stages of the vetting, from deal breakers to nikah"],
  ["game-rate", "4deg", "12px", "Reading her answer and rating it good, neutral or bad"],
  ["game-wali", "8deg", "36px", "Both said yes: her walī's name and number"],
];
const appleSm = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.14-2.77.83-3.49.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.72c1.25-.02 2.04-1.13 2.8-2.25.88-1.29 1.24-2.54 1.26-2.6-.03-.01-2.42-.93-2.45-3.71zM14.07 5.85c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.77-.97 2.82 1.03.08 2.07-.52 2.71-1.28z"/></svg>`;
const androidSm = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 9.48l1.84-3.18a.38.38 0 0 0-.66-.38l-1.86 3.22a11.5 11.5 0 0 0-9.84 0L5.22 5.92a.38.38 0 0 0-.66.38l1.84 3.18A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"/></svg>`;
const globeSm = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`;
const osIcon = (svg) => `<span class="flex h-7 w-7 items-center justify-center rounded-md border border-line bg-white text-ink/75">${svg}</span>`;

const hero = () => `<section id="top" class="relative overflow-hidden pt-8 sm:pt-24 pb-16">
  ${heroGlow}
  <div class="relative mx-auto max-w-4xl px-6 text-center">
    <span class="chip">${checkSm} No photos · No chat · No calls</span>
    <h1 class="mt-5 sm:mt-6 font-display font-bold text-[2.2rem] leading-[1.05] sm:text-7xl" style="letter-spacing:-0.04em;text-wrap:balance">Done with the talking stage? <span class="text-ultra">Find out if you fit before the walī gets the call.</span></h1>
    <p class="mx-auto mt-5 sm:mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-ink/60" style="text-wrap:pretty">Muslim Matching has no photos, no chat and no calls. You and your match answer each other's questions in writing, starting with your deal breakers. When you both say yes, the brother gets her walī's number.</p>
    <div class="mt-6 sm:mt-8">${storeButtons("hero", { center: true })}</div>
    <p class="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-ink/45">${osIcon(appleSm)}${osIcon(androidSm)}${osIcon(globeSm)} Free on iPhone, Android and in your browser. For Muslims who are serious about nikah. 18+.</p>
  </div>
  <div class="fan relative mx-auto mt-14 flex max-w-5xl items-start justify-center px-2" data-fan>
    ${FAN.map(([img, r, y, alt], i) => `<div class="relative -mx-2 w-[30%] shrink-0 sm:-mx-1.5 sm:w-[19%] ${i === 0 || i === 4 ? "hidden sm:block" : ""} ${i === 2 ? "z-10" : ""}" style="--r:${r};--y:${y};transition-delay:${0.25 + Math.abs(i - 2) * 0.07}s"><div class="fan-card">${IMG(img, alt, "!pt-0", i === 2)}</div></div>`).join("\n    ")}
  </div>
  <p class="mt-8 text-center text-sm text-ink/40">Screens from the Muslim Matching app</p>
</section>`;

const FACTS = [
  ["0", "photos", "Everyone has a drawn figure instead of a photo, made from real details: covering or beard, skin, hair, height and weight."],
  ["0", "private chat", "You only talk through written answers to questions. Phone numbers and links can't be sent."],
  ["1st", "deal breakers", "The first stage is the things that can't bend: polygyny, kids, where you live, work and home, the mahr."],
  ["1", "number shared", "Her walī's number is the only number that's ever shared, and only after you both say yes."],
];
const facts = `<div class="mx-auto mt-2 mb-20 grid max-w-5xl grid-cols-2 gap-3 px-6 lg:grid-cols-4" data-reveal>
  ${FACTS.map(([n, l, d]) => `<div class="card flex flex-col sm:flex-row items-start gap-2 sm:gap-3 p-4"><span class="font-display text-2xl font-bold leading-none text-ultra">${n}</span><div><p class="text-sm font-semibold">${l}</p><p class="mt-0.5 text-xs leading-relaxed text-ink/50">${d}</p></div></div>`).join("\n  ")}
</div>`;

const broke = `<section class="bg-ink text-white">
  <div class="wrap py-24 sm:py-28">
    <div class="grid lg:grid-cols-[1.2fr_1fr] gap-14 items-end">
      <div data-strike>
        <p class="text-sm font-semibold" style="color:#8FA2FF">The problem</p>
        <h2 class="h-sec mt-3 text-white">If you've tried marriage apps, it probably feels like the same cycle on repeat.</h2>
        <p class="font-display font-bold text-[1.6rem] sm:text-4xl lg:text-[1.85rem] xl:text-[2.05rem] leading-[1.25] mt-10 tracking-tight"><span class="strike">Swiping through photos</span><br/><span class="strike">Months in the talking stage</span><br/><span class="strike">Ghosted when you mention your walī</span></p>
        <p class="mt-8 text-lg leading-relaxed text-white/75 max-w-xl">You chat for weeks, sometimes months. You get attached. Then one question about kids, money or where to live ends it, or the walī comes up and the other person goes quiet. We built ${BRAND} so those questions come first, in writing, before anyone gets attached.</p>
      </div>
      <div class="space-y-3" data-reveal>
        <div class="rounded-2xl p-6 border border-white/10" style="background:rgba(255,255,255,.04)">
          <p class="text-sm font-semibold text-white/50">Why the other apps do it</p>
          <p class="mt-3 text-base leading-relaxed text-white/75">Most apps make money while you're still on them. So they want you swiping and chatting for as long as possible. That's good for them, but it doesn't get you married.</p>
        </div>
        <div class="rounded-2xl p-6 bg-white text-ink">
          <p class="text-sm font-semibold text-ultra">${BRAND}</p>
          <p class="mt-3 text-base leading-relaxed">We want the opposite. After five stages you should know if it's a yes or a no. If it's a yes, you go to her walī and you don't need the app anymore, in shā' Allah.</p>
        </div>
      </div>
    </div>
    <p class="mt-12 text-[15px] text-white/60 max-w-2xl">The Prophet ﷺ said that when a person marries, they have completed half of the religion. That's why the app starts with the questions that decide a marriage.</p>
    <p class="mt-2 text-xs text-white/35">Mishkat al-Masabih 3096, graded sound by al-Albani (Sahih al-Targhib 1916).</p>
  </div>
</section>`;

const STORY = [
  ["01-browse", "Browse", "Look through profiles, not photos", "You see what matters for a marriage: how they practise, their family and background, where they live, and a drawn figure instead of a picture. Send a request to anyone who fits. You get 5 a day for free.", "following", "What she follows", "-3deg"],
  ["03-full-profile", "Match", "When you both say yes, it's a match", "Nobody can message you out of nowhere. A match only starts when you both said yes to each other's profile. Then you can see each other's full profile.", "values-build", "What she wants to build: worship Allah together, raise children on the Qur'an and Sunnah", "3deg"],
  ["game-map", "Five stages", "Ask each other the questions that decide a marriage", "You go through five stages in order: deal breakers, worldview, marriage views, lifestyle and next steps. You ask, the other person answers in writing, and the other way round. You mark each answer for yourself as good, neutral or bad. Only you see your marks. When it's your move, you have 24 hours. If you miss it, the match closes.", null, null, "-3deg"],
  ["game-wali", "The walī", "Then her walī gets involved", "After the last stage you both decide. If you both say yes, the brother gets her walī's name and number. From there it carries on with the families, outside the app.", null, null, "3deg"],
];
const waliCard = `<div class="flex items-center gap-3"><span class="inline-flex w-10 h-10 rounded-full items-center justify-center text-white text-lg shrink-0" style="background:#1E3FF5">&#10003;</span><div><div class="font-semibold text-[15px]">Stage 5 done, you're both sure</div><div class="text-[13px] text-ink/50">Over to her walī</div></div></div>`;

const ctaRow = (spot, line) => `<div class="wrap py-14 text-center" data-reveal>
  <p class="font-display text-2xl sm:text-3xl font-bold tracking-tight">${line}</p>
  <div class="mt-6">${storeButtons(spot, { center: true })}</div>
</div>`;

const story = (heading = "How it works, from the first profile to her walī", spot = "after_steps") => `<section id="how" class="pt-24 sm:pt-28">
  <div class="wrap">${sectionHead("How it works", heading)}</div>
</section>
${STORY.map(([img, badge, t, d, piece, alt, r], i) =>
  row({
    eyebrow: `Step ${i + 1}`,
    badge,
    title: t,
    body: `<p class="lead mt-5 max-w-lg">${d}</p>`,
    flip: i % 2 === 1,
    alt: i % 2 === 1,
    visual: phoneStage(img, t, piece, alt, { tilt: i % 2 ? "-2deg" : "2deg", cardTilt: r, card: i % 2 ? "right-4 bottom-8 w-[64%]" : "left-4 bottom-8 w-[64%]" }),
  }),
).join("\n")}
${ctaRow(spot, "Ready to start? It's free.")}`;

// The round board: what actually gets asked.
const rounds = `<section class="py-24 sm:py-28">
  <div class="wrap">
    ${sectionHead("The five stages", "What you ask each other in the five stages", "These are questions most people only ask after months of talking, like polygyny, hijra or living with the in-laws. Here you ask them at the start, before anyone gets attached.")}
    <div class="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2" data-reveal>
      ${["You go through the stages in order, starting with deal breakers.", "You pick 3 questions at a time, from our list or your own.", "The other person answers in writing. There's no chat.", "You mark each answer good, neutral or bad. Only you see this."].map((t) => `<div class="flex items-start gap-3 text-sm text-ink/70">${checkLi}<span>${t}</span></div>`).join("")}
    </div>
    <ol class="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      ${ROUNDS.map(([name, topics], i) => `<li class="card p-6" data-reveal="${(i % 3) + 1}">
        <div class="flex items-center justify-between gap-3">
          <p class="text-xs font-medium text-ink/45">Stage ${i + 1}</p>
        </div>
        <h3 class="mt-2 font-display text-2xl font-bold tracking-tight">${name}</h3>
        <div class="mt-4 h-px bg-line"></div>
        <ul class="mt-4 flex flex-wrap gap-2">${topics.map((q) => `<li class="rounded-md border border-line bg-sunk px-2.5 py-1 text-xs font-medium text-ink/70">${q}</li>`).join("")}<li class="rounded-md border border-dashed border-line2 px-2.5 py-1 text-xs text-ink/45">+ your own question</li></ul>
      </li>`).join("\n      ")}
    </ol>
  </div>
</section>
${ctaRow("after_rounds", "Pick your first 3 questions in the app.")}`;

const sides = `<section class="bg-alt py-24 sm:py-28">
  <div class="wrap">
    ${sectionHead("For sisters and brothers", "What it's like on each side")}
    <div class="mt-12 grid gap-5 lg:grid-cols-2">
      <div class="card p-7 sm:p-8" data-reveal>
        <p class="text-sm font-semibold text-ultra">For sisters</p>
        <h3 class="mt-2 font-display text-2xl font-bold tracking-tight">Nobody gets your photo or your number</h3>
        ${checks(["No one sees your face. Your profile shows a drawn figure with your covering.", "No one can message you. Every word anyone sends you is checked first, and numbers, links and flirting are blocked.", "Only your walī's number is ever shared, only with a brother you said yes to, and only at the very end.", "You bring a man to your walī who already answered your deal breakers."], "text-[15px] text-ink/70")}
      </div>
      <div class="card p-7 sm:p-8" data-reveal>
        <p class="text-sm font-semibold text-ultra">For brothers</p>
        <h3 class="mt-2 font-display text-2xl font-bold tracking-tight">Be judged on your answers, not your photo</h3>
        ${checks(["There's no photo to judge you on. She reads how you answer the questions that matter.", "You find out where she stands on polygyny, kids, work and where to live in the first stage, not after months.", "If she says yes at the end, you get her walī's number. You don't have to chase it.", "5 free requests a day. Premium gives you 25."], "text-[15px] text-ink/70")}
      </div>
    </div>
    <div class="mt-8 text-center"><a href="/for-sisters/" class="btn-ghost">More for sisters ${arrowIcon}</a></div>
  </div>
</section>`;

const chatTrap = row({
  eyebrow: "Why no chat",
  title: "Why there's no chat in the app",
  h: "h2",
  alt: true,
  body: `<p class="lead mt-5 max-w-lg">Chatting feels like progress, but mostly it makes you attached before you know the answers that matter. It's also where people get pushed to move to WhatsApp, or asked for money.</p>
      <p class="lead mt-4 max-w-lg">So there is no chat in ${BRAND}. You can only answer the questions you're asked, and every answer is checked before it's sent.</p>`,
  visual: phoneStage("game-answer", "Answering her question in writing instead of a chat", "game-ask", "Questions to ask, sorted by topic", { tilt: "-2deg", card: "right-4 bottom-8 w-[66%]", cardTilt: "3deg" }),
});

const invite = row({
  eyebrow: "Already met someone?",
  title: "Already met someone? Send them a link.",
  h: "h2",
  flip: true,
  body: `<p class="lead mt-5 max-w-lg">If you met through family, at the masjid or at a wedding, you can still use the five stages. Send them a link. They join, and you go through the same questions together, without the awkward small talk.</p>`,
  visual: appWindow("muslim-matching.com/v/••••••", `<div class="bg-sunk p-6 sm:p-10">
      <div class="mx-auto max-w-sm card p-6">
        <p class="text-xs font-medium text-ink/45">Invite</p>
        <p class="mt-1 font-display text-2xl font-bold tracking-tight">Join Yusuf's vetting</p>
        <p class="mt-2 text-sm text-ink/55">Five stages of questions, in writing. No chat.</p>
        <div class="mt-5 rounded-xl bg-ultra py-3 text-center text-sm font-semibold text-white">Start stage 1</div>
      </div>
    </div>`),
});

const safety = row({
  eyebrow: "Safety",
  title: "How we keep it safe",
  h: "h2",
  alt: true,
  body: `<p class="lead mt-5 max-w-lg">We left out photos and private chat, because that's where people on marriage apps get pressured. On top of that, everything people write is checked before it's sent.</p>`,
  points: ["Every answer is checked before it's sent. Phone numbers, links, flirting and plans to meet get blocked.", "You can report or block anyone at any time. When you report someone, they're blocked too.", "Only people 18 or older can join.", "There are no ads, and we don't track you in the app."],
  visual: phoneStage("05-safety", "The report and block menu on a profile", "safety-menu", "Something not right? Report or block", { tilt: "2deg", card: "left-4 bottom-8 w-[70%]", cardTilt: "-2deg" }),
}).replace("</div>\n    <div class=\"min-w-0", `<a href="/safety/" class="btn-ghost mt-7">How we keep it safe ${arrowIcon}</a></div>\n    <div class="min-w-0`);

const wali = `<section class="py-24 sm:py-28">
  <div class="wrap">
    ${sectionHead("For walīs and families", "When her walī gets the call, the big questions are already answered")}
    <div class="mt-14 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
      <div class="card relative overflow-hidden p-7 sm:p-8 flex flex-col" data-reveal>
        <div class="absolute -right-4 -bottom-14 text-[14rem] leading-none text-ultra/[.06] font-serif select-none pointer-events-none" aria-hidden="true" lang="ar">وليّ</div>
        <p class="relative text-lg leading-relaxed text-ink/80">By the last stage, the two of them have answered each other on deal breakers, worldview, marriage, lifestyle and next steps. The walī doesn't get these answers from the app, but he can ask the brother about any of them. His time goes to the things only a family can judge.</p>
        <div class="relative mt-auto pt-8"><a href="/for-walis/" class="btn-ghost">Send this to your walī ${arrowIcon}</a></div>
      </div>
      <div class="space-y-3">
        ${["The two of them only talk through written answers to questions", "Every answer is written down", "The brother only gets his number at the very end", "After that, it's up to the families, outside the app"].map((t, i) => `<div class="card flex items-center gap-3 px-4 py-4" data-reveal="${i + 1}"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style="background:rgba(30,63,245,.1)">${checkLi.replace("mt-1", "")}</span><p class="text-sm font-semibold">${t}</p></div>`).join("\n        ")}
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
  body: `<p class="lead mt-5 max-w-lg">The web app is the same app, with the same profiles, matches and stages. You can start on your laptop and carry on later from your phone.</p>
      <div class="mt-8"><a data-cta="webapp" data-spot="web_band" href="${esc(webAppUrl("web_band"))}" class="btn-primary">Open app.muslim-matching.com ${arrowIcon}</a></div>`,
  visual: appWindow("app.muslim-matching.com", `<div class="stage !rounded-none !border-0 flex justify-center pt-8 h-[320px] sm:h-[360px] overflow-hidden"><div class="w-[210px] sm:w-[230px]"><div class="phone">${IMG("01-browse", "The browse screen in the web app")}</div></div></div>`),
});

const LANGS = ["English", "العربية", "اردو", "Türkçe", "Bahasa Indonesia", "Français", "Español", "Deutsch"];
const langs = `<section class="py-24 sm:py-28" aria-label="Languages">
  <div class="wrap">
    ${sectionHead("In your language", "Available in eight languages")}
    <div class="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3" data-reveal>${LANGS.map((l) => `<span class="card px-5 py-3 font-display text-lg font-bold tracking-tight">${l}</span>`).join("")}</div>
  </div>
</section>`;

const free = `<section class="bg-alt py-24 sm:py-28">
  <div class="wrap">
    ${sectionHead("Price", "Everything you need to get to her walī is free", "We make money from Premium. But you can browse, match, do all five stages and reach the walī without paying anything.")}
    <div class="mx-auto mt-12 max-w-3xl rounded-2xl border bg-white p-6 sm:p-8 grid gap-8 sm:grid-cols-2" style="border-color:rgba(30,63,245,.35);box-shadow:0 12px 32px -12px rgba(30,63,245,.3)" data-reveal>
      <div class="sm:border-r sm:border-line sm:pr-8">
        <p class="text-sm font-semibold">${BRAND}</p>
        <p class="mt-3 font-display text-6xl font-bold tracking-tight">Free</p>
        <p class="mt-3 text-sm text-ink/55">Browse, match, do all five stages and reach the walī.</p>
        <a href="/download/" data-cta="download" data-spot="free_card" class="btn-primary mt-6 w-full">Get the app ${arrowIcon}</a>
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
    ? `<section class="py-24 sm:py-28">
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
  ["Is it free?", "Yes. Browsing, 5 requests every 12 hours, all five stages and the walī step are free. Premium is for people who want to go faster. You don't need it to get married."],
  ["Why no photos?", "Because a photo makes you judge the wrong thing first. You're choosing who you share your dunya and akhirah with, so read about their deen and their family first. You'll see each other when you meet, with the walī there."],
  ["Why no chat?", "Daily chat makes people attached before they know if the marriage would work. Instead, you answer real questions in writing, and every answer is checked before it's sent."],
  ["How do the stages work?", "There are five stages: deal breakers, worldview, marriage views, lifestyle and next steps. You pick 3 questions at a time, from our list or your own, and the other person answers them in writing. They do the same for you. You mark each answer good, neutral or bad, and only you see your marks. When you're both done with a stage, you move on to the next one."],
  ["Who sees my answers?", "Only you and your match. Your good, neutral and bad marks are only for you. The walī doesn't get your answers from the app."],
  ["Can I end a match?", "Yes. You write a short reason, and the other person reads it."],
  ["Is it halal?", "We don't give fatwas. What we can tell you is how it works: no photos, no private chat, everything checked, and her walī before any direct contact. Ask your own scholar if you're unsure."],
  ["When does the walī come in?", "After stage 5, when you're both sure. The brother gets her walī's number. From there it's the family, off the app."],
  ["I already know someone. Can we use it?", "Yes. Send them a vetting link. They join and you go through the same five stages."],
  ["Do I need to download anything?", `No. <a class="text-ultra underline" href="${WEB_APP}">app.muslim-matching.com</a> is the same app in your browser.`],
  ["Who is it for?", "Muslims aged 18 or older who want to get married, and not only browse or chat."],
];

// ── Pages ──────────────────────────────────────────────────────────────────
export function buildPages({ blogCards, qrSvg }) {
  const pages = [];

  pages.push({
    path: "/",
    title: "Muslim Marriage App: No Photos, No Chat | Muslim Matching",
    description: "A Muslim marriage app with no photos and no chat. Answer each other's questions in writing, deal breakers first, then her walī. Free.",
    schema: [ORG_SCHEMA, SITE_SCHEMA, APP_SCHEMA],
    body: `${hero()}
${facts}
${broke}
${story()}
${rounds}
${sides}
${chatTrap}
${invite}
${safety}
${wali}
${web}
${langs}
${free}
${faqBlock(FAQ_HOME, { heading: "Questions people ask" })}
${blog(blogCards)}
${ctaBand("footer_band", "Find out if you fit before anyone gets attached", "It's free on iPhone, Android and in your browser.")}`,
  });

  // HOW IT WORKS
  const FAQ_HOW = [
    ["Who picks the questions?", "You both do. Each of you picks 3 questions at a time, from our list or your own, and the other person answers them in writing."],
    ["Can I ask my own question?", "Yes. Pick from our list or write your own, up to 60 characters."],
    ["Can I see their answer before I write mine?", "No. Nothing shows until both answers are in. This way nobody can copy the other person or just say what they want to hear."],
    ["What do the good, neutral and bad marks do?", "They're your private notes on each answer, and only you see them. At the end they help you remember what you thought of each answer when you decide."],
    ["How long does a round take?", "Each turn usually has 24 hours. That gives you time to think, without the match going quiet for weeks."],
    ["What if it's not right?", "Either of you can end it at any time. Because there was no long chat, it's easier to walk away and move on."],
  ];
  pages.push({
    path: "/how-it-works/",
    title: "How Muslim Matching Works: Five Rounds, Then the Wali",
    description: "Browse without photos, match when you both say yes, ask each other questions in writing over five stages, then her wali gets involved.",
    schema: [APP_SCHEMA, breadcrumbSchema("How it works", "/how-it-works/")],
    body: `${pageHero({ eyebrow: "How it works", h1: "How Muslim Matching works", lead: "Here is the whole process, from the first profile to her walī. There are no hidden steps and no open chat in between.", spot: "how_hero" })}
${story("Step by step")}
${rounds}
${faqBlock(FAQ_HOW, { heading: "About the stages" })}
${ctaBand("how_footer", "Get the app and start your first round", "It's free on iPhone, Android and in your browser.")}`,
  });

  // FOR WALIS
  const FAQ_WALI = [
    ["Does the walī need an account?", "No. He's reached by phone at the end. Everything after that is the family, off the app."],
    ["What does the brother already know when he calls?", "Five stages of answers, in writing: deal breakers, worldview, marriage views, lifestyle, and next steps like the mahr, the wedding and the timing."],
    ["Can my daughter chat privately with men on the app?", "No. There's no chat and no calls. Only answers to questions, and every answer is checked before it's sent."],
    ["Who asks the first questions?", "In a match made in the app, the sister picks the first round. Her side sets the pace."],
  ];
  pages.push({
    path: "/for-walis/",
    title: "For Walis: A Halal Way to Find a Spouse | Muslim Matching",
    description: "For walis and families: no photos, no chat, no calls. The big questions are answered in writing before the wali gets the call.",
    schema: [faqSchema(FAQ_WALI), breadcrumbSchema("For walīs and families", "/for-walis/")],
    body: `${pageHero({ eyebrow: "For walīs and families", h1: "A halal way for your son or daughter to find a spouse", lead: "It makes sense to be careful with marriage apps. Many of them are just chat apps for Muslims. Here's what this app does, and what it doesn't allow." })}
<section class="wrap mt-14 grid lg:grid-cols-[1.4fr_1fr] gap-12">
  <div class="prose-page max-w-2xl" data-reveal>
    <h2>What the app doesn't allow</h2>
    <ul>
      <li><strong>No photos.</strong> Nobody judges your daughter by a picture, and nobody can save one.</li>
      <li><strong>No chat and no calls.</strong> There's no private talking late at night.</li>
      <li><strong>No numbers, links, flirting or plans to meet.</strong> Every answer is checked before it's sent, and those get blocked.</li>
      <li><strong>No going around the family.</strong> The app stops when the walī gets the call.</li>
    </ul>
    <h2>What it does</h2>
    <p>Two people who both said yes go through five stages of questions. Each of you picks questions for the other to answer, in writing. The topics are the ones you would ask: polygyny, hijra, living with the in-laws, which scholars they follow, how many children and when, money, schooling, the mahr, the wedding, the timing.</p>
    <p>Want to see them? Read our <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage in Islam</a>. Several are for you.</p>
    <p>Nobody sees an answer until both have answered, so nobody can just say what the other wants to hear.</p>
    <h2>Where you come in</h2>
    <p>When both are sure, the brother gets your number. You speak to someone whose answers to the hard questions are already written down. So you don't need the whole evening to find things out. You can ask him about any of his answers, and spend your time on the things only a family can judge.</p>
  </div>
  <aside class="panel p-7 h-fit lg:sticky lg:top-24" data-reveal="2">
    <h2 class="display text-2xl">Share this with the one who's looking</h2>
    <p class="mt-3 text-[15px] text-muted leading-relaxed">Your daughter, your sister, your son. If they're serious, this is where to start.</p>
    <button type="button" data-share data-cta="share" data-spot="wali_aside" class="btn-primary mt-6 w-full">Share this page <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"/></svg></button>
    <p class="mt-5 text-xs font-semibold text-ink/45">Or get the app</p>
    <div class="mt-2">${storeButtons("wali_aside")}</div>
  </aside>
</section>
${faqBlock(FAQ_WALI, { heading: "Questions from families" })}
${ctaBand("wali_footer", "Share the app with the person who's looking", "It's free on iPhone, Android and in your browser.")}`,
  });

  // FOR SISTERS
  const FAQ_SIS = [
    ["Will men see my photo?", "No. Nobody has a photo here. Everyone has an avatar."],
    ["Can a brother message me whenever he wants?", "No. There's no chat and no calls. Only answers to questions, one round at a time, checked before they're sent."],
    ["Who picks the questions?", "You both do. You pick 3 questions at a time for him to answer, and he picks questions for you."],
    ["Who sees my answers?", "Only you and your match can read the answers in your stages. Your good, neutral and bad marks are only for you. Your walī doesn't get your answers from the app, but he can ask the brother anything when they speak."],
    ["When does my walī come in?", "After stage 5, when you're both sure. The brother gets your walī's number and it continues with your family."],
  ];
  pages.push({
    path: "/for-sisters/",
    title: "A Muslim Marriage App Built for Sisters | Muslim Matching",
    description: "No photos, no chat, no calls. You pick the first questions, you mark every answer privately, and your wali comes in before anything goes ahead.",
    schema: [faqSchema(FAQ_SIS), breadcrumbSchema("For sisters", "/for-sisters/")],
    body: `${pageHero({ eyebrow: "For sisters", h1: "A marriage app where nobody sees your photo or gets your number", lead: "Nobody can message you at night. You ask him the questions that matter to you, and nothing goes ahead without your walī.", spot: "sisters_hero" })}
<section class="wrap mt-16 grid md:grid-cols-3 gap-5">
  ${[
    ["No photos", "You use an avatar, so there's no photo of you for anyone to save."],
    ["No chat, no calls", "Nobody can message you whenever they want. Every answer is checked before it's sent."],
    ["You set the pace", "You pick your own questions. You mark every answer privately. Report or block anyone, any time."],
  ].map(([t, d], i) => `<div class="panel p-7" data-reveal="${i + 1}"><h2 class="display text-2xl">${t}</h2><p class="mt-3 text-[16px] leading-relaxed text-muted">${d}</p></div>`).join("\n  ")}
</section>
<section class="wrap mt-16 grid md:grid-cols-2 gap-12 items-center">
  <div class="mx-auto w-full max-w-[300px]" data-reveal><div class="phone">${IMG("05-safety", "Report and block menu on a profile")}</div></div>
  <div class="prose-page max-w-lg" data-reveal="2">
    <h2 class="!mt-0">Know where he stands before your family meets him</h2>
    <p>Children, where you'd live, polygyny, how he practises, who does what at home, money. You ask in writing, he answers in writing, and you see his answers before anyone gets attached.</p>
    <p>A profile shows how he describes himself. His answers over five stages show you a lot more.</p>
    <p>Looking outside the app too? Read <a class="text-ultra underline" href="/blog/how-to-find-a-muslim-husband/">how to find a Muslim husband without dating</a>.</p>
  </div>
</section>
${faqBlock(FAQ_SIS, { heading: "Questions from sisters" })}
${ctaBand("sisters_footer", "Start with the questions that matter to you", "It's free on iPhone, Android and in your browser.")}`,
  });

  // SAFETY
  pages.push({
    path: "/safety/",
    title: "Safety on Muslim Matching: No Photos, No Chat",
    description: "How Muslim Matching keeps it safe: no photos, no chat, no calls, every answer checked before it's sent, report and block, 18+ only, no ads.",
    schema: [breadcrumbSchema("Safety", "/safety/")],
    body: `${pageHero({ eyebrow: "Safety", h1: "How we keep Muslim Matching safe", lead: "We didn't build private chat, because that's where someone can pressure you or push you to move to WhatsApp. We also check everything that gets sent.", spot: "safety_hero" })}
<section class="wrap mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
  ${[
    ["No chat, no calls", "There's no private messaging, so nobody can pressure you to move to WhatsApp."],
    ["Every answer checked", "We check every answer before it's sent. Phone numbers, links, flirting and plans to meet get blocked."],
    ["No photos", "Everyone uses an avatar, so nobody can collect, save or misuse your pictures."],
    ["Report or block", "You can report or block anyone from their profile at any time. When you report someone, they're blocked too, and you won't see each other again."],
    ["18+ only", "Every member must be 18 or older."],
    ["The walī at the end", "Nothing moves off the app without the sister's walī."],
  ].map(([t, d], i) => `<div class="panel p-7" data-reveal="${(i % 3) + 1}"><h2 class="font-semibold text-[18px]">${t}</h2><p class="mt-2 text-[16px] leading-relaxed text-muted">${d}</p></div>`).join("\n  ")}
</section>
<section class="wrap mt-16 prose-page max-w-2xl" data-reveal>
  <h2>Something not right?</h2>
  <p>Open their profile, tap the menu, and choose <strong>Report</strong> or <strong>Block</strong>. You can also write to <a href="mailto:support@muslim-matching.com">support@muslim-matching.com</a>, and we read every message.</p>
  <h2>What we don't check</h2>
  <p>We don't check IDs and we don't run background checks, so we can't confirm that what someone says about themselves is true. Bring in your family and your walī early, and never send money to a match. These are the <a href="/blog/is-he-serious-about-marriage/">signs that he is serious about marriage</a>. <a href="/is-muslim-matching-legit/">Who runs Muslim Matching and what it costs</a> is on its own page.</p>
  <p>For the details, read our <a href="/child-safety">child safety standards</a> and our <a href="/privacy">privacy policy</a>.</p>
</section>
${ctaBand("safety_footer", "Get the app", "It's free on iPhone, Android and in your browser.")}`,
  });

  // FAQ
  const FAQ_ALL = [
    ...FAQ_HOME,
    ...FAQ_HOW.slice(1),
    ["What does Premium add?", "See who sent you a request and accept it, 25 requests every 12 hours instead of 5, a Premium badge, and a second try after a vetting closes. It's a subscription that renews unless you cancel at least 24 hours before the period ends."],
    ["How much does Premium cost?", `${PRICE_LINE} Sisters who can't afford it can get Premium for free in the app.`],
    ["Who makes Muslim Matching?", `Boring Businesses, LLC, a company registered in Delaware, USA. You'll see the same name on our Google Play page. More on <a class="text-ultra underline" href="/is-muslim-matching-legit/">who we are and what we can't promise</a>.`],
    ["How do I delete my account?", `In the app's settings. Stuck? Write to <a class="text-ultra underline" href="mailto:support@muslim-matching.com">support@muslim-matching.com</a>.`],
  ];
  pages.push({
    path: "/faq/",
    title: "FAQ: Muslim Matching, the Muslim Marriage App",
    description: "Is it free, why no photos and no chat, who picks the questions, who sees your answers, when the wali comes in, the web app and Premium.",
    schema: [faqSchema(FAQ_ALL), breadcrumbSchema("FAQ", "/faq/")],
    body: `${pageHero({ eyebrow: "FAQ", h1: "Frequently asked questions", lead: "Answers to what people ask most before they join.", spot: "faq_hero" })}
${faqBlock(FAQ_ALL, { heading: "All questions", id: "all" })}
${ctaBand("faq_footer", "Get the app and start your first round", "It's free on iPhone, Android and in your browser.")}`,
  });

  // DOWNLOAD (smart: sends phones to their store)
  pages.push({
    path: "/download/",
    title: "Get the Muslim Matching App: iPhone, Android or Web",
    description: IOS_LIVE ? "Download Muslim Matching on the App Store or Google Play, or use it straight away in your browser." : "Get Muslim Matching on Google Play, or use it straight away in the browser on your iPhone or laptop.",
    noindex: true,
    body: `<section class="relative overflow-hidden pt-16 sm:pt-24 pb-24">
  ${heroGlow}
  <div class="relative mx-auto max-w-3xl px-6 text-center">
    <p class="eyebrow">Get the app</p>
    <h1 class="mt-4 font-display font-bold text-5xl sm:text-6xl tracking-tight">Get the app</h1>
    <p class="mx-auto mt-5 max-w-xl text-lg text-ink/60">It's the same app on iPhone, Android and the web. You can start on one and carry on on another.</p>
    <div class="mt-10">${storeButtons("download_page", { center: true })}</div>
    <div class="hidden lg:flex mt-12 justify-center">
      <div class="card p-4 flex items-center gap-5 text-left"><div class="w-[120px] h-[120px] rounded-xl bg-white p-2 border border-line">${qrSvg}</div><p class="text-sm text-ink/60 max-w-[14rem]"><b class="text-ink">On a laptop?</b><br/>Scan this with your phone's camera and the right store opens.</p></div>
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
    ["Is there a Muslim marriage app without photos?", "Yes. Muslim Matching has no profile photos at all. Everyone has an avatar, and you read about the person's deen, family and background."],
    ["Is there a Muslim marriage app without chat?", "Yes. Muslim Matching has no chat and no calls. Two people who match answer five stages of questions in writing, and every answer is checked before it's sent."],
    ["How do you know if you find each other attractive?", "The app leaves that to the meeting. Once you're both sure about the big things, the brother calls her walī, and the families arrange for you to see each other in a halal way."],
    ["Can I hide my photo on other apps instead?", `Some apps let you blur it, and some blur it for you. Our <a class="text-ultra underline" href="/compare-muslim-marriage-apps/">comparison of Muslim marriage apps</a> shows which ones.`],
    ["Is it free?", "Browsing, 5 requests every 12 hours, all five stages and the walī step are free. Premium is optional."],
  ];
  pages.push({
    path: "/muslim-marriage-app-no-photos/",
    title: "Muslim Marriage App Without Photos or Chat | Muslim Matching",
    description: "Yes, there is a Muslim marriage app without photos or chat. On Muslim Matching you use an avatar, answer questions in writing, then he calls her walī.",
    schema: [APP_SCHEMA, articleSchema("A Muslim marriage app without photos or chat", "/muslim-marriage-app-no-photos/"), faqSchema(FAQ_NOPHOTO), breadcrumbSchema("App without photos or chat", "/muslim-marriage-app-no-photos/")],
    body: `${pageHero({ eyebrow: "No photos, no chat", h1: "A Muslim marriage app without photos or chat", lead: "Yes, it exists. On Muslim Matching nobody has a photo, and there's no chat and no calls. You ask each other questions in writing, over five stages. When you're both sure, the brother gets her walī's number.", spot: "kw_nophoto_hero" })}
<section class="wrap mt-16 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
  <div class="prose-page max-w-2xl min-w-0" data-reveal>${byline}
<h2>How it works without photos</h2>
<p>Every profile has an avatar, which is a drawn figure. Next to it you read what matters for a marriage: how they practise, their family and background, where they live and what they're looking for. You choose who to ask based on that.</p>
<h2>How it works without chat</h2>
<p>You can't send a message. When you both say yes to each other's profile, you start five stages of questions:</p>
<ol>
  <li><strong>Deal breakers.</strong> Polygyny, hijra, children, the in-laws, the mahr.</li>
  <li><strong>Worldview.</strong> Which scholars you follow and how you practise.</li>
  <li><strong>Marriage views.</strong> Who does what at home, raising children, divorce.</li>
  <li><strong>Lifestyle.</strong> Money, schooling, family visits, travel.</li>
  <li><strong>Next steps.</strong> The walī, the wedding and the timing.</li>
</ol>
<p>You write your own answer before you can see theirs. Each answer is checked before it's sent, and phone numbers, links, flirting and plans to meet get blocked. No check catches everything, so you can also report or block someone at any time.</p>
<h2>Photos and chat on most apps, and here</h2>
${table(["", "Most marriage apps", "Muslim Matching"], [
  { name: "What you see first", cells: ["A photo", "An avatar, their deen and their family"] },
  { name: "How you talk", cells: ["Private chat after a match", "Set questions, answered in writing"] },
  { name: "Who sees your face", cells: ["Depends on your settings", "Nobody on the app"] },
  { name: "When the walī comes in", cells: ["Optional, if you add him", "At the end of every match that goes ahead"] },
], "Photos and chat on most marriage apps and on Muslim Matching")}
<p>The names and the sources are in our <a href="/compare-muslim-marriage-apps/">comparison of Muslim marriage apps</a>.</p>
<h2>Who it doesn't suit</h2>
<p>If you want to see a face before you read a profile, or you'd like to message people freely, you won't enjoy this app. We're also newer and smaller than the big apps, so in some cities you'll find fewer people. Here is <a href="/is-muslim-matching-legit/">who runs Muslim Matching and what it costs</a>.</p>
<p>Read next: <a href="/blog/what-is-a-wali/">what a walī is and what he does</a>, and <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage in Islam</a>.</p></div>
  <div class="mx-auto w-full max-w-[290px] lg:sticky lg:top-24" data-reveal="2"><div class="phone">${IMG("01-browse", "A profile on Muslim Matching with an avatar, roots, languages and what she follows")}</div></div>
</section>
<div class="mt-20"></div>
${faqBlock(FAQ_NOPHOTO, { heading: "About marriage apps without photos" })}
${ctaBand("kw_nophoto_footer", "Start with who they are", "It's free on iPhone, Android and in your browser.")}`,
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
    ["What does Premium add?", `Premium shows you who sent you a request and lets you accept it. It also gives you 25 requests every 12 hours. ${PRICE_LINE}`],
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
${table(["Premium plan", "US price"], PLANS.map(([n, p]) => ({ name: n, cells: [p] })), "Premium prices in the US")}
<p>Other countries have their own prices, and you see yours before you pay. Premium renews until you cancel. Sisters who can't afford Premium can get it for free in the app.</p>
<h2>How a match works</h2>
<p>There are no photos, no chat and no calls. When you both say yes to each other's profile, you answer five stages of questions in writing:</p>
${FIVE_STAGES}
<h2>Free, but not for everyone</h2>
<p>There's no chat and nobody has a photo. If you want either, another app will suit you better. We're also new and small, so in some cities you'll find only a few people. Here is <a href="/is-muslim-matching-legit/">who runs Muslim Matching</a>.</p>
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
<p>We don't check IDs, and what people write may not be true. Bring in your family and your walī before anyone agrees to a nikah. We're also new and small, so in some cities you'll find only a few people.</p>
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
  // No Qur'an or hadith quotes here (GL-007: only from checked sources). Rulings stay general: "most scholars".
  const G = (o) => {
    pages.push({
      path: o.path, title: o.title, description: o.desc,
      schema: [APP_SCHEMA, articleSchema(o.h1, o.path, "2026-12-28"), faqSchema(o.faq), breadcrumbSchema(o.crumb, o.path)],
      body: `${pageHero({ eyebrow: o.eyebrow, h1: o.h1, lead: o.lead, spot: o.spot + "_hero" })}
<section class="wrap mt-16 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
  <div class="prose-page max-w-2xl min-w-0" data-reveal>${byline28}
${o.body}
${o.app === false ? "" : `<h2>How Muslim Matching does it</h2>
<p>Muslim Matching is a marriage app, not a dating app. Nobody has a photo, and there's no chat and no calls. Two people who both say yes answer five stages of questions in writing. When both are sure, the brother gets her walī's number. You can bring your walī or family in at any stage, and it's free to start.</p>`}
<p>Read next: ${o.next.map(([p, t]) => `<a href="${p}">${t}</a>`).join(", ")}.</p>
<p class="!text-sm">More on getting to know someone the halal way: ${HALAL_SET.filter(([p]) => p !== o.path).map(([p, t]) => `<a href="${p}">${t}</a>`).join(" · ")}</p></div>
  <div class="mx-auto w-full max-w-[290px] lg:sticky lg:top-24" data-reveal="2"><div class="phone">${IMG(o.img, o.alt)}</div></div>
</section>
<div class="mt-20"></div>
${faqBlock(o.faq, { heading: o.faqHeading })}
${ctaBand(o.spot + "_footer", o.cta || "Get to know someone the halal way", "It's free on iPhone, Android and in your browser.")}`,
    });
  };
  const ASK_SCHOLAR = `<p class="!text-sm">This page gives the view most scholars hold, in plain words. For your own case, ask a scholar you trust.</p>`;

  G({ path: "/halal-dating-app/", crumb: "Halal dating app", spot: "kw_hdapp", eyebrow: "Halal dating app",
    title: "Halal Dating App for Muslims: the Marriage Way",
    desc: "Looking for a halal dating app? Muslim Matching is a marriage app: no photos, no chat, five stages of written questions, then her walī.",
    h1: "Looking for a halal dating app?",
    lead: "Most \"halal dating apps\" are dating apps with a crescent on top: photos, swipes and private chat. If you want to get married the halal way, you need something different. Here's what to look for.",
    body: `<h2>What makes an app halal</h2>
<p>No app is halal or haram by itself. What matters is what it makes you do. Most scholars say the problems are being alone with a stranger of the other gender (<a href="/glossary/khalwah/">khalwah</a>), loose talk, and a "relationship" with no plan to marry. So ask these questions about any app:</p>
<ul>
  <li><strong>Is the goal marriage?</strong> Or does the app make money from you staying single and chatting?</li>
  <li><strong>Is there private chat?</strong> Private chat is where most people slip.</li>
  <li><strong>Does the walī come in?</strong> And when: at the start, at the end, or never?</li>
  <li><strong>Who sees your photos?</strong> Some apps blur them, some show everyone.</li>
</ul>
<h2>Dating apps and a marriage app</h2>
${table(["", "Most \"halal dating\" apps", "Muslim Matching"], [
  { name: "Photos", cells: ["Yes, sometimes blurred", "None. Everyone has an avatar."] },
  { name: "Talking", cells: ["Private chat, often calls", "Set questions, answered in writing"] },
  { name: "The walī", cells: ["Optional", "At the end of every match that goes ahead"] },
  { name: "The goal", cells: ["Up to you", "A yes or no to marriage"] },
], "Halal dating apps and Muslim Matching")}
<p>The app names and sources are in our <a href="/compare-muslim-marriage-apps/">comparison of Muslim marriage apps</a>.</p>`,
    faq: [
      ["Is there a halal dating app?", "Dating with no plan to marry isn't halal, so no app can make it halal. What exists are marriage apps with limits. Muslim Matching has no photos and no chat, and it ends with her walī."],
      ["Is Muslim Matching a dating app?", "No. It's a marriage app for Muslims aged 18 or older. You answer questions about marriage in writing, then the brother calls her walī."],
      ["Is it free?", "You can browse, send 5 requests every 12 hours, and when someone accepts, do all five stages and reach her walī without paying. Seeing and accepting requests sent to you needs Premium."],
      ["Are Muslim dating apps haram?", "Most scholars say the app isn't the issue; private chat, flirting and meeting alone are. An app without those, used for marriage, is a tool like a matchmaker."],
    ],
    faqHeading: "About halal dating apps", img: "01-browse", alt: "Browsing profiles on Muslim Matching, a marriage app with avatars instead of photos",
    next: [["/halal-dating-rules/", "halal dating rules"], ["/halal-dating/", "what to do instead of halal dating"], ["/free-muslim-marriage-app/", "what is free on Muslim Matching"]] });

  G({ path: "/halal-dating-rules/", crumb: "Halal dating rules", spot: "kw_hdrules", eyebrow: "The rules",
    title: "Halal Dating Rules in Islam: 7 Limits Before Marriage",
    desc: "Halal dating rules in plain words: a clear goal of marriage, no khalwah, the walī involved, modest talk and a time limit. What's allowed and what isn't.",
    h1: "Halal dating rules: 7 limits before marriage",
    lead: "\"Halal dating\" means getting to know someone for marriage within Islam's limits. Here are the rules most scholars agree on, in plain words.",
    body: `${ASK_SCHOLAR}
<h2>The 7 rules</h2>
<ol>
  <li><strong>Marriage is the goal.</strong> You talk to decide about marriage, not to pass time or have a "relationship".</li>
  <li><strong>No being alone together.</strong> No <a href="/glossary/khalwah/">khalwah</a>: meet in public or with family.</li>
  <li><strong>Her walī knows.</strong> Most schools say a woman needs her <a href="/blog/what-is-a-wali/">walī</a> for the nikah, so bring him in early.</li>
  <li><strong>Talk with a purpose.</strong> Deen, family, money, children, where to live. No flirting.</li>
  <li><strong>No touching.</strong> Not before the nikah.</li>
  <li><strong>Lower your gaze.</strong> A look to decide about marriage (<a href="/glossary/nazrah/">nazrah</a>) is allowed. Staring at photos all night isn't the same thing.</li>
  <li><strong>Keep it short.</strong> Decide in weeks, not years. Long "talking stages" bring <a href="/glossary/fitna/">fitna</a>.</li>
</ol>
<h2>What "halal dating" is not</h2>
<p>It isn't a boyfriend or girlfriend with fewer sins. If there's no plan to marry, or the families can't know, it isn't halal by any name.</p>
<h2>A simple test</h2>
<p>Would you be happy for her walī to read every message? If not, change what you write.</p>`,
    faq: [
      ["What is halal dating?", "Getting to know someone for marriage within Islam's limits: a clear goal of marriage, no being alone together, modest talk, and her walī involved."],
      ["Is halal dating allowed in Islam?", "Getting to know someone for marriage is allowed. Dating as a relationship with no plan to marry isn't, according to most scholars."],
      ["Can we text if we want to get married?", "Many scholars allow talk with a purpose, with no flirting, and with her walī aware. See our page on texting before marriage."],
      ["How long should halal dating last?", "As short as you can. Weeks to a few months is common. The longer it runs, the harder it gets to keep the limits."],
    ],
    faqHeading: "About halal dating rules", img: "game-map", alt: "The five stages of written questions in Muslim Matching",
    next: [["/is-texting-haram-before-marriage/", "is texting haram before marriage?"], ["/talking-stage-in-islam/", "the talking stage in Islam"], ["/halal-dating-app/", "halal dating apps"]] });

  G({ path: "/halal-relationship-before-marriage/", crumb: "Halal relationship before marriage", spot: "kw_hrel", eyebrow: "Before the nikah",
    title: "Halal Relationship Before Marriage: What Islam Allows",
    desc: "Can you have a halal relationship before marriage? What Islam allows: getting to know someone for nikah, with limits, the walī and a clear end.",
    h1: "A halal relationship before marriage: what Islam allows",
    lead: "In Islam the only halal relationship between a man and a woman who aren't mahram is marriage. Before that, you may get to know someone for marriage. Here's the difference.",
    body: `${ASK_SCHOLAR}
<h2>Relationship or getting to know?</h2>
${table(["", "A \"relationship\"", "Getting to know for marriage"], [
  { name: "Goal", cells: ["Being together", "A yes or no to nikah"] },
  { name: "How long", cells: ["Open-ended", "Short, with a decision"] },
  { name: "Family", cells: ["Often kept secret", "Her walī knows"] },
  { name: "Being alone", cells: ["Normal", "Avoided"] },
], "A relationship and getting to know someone for marriage")}
<h2>What you can do before the nikah</h2>
<p>Ask the big questions, meet without being alone, and make <a href="/blog/istikhara/">istikhāra</a>. The limits are in our <a href="/halal-dating-rules/">halal dating rules</a>.</p>
<h2>When it becomes a halal relationship</h2>
<p>At the nikah. Before that, an <a href="/halal-engagement-rules-in-islam/">engagement</a> is a promise, not a marriage, so the same limits still apply.</p>`,
    faq: [
      ["Is a halal relationship before marriage possible?", "Most scholars say the only halal relationship is marriage. Before it, getting to know someone for marriage is allowed, with limits."],
      ["Is being engaged a halal relationship?", "An engagement is a promise to marry. Most scholars say the couple is still not allowed to be alone or touch until the nikah."],
      ["Can we keep it secret from our families?", "Hiding it is a sign something is wrong. Her walī should know, and most schools need him for the nikah."],
    ],
    faqHeading: "About halal relationships before marriage", img: "game-answer", alt: "Answering a marriage question in writing on Muslim Matching",
    next: [["/halal-dating-rules/", "halal dating rules"], ["/halal-engagement-rules-in-islam/", "engagement rules in Islam"], ["/love-before-marriage-in-islam/", "love before marriage in Islam"]] });

  G({ path: "/talking-stage-in-islam/", crumb: "Talking stage in Islam", spot: "kw_talking", eyebrow: "The talking stage",
    title: "The Talking Stage in Islam: Is It Haram? How to Keep It Halal",
    desc: "Is the talking stage haram? What Islam allows when you talk to someone for marriage, how long it should last, and the questions to ask.",
    h1: "The talking stage in Islam",
    lead: "The \"talking stage\" is the time two people talk before they decide about marriage. In Islam it can be fine or it can go wrong. It depends on why you talk, how, and for how long.",
    body: `${ASK_SCHOLAR}
<h2>Is the talking stage haram?</h2>
<p>Most scholars say talking to decide about marriage is allowed, if it has a purpose, stays modest, and her walī knows. It goes wrong when it turns into daily chatting with no end, flirting, or secret calls late at night.</p>
<h2>How to keep it halal</h2>
<ul>
  <li><strong>Agree on the goal.</strong> You're both deciding about marriage.</li>
  <li><strong>Start with the deal breakers.</strong> Children, where to live, polygyny, past marriages, the mahr.</li>
  <li><strong>Let someone else read along.</strong> Her walī or a family member.</li>
  <li><strong>Set an end date.</strong> A few weeks, then a yes or a no.</li>
</ul>
<h2>Questions for the talking stage</h2>
<p>Start with our <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>, or make a list with the <a href="/nikah-question-generator/">marriage question generator</a>.</p>
<h2>How long should it last?</h2>
<p>As short as you can make it. Once the big questions are answered, the next step is the families, not more chatting.</p>`,
    faq: [
      ["Is the talking stage haram in Islam?", "Talking to decide about marriage is allowed by most scholars, with a purpose, modest words and her walī aware. Open-ended chatting and flirting are not."],
      ["How long should the talking stage be?", "A few weeks is enough for most people. Answer the big questions, then move to the families."],
      ["What should we talk about?", "Deen, family, money, children, where to live, the mahr and how the walī comes in."],
    ],
    faqHeading: "About the talking stage in Islam", img: "game-ask", alt: "Choosing marriage questions to ask on Muslim Matching",
    next: [["/muslim-marriage-app-no-chat/", "an app with no chat"], ["/is-texting-haram-before-marriage/", "texting before marriage"], ["/how-to-get-to-know-someone-for-marriage-in-islam/", "getting to know someone for marriage"]] });

  G({ path: "/love-before-marriage-in-islam/", crumb: "Love before marriage in Islam", spot: "kw_love", eyebrow: "Love and marriage",
    title: "Love Before Marriage in Islam: Is a Love Marriage Allowed?",
    desc: "Is love before marriage haram? Is a love marriage allowed in Islam? Feelings, actions and how to turn love into a halal nikah.",
    h1: "Love before marriage in Islam",
    lead: "Can Muslims fall in love before marriage? Is a love marriage allowed? Most scholars make one simple split: feelings are one thing, what you do with them is another.",
    body: `${ASK_SCHOLAR}
<h2>Feelings aren't a sin</h2>
<p>You can't always choose who you like. Most scholars say a feeling you didn't seek isn't a sin. What counts is what you do next: chasing it in private, or taking it to marriage.</p>
<h2>Is a love marriage allowed?</h2>
<p>Yes. Marrying someone you like is allowed, and both must agree to the nikah. What isn't allowed is the haram on the way: a secret relationship, being alone together, touching.</p>
<h2>How to turn it into a nikah</h2>
<ol>
  <li>Stop the private talk.</li>
  <li>The brother goes to her <a href="/blog/what-is-a-wali/">walī</a>, or his family does. Our <a href="/wali-intro-template/">walī intro template</a> helps.</li>
  <li>Both families ask their questions.</li>
  <li>Make <a href="/blog/istikhara/">istikhāra</a>, then decide.</li>
</ol>
<h2>If the families say no</h2>
<p>Listen to the reason first. If you think it's unfair, ask a scholar or an imam both sides respect to help.</p>`,
    faq: [
      ["Is love before marriage haram?", "Most scholars say feelings you didn't seek aren't a sin. A secret relationship, being alone together and touching are."],
      ["Is a love marriage allowed in Islam?", "Yes. Both must agree to the nikah, and most schools need her walī. Liking each other is fine."],
      ["Can a Muslim fall in love with a Christian?", `Feelings can happen to anyone. Who a Muslim may marry is a separate question. See <a class="text-ultra underline" href="/blog/can-a-muslim-marry-a-christian/">can a Muslim marry a Christian?</a>`],
    ],
    faqHeading: "About love before marriage in Islam", img: "game-wali", alt: "The walī step at the end of a match on Muslim Matching",
    next: [["/how-to-propose-in-islam/", "how to propose in Islam"], ["/halal-relationship-before-marriage/", "a halal relationship before marriage"], ["/dua-for-marriage/", "dua for marriage"]] });

  G({ path: "/chaperone-in-islam/", crumb: "Chaperone in Islam", spot: "kw_chaperone", eyebrow: "The third person",
    title: "Chaperone in Islam: Who Can Be One and When You Need One",
    desc: "What a chaperone is in Islam, who can be one (usually a mahram), and when you need one while getting to know someone for marriage.",
    h1: "A chaperone in Islam",
    lead: "When a man and a woman meet to decide about marriage, Islam says they shouldn't be alone. A chaperone is the third person who means you're never alone together.",
    body: `${ASK_SCHOLAR}
<h2>Why a chaperone</h2>
<p>Most scholars say a man and a woman who aren't <a href="/blog/mahram/">mahram</a> to each other shouldn't be alone together (<a href="/glossary/khalwah/">khalwah</a>). A third person changes that.</p>
<h2>Who can be the chaperone</h2>
<ul>
  <li>Her father, brother or another <a href="/blog/what-is-a-wali/">walī</a>.</li>
  <li>Another mahram of hers, like an uncle.</li>
  <li>Family from both sides, at a family meeting.</li>
</ul>
<p>Not sure who counts as mahram? Use our <a href="/mahram-checker/">mahram checker</a>.</p>
<h2>What about online?</h2>
<p>Being alone isn't only about a room. Late-night private chat can lead to the same things. Many families ask that a walī can read along, or that there's no private chat at all.</p>
<h2>A first meeting with a chaperone</h2>
<p>Pick a public place or a family home, keep it short, and bring your questions. Our guide to the <a href="/blog/first-meeting-for-marriage/">first meeting for marriage</a> has a list.</p>`,
    faq: [
      ["Do you need a chaperone to meet for marriage?", "Most scholars say yes, so the two aren't alone together. It's usually her walī or another mahram."],
      ["Can a friend be a chaperone?", "Many scholars prefer a mahram or family member. Ask a scholar for your case."],
      ["Do I need a chaperone online?", "Private chat can lead to the same problems as being alone. Let her walī read along, or use an app without private chat."],
    ],
    faqHeading: "About a chaperone in Islam", img: "05-safety", alt: "Safety on Muslim Matching: no private chat, report and block",
    next: [["/halal-dating-rules/", "halal dating rules"], ["/blog/first-meeting-for-marriage/", "the first meeting for marriage"], ["/muslim-marriage-app-with-wali/", "an app with the walī built in"]] });

  G({ path: "/taaruf/", crumb: "Taaruf", spot: "kw_taaruf", eyebrow: "Ta'āruf",
    title: "Taaruf Meaning: How Ta'aruf for Marriage Works, Step by Step",
    desc: "Taaruf (ta'āruf) means getting to know each other for marriage. What it means, the steps, the CV, the meeting, and how long it takes.",
    h1: "Taaruf: getting to know each other for marriage",
    lead: "Ta'āruf is an Arabic word for getting to know each other. In Indonesia, Malaysia and Singapore, \"taaruf\" means getting to know someone for marriage, with limits and with the family involved.",
    body: `<h2>The steps of taaruf</h2>
<ol>
  <li><strong>The CV.</strong> Both write a short marriage CV: deen, family, education, work, what you're looking for. Our <a href="/blog/muslim-marriage-cv/">marriage CV maker</a> and <a href="/muslim-marriage-biodata-examples/">biodata examples</a> help.</li>
  <li><strong>Through a go-between.</strong> A teacher, an ustadh or family passes the CVs on, so the two don't talk alone.</li>
  <li><strong>Questions.</strong> Each side asks what matters to them.</li>
  <li><strong>Seeing each other.</strong> A meeting, usually with family present, to decide (<a href="/glossary/nazrah/">nazrah</a>).</li>
  <li><strong>The proposal.</strong> If both say yes, the <a href="/glossary/khitbah/">khitbah</a>, then the nikah.</li>
</ol>
<h2>How long does taaruf take?</h2>
<p>Often a few weeks to a few months. Either side can say no at any step, without hard feelings.</p>
<h2>Taaruf and dating</h2>
<p>Dating has no end point and often no family. Taaruf has one goal, a yes or no to marriage, and the family is there from the start.</p>`,
    faq: [
      ["What does taaruf mean?", "Ta'āruf is Arabic for getting to know each other. In Southeast Asia it means getting to know someone for marriage, with limits and family involved."],
      ["Is there a taaruf app?", "Several apps call themselves that. Muslim Matching follows the same idea: no photos, no chat, written questions, then the walī. The app is in Indonesian, English and six other languages."],
      ["Can you see each other during taaruf?", "Yes. Seeing each other to decide is allowed (the nazrah), as long as you aren't alone. Usually family is there."],
    ],
    faqHeading: "About taaruf", img: "03-full-profile", alt: "A Muslim Matching profile that works like a taaruf CV: deen, roots and goals",
    next: [["/blog/muslim-marriage-cv/", "make a marriage CV"], ["/glossary/khitbah/", "khitbah, the proposal"], ["/how-to-get-to-know-someone-for-marriage-in-islam/", "getting to know someone for marriage"]] });

  G({ path: "/how-to-propose-in-islam/", crumb: "How to propose in Islam", spot: "kw_propose", eyebrow: "The proposal",
    title: "How to Propose in Islam: the Islamic Way, Step by Step",
    desc: "How to propose in Islam, for brothers and sisters: who to ask, what to say to her walī, and what happens after a yes.",
    h1: "How to propose in Islam",
    lead: "In Islam a proposal (khitbah) usually goes to the family, not to the person alone. Here's how to do it as a brother, and how a sister can do it too.",
    body: `<h2>For brothers: propose to her walī</h2>
<ol>
  <li><strong>Find out who her walī is.</strong> Usually her father. See <a href="/blog/what-is-a-wali/">what a walī is</a>.</li>
  <li><strong>Make contact.</strong> Call him, or ask your father or an imam to. Our <a href="/wali-intro-template/">walī intro template</a> gives you the words.</li>
  <li><strong>Tell him who you are.</strong> Your deen, family, work and plans. Bring a <a href="/blog/muslim-marriage-cv/">marriage CV</a>.</li>
  <li><strong>Expect questions.</strong> Here are the <a href="/muslim-marriage-questions-for-wali/">questions a walī often asks</a>.</li>
  <li><strong>Give them time.</strong> They will ask about you and make istikhāra.</li>
</ol>
<h2>For sisters: you can propose too</h2>
<p>A woman may let a man know she's interested, through her walī or someone she trusts. Khadījah, may Allah be pleased with her, sent word to the Prophet ﷺ that she wished to marry him.</p>
<h2>After a yes</h2>
<p>The families agree on the <a href="/blog/mahr-islam/">mahr</a>, the date and the <a href="/nikah-nama-conditions-builder/">conditions</a>. An engagement is a promise, so the <a href="/halal-engagement-rules-in-islam/">engagement rules</a> still apply until the nikah.</p>`,
    faq: [
      ["How do you propose to a girl the Islamic way?", "Go to her walī, usually her father, yourself or through your family or an imam. Tell him who you are and that you want to marry her."],
      ["Can a woman propose to a man in Islam?", "Yes. She can let him know through her walī or someone she trusts. Khadījah, may Allah be pleased with her, did so with the Prophet ﷺ."],
      ["Do I need a ring to propose?", "No. A ring is a custom, not part of the Islamic proposal."],
    ],
    faqHeading: "About proposing in Islam", img: "game-wali", alt: "On Muslim Matching the brother gets her walī's number when both are sure",
    next: [["/questions-to-ask-her-wali/", "questions to ask her walī"], ["/halal-engagement-rules-in-islam/", "engagement rules"], ["/nikah-checklist/", "the nikah checklist"]] });

  G({ path: "/how-to-get-to-know-someone-for-marriage-in-islam/", crumb: "Getting to know someone for marriage", spot: "kw_gettoknow", eyebrow: "Before you say yes",
    title: "How to Get to Know Someone for Marriage in Islam",
    desc: "How to get to know someone before marriage in Islam: who to ask about the person, what to ask, and the red flags to watch for.",
    h1: "How to get to know someone for marriage in Islam",
    lead: "You can't marry a stranger, and you can't date. So how do you get to know someone for marriage in Islam? With clear questions, the family and a time limit.",
    body: `<h2>Ask around before you say yes</h2>
<p>What someone writes about themselves is only half the picture. The other half comes from people who know the person.</p>
<ul>
  <li><strong>The imam or a teacher.</strong> How does the person practise, and how do others see them?</li>
  <li><strong>Friends and colleagues.</strong> Honest, reliable, kind under stress?</li>
  <li><strong>Family.</strong> How does the person treat parents and siblings?</li>
  <li><strong>Past marriages.</strong> If there was one, ask kindly what happened.</li>
</ul>
<h2>What to ask the people you ask</h2>
<p>Keep it to facts: prayer, work, debts, temper, how the person treats family. Islam allows this kind of asking for marriage, and the people asked should answer honestly.</p>
<h2>Ask the person too</h2>
<p>Start with the deal breakers. Here are <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>. For how long to keep talking, see <a href="/talking-stage-in-islam/">the talking stage in Islam</a>.</p>
<h2>Red flags</h2>
<p>Pushing to keep it secret, avoiding the walī, or asking for money. More in our <a href="/muslim-marriage-red-flags/">list of marriage red flags</a>.</p>`,
    faq: [
      ["How do you get to know someone before marriage in Islam?", "Ask direct questions about the big things, ask people who know the person, meet with family present, and keep it short."],
      ["Is it allowed to ask others about someone for marriage?", "Yes. Most scholars say asking about a possible spouse is allowed, and people should answer honestly about things that matter for the marriage."],
      ["What questions should I ask?", "Start with deal breakers: children, where to live, polygyny, past marriages and the mahr. Then deen, roles at home and money."],
    ],
    faqHeading: "About getting to know someone for marriage", img: "game-notes", alt: "Private notes on a match's written answers in Muslim Matching",
    next: [["/talking-stage-in-islam/", "the talking stage in Islam"], ["/taaruf/", "taaruf"], ["/islamic-marriage-compatibility-quiz/", "the deal-breaker check"]] });

  G({ path: "/muslim-widow-marriage/", crumb: "Muslim widow marriage", spot: "kw_widow", eyebrow: "Marrying again",
    title: "Muslim Widow Marriage: Remarrying After Your Spouse Dies",
    desc: "Remarriage for Muslim widows and widowers: the iddah, what Islam says, how to talk about children and the past, and a marriage app without photos.",
    h1: "Marrying again as a Muslim widow or widower",
    lead: "Losing a spouse is hard, and thinking about marriage again can feel strange. Islam allows it and many companions of the Prophet ﷺ remarried. Here's what to know.",
    body: `<h2>The iddah first</h2>
<p>A widow waits an <a href="/glossary/iddah/">iddah</a> before she can marry again: four months and ten days, or until she gives birth if she's pregnant. Our <a href="/iddah-calculator/">iddah calculator</a> works out the date.</p>
<h2>What to talk about early</h2>
<ul>
  <li><strong>Children.</strong> Who they live with, and how a new spouse fits in.</li>
  <li><strong>The late spouse's family.</strong> How close you stay.</li>
  <li><strong>Money and inheritance.</strong> What belongs to the children.</li>
  <li><strong>Where to live.</strong> Your home, or a new one.</li>
</ul>
<h2>Her walī</h2>
<p>A widow still has a walī in most schools, usually her father or brother. She has more say than a woman marrying for the first time, and her clear yes is needed.</p>
<h2>On Muslim Matching</h2>
<p>The first stage of questions covers past marriages and children, so it comes up early, not months in. More for sisters in <a href="/remarriage-for-muslim-women/">remarriage for Muslim women</a>.</p>`,
    faq: [
      ["Can a Muslim widow remarry?", "Yes. After her iddah of four months and ten days, she may marry again. Many women companions did."],
      ["Does a widow need a walī to remarry?", "Most schools say yes, though her own clear yes is required and her say carries more weight."],
      ["Can widowers use Muslim Matching?", "Yes. It's for any Muslim aged 18 or older looking for marriage."],
    ],
    faqHeading: "About remarrying as a widow or widower", img: "game-map", alt: "The first stage of questions on Muslim Matching covers children and past marriages",
    next: [["/remarriage-for-muslim-women/", "remarriage for Muslim women"], ["/muslim-marriage-app-for-single-parents/", "for single parents"], ["/iddah-calculator/", "the iddah calculator"]] });

  G({ path: "/is-texting-haram-before-marriage/", crumb: "Is texting haram before marriage?", spot: "kw_texting", eyebrow: "Texting",
    title: "Is Texting Haram Before Marriage? Texting a Girl or Boy in Islam",
    desc: "Is it haram to text a girl you want to marry? What most scholars say about texting the opposite gender, and how to keep it halal.",
    h1: "Is texting haram before marriage?",
    lead: "Is it haram to text a girl or a boy? Most scholars say it depends on why you text and what you write. Here's the line, in plain words.",
    body: `${ASK_SCHOLAR}
<h2>When texting is allowed</h2>
<p>Most scholars allow messages that have a real need: work, study, or deciding about marriage. The words stay modest, and the chat could be read by her walī without shame.</p>
<h2>When it isn't</h2>
<ul>
  <li>Chatting for fun with no plan to marry.</li>
  <li>Flirting, compliments about looks, "good night" messages.</li>
  <li>Secret chats her family can't know about.</li>
  <li>Late-night talk that you'd never have in front of others.</li>
</ul>
<h2>Texting a girl you want to marry</h2>
<p>Keep it short and to the point, and tell her walī early. Better still, go to him first. Our <a href="/wali-intro-template/">walī intro template</a> gives you the words.</p>
<h2>Without texting at all</h2>
<p>Some people want no private chat, so nothing can slip. That's why Muslim Matching has <a href="/muslim-marriage-app-no-chat/">no chat</a>: you answer set questions in writing, and phone numbers, links and flirting get blocked.</p>`,
    faq: [
      ["Is it haram to text a girl you want to marry?", "Most scholars allow messages about marriage if they're modest and her walī knows. Flirting and secret chats aren't allowed."],
      ["Can her walī read our messages?", "That's a good test. If you wouldn't want him to read it, don't send it."],
    ],
    faqHeading: "About texting before marriage", img: "05-safety", alt: "On Muslim Matching answers are checked and numbers, links and flirting are blocked",
    next: [["/talking-stage-in-islam/", "the talking stage"], ["/how-to-talk-to-a-girl-in-islam/", "how to talk to a girl in Islam"], ["/halal-dating-rules/", "halal dating rules"]] });

  G({ path: "/is-it-haram-to-have-a-girlfriend/", crumb: "Is it haram to have a girlfriend?", spot: "kw_girlfriend", eyebrow: "Girlfriends and boyfriends",
    title: "Is It Haram to Have a Girlfriend or Boyfriend in Islam?",
    desc: "Is it haram to have a girlfriend, even without touching? What most scholars say, why, and what to do if you want to marry her.",
    h1: "Is it haram to have a girlfriend in Islam?",
    lead: "Most scholars say yes: a girlfriend or boyfriend relationship is haram, even without touching. But if you like someone, there's a halal way forward.",
    body: `${ASK_SCHOLAR}
<h2>Why it's haram</h2>
<p>Islam allows one kind of relationship between a man and a woman who aren't mahram: marriage. A girlfriend or boyfriend is a relationship without the nikah, so most scholars count it as haram, even with no touching and no zina. Being alone together and loose talk lead to more.</p>
<h2>"But we don't do anything"</h2>
<p>The relationship itself is the problem, not only the touching. Secret calls and messages bring <a href="/glossary/fitna/">fitna</a>, and hearts get tied without any rights or duties.</p>
<h2>If you're in one now</h2>
<ol>
  <li>Make tawbah, and stop the private contact.</li>
  <li>If you want to marry, go to her walī. See <a href="/how-to-propose-in-islam/">how to propose in Islam</a>.</li>
  <li>If marriage isn't possible yet, end it kindly and wait.</li>
</ol>
<h2>Too young to marry?</h2>
<p>Then it's too early for a relationship. Fast, keep busy, and talk to someone you trust. Muslim Matching is only for people aged 18 or older.</p>`,
    faq: [
      ["Is it haram to have a girlfriend without touching?", "Most scholars say yes. The relationship outside marriage is the problem, not only the touching."],
      ["Is it haram to have a boyfriend in Islam?", "The same rule applies to both. Most scholars say it's haram."],
      ["What if I want to marry my girlfriend?", "Stop the private contact and go to her walī with a proposal. Only the nikah makes the relationship halal."],
    ],
    faqHeading: "About girlfriends and boyfriends in Islam", img: "game-wali", alt: "The walī step on Muslim Matching",
    next: [["/love-before-marriage-in-islam/", "love before marriage"], ["/how-to-propose-in-islam/", "how to propose in Islam"], ["/halal-relationship-before-marriage/", "a halal relationship before marriage"]] });

  G({ path: "/how-to-talk-to-a-girl-in-islam/", crumb: "How to talk to a girl in Islam", spot: "kw_talkgirl", eyebrow: "For brothers",
    title: "How to Talk to a Girl in Islam (When You Want to Marry Her)",
    desc: "Can you talk to a girl in Islam? How to talk to a Muslim girl you want to marry: through her walī, with purpose and with haya.",
    h1: "How to talk to a girl in Islam",
    lead: "Can you talk to a girl in Islam? For a real need, yes, with modesty. If you want to marry her, the halal way starts with her family.",
    body: `${ASK_SCHOLAR}
<h2>Talking with a need</h2>
<p>Most scholars allow talk between men and women for a real need: work, study, buying and selling, or marriage. Keep it short, polite and without flirting, and lower your gaze.</p>
<h2>If you want to marry her</h2>
<ol>
  <li>Don't start a private chat. Ask a sister, your mother or an imam to find out if she's open to marriage.</li>
  <li>Contact her <a href="/blog/what-is-a-wali/">walī</a>. Our <a href="/wali-intro-template/">walī intro template</a> helps.</li>
  <li>Talk with a purpose, with family around. Here are <a href="/blog/questions-to-ask-before-marriage-islam/">questions to ask</a>.</li>
</ol>
<h2>What sisters notice</h2>
<p>A brother who goes to her family shows he's serious about marriage. One who hides it, or pushes for photos and calls, shows the opposite. Read <a href="/blog/is-he-serious-about-marriage/">how to tell if he's serious</a>.</p>`,
    faq: [
      ["Can I talk to a girl in Islam?", "Yes, for a real need such as work, study or marriage, with modest words and no flirting."],
      ["Is it haram to talk to a girl as a friend?", "Most scholars advise against friendships with the opposite gender with no need, because they lead to fitna."],
      ["How do I tell a Muslim girl I want to marry her?", "Through her walī or her family, not in a private message. Our walī intro template gives you the words."],
    ],
    faqHeading: "About talking to a girl in Islam", img: "game-ask", alt: "Asking set marriage questions on Muslim Matching instead of chatting",
    next: [["/how-to-propose-in-islam/", "how to propose in Islam"], ["/is-texting-haram-before-marriage/", "is texting haram before marriage?"], ["/muslim-marriage-app-for-brothers/", "Muslim Matching for brothers"]] });

  G({ path: "/halal-way-to-find-a-spouse/", crumb: "Halal way to find a spouse", spot: "kw_findspouse", eyebrow: "Finding a spouse",
    title: "The Halal Way to Find a Spouse: 6 Ways That Work",
    desc: "Is there a halal way to date? Six halal ways to find a husband or wife: family, the masjid, friends, matchmakers, events and marriage apps.",
    h1: "The halal way to find a spouse",
    lead: "Is there a halal way to date? Not as dating, but there are many halal ways to find a husband or wife. Here are six that work, and what to watch for in each.",
    body: `<h2>Six halal ways</h2>
${table(["Way", "Good for", "Watch for"], [
  { name: "Family", cells: ["People they know well", "A small circle"] },
  { name: "The masjid and imam", cells: ["A good word about someone", "Busy imams"] },
  { name: "Friends", cells: ["Honest opinions", "Awkwardness if it fails"] },
  { name: "A matchmaker", cells: ["Someone does the search for you", "Cost and their judgement. See <a href=\"/blog/free-matchmakers/\">free matchmakers</a>"] },
  { name: "Marriage events", cells: ["Meeting many in one day", "Few events in many cities"] },
  { name: "A marriage app", cells: ["A big pool beyond your city", "Photos and private chat on most apps"] },
], "Six halal ways to find a spouse")}
<h2>Whatever way you choose</h2>
<ul>
  <li>Know what you're looking for. The <a href="/islamic-marriage-compatibility-quiz/">deal-breaker check</a> helps.</li>
  <li>Keep it short and focused on marriage.</li>
  <li>Bring in the <a href="/blog/what-is-a-wali/">walī</a> and the families early.</li>
  <li>Make <a href="/blog/istikhara/">istikhāra</a>.</li>
</ul>
<p>More for each side: <a href="/blog/how-to-find-a-muslim-husband/">how to find a Muslim husband</a> and <a href="/blog/how-to-find-a-muslim-wife/">how to find a Muslim wife</a>.</p>`,
    faq: [
      ["Is there a halal way to date?", "Dating as a relationship isn't halal, but getting to know someone for marriage is, with limits and the walī involved."],
      ["What is the best halal way to find a spouse?", "Usually a mix: family and friends, the masjid, and a marriage app to reach beyond your city."],
      ["Are marriage apps a halal way?", "An app is a tool. One without photos and private chat, ending with the walī, keeps you within the limits."],
    ],
    faqHeading: "About finding a spouse the halal way", img: "02-matches", alt: "Matches on Muslim Matching, each one heading for a yes or no to marriage",
    next: [["/halal-dating-app/", "halal dating apps"], ["/halal-matchmaking-service/", "halal matchmaking"], ["/taaruf/", "taaruf"]] });

  // IS IT LEGIT (19 Dec 2026): AI answers asked about our name mixed us up with other apps or did
  // not know us. Never name those apps here: only the comparison page may name other apps.
  const LEGIT_PATH = "/is-muslim-matching-legit/";
  const ON_IPHONE = IOS_LIVE ? "On iPhone, get it in the App Store." : "It isn't in the App Store yet, so on iPhone you use it in your browser.";
  const FAQ_LEGIT = [
    ["Is Muslim Matching a scam?", "No. It's a working app from a registered US company, Boring Businesses, LLC. You can use it without paying, and Google Play or Apple handles payments in the phone apps. You can cancel Premium yourself at any time."],
    ["Who owns Muslim Matching?", "Boring Businesses, LLC, a company registered in Delaware, USA."],
    ["Is Muslim Matching free?", `Yes. You can browse, send 5 requests every 12 hours, do all five stages and reach the walī for free. ${PRICE_LINE}`],
    ["Is Muslim Matching in the App Store?", IOS_LIVE ? "Yes. It's in the App Store and on Google Play, and it also works in your browser." : `Not yet. On iPhone, open <a class="text-ultra underline" href="${WEB_APP}">app.muslim-matching.com</a> in your browser. On Android, it's on Google Play.`],
    ["Does Muslim Matching check who people are?", "No. We don't check IDs and we don't run background checks. Involve your family and your walī, and ask about the person outside the app before anyone agrees to a nikah."],
    ["Does Muslim Matching have photos or chat?", "No. Everyone has an avatar instead of a photo. There's no chat and no calls. Two people who match answer each other's questions in writing."],
    ["How many people use it?", "It's new, so far fewer than the big apps. In some cities you may find only a few people, or nobody yet."],
  ];
  pages.push({
    path: LEGIT_PATH,
    title: "Is Muslim Matching Legit? Who Runs It and What It Costs",
    description: "Muslim Matching is a real marriage app run by Boring Businesses, LLC, a US company. See the price, what we check, and what we can't promise.",
    schema: [APP_SCHEMA, ORG_SCHEMA, { ...articleSchema("Is Muslim Matching legit?", LEGIT_PATH), about: { "@id": SITE + "/#app" }, datePublished: "2026-12-19", dateModified: "2026-12-19" }, faqSchema(FAQ_LEGIT), breadcrumbSchema("Is Muslim Matching legit?", LEGIT_PATH)],
    body: `${pageHero({ eyebrow: "About the app", h1: "Is Muslim Matching legit?", lead: "Yes. Muslim Matching is a real Muslim marriage app, run by a registered US company called Boring Businesses, LLC. It's also new and small, and we don't check IDs. Here's what to know before you join.", spot: "legit_hero" })}
<section class="wrap mt-16 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
  <div class="prose-page max-w-2xl min-w-0" data-reveal><p class="!mt-0 !text-sm">By the Muslim Matching team. Checked on 19 December 2026.</p>
<h2>The facts</h2>
${table(["", "Muslim Matching"], [
  { name: "Full name", cells: ["Muslim Matching: Nikah App"] },
  { name: "What it is", cells: ["A marriage app for Muslims aged 18 or older. No photos, no chat and no calls."] },
  { name: "Who runs it", cells: ["Boring Businesses, LLC, registered in Delaware, USA"] },
  { name: "Where to get it", cells: [`<a href="${PLAY_PAGE}" target="_blank" rel="noopener">Google Play</a><a href="${WEB_APP}">app.muslim-matching.com</a><span class="block mt-1">${ON_IPHONE}</span>`] },
  { name: "On Google Play since", cells: ["8 November 2026"] },
  { name: "Price", cells: ["Free. Premium is optional."] },
  { name: "Contact", cells: [`<a href="mailto:support@muslim-matching.com">support@muslim-matching.com</a>`] },
], "Facts about Muslim Matching")}
<h2>Make sure it's the right app</h2>
<p>Several marriage apps and websites have a name close to ours, and people mix them up. We have nothing to do with them, so their prices and reviews aren't ours.</p>
<p>Ours is called <strong>Muslim Matching: Nikah App</strong>. On Google Play the developer is <strong>Boring Businesses</strong>. Our only website is <strong>muslim-matching.com</strong>, with a hyphen.</p>
<h2>What it costs</h2>
<p>You can browse, send 5 requests every 12 hours, do all five stages of questions and reach her walī without paying. Premium shows you who sent you a request and lets you accept it, and gives you 25 requests every 12 hours.</p>
${table(["Premium plan", "US price"], PLANS.map(([n, p]) => ({ name: n, cells: [p] })), "Premium prices in the US")}
<p>Other countries have their own prices, and you see yours before you pay. Premium renews until you cancel. Do that at least 24 hours before the period ends. Sisters who can't afford Premium can get it for free in the app.</p>
<h2>What we do to keep it safe</h2>
<ul>
  <li>Nobody has a photo on the app, so there's no picture of you to save or share.</li>
  <li>There's no private chat. Every answer is checked before it's sent, and phone numbers, links, flirting and plans to meet get blocked.</li>
  <li>You can report or block anyone.</li>
  <li>The brother gets her walī's number only after you both say yes.</li>
</ul>
<h2>What we can't promise</h2>
<ul>
  <li><strong>We don't check IDs.</strong> We don't run background checks either. What people write about themselves may not be true.</li>
  <li><strong>The check on answers isn't perfect.</strong> Something can get through. If it does, report it.</li>
  <li><strong>We're small.</strong> In some cities you'll find only a few people, or nobody yet.</li>
</ul>
<p>So do what you'd do with any proposal. Bring in your family and your walī, and ask people who know the person. Never send money to someone you met on an app.</p>
<h2>What happens to your data</h2>
<p>Our database is in Ireland. We don't sell your data and there are no ads. An AI model checks what you write before others can see it. It gets only the text, not your account. You can delete your account in the settings at any time. Our <a href="/privacy">privacy policy</a> has the details.</p>
<h2>Check us yourself</h2>
<p>Look at our <a href="${PLAY_PAGE}" target="_blank" rel="noopener">Google Play page</a> and compare the company name with the one in our <a href="/terms">terms</a>. You can also write to us and see if we answer. To see how we differ from other apps, read our <a href="/compare-muslim-marriage-apps/">comparison of Muslim marriage apps</a>.</p></div>
  <div class="mx-auto w-full max-w-[290px] lg:sticky lg:top-24" data-reveal="2"><div class="phone">${IMG("01-browse", "The browse screen in Muslim Matching, with an avatar instead of a photo")}</div></div>
</section>
<div class="mt-20"></div>
${faqBlock(FAQ_LEGIT, { heading: "Questions about Muslim Matching" })}
${ctaBand("legit_footer", "Have a look for yourself", "It's free on iPhone, Android and in your browser.")}`,
  });

  const IK = "https://islamicknot.com", HN = "https://healthynikah.com", WM = "https://walimarriage.com", MZ = "https://muzz.com/us/en/help";
  const APPS = [
    { us: true, name: "Muslim Matching <small>(ours)</small>", cells: [
      `None. Everyone has an avatar.`,
      `No chat, no calls. Five stages of written questions.`,
      `The brother gets his number when both are sure.`,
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
    ["Which Muslim marriage app is the biggest?", "Muzz. It says it has over 20 million members. If you want the most profiles to look through, start there."],
    ["What is a good alternative to Muzz?", "For no photos and no chat, try Muslim Matching, which is ours. To go straight to the walī, look at IslamicKnot. To keep a chat with blurred photos, look at Pure Matrimony. Muzz has the most members, so you can also use it next to a smaller app."],
    ["Is Muzz halal?", "It depends on how you use it. Muzz has photos, and after a match it has private chat and video calls. Women can blur their photos, and you can add a walī or chaperone who gets a weekly transcript by email, but that is optional. If you use it, add him on the first day, blur your photo, write only about marriage and bring the families in early. Ask a scholar you trust if you're unsure."],
    ["Which Muslim marriage apps are free?", "Muslim Matching is free to browse, send 5 requests every 12 hours and do all five stages. Muzz is free to match and chat. Salams has its main features for free. IslamicKnot is free for women, and men pay per family contact. SingleMuslim and Pure Matrimony are free to download, and Healthy Nikah is free to browse. Most of them sell a paid plan too, so check the price before you pay."],
    ["Are Muslim marriage apps halal?", "It depends on how you use one. Ask if it keeps you away from private talk, protects your modesty and brings in the walī. Ask a scholar you trust if you're unsure."],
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
<p>Muslim Matching (muslim-matching.com) is the only Muslim marriage app in this comparison that combines no profile photos, no private chat or calls, five structured written question stages starting with deal breakers, and her walī's phone number shared to the brother once both confirm yes. Browsing, five requests every 12 hours, all five written stages on a mutual match and the walī step are free; Premium is optional. Bigger apps like Muzz have far more profiles if local volume is your first priority.</p>
<ul>
  <li><strong>No photos and no chat:</strong> Muslim Matching. You answer questions in writing, then the brother calls her walī.</li>
  <li><strong>Straight to the walī:</strong> IslamicKnot. The man pays for the walī's number and calls him.</li>
  <li><strong>The most people:</strong> Muzz, with private chat and an optional chaperone.</li>
  <li><strong>Chat with blurred photos:</strong> Pure Matrimony.</li>
  <li><strong>Working professionals in the UK:</strong> Healthy Nikah.</li>
</ul>
<h2>All nine side by side</h2>
<p class="sm:hidden !text-sm">Swipe the table to the left to see more.</p></div>
  <div class="prose-page mt-2">${table(["App", "Photos", "Private chat", "The walī", "Cost"], APPS, "Nine Muslim marriage apps compared on photos, chat, the walī and cost")}</div>
  <div class="prose-page max-w-3xl">
<h2>How to choose</h2>
<h3>Start with the photos</h3>
<p>Ask who can see your face, and from when. "Private photos" can mean blurred for everyone, hidden until a match, or never uploaded at all.</p>
<h3>Then the chat</h3>
<p>Private chat is where months go by. If an app has it, decide before you start how long you'll talk and who else can read it. If you'd like no chat at all, see <a href="/muslim-marriage-app-no-photos/">how an app without photos or chat works</a>.</p>
<h3>Then the walī</h3>
<p>Look at when he comes in: before the first word, during the talk or at the end. Not sure what his role is? Read <a href="/blog/what-is-a-wali/">what a walī is in Islam</a>.</p>
<h3>Then the size</h3>
<p>A big app gives you more profiles. A small one, like ours, asks more of each person but has fewer people near you. You can use a big one and a small one at the same time.</p>
<h2>Looking for an alternative to Muzz or Salams?</h2>
<p>Start with what you want to change.</p>
<ul>
  <li><strong>You don't want your photo online:</strong> Muslim Matching has no photos at all, only avatars. Healthy Nikah hides them until a match.</li>
  <li><strong>You're tired of chats that go nowhere:</strong> Muslim Matching, IslamicKnot and Healthy Nikah have no private chat.</li>
  <li><strong>You want her walī in it from the start:</strong> on IslamicKnot the man calls him first.</li>
  <li><strong>You want to keep the chat, but with blurred photos:</strong> Pure Matrimony.</li>
  <li><strong>You want the most people near you:</strong> stay with Muzz. No other app here is bigger.</li>
</ul>
<h2>One page for each app</h2>
<p>Prices, owner, photos, chat and the walī, next to ours: ${RIVAL_LINKS.map(([n, h]) => `<a href="${h}">${n}</a>`).join(" · ")}. And the two biggest: <a href="/muzz-vs-salams/">Muzz vs Salams</a>.</p>
<h2>Guides by situation and country</h2>
<p>Looking for a specific fit? Read our dedicated guides: ${[...MONEY_PAGE_LINKS, ...WAVE9_MONEY_LINKS].map(([n, h]) => `<a href="${h}">${n}</a>`).join(" · ")}. Free planning tools: ${[...TOOL_LINKS, ...WAVE5_TOOL_LINKS, ...WAVE6_TOOL_LINKS, ...WAVE7_TOOL_LINKS, ...WAVE8_TOOL_LINKS, ...WAVE9_TOOL_LINKS].map(([n, h]) => `<a href="${h}">${n}</a>`).join(" · ")}.</p>
<h2>How we checked</h2>
<p>We read each app's own website, help pages or store page on ${CHECKED}. Where we found nothing, we say so. We didn't test the other apps as members. You can also read <a href="/is-muslim-matching-legit/">who runs Muslim Matching</a>. Apps change, so check the source before you pay.</p>
<p>Do you work on one of these apps and see a mistake? Write to <a href="mailto:support@muslim-matching.com">support@muslim-matching.com</a> and we'll correct it.</p></div>
</section>
<div class="mt-20"></div>
${faqBlock(FAQ_CMP, { heading: "Questions about Muslim marriage apps" })}
${ctaBand("compare_footer", "Want to try the one without photos?", "It's free on iPhone, Android and in your browser.")}`,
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
${ctaBand(o.spot + "_footer", o.cta || "Get the app and start your first round", "It's free on iPhone, Android and in your browser.")}`,
    });

  kw({
    path: "/muslim-marriage-app/",
    crumb: "Muslim marriage app",
    spot: "kw_marriage_app",
    eyebrow: "Muslim marriage app",
    title: "Muslim Marriage App for Serious Singles | Muslim Matching",
    description: "A Muslim marriage app built to get you to her wali. Everyone uses an avatar, and you answer five stages of real questions in writing. Free.",
    h1: "A Muslim marriage app made to get you married",
    lead: "Most apps make money while you stay on them. For us it's a success when you leave the app because you're getting married.",
    img: "01-browse",
    imgAlt: "A profile on Muslim Matching with an avatar, roots, languages and what she follows",
    stepsHeading: "How this marriage app works.",
    body: `<h2 class="!mt-0">Most Muslim marriage apps work like dating apps</h2>
<p>They show photos first, have open chat and lead to months of talking. The walī often hears about it last, if at all. People end up months in and still don't have an answer.</p>
<h2>What a marriage app should do</h2>
<p>It should do what a good family would do: ask the important questions early, keep things modest, and bring in the walī before anything goes ahead. That's how we built it:</p>
<ul>
  <li><strong>No photos.</strong> Deen, family and background first. Everyone has an avatar.</li>
  <li><strong>No chat, no calls.</strong> Five stages of questions in writing. You ask each other.</li>
  <li><strong>The big questions first.</strong> Polygyny, hijra, the in-laws, children, money, the mahr.</li>
  <li><strong>The walī at the end.</strong> When you're both sure, the brother gets her walī's number.</li>
</ul>
<h2>Who it's for</h2>
<p>It's for Muslims aged 18 or older who want to get married, born Muslim or revert. It works in 8 languages, on iPhone, Android and the web. If you only want to browse and chat to see where it goes, this app isn't the right fit. See dedicated guides for <a href="/muslim-marriage-app-for-reverts/">reverts</a>, <a href="/divorced-muslim-marriage-app/">divorced and widowed Muslims</a>, <a href="/muslim-marriage-app-for-single-parents/">single parents</a>, <a href="/muslim-marriage-over-30/">singles over 30</a>, <a href="/muslim-marriage-app-for-brothers/">brothers</a>, <a href="/muslim-marriage-app-for-students/">students</a>, <a href="/sunni-muslim-marriage-app/">Sunni Muslims</a>, <a href="/muslim-marriage-app-for-practising-muslims/">practising Muslims</a>, <a href="/muslim-marriage-app-for-hijabi-niqabi/">hijabi &amp; niqabi sisters</a>, <a href="/muslim-marriage-app-professionals/">Muslim professionals</a>, <a href="/muslim-marriage-app-for-doctors/">Muslim doctors</a>, <a href="/muslim-marriage-app-south-asia/">South Asian Muslims</a>, <a href="/muslim-marriage-app-arab/">Arab Muslims</a>, <a href="/halal-matchmaking-service/">halal matchmaking</a>, <a href="/muslim-marriage-app-uk/">UK</a>, <a href="/muslim-marriage-app-usa/">USA</a>, <a href="/muslim-marriage-app-canada/">Canada</a>, <a href="/muslim-marriage-app-australia/">Australia</a>, <a href="/muslim-marriage-app-europe/">Europe</a>, <a href="/muslim-marriage-app-middle-east/">Middle East</a>, <a href="/muslim-marriage-app-no-chat/">no-chat vetting</a> and <a href="/muslim-marriage-app-with-wali/">how the walī step works</a>.</p>
<p>Read first: <a href="/blog/how-to-get-married-in-islam/">how to get married in Islam</a>, <a href="/blog/nikah-rules-in-islam/">what a nikah needs</a>, <a href="/rights-of-husband-and-wife-in-islam/">rights of husband and wife</a>, <a href="/living-with-in-laws-in-islam/">living with in-laws</a>, <a href="/islamic-marriage-finances-guide/">marriage finances</a>, <a href="/islamic-premarital-checklist/">pre-nikah checklist</a>, <a href="/remarriage-for-muslim-women/">remarriage for Muslim women</a>, <a href="/walimah-rules-in-islam/">walimah rules</a>, <a href="/nikah-witnesses-rules-in-islam/">nikah witnesses</a>, <a href="/muslim-marriage-questions-for-wali/">25 questions for a walī</a>, <a href="/questions-to-ask-her-wali/">how to talk to her walī</a>, <a href="/muslim-marriage-red-flags/">9 marriage red flags</a>, <a href="/halal-engagement-rules-in-islam/">halal engagement rules</a>, <a href="/how-to-involve-parents-in-muslim-marriage/">involving parents &amp; walī</a>, <a href="/marrying-a-divorced-muslim/">marrying a divorced Muslim</a>, <a href="/long-distance-muslim-marriage-vetting/">long-distance vetting</a>, <a href="/muslim-marriage-biodata-examples/">biodata examples</a>, <a href="/revert-muslim-nikah-guide/">revert nikah guide</a>, our <a href="/istikhara-decision-journal/">istikhāra worksheet</a>, our <a href="/nikah-checklist/">interactive nikah checklist</a>, our <a href="/nikah-speech-template/">nikah speech builder</a>, our <a href="/nikah-budget-calculator/">nikah budget calculator</a>, our <a href="/islamic-marriage-compatibility-quiz/">deal-breaker check</a>, our <a href="/nikah-nama-conditions-builder/">nikah nama conditions builder</a>, our <a href="/mahram-checker/">mahram checker</a> and our <a href="/nikah-question-generator/">halal marriage question generator</a>.</p>`,
    faqHeading: "About Muslim marriage apps",
    faq: [
      ["Are Muslim marriage apps halal?", "It depends on how the app works, and not on what it calls itself. Photos, private chat and no walī are the problem. An app with no photos, no chat and the walī built in is a different thing."],
      ["Is Muslim Matching free?", "Yes. Browsing, 5 requests every 12 hours, all five stages and the walī step are free. Premium is optional."],
      ["Is there a web version?", `Yes. <a class="text-ultra underline" href="${WEB_APP}">app.muslim-matching.com</a>, same app, in your browser.`],
    ],
  });

  kw({
    path: "/nikah-app/",
    crumb: "Nikah app",
    spot: "kw_nikah_app",
    eyebrow: "Nikah app",
    title: "Nikah App: Real Questions Before the Wali | Muslim Matching",
    description: "A nikah app built around what decides a nikah: deal breakers, worldview, marriage views, lifestyle and next steps, asked in writing before the wali.",
    h1: "A nikah app that asks about the things that matter in a marriage",
    lead: "Children, the in-laws, the deen and the mahr decide whether a marriage works. So those are the questions you answer, in writing, before the families meet.",
    img: "02-matches",
    imgAlt: "Matches on Muslim Matching, each one in a round with the hours left",
    stepsHeading: "From profile to nikah, step by step",
    body: `<h2 class="!mt-0">The five stages, in this order</h2>
<ul>
  <li><strong>Deal breakers:</strong> polygyny, hijra, living with the in-laws, when to have children, career or home, the mahr.</li>
  <li><strong>Worldview:</strong> which scholars you follow, which hadith you accept, who decides what.</li>
  <li><strong>Marriage views:</strong> how many children and when, who does what at home, views on divorce.</li>
  <li><strong>Lifestyle:</strong> money and work, schooling, social media at home, family visits, travel.</li>
  <li><strong>Next steps:</strong> how the walī gets involved, nikah conditions, the wedding, the timing.</li>
</ul>
<p>We put the deal breakers first. If you disagree on polygyny, it's better to know that before anything else.</p>
<p>More on the nikah itself: <a href="/blog/what-is-nikah/">what a nikah is</a>, <a href="/blog/nikah-ceremony/">the ceremony step by step</a>, <a href="/blog/mahr-islam/">mahr in Islam</a>, <a href="/rights-of-husband-and-wife-in-islam/">spousal rights in Islam</a>, <a href="/walimah-rules-in-islam/">walimah rules</a>, <a href="/nikah-witnesses-rules-in-islam/">nikah witnesses</a>, <a href="/islamic-premarital-checklist/">pre-nikah checklist</a>, <a href="/living-with-in-laws-in-islam/">living with in-laws</a>, <a href="/islamic-marriage-finances-guide/">Islamic marriage finances</a>, <a href="/remarriage-for-muslim-women/">remarriage for sisters</a>, <a href="/shawwal-marriage-in-islam/">Shawwal marriage</a>, <a href="/revert-muslim-nikah-guide/">revert nikah guide</a>, legal guides (<a href="/blog/is-a-nikah-legally-binding-in-uk/">UK</a>, <a href="/is-a-nikah-legally-binding-in-usa/">USA</a>, <a href="/is-a-nikah-legally-binding-in-canada/">Canada</a>, <a href="/is-a-nikah-legally-binding-in-australia/">Australia</a>, <a href="/is-a-nikah-legally-binding-in-europe/">Europe</a>), our <a href="/mahr-calculator/">mahr calculator</a>, our <a href="/istikhara-decision-journal/">istikhāra worksheet</a>, our <a href="/nikah-speech-template/">nikah speech builder</a>, our <a href="/nikah-budget-calculator/">nikah budget calculator</a>, our <a href="/nikah-checklist/">nikah checklist</a>, our <a href="/nikah-nama-conditions-builder/">nikah nama conditions builder</a>, our <a href="/nikah-question-generator/">marriage question generator</a>, our <a href="/islamic-marriage-compatibility-quiz/">deal-breaker check</a>, our <a href="/wali-intro-template/">walī intro template</a>, our <a href="/nikah-readiness-quiz/">nikah readiness quiz</a>, <a href="/sunni-muslim-marriage-app/">Sunni marriage app</a>, <a href="/muslim-marriage-app-for-practising-muslims/">app for practising Muslims</a>, and <a href="/muslim-marriage-app-with-wali/">how a Muslim marriage app with a walī works</a>.</p>`,
    faqHeading: "About the nikah app",
    faq: [
      ["Does the app do the nikah?", "No. The app helps two people get to a clear yes or no, and then brings in the walī. The nikah happens with the walī, the witnesses and the families, as it always has."],
      ["How long does it take?", "When it's your move, you have 24 hours, so the five stages can be done in a few days. How fast you go is up to the two of you."],
      ["Can I use it in Arabic or Urdu?", "Yes. English, Arabic, Urdu, Turkish, Indonesian, French, Spanish and German."],
    ],
  });

  kw({
    path: "/halal-dating/",
    crumb: "Halal dating",
    spot: "kw_halal_dating",
    eyebrow: "Halal dating",
    title: "Halal Dating: What to Do Instead | Muslim Matching",
    description: "Getting to know someone for marriage is allowed in Islam. Here you do it through five stages of written questions, then her wali gets involved.",
    h1: "Is there such a thing as halal dating?",
    lead: "Wanting to know someone well before you marry them is right. On Muslim Matching you do it by answering each other's questions in writing, and then her walī gets involved.",
    img: "03-full-profile",
    imgAlt: "A full profile on Muslim Matching with background, faith and life details",
    stepsHeading: "How to get to know someone the halal way",
    body: `<h2 class="!mt-0">Halal dating apps are still dating apps</h2>
<p>They have photos first, open chat and long private conversations. Calling it halal doesn't change what happens. People end up a year into a chat that was never going anywhere, or that went further than they wanted.</p>
<p>Chatting every day makes you attached, but it doesn't tell you if the marriage would work.</p>
<h2>What getting to know someone should look like</h2>
<ul>
  <li>Read who they are first: deen, family, background. No photos.</li>
  <li>Ask the questions that decide a marriage, in writing, in turns. Nobody sees an answer until both are in.</li>
  <li>When you're both sure, bring in her walī. Then it's the family.</li>
</ul>
<p>Read more: <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>, <a href="/blog/are-muslim-allowed-to-date/">are Muslims allowed to date?</a>, <a href="/muslim-marriage-questions-for-wali/">25 questions for a walī</a>, <a href="/questions-to-ask-her-wali/">how to talk to her walī</a>, <a href="/halal-engagement-rules-in-islam/">halal engagement rules</a>, <a href="/muslim-marriage-red-flags/">marriage red flags</a>, <a href="/how-to-involve-parents-in-muslim-marriage/">involving parents</a>, <a href="/long-distance-muslim-marriage-vetting/">long-distance vetting</a>, <a href="/islamic-premarital-checklist/">pre-nikah checklist</a>, <a href="/halal-matchmaking-service/">halal matchmaking</a>, <a href="/mahram-checker/">mahram checker</a>, <a href="/glossary/nazrah/">nazrah</a>, <a href="/glossary/haya/">haya</a>, <a href="/glossary/taqwa/">taqwa</a>, <a href="/glossary/adab/">adab</a>, <a href="/glossary/ghirah/">ghirah</a>, <a href="/glossary/fitna/">fitna</a>, <a href="/muslim-marriage-app-no-chat/">Muslim marriage app with no chat</a>, <a href="/muslim-marriage-app-for-brothers/">brothers</a>, <a href="/muslim-marriage-app-for-doctors/">doctors</a>, <a href="/muslim-marriage-app-south-asia/">South Asian Muslims</a>, <a href="/muslim-marriage-app-arab/">Arab Muslims</a>, <a href="/muslim-marriage-app-for-students/">students</a>, <a href="/sunni-muslim-marriage-app/">Sunni Muslims</a>, <a href="/muslim-marriage-app-for-practising-muslims/">practising Muslims</a>, <a href="/muslim-marriage-app-for-hijabi-niqabi/">hijabi &amp; niqabi sisters</a>, <a href="/muslim-marriage-app-professionals/">Muslim professionals</a>, <a href="/muslim-marriage-app-for-reverts/">reverts</a>, <a href="/muslim-marriage-over-30/">over 30</a> and our <a href="/glossary/">Islamic marriage glossary</a>.</p>`,
    faqHeading: "About halal dating",
    faq: [
      ["Is dating allowed in Islam?", `Dating the way most apps mean it, private meetings and closeness before marriage, isn't. Getting to know a possible spouse for marriage, modestly and with the family involved, is. Read <a class="text-ultra underline" href="/blog/are-muslim-allowed-to-date/">are Muslims allowed to date?</a>`],
      ["Is Muslim Matching a dating app?", "No. It's a marriage app. No photos, no chat, no calls, and the walī is the last step."],
      ["Can we talk at all before the walī?", "Only through the stages: questions and written answers, each checked before it's sent."],
    ],
  });

  kw({
    path: "/muslim-matrimony/",
    crumb: "Muslim matrimony",
    spot: "kw_matrimony",
    eyebrow: "Muslim matrimony",
    title: "Muslim Matrimony App: The Rishta Way | Muslim Matching",
    description: "A Muslim matrimony app for singles and families: deen, family and background first, no photos, five stages of written questions, then the wali.",
    h1: "A Muslim matrimony app that goes further than a biodata",
    lead: "A biodata tells you how someone describes themselves. Five stages of answers tell you a lot more.",
    img: "03-full-profile",
    imgAlt: "A full profile with roots, ethnicity, languages, sect and salah",
    stepsHeading: "A rishta, step by step",
    body: `<h2 class="!mt-0">The profile your family would ask for</h2>
<p>It shows roots on both sides, ethnicity, languages, where they live, sect, salah, studies and work. There are no photos, everyone uses an avatar.</p>
<h2>Then the questions a biodata never answers</h2>
<p>Living with the in-laws, polygyny, hijra, how many children and when, money, schooling and the mahr. You go through them in five stages, in writing. So when the families meet, the answers are already there.</p>
<h2>In the language you're at home in</h2>
<p>English, Arabic, Urdu, Turkish, Indonesian, French, Spanish and German.</p>
<p>Read more: <a href="/glossary/rishta/">what rishta means</a>, <a href="/muslim-marriage-biodata-examples/">biodata examples</a>, <a href="/muslim-marriage-app-south-asia/">South Asian Muslim marriage</a>, <a href="/muslim-marriage-app-arab/">Arab Muslim marriage</a>, <a href="/muslim-marriage-app-for-doctors/">Muslim doctors</a>, <a href="/halal-matchmaking-service/">halal matchmaking service</a>, <a href="/living-with-in-laws-in-islam/">living with in-laws</a>, <a href="/islamic-marriage-finances-guide/">Islamic marriage finances</a>, <a href="/remarriage-for-muslim-women/">remarriage for sisters</a>, <a href="/walimah-rules-in-islam/">walimah rules</a>, <a href="/nikah-witnesses-rules-in-islam/">nikah witnesses</a>, <a href="/marrying-a-divorced-muslim/">marrying a divorced Muslim</a>, <a href="/rights-of-husband-and-wife-in-islam/">rights of husband and wife</a>, <a href="/how-to-involve-parents-in-muslim-marriage/">involving parents</a>, <a href="/long-distance-muslim-marriage-vetting/">long-distance vetting</a>, <a href="/glossary/rukhsati/">rukhsati vs nikah</a>, <a href="/glossary/istisharah/">istisharah</a>, <a href="/glossary/shura/">shura</a>, <a href="/glossary/barakah/">barakah</a>, <a href="/glossary/muasharah/">Mu'asharah bil-Ma'ruf</a>, <a href="/blog/nikah-nama/">the nikah nama</a>, <a href="/nikah-nama-conditions-builder/">nikah nama conditions builder</a>, <a href="/blog/matchmaking-muslim/">Muslim matchmaking</a>, <a href="/divorced-muslim-marriage-app/">divorced &amp; widowed Muslim marriage</a>, <a href="/muslim-marriage-app-for-single-parents/">single parents</a>, <a href="/muslim-marriage-app-for-brothers/">brothers</a>, <a href="/muslim-marriage-app-for-students/">students</a>, <a href="/muslim-marriage-app-professionals/">Muslim professionals</a>, <a href="/muslim-marriage-app-for-hijabi-niqabi/">hijabi &amp; niqabi sisters</a>, <a href="/muslim-marriage-app-uk/">UK</a>, <a href="/muslim-marriage-app-usa/">USA</a>, <a href="/muslim-marriage-app-canada/">Canada</a>, <a href="/muslim-marriage-app-australia/">Australia</a>, <a href="/muslim-marriage-app-europe/">Europe</a>, <a href="/muslim-marriage-app-middle-east/">Middle East</a> and our <a href="/glossary/">Islamic marriage glossary</a>.</p>`,
    faqHeading: "About Muslim matrimony",
    faq: [
      ["Can parents make the profile for their son or daughter?", "The profile belongs to the person getting married, who must be 18 or older. The family comes in at the walī step."],
      ["Do I need to show my photo?", "No. Nobody shows a photo. Everyone has an avatar."],
      ["Is it free?", "Yes. Browsing, 5 requests every 12 hours, all five stages and the walī step are free. Premium is optional."],
    ],
  });

  return pages;
}
