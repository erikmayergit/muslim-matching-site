// Wave 9 Compounding Engine: 3 New High-Intent Interactive Browser Tools (13 -> 16 Tools Total)
// 1. /fidyah-and-kaffarah-calculator/  (Fidyah & Kaffarah Calculator 2027 across 10 currencies)
// 2. /quran-khatam-calculator/         (Ramadan 2027 30-Day Qur'an Khatam Planner & Progress Tracker)
// 3. /istikhara-decision-journal/      (Private Istikhara & Istisharah Marriage Decision Worksheet)
//
// Rules enforced:
// - Strict privacy: 100% client-side, localStorage with safe try/catch, zero PII sent.
// - Mobile: 16px (text-base) on all inputs/selects/textareas, >=44px touch targets, min-w-0 grid cells.
// - Print: @media print hides interactive inputs/buttons/CTAs and shows crisp print mirrors.
// - L-05 plain English, zero em-dashes, zero raw '&', zero prices/competitors, ORG_SCHEMA on all pages.

const UPDATED = "2026-12-25";
const UPDATED_HUMAN = "25 December 2026";

export const WAVE9_TOOL_LINKS = [
  ["Fidyah &amp; Kaffarah calculator (2027)", "/fidyah-and-kaffarah-calculator/"],
  ["Ramadan Qur'an Khatam calculator &amp; tracker", "/quran-khatam-calculator/"],
  ["Istikhāra marriage decision worksheet", "/istikhara-decision-journal/"],
];

