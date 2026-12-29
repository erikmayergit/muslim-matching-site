// Shared shell for the static marketing pages of muslim-matching.com.
// Every page is plain HTML with its words already in it, so search engines read it at once.

export const SITE = "https://muslim-matching.com";
export const BRAND = "Muslim Matching";
export const APP_STORE_ID = "6829341263";
export const PLAY_ID = "com.muslimmatching.app";
// false = Apple has not approved the app yet, so its App Store page is a 404. Then every iPhone
// button opens the web app. Set to true on approval day, run the build twice, push.
export const IOS_LIVE = false;
export const PLATFORM_FREE = IOS_LIVE
  ? "Free on iPhone, Android and in your browser."
  : "Free on Android and in your browser (including iPhone).";
export const WEB_APP = "https://app.muslim-matching.com";
export const GA_ID = "G-P8EQRTMVTN";

export const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ── Links with tracking per button spot ────────────────────────────────────
export const appStoreUrl = (spot) =>
  IOS_LIVE ? `https://apps.apple.com/app/id${APP_STORE_ID}?ct=web_${spot}` : webAppUrl(spot);
export const playUrl = (spot) =>
  `https://play.google.com/store/apps/details?id=${PLAY_ID}&referrer=${encodeURIComponent(
    `utm_source=website&utm_medium=cta&utm_content=${spot}`,
  )}`;
export const webAppUrl = (spot) =>
  `${WEB_APP}/?utm_source=website&utm_medium=cta&utm_content=${spot}`;

const appleIcon = `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.14-2.77.83-3.49.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.72c1.25-.02 2.04-1.13 2.8-2.25.88-1.29 1.24-2.54 1.26-2.6-.03-.01-2.42-.93-2.45-3.71zM14.07 5.85c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.77-.97 2.82 1.03.08 2.07-.52 2.71-1.28z"/></svg>`;
const playIcon = `<svg aria-hidden="true" width="20" height="22" viewBox="0 0 24 26"><path fill="#00D7FE" d="M1.1.6C.8.9.6 1.4.6 2v22c0 .6.2 1.1.5 1.4l.1.1L13.5 13.2v-.3L1.2.5z"/><path fill="#FFCE00" d="M17.6 17.3l-4.1-4.1v-.3l4.1-4.1.1.1 4.9 2.8c1.4.8 1.4 2.1 0 2.9l-4.9 2.8z"/><path fill="#FF3A44" d="M17.7 17.2l-4.2-4.2L1.1 25.4c.5.5 1.2.5 2.1.1l14.5-8.3"/><path fill="#00F076" d="M17.7 8.8L3.2.5C2.3 0 1.6.1 1.1.6l12.4 12.4z"/></svg>`;
const phoneIcon = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M11 18.5h2"/></svg>`;
const arrow = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

// Three buttons: App Store, Google Play, web app. data-os lets the small script put the
// visitor's own store first on phones. The first store button is drawn as the main (filled) one.
export function storeButtons(spot, { center = false } = {}) {
  return `<div class="cta-row flex flex-wrap items-center gap-3 ${center ? "justify-center" : ""}">
  ${IOS_LIVE
    ? `<a data-os="ios" data-cta="appstore" data-spot="${spot}" class="btn-store" href="${esc(appStoreUrl(spot))}" rel="noopener" aria-label="Download on the App Store">${appleIcon}App Store</a>`
    : `<a data-os="ios" data-cta="webapp_ios" data-spot="${spot}" class="btn-store" href="${esc(appStoreUrl(spot))}" aria-label="Use Muslim Matching on iPhone, in your browser">${phoneIcon}Use on iPhone</a>`}
  <a data-os="android" data-cta="play" data-spot="${spot}" class="btn-store" href="${esc(playUrl(spot))}" rel="noopener" aria-label="Get it on Google Play">${playIcon}Google Play</a>
  <a data-os="web" data-cta="webapp" data-spot="${spot}" class="btn-web" href="${esc(webAppUrl(spot))}">Or use it in your browser ${arrow}</a>
</div>`;
}

export const arrowIcon = arrow;

