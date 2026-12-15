// Page content for the static marketing pages of muslim-matching.com.
//
// VOICE (v4, 3 Dec 2026). v3 was slogans ("Stop chatting. Start deciding."), Erik: "still not happy",
// picked "slogan tone" as the problem. Lesson L-05: plain, concrete words, full sentences, like a
// person explaining the app to a friend. Headlines say what the thing does. No punchlines, no
// "X. Y." landings, no "not X, it's Y", no metaphors, no em dashes. Islamic words used casually.
//
// FACTS (must match the app, checked 2 Dec 2026): 18+. No photos (avatars). No open chat, no calls.
// Up to 5 requests a day free (25 with Premium). Mutual request = match, full profiles unlock.
// The question game (build 8, server live 29 Nov): 5 rounds = deal breakers, worldview, marriage views,
// lifestyle, next steps. One picker per round picks 3 questions (our list, or their own, max 60 chars)
// and answers first; the other answers the same 3; answers show when both are in; each person rates
// each answer good / neutral / bad, privately; the other person picks the next round. The sister picks
// round 1 for a match made in the app. After round 5: notes, decision, concern option, then the brother
// gets her walī's number and it continues off the app. Invite link for someone met outside the app.
// Answers checked before sending (numbers, links, flirting, plans to meet blocked). Report + block.
// No ads, no tracking in the app. 8 languages. No prices on the site (Erik: "3 no").
// No competitor names. No invented numbers.
// HADITH: only the two cleared in References/2026-06-01-scholarly-verification-hadith.md, with source.

import {
  SITE, BRAND, WEB_APP, APP_STORE_ID, esc, storeButtons, faqBlock, faqSchema, ctaBand, pageHero,
  breadcrumbSchema, arrowIcon, appStoreUrl, playUrl, webAppUrl, sparkles, heroGlow,
} from "./layout.mjs";

const IMG = (name, alt, cls = "", eager = false) =>
  `<img src="/assets/screens/${name}.webp" alt="${esc(alt)}" width="620" height="${name.startsWith("game-") ? 1344 : 1210}" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" class="block w-full h-auto ${cls}" />`;
const PIECE = (name, alt) => `<img src="/assets/pieces/${name}.webp" alt="${esc(alt)}" loading="lazy" decoding="async" />`;

const check = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E3FF5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="shrink-0 mt-0.5"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;

// One app, one company, one website: every page points at the same @id, so search engines see
// a single app instead of one per page (schema skill review, 3 Dec 2026).
const ORG_ID = SITE + "/#org";
const APP_SCHEMA = {
  "@type": ["MobileApplication", "WebApplication"],
  "@id": SITE + "/#app",
  name: BRAND,
  operatingSystem: "iOS, Android, Web",
  applicationCategory: "LifestyleApplication",
  url: SITE + "/",
  publisher: { "@id": ORG_ID },
  downloadUrl: [`https://apps.apple.com/app/id${APP_STORE_ID}`, "https://play.google.com/store/apps/details?id=com.muslimmatching.app", WEB_APP],
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: "A Muslim marriage app with no photos, no chat and no calls. Five stages of real questions in writing, then the walī steps in.",
  inLanguage: ["en", "ar", "ur", "tr", "id", "fr", "es", "de"],
};
const ORG_SCHEMA = {
  "@type": "Organization", "@id": ORG_ID, name: BRAND, url: SITE + "/",
  logo: { "@type": "ImageObject", url: SITE + "/assets/logo.png", width: 240, height: 240 },
  email: "support@muslim-matching.com",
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
        ${checks(["Browse every profile", "5 requests a day", "All five stages", "The walī step", "A match when you both say yes"], "text-sm text-ink/75").replace("mt-6", "mt-3")}
      </div>
    </div>
    <div class="mx-auto mt-4 max-w-3xl card p-6" data-reveal="2">
      <p class="text-sm font-semibold">Premium, if you want to go faster</p>
      <div class="mt-3 grid gap-2 sm:grid-cols-2">${["See who sent you a request, and accept it", "25 requests a day", "More filters", "A Premium badge on your profile", "A second try after a match closes"].map((t) => `<div class="flex items-start gap-2.5 text-sm text-ink/65">${checkLi}<span>${t}</span></div>`).join("")}</div>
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

// ── FAQ ────────────────────────────────────────────────────────────────────
const FAQ_HOME = [
  ["Is it free?", "Yes. Browsing, 5 requests a day, all five stages and the walī step are free. Premium is for people who want to go faster. You don't need it to get married."],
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
  <p>For the details, read our <a href="/child-safety">child safety standards</a> and our <a href="/privacy">privacy policy</a>.</p>
</section>
${ctaBand("safety_footer", "Get the app", "It's free on iPhone, Android and in your browser.")}`,
  });

  // FAQ
  const FAQ_ALL = [
    ...FAQ_HOME,
    ...FAQ_HOW.slice(1),
    ["What does Premium add?", "See who sent you a request and accept it, 25 requests a day instead of 5, a Premium badge, and a second try after a vetting closes. It's a subscription that renews unless you cancel at least 24 hours before the period ends."],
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
    description: "Download Muslim Matching on the App Store or Google Play, or use it straight away in your browser.",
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
  if(window.gtag&&(ios||android)) gtag("event","cta_click",{cta:ios?"appstore":"play",spot:spot,visitor_os:ios?"ios":"android"});
  if(ios) location.replace(${JSON.stringify(appStoreUrl("download_redirect"))}.replace("download_redirect",spot));
  else if(android) location.replace(${JSON.stringify(playUrl("download_redirect"))}.replace("download_redirect",spot));
})();
</script>`,
  });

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
<p>It's for Muslims aged 18 or older who want to get married, born Muslim or revert. It works in 8 languages, on iPhone, Android and the web. If you only want to browse and chat to see where it goes, this app isn't the right fit.</p>
<p>Read first: <a href="/blog/how-to-get-married-in-islam/">how to get married in Islam</a> and <a href="/blog/nikah-rules-in-islam/">what a nikah needs</a>.</p>`,
    faqHeading: "About Muslim marriage apps",
    faq: [
      ["Are Muslim marriage apps halal?", "It depends on how the app works, and not on what it calls itself. Photos, private chat and no walī are the problem. An app with no photos, no chat and the walī built in is a different thing."],
      ["Is Muslim Matching free?", "Yes. Browsing, 5 requests a day, all five stages and the walī step are free. Premium is optional."],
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
<p>More on the nikah itself: <a href="/blog/what-is-nikah/">what a nikah is</a>, <a href="/blog/nikah-ceremony/">the ceremony step by step</a> and <a href="/blog/mahr-islam/">mahr in Islam</a>.</p>`,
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
<p>Read more: <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>, <a href="/blog/are-muslim-allowed-to-date/">are Muslims allowed to date?</a> and <a href="/blog/muslim-marriage-rules/">Muslim marriage rules</a>.</p>`,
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
<p>Read more: <a href="/blog/nikah-nama/">the nikah nama</a> and <a href="/blog/matchmaking-muslim/">Muslim matchmaking</a>.</p>`,
    faqHeading: "About Muslim matrimony",
    faq: [
      ["Can parents make the profile for their son or daughter?", "The profile belongs to the person getting married, who must be 18 or older. The family comes in at the walī step."],
      ["Do I need to show my photo?", "No. Nobody shows a photo. Everyone has an avatar."],
      ["Is it free?", "Yes. Browsing, 5 requests a day, all five stages and the walī step are free. Premium is optional."],
    ],
  });

  return pages;
}