// ── 1. Fidyah & Kaffarah Calculator (/fidyah-and-kaffarah-calculator/) ──────
function buildFidyahKaffarahCalculator({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/fidyah-and-kaffarah-calculator/";
  const title = "Fidyah & Kaffarah Calculator 2027: Missed Fast Charity Tool";
  const description = "Calculate Fidyah (1 meal per missed fast) or Kaffarah (60 meals per deliberately broken fast) for Ramadan 2027 in 10 currencies with clear Islamic rules.";

  const faq = [
    ["Who is allowed to pay Fidyah instead of making up missed fasts?", `Fidyah applies only to someone who has a permanent valid Islamic excuse and cannot reasonably expect to fast later (such as chronic illness or frail old age). Anyone who missed fasts due to temporary illness, travel or menstruation must make up the fasts (<a class="text-ultra underline" href="/missed-fasts-calculator/">Qada</a>) rather than paying Fidyah.`],
    ["When does Kaffarah apply in Ramadan?", "Kaffarah applies to a Muslim who deliberately breaks an obligatory Ramadan fast during the day without a valid Islamic excuse (schools of fiqh differ on whether eating/drinking deliberately requires Kaffarah alongside conjugal relations; consult a qualified scholar for your specific situation). Kaffarah requires fasting 60 consecutive days (alongside making up the broken day via Qada in the majority of Sunni schools); only if genuinely unable to fast 60 consecutive days does one feed 60 poor people per broken fast."],
    ["How much is one Fidyah meal in 2027?", "Each Fidyah covers feeding one poor person a modest average meal (or roughly half a sa' of staple food, around 1.5 to 2.2 kg depending on school). Mosques and charities commonly set a local guide rate (often £5 to £7 in the UK or $10 to $15 in the US/Canada), which you can adjust in the calculator above."],
    ["Can Fidyah or Kaffarah be given to the same poor person?", "Check with your local scholar or masjid charity. Many scholars permit giving multiple days of Fidyah to one poor family, while for Kaffarah the majority require feeding 60 distinct needy people (or giving 60 separate daily meals)."],
  ];

  const body = `<style>
@media print {
  header.site-header, footer, .no-print, #faq, .blur-\\[140px\\] { display: none !important; }
  body { background: #fff !important; color: #000 !important; }
  #fk-inputs { display: none !important; }
  #fk-print { display: block !important; white-space: pre-wrap; font-size: 13px; line-height: 1.6; border: 1px solid #ccc; padding: 14px; border-radius: 8px; }
}
</style>
${pageHero({
  eyebrow: "Free Browser Tool · Ramadan 1448 AH",
  h1: "Fidyah &amp; Kaffarah calculator (2027)",
  lead: "Estimate Fidyah (feeding 1 poor person per missed fast for permanent inability) or Kaffarah (feeding 60 poor people per deliberately broken fast if unable to fast 60 consecutive days) privately in your browser.",
  spot: "",
})}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="fk-tool">
      <div class="grid gap-4 sm:grid-cols-2" id="fk-inputs">
        <div class="sm:col-span-2 min-w-0">
          <label for="fk-mode" class="block text-sm font-semibold text-ink">Calculation type</label>
          <select id="fk-mode" class="mt-1.5 w-full max-w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink">
            <option value="fidyah">Fidyah (permanent inability to fast: 1 poor person per missed day)</option>
            <option value="kaffarah">Kaffarah (deliberately broken fast, unable to fast 60 days: 60 people per day)</option>
          </select>
        </div>
        <div class="min-w-0">
          <label for="fk-cur" class="block text-sm font-semibold text-ink">Currency</label>
          <select id="fk-cur" class="mt-1.5 w-full max-w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink">
            <option value="USD">USD ($ · USA)</option>
            <option value="GBP">GBP (£ · UK)</option>
            <option value="EUR">EUR (€ · Europe)</option>
            <option value="CAD">CAD (CA$ · Canada)</option>
            <option value="AUD">AUD (A$ · Australia)</option>
            <option value="AED">AED (UAE)</option>
            <option value="SAR">SAR (Saudi Arabia)</option>
            <option value="MYR">MYR (RM · Malaysia)</option>
            <option value="PKR">PKR (Rs · Pakistan)</option>
            <option value="IDR">IDR (Rp · Indonesia)</option>
          </select>
        </div>
        <div class="min-w-0">
          <label for="fk-days" class="block text-sm font-semibold text-ink">Number of missed / broken fasts</label>
          <input id="fk-days" type="number" inputmode="numeric" min="1" max="365" step="1" value="30" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="sm:col-span-2 min-w-0">
          <label for="fk-rate" class="block text-sm font-semibold text-ink">Local cost of 1 average meal (editable to match your masjid)</label>
          <input id="fk-rate" type="number" inputmode="decimal" min="0.5" max="1000000" step="any" value="12" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
      </div>

      <div class="mt-6 grid gap-3 sm:grid-cols-3 no-print" aria-live="polite">
        <div class="rounded-2xl border border-line bg-paper p-4 text-center">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Total Meals to Provide</p>
          <p id="fk-meals" class="mt-1 font-display text-2xl font-bold text-ink tabular-nums">30 meals</p>
        </div>
        <div class="rounded-2xl border border-line bg-paper p-4 text-center">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Per Missed Day</p>
          <p id="fk-perday" class="mt-1 font-display text-2xl font-bold text-ink tabular-nums">$12.00</p>
        </div>
        <div class="rounded-2xl border border-line bg-paper p-4 text-center">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Estimated Total Due</p>
          <p id="fk-total" class="mt-1 font-display text-2xl font-bold text-ultra tabular-nums">$360.00</p>
        </div>
      </div>

      <p id="fk-note" class="mt-4 text-sm text-ink/75 leading-relaxed no-print">Fidyah feeds 1 poor person per missed fast (30 meals total). Confirm your local mosque's 2027 Fidyah rate before paying.</p>
      <div id="fk-print" hidden>Fidyah Calculation (muslim-matching.com/fidyah-and-kaffarah-calculator/)
Days: 30 | Rate per meal: $12.00 (USD)
Meals required: 30 | Per day: $12.00 | Total: $360.00</div>

      <div class="mt-5 flex flex-wrap items-center gap-3 no-print">
        <button type="button" id="fk-copy" class="btn-primary min-h-[44px] !py-2.5 !px-5 !text-sm">Copy calculation</button>
        <button type="button" onclick="window.print()" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Print / Save PDF</button>
        <span id="fk-status" role="status" class="text-xs font-semibold text-ultra"></span>
      </div>
      <div id="fk-fb" hidden class="mt-3 no-print">
        <label for="fk-fb-ta" class="block text-xs font-semibold text-ink/60 mb-1">Copy summary manually:</label>
        <textarea id="fk-fb-ta" rows="4" readonly class="w-full rounded-xl border border-line2 bg-paper p-3 text-base text-ink"></textarea>
      </div>
    </div>

    <div class="prose-page mt-12 no-print">
      <p class="!mt-0"><strong>Short answer:</strong> Fidyah is feeding 1 poor person per missed Ramadan fast when a Muslim is permanently unable to fast (chronic illness or old age), while Kaffarah is fasting 60 consecutive days (or feeding 60 poor people if unable) per deliberately broken fast. If you are healthy and missed fasts temporarily, track your make-up fasts with our <a href="/missed-fasts-calculator/">Qada missed fasts tracker</a> instead. Updated ${UPDATED_HUMAN}.</p>

      <h2>Quick comparison: Qada vs Fidyah vs Kaffarah</h2>
      <ul>
        <li><strong><a href="/glossary/qada-fasts/">Qada</a> (make-up fasts):</strong> mandatory for temporary illness, travel, menstruation or post-natal bleeding. You fast 1 day for each missed day before next Ramadan.</li>
        <li><strong><a href="/glossary/fidyah/">Fidyah</a>:</strong> applies only to permanent inability to fast (see <a href="https://quran.com/2/184" rel="noopener">Qur'an 2:184</a>). Feed 1 poor person per missed fast.</li>
        <li><strong>Kaffarah:</strong> applies to deliberately invalidating a Ramadan fast without excuse. First option is fasting 60 consecutive days (alongside making up the broken day via Qada); feeding 60 poor people is only if genuinely unable to fast.</li>
      </ul>

      <h2>Related Ramadan 2027 tools &amp; charity guides</h2>
      <ul>
        <li><a href="/zakat-al-fitr-2027/">Zakat al-Fitr 2027 (Fitrana) guide</a> · <a href="/zakat-calculator/">Annual Zakat calculator (2.5%)</a></li>
        <li><a href="/missed-fasts-calculator/">Missed fasts (Qada) tracker</a> · <a href="/quran-khatam-calculator/">Ramadan Qur'an Khatam calculator</a></li>
        <li><a href="/ramadan-2027-fasting-rules/">What breaks your fast in Ramadan?</a> · <a href="/ramadan-2027/">100 Ramadan 2027 city timetables</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about Fidyah and Kaffarah in Islam" })}
<div class="no-print">${ctaBand("fidyah_footer", "Looking for marriage? Check compatibility first.", "Muslim Matching is the middle path: no photos, no open chat, five AI-checked written stages, and her walī’s contact unlocks only after both confirm yes.")}</div>

<script>
(function(){
  var DEFAULTS={
    USD:{sym:"$",rate:12,dec:2}, GBP:{sym:"£",rate:6,dec:2}, EUR:{sym:"€",rate:10,dec:2},
    CAD:{sym:"CA$",rate:15,dec:2}, AUD:{sym:"A$",rate:15,dec:2}, AED:{sym:"AED ",rate:20,dec:2},
    SAR:{sym:"SAR ",rate:20,dec:2}, MYR:{sym:"RM ",rate:15,dec:2}, PKR:{sym:"Rs ",rate:450,dec:0},
    IDR:{sym:"Rp ",rate:45000,dec:0}
  };
  var modeEl=document.getElementById("fk-mode"), curEl=document.getElementById("fk-cur"),
      daysEl=document.getElementById("fk-days"), rateEl=document.getElementById("fk-rate"),
      mealsEl=document.getElementById("fk-meals"), perEl=document.getElementById("fk-perday"),
      totEl=document.getElementById("fk-total"), noteEl=document.getElementById("fk-note"),
      printEl=document.getElementById("fk-print"), statusEl=document.getElementById("fk-status"),
      fbWrap=document.getElementById("fk-fb"), fbTa=document.getElementById("fk-fb-ta");
  var lastSummary="";

  function fmt(n, cfg){
    if(!isFinite(n)||n<0) n=0;
    return cfg.sym + n.toLocaleString(undefined,{minimumFractionDigits:cfg.dec,maximumFractionDigits:cfg.dec});
  }

  function update(){
    var cfg=DEFAULTS[curEl.value]||DEFAULTS.USD;
    var days=parseInt(daysEl.value,10);
    if(!isFinite(days)||days<1) days=1;
    if(days>365) days=365;
    var rate=parseFloat(rateEl.value);
    if(!isFinite(rate)||rate<0) rate=0;
    if(rate>1000000) rate=1000000;
    var isKaf=modeEl.value==="kaffarah";
    var mult=isKaf?60:1;
    var meals=days*mult;
    var perDay=rate*mult;
    var total=meals*rate;

    mealsEl.textContent=meals.toLocaleString()+" meal"+(meals===1?"":"s");
    perEl.textContent=fmt(perDay,cfg);
    totEl.textContent=fmt(total,cfg);
    noteEl.textContent=isKaf
      ? "Kaffarah feeds 60 poor people per broken fast ("+meals.toLocaleString()+" meals total for "+days+" day"+(days===1?"":"s")+"), applicable only if genuinely unable to fast 60 consecutive days per broken fast. Confirm your exact case with a qualified local scholar."
      : "Fidyah feeds 1 poor person per missed fast ("+meals.toLocaleString()+" meals total for "+days+" day"+(days===1?"":"s")+"), applicable only for permanent inability to fast. Confirm your local masjid's 2027 meal rate before paying.";

    lastSummary=[
      (isKaf?"Kaffarah":"Fidyah")+" Calculation (muslim-matching.com/fidyah-and-kaffarah-calculator/)",
      "Days: "+days+" | Rate per meal: "+fmt(rate,cfg)+" ("+curEl.value+")",
      "Meals required: "+meals.toLocaleString()+" | Per day: "+fmt(perDay,cfg)+" | Total: "+fmt(total,cfg)
    ].join("\\n");
    if(printEl) printEl.textContent=lastSummary;
    statusEl.textContent="";
  }

  curEl.addEventListener("change",function(){
    var cfg=DEFAULTS[curEl.value]||DEFAULTS.USD;
    rateEl.value=String(cfg.rate);
    update();
  });
  modeEl.addEventListener("change",function(){
    if(modeEl.value==="kaffarah" && parseInt(daysEl.value,10)===30){ daysEl.value="1"; }
    update();
  });
  daysEl.addEventListener("input",update);
  rateEl.addEventListener("input",update);
  document.getElementById("fk-copy").addEventListener("click",function(){
    function showFb(){fbTa.value=lastSummary;fbWrap.hidden=false;fbTa.focus();fbTa.select();statusEl.textContent="Select and copy your calculation below.";}
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(lastSummary).then(function(){fbWrap.hidden=true;statusEl.textContent="Calculation copied.";}).catch(showFb);
    }else{showFb();}
  });
  update();
})();
</script>`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [
      ORG_SCHEMA,
      { "@type": "WebApplication", name: "Fidyah and Kaffarah Calculator 2027", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Fidyah and Kaffarah calculator", path),
    ],
    body,
  };
}

// ── 2. Ramadan Qur'an Khatam Calculator & 30-Day Tracker (/quran-khatam-calculator/) ──
function buildQuranKhatamCalculator({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/quran-khatam-calculator/";
  const title = "Quran Khatam Calculator: 30-Day Ramadan Reading Planner";
  const description = "Calculate exact Quran pages per day and per salah to finish 1, 2 or 3 khatams in Ramadan 2027 (604-page Madani Mushaf) with a private 30-day tracker.";

  const faq = [
    ["How many pages of the Qur'an per prayer do I read to finish once in Ramadan?", "A standard 15-line Madani Mushaf has 604 pages (30 Juz). Reading 4 pages around each of the five daily prayers (20 pages a day, or 1 Juz daily) completes 1 full Khatam in 30 days, with 4 extra pages spread across the final days."],
    ["What if Ramadan 2027 is 29 days instead of 30 days?", "Switch the days selector above to 29 days: you simply read 21 pages per day (roughly 4 to 5 pages per salah) to complete the entire 604-page Mushaf before Eid al-Fitr."],
    ["Can sisters adjust the plan for days off during menstruation?", "Yes. Set the reading days selector to 22 or 23 days and the calculator automatically adjusts your daily pages so you still complete a full Khatam comfortably before Eid without rushing."],
    ["Is my 30-day progress saved privately?", "Yes. Every checked Juz is saved strictly in your own browser's localStorage and never uploaded to any server."],
  ];

  const juzBoxes = Array.from({ length: 30 }, (_, i) => {
    const n = i + 1;
    return `<label class="flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl border border-line bg-paper px-2 py-2 text-sm font-semibold text-ink cursor-pointer select-none hover:border-ultra transition-colors" data-juz-box="${n}"><input type="checkbox" class="h-4 w-4 accent-[#1E3FF5]" data-juz="${n}" /><span>Juz ${n}</span></label>`;
  }).join("");

  const body = `<style>
@media print {
  header.site-header, footer, .no-print, #faq, .blur-\\[140px\\] { display: none !important; }
  body { background: #fff !important; color: #000 !important; }
  #qk-inputs, #qk-grid { display: none !important; }
  #qk-print { display: block !important; white-space: pre-wrap; font-size: 13px; line-height: 1.6; border: 1px solid #ccc; padding: 14px; border-radius: 8px; }
}
</style>
${pageHero({
  eyebrow: "Free Browser Tool · Ramadan 2027",
  h1: "Qur'an Khatam calculator &amp; 30-day Juz tracker",
  lead: "Plan 1, 2 or 3 complete readings of the 604-page Madani Mushaf across 29, 30 or custom days, see exact pages per salah, and tick off all 30 Juz privately in your browser.",
  spot: "",
})}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="qk-tool">
      <div class="grid gap-4 sm:grid-cols-2" id="qk-inputs">
        <div class="min-w-0">
          <label for="qk-goal" class="block text-sm font-semibold text-ink">Khatam goal</label>
          <select id="qk-goal" class="mt-1.5 w-full max-w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink">
            <option value="1">1 full Khatam (604 pages)</option>
            <option value="2">2 full Khatams (1,208 pages)</option>
            <option value="3">3 full Khatams (1,812 pages)</option>
          </select>
        </div>
        <div class="min-w-0">
          <label for="qk-days" class="block text-sm font-semibold text-ink">Reading days available (1 to 60)</label>
          <input id="qk-days" type="number" inputmode="numeric" min="1" max="60" step="1" value="30" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
      </div>

      <div class="mt-6 grid gap-3 sm:grid-cols-3 no-print" aria-live="polite">
        <div class="rounded-2xl border border-line bg-paper p-4 text-center">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Pages per Day</p>
          <p id="qk-perday" class="mt-1 font-display text-2xl font-bold text-ultra tabular-nums">21 pages</p>
        </div>
        <div class="rounded-2xl border border-line bg-paper p-4 text-center">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Pages per Salah (5x)</p>
          <p id="qk-persalah" class="mt-1 font-display text-2xl font-bold text-ink tabular-nums">~4.2 pages</p>
        </div>
        <div class="rounded-2xl border border-line bg-paper p-4 text-center">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Juz Checked Off</p>
          <p id="qk-done" class="mt-1 font-display text-2xl font-bold text-ink tabular-nums">0 / 30</p>
        </div>
      </div>

      <div class="mt-4 h-3 w-full overflow-hidden rounded-full bg-line no-print" aria-hidden="true">
        <div id="qk-bar" class="h-full bg-ultra transition-all" style="width:0%"></div>
      </div>
      <p id="qk-note" class="mt-3 text-sm text-ink/75 no-print">Read 4 pages before or after each obligatory prayer (with 1 extra page after Fajr) to finish 1 full Khatam in 30 days.</p>

      <div class="mt-6" id="qk-grid">
        <p id="qk-grid-label" class="text-xs font-semibold uppercase tracking-wide text-ink/60 mb-3">Tick off each Juz as you complete it (saved privately in your browser)</p>
        <div class="grid grid-cols-3 sm:grid-cols-5 gap-2">
          ${juzBoxes}
        </div>
      </div>

      <div id="qk-print" hidden>Ramadan 2027 Qur'an Khatam Plan (muslim-matching.com/quran-khatam-calculator/)
Goal: 1 Khatam (604 pages) in 30 days
Daily target: 21 pages/day (~4.2 pages per salah)
Completed Juz (0/30, 0%): None yet</div>

      <div class="mt-6 flex flex-wrap items-center gap-3 no-print">
        <button type="button" id="qk-copy" class="btn-primary min-h-[44px] !py-2.5 !px-5 !text-sm">Copy reading plan</button>
        <button type="button" onclick="window.print()" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Print / Save PDF</button>
        <button type="button" id="qk-reset" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink/70 hover:text-ink transition-colors">Reset checkboxes</button>
        <span id="qk-status" role="status" class="text-xs font-semibold text-ultra"></span>
      </div>
      <div id="qk-fb" hidden class="mt-3 no-print">
        <label for="qk-fb-ta" class="block text-xs font-semibold text-ink/60 mb-1">Copy plan manually:</label>
        <textarea id="qk-fb-ta" rows="4" readonly class="w-full rounded-xl border border-line2 bg-paper p-3 text-base text-ink"></textarea>
      </div>
    </div>

    <div class="prose-page mt-12 no-print">
      <p class="!mt-0"><strong>Short answer:</strong> To complete 1 full Qur'an Khatam (604 pages) in 30 days of Ramadan 2027, read 20 to 21 pages per day (4 pages around every obligatory prayer). Pair steady recitation with reflection and sincere dua in the <a href="/ramadan-2027-last-10-nights/">last 10 nights of Ramadan 2027</a>. Updated ${UPDATED_HUMAN}.</p>

      <h2>More Ramadan 2027 planning tools</h2>
      <ul>
        <li><a href="/ramadan-2027/">100 Ramadan 2027 city timetables</a> · <a href="/ramadan-2027-countdown/">Ramadan 2027 live countdown</a></li>
        <li><a href="/taraweeh-2027/">Taraweeh 2027 guide</a> · <a href="/laylatul-qadr-2027/">Laylatul Qadr 2027 odd nights</a></li>
        <li><a href="/suhoor-and-iftar-duas/">Suhoor &amp; iftar duas</a> · <a href="/missed-fasts-calculator/">Missed fasts (Qada) tracker</a></li>
        <li><a href="/fidyah-and-kaffarah-calculator/">Fidyah &amp; Kaffarah calculator</a> · <a href="/eid-al-fitr-2027/">Eid al-Fitr 2027 (50 cities)</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about finishing the Qur'an in Ramadan" })}
<div class="no-print">${ctaBand("khatam_footer", "Check compatibility first, leave attraction for in person with her walī", "Muslim Matching has no photos and no open chat. Five AI-checked written stages settle compatibility before her walī gets the call.")}</div>

<script>
(function(){
  var STORAGE_ID="mm_quran_khatam_v1";
  var goalEl=document.getElementById("qk-goal"), daysEl=document.getElementById("qk-days"),
      perDayEl=document.getElementById("qk-perday"), perSalahEl=document.getElementById("qk-persalah"),
      doneEl=document.getElementById("qk-done"), barEl=document.getElementById("qk-bar"),
      noteEl=document.getElementById("qk-note"), gridLabelEl=document.getElementById("qk-grid-label"),
      printEl=document.getElementById("qk-print"),
      statusEl=document.getElementById("qk-status"), fbWrap=document.getElementById("qk-fb"),
      fbTa=document.getElementById("qk-fb-ta");
  var boxes=[].slice.call(document.querySelectorAll("[data-juz]"));
  var checked={};
  var lastSummary="";

  try{
    var s=JSON.parse(localStorage.getItem(STORAGE_ID)||"null");
    if(s&&typeof s==="object"){
      if(s.g==="1"||s.g==="2"||s.g==="3") goalEl.value=s.g;
      if(isFinite(s.d)&&s.d>=1&&s.d<=60) daysEl.value=String(Math.floor(s.d));
      if(Array.isArray(s.c)) s.c.forEach(function(n){ checked[n]=true; });
    }
  }catch(e){}

  boxes.forEach(function(cb){
    var n=Number(cb.getAttribute("data-juz"));
    cb.checked=!!checked[n];
  });

  function paintBoxes(){
    boxes.forEach(function(cb){
      var lbl=cb.closest("[data-juz-box]");
      if(!lbl) return;
      lbl.classList.toggle("border-ultra", cb.checked);
      lbl.classList.toggle("bg-white", cb.checked);
      lbl.classList.toggle("bg-paper", !cb.checked);
    });
  }

  function update(){
    var g=parseInt(goalEl.value,10)||1;
    var days=parseInt(daysEl.value,10);
    if(!isFinite(days)||days<1) days=1;
    if(days>60) days=60;
    var totalPages=604*g;
    var perDay=Math.ceil(totalPages/days);
    var perSalah=(perDay/5);
    var doneList=[];
    boxes.forEach(function(cb){ if(cb.checked) doneList.push(Number(cb.getAttribute("data-juz"))); });
    var pct=Math.round((doneList.length/30)*100);

    try{localStorage.setItem(STORAGE_ID,JSON.stringify({g:String(g),d:days,c:doneList}));}catch(e){}
    paintBoxes();

    perDayEl.textContent=perDay+" page"+(perDay===1?"":"s");
    perSalahEl.textContent="~"+perSalah.toFixed(1)+" pages";
    doneEl.textContent=doneList.length+" / 30";
    barEl.style.width=pct+"%";
    if(gridLabelEl){
      gridLabelEl.textContent=g>1
        ? "Current Khatam cycle (Juz 1 to 30): clear checkboxes when starting Khatam 2"+(g===3?" or 3":"")+" (saved privately in your browser)"
        : "Tick off each Juz as you complete it (saved privately in your browser)";
    }
    noteEl.textContent="To complete "+g+" Khatam"+(g===1?"":"s")+" ("+totalPages.toLocaleString()+" pages) in "+days+" day"+(days===1?"":"s")+", aim for "+perDay+" pages daily (about "+perSalah.toFixed(1)+" pages around each of the 5 prayers).";

    lastSummary=[
      "Ramadan 2027 Qur'an Khatam Plan (muslim-matching.com/quran-khatam-calculator/)",
      "Goal: "+g+" Khatam"+(g===1?"":"s")+" ("+totalPages.toLocaleString()+" pages) in "+days+" days",
      "Daily target: "+perDay+" pages/day (~"+perSalah.toFixed(1)+" pages per salah)",
      (g>1?"Current Khatam cycle Juz (":"Completed Juz (")+doneList.length+"/30, "+pct+"%): "+(doneList.length?doneList.join(", "):"None yet")
    ].join("\\n");
    if(printEl) printEl.textContent=lastSummary;
    statusEl.textContent="";
  }

  goalEl.addEventListener("change",update);
  daysEl.addEventListener("input",update);
  boxes.forEach(function(cb){ cb.addEventListener("change",update); });
  document.getElementById("qk-reset").addEventListener("click",function(){
    if(!window.confirm("Clear all checked Juz progress?")) return;
    boxes.forEach(function(cb){ cb.checked=false; });
    fbWrap.hidden=true;
    update();
    statusEl.textContent="Juz checkboxes cleared.";
  });
  document.getElementById("qk-copy").addEventListener("click",function(){
    function showFb(){fbTa.value=lastSummary;fbWrap.hidden=false;fbTa.focus();fbTa.select();statusEl.textContent="Select and copy your plan below.";}
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(lastSummary).then(function(){fbWrap.hidden=true;statusEl.textContent="Reading plan copied.";}).catch(showFb);
    }else{showFb();}
  });
  update();
})();
</script>`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [
      ORG_SCHEMA,
      { "@type": "WebApplication", name: "Ramadan Quran Khatam Calculator and Tracker", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Quran Khatam calculator", path),
    ],
    body,
  };
}

// ── 3. Istikhara Marriage Decision Worksheet (/istikhara-decision-journal/) ─
function buildIstikharaDecisionJournal({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/istikhara-decision-journal/";
  const title = "Istikhara Marriage Decision Worksheet & Istisharah Guide";
  const description = "Private browser worksheet pairing Salat al-Istikhara with istisharah: review deen, wali feedback, references and deal breakers calmly without dream myths.";

  const faq = [
    ["Do I need to see a dream after praying Istikhāra for marriage?", `No. Scholars emphasize that seeing a green or white dream is a cultural myth, not an Islamic requirement. After praying <a class="text-ultra underline" href="/blog/istikhara/">Salat al-Istikhāra</a> and taking wise counsel (<a class="text-ultra underline" href="/glossary/istisharah/">istisharah</a>), look at whether the path becomes clearly facilitated or blocked with peace of mind.`],
    ["Should I pray Istikhāra before or after vetting deal breakers?", "Pray Istikhāra once you have genuine facts in front of you (deen practice, deal breakers, walī/family impressions and references), and keep praying it calmly as you step toward khitbah and nikah."],
    ["Can I pray Istikhāra more than once for the same marriage proposal?", "Yes. If you still feel unsure after gathering more facts, you may pray Salat al-Istikhāra repeatedly while consulting trusted elders and your walī."],
    ["Are my private notes saved on Muslim Matching servers?", "No. Everything you enter stays strictly inside your own browser (localStorage) and clears whenever you click Reset."],
  ];

  const CHECKS = [
    ["c1", "Core five daily prayers and visible deen verified (not just claimed)"],
    ["c2", "Stage-1 deal breakers aligned (children, living plan, mahr, work, hijra)"],
    ["c3", "Parents / walī informed and consulted honestly (istisharah)"],
    ["c4", "At least two independent real-world references checked by family"],
    ["c5", "Chaperoned family meeting (nazrah) completed with dignity"],
    ["c6", "Prayed two rak'ahs of Salat al-Istikhāra and read the prophetic dua sincerely"],
  ];

  const body = `<style>
@media print {
  header.site-header, footer, .no-print, #faq, .blur-\\[140px\\] { display: none !important; }
  body { background: #fff !important; color: #000 !important; }
  #ij-form { display: none !important; }
  #ij-print { display: block !important; white-space: pre-wrap; font-size: 13px; line-height: 1.6; border: 1px solid #ccc; padding: 14px; border-radius: 8px; }
}
</style>
${pageHero({
  eyebrow: "Free Browser Tool · Istikhāra &amp; Istisharah",
  h1: "Istikhāra &amp; istisharah marriage decision worksheet",
  lead: "Replace anxiety and dream superstitions with clear Islamic decision-making: weigh deen, deal breakers, walī counsel and Salat al-Istikhāra calmly in one private browser sheet.",
  spot: "",
})}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="ij-tool">
      <div id="ij-form">
        <p class="text-xs font-semibold uppercase tracking-wide text-ink/60 mb-3">1. Essential Islamic checks before deciding</p>
        <div class="grid gap-2.5">
          ${CHECKS.map(([id, label]) => `<label class="flex items-start gap-3 min-h-[44px] rounded-xl border border-line bg-paper px-3.5 py-3 text-sm text-ink cursor-pointer" data-ij-row="${id}"><input type="checkbox" id="ij-${id}" class="mt-0.5 h-4 w-4 shrink-0 accent-[#1E3FF5]" /><span>${label}</span></label>`).join("")}
        </div>

        <div class="mt-6 grid gap-4">
          <div class="min-w-0">
            <label for="ij-strengths" class="block text-sm font-semibold text-ink">2. Confirmed strengths in deen &amp; character</label>
            <textarea id="ij-strengths" rows="3" maxlength="600" placeholder="e.g. Guards salah, calm with parents, clear financial plan, local imam spoke well of his character..." class="mt-1.5 w-full rounded-xl border border-line2 bg-white p-3.5 text-base text-ink"></textarea>
          </div>
          <div class="min-w-0">
            <label for="ij-concerns" class="block text-sm font-semibold text-ink">3. Unresolved questions or red flags to clarify</label>
            <textarea id="ij-concerns" rows="3" maxlength="600" placeholder="e.g. Need clarity on living near family after first year, confirm debt-free timeline..." class="mt-1.5 w-full rounded-xl border border-line2 bg-white p-3.5 text-base text-ink"></textarea>
          </div>
          <div class="min-w-0">
            <label for="ij-counsel" class="block text-sm font-semibold text-ink">4. Advice from walī, parents or trusted mentor (istisharah)</label>
            <textarea id="ij-counsel" rows="2" maxlength="400" placeholder="e.g. Father felt comfortable after speaking with his uncle and local masjid..." class="mt-1.5 w-full rounded-xl border border-line2 bg-white p-3.5 text-base text-ink"></textarea>
          </div>
        </div>
      </div>

      <div class="mt-6 rounded-2xl border border-line bg-paper p-5 no-print" aria-live="polite">
        <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Readiness Snapshot</p>
        <p id="ij-score" class="mt-1 font-display text-2xl font-bold text-ultra">0 / 6 foundation checks complete</p>
        <p id="ij-guide" class="mt-2 text-sm text-ink/75">Gather clear facts on deen, deal breakers and family counsel before pressing for a final yes or no.</p>
      </div>

      <div id="ij-print" hidden>Istikhara &amp; Istisharah Marriage Reflection (muslim-matching.com/istikhara-decision-journal/)
Foundation checks (0/6): open in your browser to fill and print your personal notes.</div>

      <div class="mt-5 flex flex-wrap items-center gap-3 no-print">
        <button type="button" id="ij-copy" class="btn-primary min-h-[44px] !py-2.5 !px-5 !text-sm">Copy private reflection</button>
        <button type="button" onclick="window.print()" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Print / Save PDF</button>
        <button type="button" id="ij-reset" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink/70 hover:text-ink transition-colors">Clear worksheet</button>
        <span id="ij-status" role="status" class="text-xs font-semibold text-ultra"></span>
      </div>
      <div id="ij-fb" hidden class="mt-3 no-print">
        <label for="ij-fb-ta" class="block text-xs font-semibold text-ink/60 mb-1">Copy reflection manually:</label>
        <textarea id="ij-fb-ta" rows="4" readonly class="w-full rounded-xl border border-line2 bg-paper p-3 text-base text-ink"></textarea>
      </div>
    </div>

    <div class="prose-page mt-12 no-print">
      <p class="!mt-0"><strong>Short answer:</strong> Sound Islamic marriage decisions combine two steps: <strong>istisharah</strong> (gathering honest facts and consulting your walī and elders) and <strong>Salat al-Istikhāra</strong> (asking Allah to ease the marriage if it is good for your deen and life, or turn it away cleanly if not). Read the full prayer steps in our <a href="/blog/istikhara/">how to pray istikhāra guide</a>. Updated ${UPDATED_HUMAN}.</p>

      <h2>More structured vetting tools</h2>
      <ul>
        <li><a href="/islamic-marriage-compatibility-quiz/">12 Islamic deal-breaker check</a> · <a href="/muslim-marriage-red-flags/">9 marriage red flags before nikah</a></li>
        <li><a href="/muslim-marriage-questions-for-wali/">25 questions for a walī to ask</a> · <a href="/questions-to-ask-her-wali/">15 questions for brothers meeting her walī</a></li>
        <li><a href="/glossary/istisharah/">Istisharah explained</a> · <a href="/glossary/shura/">Shura (consultation) in Islam</a></li>
        <li><a href="/nikah-readiness-quiz/">Nikah readiness quiz</a> · <a href="/nikah-checklist/">Interactive nikah checklist</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about Istikhāra for marriage" })}
<div class="no-print">${ctaBand("istikhara_footer", "Get clear written facts before deciding", "Muslim Matching walks matched users through five AI-checked written stages with no photos and no open chat, then hands over to her walī when both say yes.")}</div>

<script>
(function(){
  var STORAGE_ID="mm_istikhara_journal_v1";
  var IDS=["c1","c2","c3","c4","c5","c6"];
  var LABELS=${JSON.stringify(CHECKS.map((c) => c[1]))};
  var sEl=document.getElementById("ij-strengths"), cEl=document.getElementById("ij-concerns"),
      kEl=document.getElementById("ij-counsel"), scoreEl=document.getElementById("ij-score"),
      guideEl=document.getElementById("ij-guide"), printEl=document.getElementById("ij-print"),
      statusEl=document.getElementById("ij-status"), fbWrap=document.getElementById("ij-fb"),
      fbTa=document.getElementById("ij-fb-ta");
  var lastSummary="";

  try{
    var d=JSON.parse(localStorage.getItem(STORAGE_ID)||"null");
    if(d&&typeof d==="object"){
      IDS.forEach(function(id){ var el=document.getElementById("ij-"+id); if(el) el.checked=!!d[id]; });
      if(typeof d.s==="string") sEl.value=d.s;
      if(typeof d.c==="string") cEl.value=d.c;
      if(typeof d.k==="string") kEl.value=d.k;
    }
  }catch(e){}

  function update(){
    var state={s:sEl.value,c:cEl.value,k:kEl.value};
    var count=0, checkedLines=[];
    IDS.forEach(function(id,i){
      var el=document.getElementById("ij-"+id);
      var on=el&&el.checked;
      state[id]=on;
      if(on) count++;
      checkedLines.push((on?"[x] ":"[ ] ")+LABELS[i]);
      var row=el&&el.closest("[data-ij-row]");
      if(row){ row.classList.toggle("border-ultra",on); row.classList.toggle("bg-white",on); row.classList.toggle("bg-paper",!on); }
    });
    try{localStorage.setItem(STORAGE_ID,JSON.stringify(state));}catch(e){}

    scoreEl.textContent=count+" / 6 foundation checks complete";
    if(count===6){
      guideEl.textContent="All 6 Islamic foundation checks are complete. Trust Allah after your istikhāra and take the next clear step calmly with both families.";
    } else if(count>=4){
      guideEl.textContent="You have solid groundwork. Close the remaining "+(6-count)+" check"+(6-count===1?"":"s")+" (especially family counsel and references) before finalizing.";
    } else {
      guideEl.textContent="Gather clear facts on deen, deal breakers, references and family counsel before pressing for a final yes or no.";
    }

    lastSummary=[
      "Istikhara & Istisharah Marriage Reflection (muslim-matching.com/istikhara-decision-journal/)",
      "Foundation checks ("+count+"/6):",
      checkedLines.join("\\n"),
      "Confirmed strengths: "+(sEl.value.trim()||"(none entered)"),
      "Open questions / concerns: "+(cEl.value.trim()||"(none entered)"),
      "Wali / mentor counsel: "+(kEl.value.trim()||"(none entered)")
    ].join("\\n\\n");
    if(printEl) printEl.textContent=lastSummary;
    statusEl.textContent="";
  }

  IDS.forEach(function(id){ var el=document.getElementById("ij-"+id); if(el) el.addEventListener("change",update); });
  [sEl,cEl,kEl].forEach(function(el){ el.addEventListener("input",update); });
  document.getElementById("ij-reset").addEventListener("click",function(){
    if(!window.confirm("Clear your entire private Istikhara worksheet?")) return;
    IDS.forEach(function(id){ var el=document.getElementById("ij-"+id); if(el) el.checked=false; });
    sEl.value=""; cEl.value=""; kEl.value=""; fbWrap.hidden=true;
    update();
    statusEl.textContent="Worksheet cleared.";
  });
  document.getElementById("ij-copy").addEventListener("click",function(){
    function showFb(){fbTa.value=lastSummary;fbWrap.hidden=false;fbTa.focus();fbTa.select();statusEl.textContent="Select and copy your reflection below.";}
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(lastSummary).then(function(){fbWrap.hidden=true;statusEl.textContent="Reflection copied.";}).catch(showFb);
    }else{showFb();}
  });
  update();
})();
</script>`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [
      ORG_SCHEMA,
      { "@type": "WebApplication", name: "Istikhara Marriage Decision Worksheet", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Istikhara decision worksheet", path),
    ],
    body,
  };
}

export function wave9ToolPages(helpers) {
  return [
    buildFidyahKaffarahCalculator(helpers),
    buildQuranKhatamCalculator(helpers),
    buildIstikharaDecisionJournal(helpers),
  ];
}