// ── Header and footer ──────────────────────────────────────────────────────
const NAV = [
  ["How it works", "/how-it-works/"],
  ["For sisters", "/for-sisters/"],
  ["For brothers", "/for-brothers/"],
  ["For walīs", "/for-walis/"],
  ["Free tools", "/tools/"],
  ["Guides", "/blog/"],
];

export function header(current) {
  const link = ([label, href], cls) =>
    `<a href="${href}" class="${cls} ${current === href ? "text-ultra font-bold" : "text-ink/70 font-semibold"} hover:text-ink transition-colors"${
      current === href ? ' aria-current="page"' : ""
    }>${label}</a>`;
  const brand = `<a href="/" class="flex items-center gap-2.5 max-[379px]:gap-1.5 shrink-0" aria-label="${BRAND} home">
      <img src="/assets/logo.png" alt="" width="30" height="30" class="h-[30px] w-auto rounded-lg" />
      <span class="font-display font-bold text-[17px] max-[379px]:text-[14px] max-[339px]:text-[12px] tracking-tight">${BRAND}</span>
    </a>`;
  return `<header class="site-header sticky top-0 z-50 px-3 pt-3">
  <nav class="navbar" aria-label="Main">
    ${brand}
    <div class="hidden lg:flex items-center gap-6">${NAV.map((n) => link(n, "text-sm whitespace-nowrap")).join("")}</div>
    <div class="hidden lg:flex items-center gap-2 shrink-0">
      <a href="/download/" data-cta="download" data-spot="header" class="btn-primary !rounded-full !px-5 !py-2">Start free</a>
    </div>
    <a href="/download/" data-cta="download" data-spot="header_mobile" class="btn-primary !rounded-full !px-4 max-[379px]:!px-3 !py-2 !text-[13px] max-[339px]:!text-[12px] whitespace-nowrap ml-auto lg:hidden">Start free</a>
    <details class="menu lg:hidden">
      <summary class="flex h-11 w-11 items-center justify-center cursor-pointer" aria-label="Menu"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></summary>
      <div class="absolute inset-x-3 mt-4 rounded-3xl border border-line bg-white px-5 py-5 flex flex-col gap-4 shadow-xl">
        ${NAV.map((n) => link(n, "text-[15px]")).join("\n        ")}
        <a href="${esc(webAppUrl("menu"))}" data-cta="webapp" data-spot="menu" class="text-[15px] font-semibold text-ink/70">Open the web app</a>
        <a href="/download/" data-cta="download" data-spot="menu" class="btn-primary w-full">Start free</a>
      </div>
    </details>
  </nav>
</header>`;
}

