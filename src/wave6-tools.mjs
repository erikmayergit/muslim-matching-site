// Wave 6 Compounding Engine: 2 More Free Private Interactive Browser Tools (8 tools total)
// 1. /nikah-nama-conditions-builder/ - Private Islamic marriage contract (nikah nama) clauses & discussion builder
// 2. /mahram-checker/                - Interactive Islamic Mahram Checker (Brother & Sister view, 32 relationships)
//
// Rules enforced:
// - Full SSR HTML parity for Google/AI crawlers (default clauses and all 32 mahram rows rendered in static HTML).
// - 100% client-side JS (nothing uploaded), 16px (text-base) inputs, >=44px touch targets, min-w-0 mobile safety.
// - GL-007 compliant: zero Qur'an/hadith typed from memory; verse references link to quran.com; traditional Islamic roles.
// - L-05 plain English, no em-dashes, no prices, no competitor names, live v2 5-stage vetting facts.

const UPDATED = "2026-12-24";
const UPDATED_HUMAN = "24 December 2026";

export const WAVE6_TOOL_LINKS = [
  ["Nikah nama conditions builder", "/nikah-nama-conditions-builder/"],
  ["Mahram checker", "/mahram-checker/"],
];

const escH = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// ── 1. Nikah Nama Conditions Builder (/nikah-nama-conditions-builder/) ────
function buildNikahConditionsBuilder({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/nikah-nama-conditions-builder/";
  const title = "Nikah Nama Conditions Builder: Islamic Marriage Clauses";
  const description = "Build a private list of lawful Islamic marriage contract (nikah nama) conditions to review with your wali and local scholar before nikah.";

  const faq = [
    ["Are written conditions allowed in an Islamic nikah contract?", "Yes. Classical Islamic jurisprudence allows spouses to include lawful written conditions in the nikah contract (shurut fil-nikah) provided those conditions do not forbid what Allah made halal or permit what Allah made haram. Schools of fiqh differ on which specific conditions are legally enforceable, so review every clause with a qualified local scholar or imam."],
    ["What conditions are invalid in a nikah nama?", "Any clause that contradicts the core purpose of Islamic marriage is invalid, such as agreeing to a temporary end date, waiving a husband's obligation of nafaqah completely against Islamic law, or forbidding righteous obligations like prayer or maintaining ties with parents."],
    ["Is a nikah nama legally enforceable in civil court?", `Civil enforceability depends on your country and whether the document meets local family-law requirements (such as independent legal advice and financial disclosure). In countries like the UK, USA, Canada and Australia, a mosque nikah nama alone is often not a civil prenup or civil marriage. See our <a class="text-ultra underline" href="/blog/is-a-nikah-legally-binding-in-uk/">UK nikah legal guide</a>.`],
    ["Does Muslim Matching save the clauses I select here?", "No. Everything stays strictly inside your own browser until you copy or print it. Nothing is sent to any server."],
  ];

  const clauses = [
    {
      id: "c-mahr-split",
      cat: "Mahr & Financial Clarity",
      title: "Clear prompt and deferred mahr schedule",
      text: "The agreed mahr amount, exact portion paid promptly at or before the nikah ceremony, and exact deferred portion (including when it becomes due) shall be written clearly in the nikah nama.",
      checked: true,
    },
    {
      id: "c-housing",
      cat: "Living Arrangements",
      title: "Independent private living quarters",
      text: "The wife shall have independent, private living accommodation (separate kitchen, bathroom and private entrance) suitable to the husband's means, rather than shared in-law living without her ongoing consent.",
      checked: true,
    },
    {
      id: "c-location",
      cat: "Living Arrangements",
      title: "Agreed city or country of residence",
      text: "Both spouses agree to reside in [City / Country] unless both mutually agree to relocate or make hijra in the future.",
      checked: false,
    },
    {
      id: "c-work-study",
      cat: "Study & Work",
      title: "Completing education or lawful work",
      text: "The wife may complete her current degree or continue lawful, modest work under agreed family arrangements without infringing on household peace or her right to financial provision (nafaqah).",
      checked: false,
    },
    {
      id: "c-debt",
      cat: "Mahr & Financial Clarity",
      title: "Full disclosure of existing debts",
      text: "Both parties confirm they have disclosed all major existing debts, riba-bearing loans and ongoing financial dependents prior to signing the nikah contract.",
      checked: true,
    },
    {
      id: "c-polygyny",
      cat: "Marriage Terms",
      title: "Polygyny condition (review with local scholar)",
      text: "The bride stipulates that the husband shall not take an additional wife during this marriage; if he chooses to do so, she retains the option to seek separation through the agreed scholarly process. (Confirm wording and enforceability with your madhhab scholar.)",
      checked: false,
    },
    {
      id: "c-family-visits",
      cat: "Family & Mediation",
      title: "Regular visits with parents and relatives",
      text: "Neither spouse shall unreasonably restrict the other from maintaining family ties and visiting parents within reasonable means and Islamic adab.",
      checked: true,
    },
    {
      id: "c-mediation",
      cat: "Family & Mediation",
      title: "Family and scholarly arbitration before divorce",
      text: "In the event of serious marital dispute, both spouses agree to seek confidential mediation through trusted family representatives (Qur'an 4:35) or qualified local Muslim scholars before taking irreversible steps.",
      checked: true,
    },
    {
      id: "c-civil",
      cat: "Legal Registration",
      title: "Timely civil marriage registration",
      text: "Where civil registration is separate from the mosque ceremony, both spouses agree to complete official civil marriage registration within [30 / 60] days of the nikah.",
      checked: false,
    },
  ];

  const defaultSummary = [
    "Draft Nikah Nama Discussion Clauses (muslim-matching.com/nikah-nama-conditions-builder/)",
    "Note: Draft discussion points only. Review every clause with your wali, a qualified local scholar/imam and a family lawyer where civil enforceability matters.",
    "",
    ...clauses.filter((c) => c.checked).map((c, i) => `${i + 1}. [${c.cat}] ${c.title}: ${c.text}`),
  ].join("\n");

  const clausesHtml = clauses
    .map(
      (c) => `<label class="ncb-card${c.checked ? " ncb-on" : ""} flex items-start gap-3 rounded-xl border border-line bg-paper p-4 cursor-pointer hover:border-ultra/60 transition-colors">
        <input type="checkbox" data-ncb-id="${c.id}" ${c.checked ? "checked" : ""} class="mt-1 h-5 w-5 shrink-0 accent-[#1E3FF5] cursor-pointer" />
        <span class="min-w-0">
          <span class="block text-[11px] font-semibold uppercase tracking-wide text-ultra">${escH(c.cat)}</span>
          <span class="block font-semibold text-sm sm:text-base text-ink mt-0.5">${escH(c.title)}</span>
          <span class="block text-xs sm:text-sm text-ink/70 mt-1 leading-relaxed">${escH(c.text)}</span>
        </span>
      </label>`,
    )
    .join("\n      ");

  const body = `<style>
@media print {
  header.site-header, footer, .no-print, #faq, .blur-\\[140px\\] { display: none !important; }
  body { background: #fff !important; color: #000 !important; }
  #ncb-out { display: none !important; }
  #ncb-print { display: block !important; white-space: pre-wrap; font-size: 12px; line-height: 1.5; border: 1px solid #ccc; padding: 12px; border-radius: 8px; }
}
.ncb-card.ncb-on { border-color: rgba(30,63,245,.4) !important; background: #EEF1FF !important; }
</style>
${pageHero({
  eyebrow: "Free Browser Tool · Privacy First",
  h1: "Nikah nama conditions &amp; clauses builder",
  lead: "Select and customize lawful Islamic marriage contract discussion points to review with your prospective spouse, walī and local imam before signing your nikah nama.",
  spot: "",
})}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="ncb-tool">
      <div class="rounded-xl border border-line bg-alt px-4 py-3 text-xs sm:text-sm text-ink/75 mb-6">
        <strong>Important note:</strong> Islamic schools of fiqh differ on which nikah clauses are binding, and civil courts follow local statute. Use this builder to prepare clear written points to verify with your <strong>walī</strong>, a <strong>qualified local scholar</strong>, and (for civil legal protection) a local family solicitor.
      </div>

      <h2 class="font-display text-lg font-bold text-ink mb-3">Choose discussion clauses to include</h2>
      <div class="space-y-3 mb-6" id="ncb-list">
      ${clausesHtml}
      </div>

      <div class="grid gap-4 sm:grid-cols-2 mb-6 no-print">
        <div class="min-w-0">
          <label for="ncb-city" class="block text-sm font-semibold text-ink">Agreed city / country (fills residence clause)</label>
          <input id="ncb-city" type="text" maxlength="60" placeholder="e.g. London, UK or Dallas, TX" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0">
          <label for="ncb-custom" class="block text-sm font-semibold text-ink">Add your own custom clause (optional)</label>
          <input id="ncb-custom" type="text" maxlength="200" placeholder="e.g. Specific family visit or study plan" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
      </div>

      <div>
        <label for="ncb-out" class="block text-xs font-semibold uppercase tracking-wide text-ink/60 mb-2">Your editable draft clauses summary</label>
        <textarea id="ncb-out" rows="10" class="w-full rounded-2xl border border-line2 bg-paper p-4 text-base text-ink leading-relaxed">${escH(defaultSummary)}</textarea>
        <div id="ncb-print" hidden>${escH(defaultSummary)}</div>
      </div>

      <div class="mt-4 flex flex-wrap items-center gap-3 no-print">
        <button type="button" id="ncb-copy" class="btn-primary min-h-[44px] !py-2.5 !px-5 !text-sm">Copy clauses summary</button>
        <button type="button" onclick="window.print()" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Print / Save PDF</button>
        <span id="ncb-status" role="status" class="text-xs font-semibold text-ultra"></span>
      </div>
    </div>

    <div class="prose-page mt-12 no-print">
      <p class="!mt-0"><strong>Short answer:</strong> Clarifying expectations before marriage prevents heartbreak later. On Muslim Matching, both people discuss deal breakers like living arrangements, polygyny, hijra, work and <a href="/blog/mahr-islam/">mahr</a> in writing during Stage 1 and confirm <a href="/blog/nikah-nama/">nikah conditions</a> in Stage 5 before her <a href="/blog/what-is-a-wali/">walī</a> gets the call. Updated ${UPDATED_HUMAN}.</p>

      <h2>Related nikah contract tools &amp; guides</h2>
      <ul>
        <li><a href="/mahr-calculator/">Mahr calculator &amp; prompt/deferred split planner</a> · <a href="/nikah-checklist/">Interactive nikah checklist</a></li>
        <li><a href="/blog/nikah-nama/">Complete nikah nama guide</a> · <a href="/blog/muslim-marriage-contract/">How a Muslim marriage contract works</a></li>
        <li><a href="/mahram-checker/">Interactive Islamic mahram checker</a> · <a href="/wali-intro-template/">Walī introduction message builder</a></li>
        <li><a href="/muslim-marriage-app-with-wali/">Muslim marriage app with a walī</a> · <a href="/muslim-marriage-app-for-hijabi-niqabi/">App for hijabi &amp; niqabi sisters</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about nikah nama conditions" })}
<div class="no-print">${ctaBand("nikah_conditions_footer", "Settle every deal breaker in writing before her walī gets the call", "Muslim Matching is the middle path: no photos, no open chat, five AI-checked written stages, and her walī’s contact unlocks only after both confirm yes.")}</div>

<script>
(function(){
  var CLAUSES=${JSON.stringify(clauses.map((c) => ({ id: c.id, cat: c.cat, title: c.title, text: c.text })))};
  var outEl=document.getElementById("ncb-out"),
      printEl=document.getElementById("ncb-print"),
      cityEl=document.getElementById("ncb-city"),
      customEl=document.getElementById("ncb-custom"),
      statusEl=document.getElementById("ncb-status");

  function syncPrint(){ if(printEl) printEl.textContent=outEl.value; }

  function rebuild(){
    var city=(cityEl.value||"").trim()||"[City / Country]";
    var custom=(customEl.value||"").trim();
    var lines=[
      "Draft Nikah Nama Discussion Clauses (muslim-matching.com/nikah-nama-conditions-builder/)",
      "Note: Draft discussion points only. Review every clause with your wali, a qualified local scholar/imam and a family lawyer where civil enforceability matters.",
      ""
    ];
    var n=0;
    CLAUSES.forEach(function(c){
      var cb=document.querySelector('input[data-ncb-id="'+c.id+'"]');
      var card=cb&&cb.closest(".ncb-card");
      if(card) card.classList.toggle("ncb-on",!!(cb&&cb.checked));
      if(cb&&cb.checked){
        n++;
        lines.push(n+". ["+c.cat+"] "+c.title+": "+c.text.replace("[City / Country]",city));
      }
    });
    if(custom){
      n++;
      lines.push(n+". [Custom Clause] "+custom);
    }
    if(n===0) lines.push("(Select at least one clause above or type a custom point.)");
    outEl.value=lines.join("\\n");
    syncPrint();
    statusEl.textContent="";
  }

  document.getElementById("ncb-list").addEventListener("change",rebuild);
  cityEl.addEventListener("input",function(){
    var locCb=document.querySelector('input[data-ncb-id="c-location"]');
    if(locCb&&cityEl.value.trim()&&!locCb.checked) locCb.checked=true;
    rebuild();
  });
  customEl.addEventListener("input",rebuild);
  outEl.addEventListener("input",syncPrint);
  document.getElementById("ncb-copy").addEventListener("click",function(){
    var txt=outEl.value;
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(function(){statusEl.textContent="Draft clauses copied to clipboard.";}).catch(function(){outEl.focus();outEl.select();statusEl.textContent="Text selected: press Copy.";});
    }else{
      outEl.focus();outEl.select();statusEl.textContent="Text selected: press Copy.";
    }
  });
})();
</script>`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [
      ORG_SCHEMA,
      { "@type": "WebApplication", name: "Nikah Nama Conditions Builder", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Nikah nama conditions builder", path),
    ],
    body,
  };
}

// ── 2. Interactive Islamic Mahram Checker (/mahram-checker/) ──────────────
function buildMahramChecker({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/mahram-checker/";
  const title = "Who Is My Mahram? Interactive Islamic Mahram Checker";
  const description = "Check who is a permanent mahram vs non-mahram in Islam for sisters and brothers, including cousins, in-laws, step-relatives and foster siblings.";

  const faq = [
    ["Who counts as a permanent mahram in Islam?", `A permanent <a class="text-ultra underline" href="/blog/mahram/">mahram</a> is a relative a Muslim can never lawfully marry due to blood relation, marriage (affinity) or Islamic milk-kinship (rada'ah), as outlined in <a class="text-ultra underline" href="https://quran.com/4/23" rel="noopener">Qur'an 4:23</a> and <a class="text-ultra underline" href="https://quran.com/24/31" rel="noopener">Qur'an 24:31</a>. Hijab and travel-mahram rules apply strictly to permanent mahrams, not temporary marriage bars.`],
    ["Is a cousin or brother-in-law a mahram?", "No. Cousins (on either your father's or mother's side) and your husband's brothers (brothers-in-law) are non-mahrams in Islam. Full hijab and no private seclusion (khalwah) apply with them."],
    ["Is a wife's sister a mahram to her husband?", "No. A man cannot be married to two sisters at the same time (a temporary marriage bar), so while married to his wife he cannot marry her sister, yet her sister is NOT his mahram. Full hijab and modesty rules still apply between them."],
    ["Does step-father or father-in-law count as a mahram for a sister?", "Her father-in-law becomes her permanent mahram immediately upon a valid nikah with his son. A step-father becomes her permanent mahram once his marriage to her mother is consummated (Qur'an 4:23). Confirm complex family or foster cases with a local scholar."],
  ];

  // [id, view ('sister'|'brother'), label, status ('mahram'|'non'|'temp'), badge, reason]
  const relations = [
    // Sister's view (checking men)
    ["s-father", "sister", "Father & grandfathers (paternal/maternal)", "mahram", "Permanent Mahram", "Direct blood ascendant (Qur'an 4:23, 24:31). Permanent mahram (your father, then paternal grandfather, is your primary walī)."],
    ["s-son", "sister", "Son & grandsons", "mahram", "Permanent Mahram", "Direct blood descendant (Qur'an 4:23)."],
    ["s-brother", "sister", "Full brother & half-brother (same father or mother)", "mahram", "Permanent Mahram", "Blood sibling (Qur'an 4:23)."],
    ["s-uncle", "sister", "Paternal uncle (father's brother) & maternal uncle (mother's brother)", "mahram", "Permanent Mahram", "Direct blood uncles (Qur'an 4:23). Note: an aunt's husband is NOT a mahram."],
    ["s-nephew", "sister", "Nephew (brother's son or sister's son)", "mahram", "Permanent Mahram", "Blood nephew (Qur'an 4:23)."],
    ["s-fil", "sister", "Father-in-law (husband's father & grandfathers)", "mahram", "Permanent Mahram", "Permanent mahram by marriage immediately upon a valid nikah (Qur'an 4:23)."],
    ["s-stepson", "sister", "Stepson (husband's son from another marriage)", "mahram", "Permanent Mahram", "Permanent mahram by marriage immediately upon a valid nikah with his father (Qur'an 4:22, 24:31)."],
    ["s-sil", "sister", "Son-in-law (daughter's husband)", "mahram", "Permanent Mahram", "Permanent mahram upon his valid nikah to your daughter (Qur'an 4:23)."],
    ["s-stepfather", "sister", "Stepfather (mother's husband)", "mahram", "Permanent Mahram (after consummation)", "Becomes permanent mahram once his marriage to your mother is consummated (Qur'an 4:23)."],
    ["s-foster", "sister", "Foster brother / foster father (verified Islamic rada'ah)", "mahram", "Permanent Mahram (if valid rada'ah)", "Valid Islamic breastfeeding kinship creates mahram ties like blood ties. Confirm the exact nursing conditions with a scholar."],
    ["s-cousin", "sister", "Male cousin (uncle's or aunt's son)", "non", "Non-Mahram", "Cousins are marriageable in Islam, so full hijab and no khalwah apply."],
    ["s-bil", "sister", "Brother-in-law (husband's brother)", "non", "Non-Mahram", "Not a mahram in Islam. Full hijab and no private seclusion (khalwah) apply."],
    ["s-aunt-husb", "sister", "Aunt's husband (uncle by marriage)", "temp", "Non-Mahram (Temporary bar only)", "He cannot marry you while married to your paternal or maternal aunt, yet he is NOT your mahram. Full hijab and no khalwah apply."],
    ["s-sis-husb", "sister", "Sister's husband (brother-in-law)", "temp", "Non-Mahram (Temporary bar only)", "He cannot marry you while married to your sister, yet he is NOT your mahram. Full hijab and no khalwah apply."],
    ["s-adopted", "sister", "Adopted brother / adoptive father (without rada'ah)", "non", "Non-Mahram", "Islamic guardianship (kafalah) does not alter lineage or create mahram status unless valid infant breastfeeding (rada'ah) occurred."],
    ["s-fiance", "sister", "Fiancé (before the nikah contract is done)", "non", "Non-Mahram", "Engagement (khitbah) is only a promise to marry, not a nikah. Full hijab and chaperoning apply until nikah."],
    // Brother's view (checking women)
    ["b-mother", "brother", "Mother & grandmothers (paternal/maternal)", "mahram", "Permanent Mahram", "Direct blood ascendant (Qur'an 4:23)."],
    ["b-daughter", "brother", "Daughter & granddaughters", "mahram", "Permanent Mahram", "Direct blood descendant (Qur'an 4:23)."],
    ["b-sister", "brother", "Full sister & half-sister (same father or mother)", "mahram", "Permanent Mahram", "Blood sibling (Qur'an 4:23)."],
    ["b-aunt", "brother", "Paternal aunt (father's sister) & maternal aunt (mother's sister)", "mahram", "Permanent Mahram", "Direct blood aunts (Qur'an 4:23). Note: an uncle's wife is NOT a mahram."],
    ["b-niece", "brother", "Niece (brother's daughter or sister's daughter)", "mahram", "Permanent Mahram", "Blood niece (Qur'an 4:23)."],
    ["b-mil", "brother", "Mother-in-law (wife's mother & grandmothers)", "mahram", "Permanent Mahram", "Permanent mahram immediately upon a valid nikah with her daughter (Qur'an 4:23)."],
    ["b-dil", "brother", "Daughter-in-law (son's wife)", "mahram", "Permanent Mahram", "Permanent mahram upon her valid nikah to your son (Qur'an 4:23)."],
    ["b-stepmother", "brother", "Stepmother (father's wife)", "mahram", "Permanent Mahram", "Permanent mahram upon valid nikah to your father (Qur'an 4:22)."],
    ["b-stepdaughter", "brother", "Stepdaughter (wife's daughter)", "mahram", "Permanent Mahram (after consummation)", "Becomes permanent mahram once your marriage to her mother is consummated (Qur'an 4:23)."],
    ["b-foster", "brother", "Foster sister / foster mother (verified Islamic rada'ah)", "mahram", "Permanent Mahram (if valid rada'ah)", "Valid Islamic breastfeeding kinship creates mahram ties like blood ties. Confirm the exact nursing conditions with a scholar."],
    ["b-cousin", "brother", "Female cousin (uncle's or aunt's daughter)", "non", "Non-Mahram", "Cousins are marriageable in Islam, so lowering the gaze and no khalwah apply."],
    ["b-sil", "brother", "Sister-in-law (wife's sister)", "temp", "Non-Mahram (Temporary bar only)", "You cannot marry two sisters at once, yet your wife's sister is NOT your mahram. Modesty and no khalwah apply."],
    ["b-bro-wife", "brother", "Brother's wife (sister-in-law)", "non", "Non-Mahram", "Not a mahram in Islam. Lower the gaze and avoid private seclusion (khalwah)."],
    ["b-uncle-wife", "brother", "Uncle's wife (aunt by marriage)", "non", "Non-Mahram", "Married to your uncle, not related by blood. Full modesty rules apply."],
    ["b-adopted", "brother", "Adopted sister / adoptive mother (without rada'ah)", "non", "Non-Mahram", "Islamic guardianship (kafalah) does not alter lineage or create mahram status unless valid infant breastfeeding (rada'ah) occurred."],
    ["b-fiancee", "brother", "Fiancée (before the nikah contract is done)", "non", "Non-Mahram", "Until the nikah (ijab and qabul) is contracted, she remains a non-mahram. Keep meetings chaperoned with her walī."],
  ];

  const badgeCls = (st) =>
    st === "mahram"
      ? "bg-[#E6F6EC] text-[#146C3C]"
      : st === "temp"
        ? "bg-[#FEF3C7] text-[#92400E]"
        : "bg-[#FEE2E2] text-[#991B1B]";

  const ssrRows = relations
    .map(
      (r) => `<div data-mc-row data-who="${r[1]}" data-search="${escH((r[2] + " " + r[4] + " " + r[5]).toLowerCase())}" ${r[1] === "brother" ? "hidden" : ""} class="rounded-xl border border-line bg-paper p-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="font-display text-base font-bold text-ink">${escH(r[2])}</h3>
          <span class="rounded-full px-3 py-1 text-xs font-semibold ${badgeCls(r[3])}">${escH(r[4])}</span>
        </div>
        <p class="mt-1.5 text-sm text-ink/70 leading-relaxed">${escH(r[5])}</p>
      </div>`,
    )
    .join("\n      ");

  const body = `${pageHero({
    eyebrow: "Free Browser Tool · Fiqh Reference",
    h1: "Who is my mahram? Islamic mahram checker",
    lead: "Instantly check which relatives are permanent mahrams versus non-mahrams in Islam for sisters and brothers, including cousins, in-laws, step-relatives and engaged couples.",
    spot: "",
  })}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="mchk-tool">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="flex flex-wrap gap-2" role="group" aria-label="Choose your perspective">
          <button type="button" data-mc-who="sister" aria-pressed="true" class="min-h-[44px] rounded-full border border-ultra bg-ultra px-4 py-2 text-sm font-semibold text-white">I am a sister (checking men)</button>
          <button type="button" data-mc-who="brother" aria-pressed="false" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-ultra">I am a brother (checking women)</button>
        </div>
      </div>

      <div class="mb-5">
        <label for="mc-q" class="block text-sm font-semibold text-ink">Search any relative</label>
        <input id="mc-q" type="search" autocomplete="off" placeholder="Type cousin, brother-in-law, father-in-law, fiancé, stepfather…" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        <p id="mc-stat" role="status" class="mt-2 text-xs font-semibold text-ink/60">Showing 16 relationships (Sister's view).</p>
      </div>

      <div id="mc-rows" class="space-y-2.5">
      ${ssrRows}
      </div>
      <p id="mc-empty" hidden class="mt-4 text-sm text-ink/65">No matching relationship found. Try simpler words like "cousin", "uncle", "in-law" or "step".</p>

      <p class="mt-6 text-xs text-ink/60">General Sunni fiqh summary based on <a class="text-ultra underline" href="https://quran.com/4/23" rel="noopener">Qur'an 4:23</a> and <a class="text-ultra underline" href="https://quran.com/24/31" rel="noopener">Qur'an 24:31</a>. Always verify complex milk-kinship (rada'ah) or family cases with a qualified local scholar.</p>
    </div>

    <div class="prose-page mt-12">
      <p class="!mt-0"><strong>Short answer:</strong> Before a <a href="/blog/what-is-nikah/">nikah</a> is contracted, a prospective spouse is still a non-mahram, even after engagement (<a href="/glossary/khitbah/">khitbah</a>). Muslim Matching respects this Islamic limit structurally: no face photos, no private chat (<a href="/glossary/khalwah/">khalwah</a>), five written vetting stages, and her <a href="/blog/what-is-a-wali/">walī</a> enters before families meet. Updated ${UPDATED_HUMAN}.</p>

      <h2>Related modesty, walī &amp; marriage guides</h2>
      <ul>
        <li><a href="/blog/mahram/">Complete mahram guide in Islam</a> · <a href="/glossary/khalwah/">What khalwah means in Islam</a></li>
        <li><a href="/glossary/nazrah/">What nazrah (halal viewing) means</a> · <a href="/glossary/haya/">Haya (modesty) in marriage search</a></li>
        <li><a href="/muslim-marriage-app-for-hijabi-niqabi/">Muslim marriage app for hijabi &amp; niqabi sisters</a> · <a href="/muslim-marriage-app-for-practising-muslims/">App for practising Muslims</a></li>
        <li><a href="/nikah-nama-conditions-builder/">Nikah nama conditions builder</a> · <a href="/wali-intro-template/">Walī introduction message builder</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about mahrams in Islam" })}
${ctaBand("mahram_checker_footer", "Check compatibility first without photos or open chat", "You never upload a photo, AI checks every written message before delivery, and attraction and chemistry wait for in person with her walī.")}

<script>
(function(){
  var who="sister", qEl=document.getElementById("mc-q"), statEl=document.getElementById("mc-stat"), emptyEl=document.getElementById("mc-empty");
  var rows=[].slice.call(document.querySelectorAll("[data-mc-row]"));
  var norm=function(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").replace(/['’.-]+/g," ").replace(/\\s+/g," ").trim();};
  var squish=function(s){return norm(s).replace(/\\s+/g,"");};
  function render(){
    var q=norm(qEl.value), qs=squish(qEl.value), shown=0;
    rows.forEach(function(el){
      var matchWho=el.getAttribute("data-who")===who;
      var hay=norm(el.getAttribute("data-search"));
      var hayS=squish(el.getAttribute("data-search"));
      var matchQ=!q||hay.indexOf(q)!==-1||hayS.indexOf(qs)!==-1;
      var ok=matchWho&&matchQ;
      el.hidden=!ok;
      if(ok) shown++;
    });
    emptyEl.hidden=shown>0;
    var lbl=who==="sister"?"Sister's view":"Brother's view";
    statEl.textContent=shown===0?"No matching relationships ("+lbl+").":"Showing "+shown+" relationship"+(shown===1?"":"s")+" ("+lbl+").";
  }
  document.getElementById("mchk-tool").addEventListener("click",function(ev){
    var b=ev.target.closest&&ev.target.closest("[data-mc-who]");
    if(!b) return;
    who=b.getAttribute("data-mc-who");
    document.querySelectorAll("[data-mc-who]").forEach(function(btn){
      var active=btn===b;
      btn.setAttribute("aria-pressed",active?"true":"false");
      btn.className="min-h-[44px] rounded-full border px-4 py-2 text-sm font-semibold "+(active?"border-ultra bg-ultra text-white":"border-line2 bg-white text-ink hover:border-ultra");
    });
    render();
  });
  qEl.addEventListener("input",render);
})();
</script>`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [
      ORG_SCHEMA,
      { "@type": "WebApplication", name: "Islamic Mahram Checker", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Mahram checker", path),
    ],
    body,
  };
}

export function wave6ToolPages(helpers) {
  return [
    buildNikahConditionsBuilder(helpers),
    buildMahramChecker(helpers),
  ];
}