export function footer() {
  const col = (title, items) => `<div>
      <p class="text-sm font-semibold">${title}</p>
      <ul class="mt-4 space-y-2.5">${items
        .map(([l, h]) => `<li><a class="text-sm text-ink/55 hover:text-ink transition-colors" href="${h}">${l}</a></li>`)
        .join("")}</ul>
    </div>`;
  return `<footer class="bg-paper py-16">
  <div class="wrap grid gap-10 grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_0.8fr]">
    <div class="col-span-2 md:col-span-4 lg:col-span-1 max-w-sm">
      <a href="/" class="flex items-center gap-2.5"><img src="/assets/logo.png" alt="" width="34" height="34" class="h-[34px] w-auto rounded-lg" /><span class="font-display font-bold text-[17px] tracking-tight">${BRAND}</span></a>
      <p class="mt-4 text-sm leading-relaxed text-ink/55">The middle path between photo dating apps and cold calls to a stranger's father. You never upload a photo, there is no open chat, AI checks every written message before delivery, and her walī’s contact unlocks only after both say yes.</p>
      <div class="mt-6">${storeButtons("footer")}</div>
    </div>
    ${col("The app", [
      ["How it works", "/how-it-works/"],
      ["For sisters", "/for-sisters/"],
      ["For brothers", "/for-brothers/"],
      ["For walīs and families", "/for-walis/"],
      ["Protection &amp; AI check", "/safety/"],
      ["Is it legit?", "/is-muslim-matching-legit/"],
      ["FAQ", "/faq/"],
      ["Start free", "/download/"],
    ])}
    ${col("Free marriage tools", [
      ["All free tools", "/tools/"],
      ["Nikah readiness quiz", "/nikah-readiness-quiz/"],
      ["Deal-breaker check", "/islamic-marriage-compatibility-quiz/"],
      ["Marriage question generator", "/nikah-question-generator/"],
      ["Walī intro template", "/wali-intro-template/"],
      ["Mahr calculator", "/mahr-calculator/"],
      ["Nikah budget calculator", "/nikah-budget-calculator/"],
      ["Istikhāra worksheet", "/istikhara-decision-journal/"],
    ])}
    ${col("Compare &amp; guides", [
      ["Compare 9 marriage apps", "/compare-muslim-marriage-apps/"],
      ["No-photo marriage app", "/muslim-marriage-app-no-photos/"],
      ["Muslim marriage app", "/muslim-marriage-app/"],
      ["Nikah app", "/nikah-app/"],
      ["Halal dating", "/halal-dating/"],
      ["Muslim matrimony", "/muslim-matrimony/"],
      ["Free marriage app", "/free-muslim-marriage-app/"],
      ["App without swiping", "/muslim-marriage-app-without-swiping/"],
      ["Private marriage app", "/private-muslim-marriage-app/"],
      ["Halal dating app", "/halal-dating-app/"],
      ["Halal dating rules", "/halal-dating-rules/"],
      ["Talking stage in Islam", "/talking-stage-in-islam/"],
      ["How to propose in Islam", "/how-to-propose-in-islam/"],
      ["Islamic marriage glossary", "/glossary/"],
      ["Ramadan 2027 countdown", "/ramadan-2027-countdown/"],
      ["All guides", "/blog/"],
    ])}
    ${col("Legal", [
      ["Privacy", "/privacy"],
      ["Terms", "/terms"],
      ["EULA", "/eula"],
      ["Child safety", "/child-safety"],
      ["Support", "/support"],
    ])}
  </div>
  <div class="wrap mt-12 flex flex-wrap justify-between gap-3 text-sm text-ink/40">
    <span>&copy; 2026 ${BRAND}. All rights reserved.</span><a href="mailto:support@muslim-matching.com" class="hover:text-ink">support@muslim-matching.com</a>
  </div>
</footer>`;
}

// Puts the visitor's own store first on phones, hides the other store on phones,
// and sends a GA4 event for every button press.
export const CTA_SCRIPT = `<script>
(function(){
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Reveal sections as they scroll into view.
  if("IntersectionObserver" in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{rootMargin:"0px 0px -12% 0px"});
    document.querySelectorAll("[data-reveal],[data-strike],[data-fan]").forEach(function(el){io.observe(el);});
  } else { document.querySelectorAll("[data-reveal],[data-strike],[data-fan]").forEach(function(el){el.classList.add("in");}); }
  // The floating menu bar gets its glass background once the page scrolls.
  var hd=document.querySelector(".site-header");
  if(hd){var onS=function(){hd.classList.toggle("scrolled",window.scrollY>16);};onS();window.addEventListener("scroll",onS,{passive:true});}
  document.querySelectorAll("details.menu").forEach(function(d){d.addEventListener("toggle",function(){d.closest(".navbar").classList.toggle("open",d.open);});});
  // Hero phones drift a little slower than the page.
  var px=[].slice.call(document.querySelectorAll("[data-parallax]"));
  if(px.length&&!reduce){
    var tick=false;
    window.addEventListener("scroll",function(){ if(tick) return; tick=true; requestAnimationFrame(function(){ var y=window.scrollY; px.forEach(function(el){ if(y<1200) el.style.transform="translate3d(0,"+(y*parseFloat(el.getAttribute("data-parallax")))+"px,0)"; }); tick=false; }); },{passive:true});
  }

  var ua=navigator.userAgent||"";
  var os=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?"ios":/Android/.test(ua)?"android":"desktop";
  document.documentElement.setAttribute("data-visitor-os",os);
  if(os!=="desktop"){
    document.querySelectorAll(".cta-row").forEach(function(row){
      var mine=row.querySelector('[data-os="'+os+'"]');
      var other=row.querySelector('[data-os="'+(os==="ios"?"android":"ios")+'"]');
      if(mine) row.insertBefore(mine,row.firstChild);
      if(other) other.style.display="none";
    });
  }
  document.querySelectorAll("[data-share]").forEach(function(b){
    b.addEventListener("click",function(){
      var url=location.origin+location.pathname+"?utm_source=share&utm_medium=wali_page";
      var text="Have a look at Muslim Matching. No photos, no open chat, AI checks every written message before delivery, and her walī’s contact unlocks only after both confirm yes.";
      if(navigator.share){navigator.share({title:document.title,text:text,url:url}).catch(function(){});}
      else{window.open("https://wa.me/?text="+encodeURIComponent(text+" "+url),"_blank","noopener");}
    });
  });
  var aiHostRe=/(^|\\.)(chatgpt\\.com|chat\\.openai\\.com|openai\\.com|perplexity\\.ai|gemini\\.google\\.com|copilot\\.microsoft\\.com|claude\\.ai|chat\\.deepseek\\.com|deepseek\\.com|grok\\.com|meta\\.ai|chat\\.mistral\\.ai|mistral\\.ai)$/i;
  var aiUtmRe=/^(chatgpt(\\.com)?|openai|perplexity(\\.ai)?|gemini(\\.google\\.com)?|copilot|claude(\\.ai)?|deepseek|grok(\\.com)?|meta[_.]?ai|mistral(\\.ai)?)$/i;
  var qs=new URLSearchParams(location.search||""), refHost="";
  if(document.referrer){try{refHost=new URL(document.referrer).hostname.toLowerCase();}catch(e){}}
  var utmSrc=(qs.get("utm_source")||"").trim().toLowerCase();
  var uM=utmSrc.match(aiUtmRe), rM=refHost.match(aiHostRe);
  var aiSrc=uM?uM[1].split(".")[0]:(rM?rM[2].split(".")[0]:"");
  var land=location.pathname;
  try{
    if(aiSrc) sessionStorage.setItem("mm_ai_src",aiSrc);
    else aiSrc=sessionStorage.getItem("mm_ai_src")||"";
    var savedLand=sessionStorage.getItem("mm_land");
    if(savedLand) land=savedLand;
    else sessionStorage.setItem("mm_land",land);
  }catch(e){}
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("[data-cta]");
    if(!a) return;
    if(aiSrc&&a.href&&a.href.indexOf("app.muslim-matching.com")!==-1&&a.href.indexOf("utm_campaign=")===-1){
      a.href+=(a.href.indexOf("?")===-1?"?":"&")+"utm_campaign=ai_"+encodeURIComponent(aiSrc);
    }
    if(window.gtag) gtag("event","cta_click",{cta:a.getAttribute("data-cta"),spot:a.getAttribute("data-spot")||"",visitor_os:os,landing_page:land,click_page:location.pathname,ai_source:aiSrc||"none"});
  });
})();
</script>`;

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Amiri:wght@400;700&display=swap" rel="stylesheet" />`;

// ── The page shell ─────────────────────────────────────────────────────────
export function page({ path, title, description, body, schema = [], noindex = false, ogImage = "/assets/og.jpg" }) {
  const url = SITE + path;
  const ld = schema.length
    ? `<script type="application/ld+json">${JSON.stringify(
        schema.length === 1 ? { "@context": "https://schema.org", ...schema[0] } : { "@context": "https://schema.org", "@graph": schema },
      ).replace(/</g, "\\u003c")}</script>`
    : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<script>document.documentElement.classList.add("js")</script>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${url}" />
${noindex ? '<meta name="robots" content="noindex, follow" />\n' : ""}${IOS_LIVE ? `<meta name="apple-itunes-app" content="app-id=${APP_STORE_ID}" />` : ""}
<meta name="theme-color" content="#1E3FF5" />
<link rel="icon" type="image/png" href="/assets/logo.png" />
<link rel="apple-touch-icon" href="/assets/logo.png" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${BRAND}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${SITE}${ogImage}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${SITE}${ogImage}" />
${FONTS}
<link rel="stylesheet" href="/assets/site.css?v=__CSSV__" />
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');</script>
${ld}
</head>
<body>
<a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-white px-3 py-2 rounded-lg">Skip to content</a>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
${CTA_SCRIPT}
</body>
</html>
`;
}

// ── Reusable blocks ────────────────────────────────────────────────────────
const plusIcon = `<span class="plus" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span>`;
export function faqBlock(items, { heading = "Questions people ask", id = "faq" } = {}) {
  return `<section id="${id}" class="bg-alt py-20 sm:py-24">
  <div class="mx-auto max-w-3xl px-6" data-reveal>
    <h2 class="h-sec">${heading}</h2>
    <div class="mt-10 space-y-3">
      ${items.map(([q, a]) => `<details class="faq"><summary>${q}${plusIcon}</summary><div>${a}</div></details>`).join("\n      ")}
    </div>
    <p class="mt-6 text-sm text-ink/50">More questions? Write to <a class="text-ultra hover:underline" href="mailto:support@muslim-matching.com">support@muslim-matching.com</a>.</p>
  </div>
</section>`;
}

export const faqSchema = (items) => ({
  "@type": "FAQPage",
  mainEntity: items.map(([q, a]) => ({
    "@type": "Question",
    name: q.replace(/<[^>]+>/g, ""),
    acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") },
  })),
});

// The closing block of every page: the store-picture colour, the garden along the bottom and the
// couple with the flowers (drawn without faces, GL-007) standing on it.
export function ctaBand(spot, heading = "Check compatibility first, before her walī gets the call", lead = PLATFORM_FREE) {
  return `<section class="grad garden-b mt-16" style="--gh:170px">
  <div class="wrap grid items-end gap-6 pt-20 sm:pt-24 lg:grid-cols-[1fr_auto]" data-reveal>
    <div class="pb-[150px] lg:pb-[230px] text-center lg:text-left">
      <h2 class="mx-auto lg:mx-0 max-w-2xl font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.04] text-white" style="text-wrap:balance;letter-spacing:-0.035em">${heading}</h2>
      <p class="mt-4 text-base sm:text-lg text-white/85">${lead}</p>
      <div class="mt-8 on-brand"><div class="lg:hidden">${storeButtons(spot, { center: true })}</div><div class="hidden lg:block">${storeButtons(spot + "_d")}</div></div>
    </div>
    <div class="relative hidden lg:block w-[300px] h-[400px] mr-6" aria-hidden="true">
      <div class="sun" style="left:-10px;right:-10px;bottom:92px;aspect-ratio:1"></div>
      <img src="/assets/garden/couple-flowers.webp" alt="" width="675" height="1019" loading="lazy" decoding="async" class="absolute bottom-[34px] left-1/2 h-[380px] w-auto max-w-none -translate-x-1/2" />
    </div>
  </div>
</section>`;
}

// Old sparkle decoration, gone in look v3. Kept as a no-op so older calls still build.
export const sparkles = () => "";

const checkSm = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1E3FF5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
// Old glow decoration, gone in look v4. Kept as an empty string so older calls still build.
export const heroGlow = "";

// Sub page top: the store-picture colour under the menu bar, white words, the garden along the bottom.
export function pageHero({ eyebrow, h1, lead, spot }) {
  return `<section class="page-hero grad garden-b under-nav" style="--gh:120px">
  <div class="mx-auto max-w-4xl px-6 pt-[124px] sm:pt-[150px] pb-[150px] sm:pb-[170px] text-center">
    <span class="pill">${eyebrow}</span>
    <h1 class="mt-5 font-display font-bold text-[2.2rem] leading-[1.05] sm:text-6xl text-white" style="text-wrap:balance;letter-spacing:-0.035em">${h1}</h1>
    <p class="mx-auto mt-5 sm:mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/85" style="text-wrap:pretty">${lead}</p>
    ${spot ? `<div class="mt-8 on-brand">${storeButtons(spot, { center: true })}</div>` : ""}
  </div>
</section>`;
}

export const breadcrumbSchema = (name, path) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: BRAND, item: SITE + "/" },
    { "@type": "ListItem", position: 2, name, item: SITE + path },
  ],
});
