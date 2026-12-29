// Wave 7 Compounding Engine: 3 More Private Interactive Browser Tools (11 tools total)
// 1. /zakat-calculator/                    - Private Zakat al-Mal calculator (gold/silver nisab + 2.5% due)
// 2. /nikah-budget-calculator/             - Debt-free Islamic nikah & walimah budget planner
// 3. /islamic-marriage-compatibility-quiz/ - 12-point Stage-1 deal-breaker snapshot builder
//
// Rules enforced:
// - 100% client-side JS (nothing uploaded), 16px (text-base) inputs/textareas, >=44px touch targets, min-w-0 mobile safety.
// - Clean print mirrors + .no-print on ctaBand; clipboard textarea fallbacks; full SSR HTML parity.
// - GL-007 compliant: zero Qur'an/hadith typed from memory; verse references link to quran.com; traditional Islamic roles.
// - L-05 plain English, no em-dashes, no hardcoded live metal spot prices, no Muslim Matching prices, no competitor names.

const UPDATED = "2026-12-24";
const UPDATED_HUMAN = "24 December 2026";

export const WAVE7_TOOL_LINKS = [
  ["Zakat calculator", "/zakat-calculator/"],
  ["Nikah budget calculator", "/nikah-budget-calculator/"],
  ["Marriage deal-breaker check", "/islamic-marriage-compatibility-quiz/"],
];

const escH = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// ── 1. Zakat Calculator (/zakat-calculator/) ──────────────────────────────
function buildZakatCalculator({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/zakat-calculator/";
  const title = "Zakat Calculator: Gold & Silver Nisab (Private Browser Tool)";
  const description = "Free private Islamic Zakat calculator: enter your local silver or gold price per gram, savings, investments and due debts to calculate 2.5% Zakat.";

  const faq = [
    ["How much is the Zakat nisab threshold in grams of gold and silver?", "The classical nisab threshold is 87.48 grams of pure gold (20 mithqal) or 612.36 grams of pure silver (200 dirhams). The Hanafi school generally uses the lower silver nisab so more eligible Muslims give charity to the poor, while many other scholars use the gold nisab. Confirm which standard your local scholar recommends."],
    ["When is Zakat due on my savings?", "Zakat al-Mal (2.5%) becomes obligatory once your net zakatable wealth stays at or above the nisab threshold for one full Islamic lunar year (hawl). Many Muslims calculate and pay their annual Zakat during Ramadan."],
    ["Does Zakat apply to my primary home or personal car?", "No. Your personal residence, everyday clothing, household furniture and personal car are exempt from Zakat. Cash, bank balances, gold and silver holdings, investment shares and business inventory held for sale are zakatable."],
    ["How does Zakat al-Mal differ from Zakat al-Fitr?", `Zakat al-Mal is 2.5% of net wealth above nisab held for a lunar year, whereas <a class="text-ultra underline" href="/zakat-al-fitr-2027/">Zakat al-Fitr (Fitrana)</a> is a smaller fixed charity per household member due before the <a class="text-ultra underline" href="/eid-al-fitr-2027/">Eid al-Fitr prayer</a>.`],
  ];

  const body = `<style>
@media print {
  header.site-header, footer, .no-print, #faq, .blur-\\[140px\\] { display: none !important; }
  body { background: #fff !important; color: #000 !important; }
  #zk-tool > :not(#zk-print) { display: none !important; }
  #zk-print { display: block !important; white-space: pre-wrap; font-size: 12px; line-height: 1.5; border: 1px solid #ccc; padding: 12px; border-radius: 8px; margin-top: 12px; }
}
</style>
${pageHero({
  eyebrow: "Free Browser Tool · 100% Private",
  h1: "Islamic Zakat calculator (gold &amp; silver nisab)",
  lead: "Calculate your 2.5% annual Zakat al-Mal privately inside your browser. Enter today's local silver or gold price per gram, your savings, investments and immediate debts.",
  spot: "",
})}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="zk-tool">
      <div class="grid gap-4 sm:grid-cols-3">
        <div class="min-w-0">
          <label for="zk-curr" class="block text-sm font-semibold text-ink">Currency</label>
          <select id="zk-curr" class="mt-1.5 w-full max-w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink">
            <option value="USD">USD ($)</option>
            <option value="GBP">GBP (£)</option>
            <option value="CAD">CAD ($)</option>
            <option value="AUD">AUD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="SAR">SAR</option>
            <option value="AED">AED</option>
            <option value="PKR">PKR</option>
            <option value="MYR">MYR</option>
            <option value="IDR">IDR</option>
          </select>
        </div>
        <div class="min-w-0">
          <label for="zk-basis" class="block text-sm font-semibold text-ink">Nisab basis</label>
          <select id="zk-basis" class="mt-1.5 w-full max-w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink">
            <option value="silver">Silver (612.36g · Hanafi / cautious)</option>
            <option value="gold">Gold (87.48g · classical gold standard)</option>
          </select>
        </div>
        <div class="min-w-0">
          <label for="zk-metal" class="block text-sm font-semibold text-ink" id="zk-metal-lbl">Silver price per gram</label>
          <input id="zk-metal" type="number" inputmode="decimal" min="0" max="100000000" step="any" placeholder="e.g. 1.05" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
      </div>

      <hr class="my-6 border-line" />

      <h2 class="font-display text-lg font-bold text-ink mb-3">Zakatable assets (held for 1 lunar year)</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <div class="min-w-0">
          <label for="zk-cash" class="block text-sm font-semibold text-ink">Cash &amp; bank savings</label>
          <input id="zk-cash" type="number" inputmode="decimal" min="0" max="100000000000" step="any" placeholder="0" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0">
          <label for="zk-metals" class="block text-sm font-semibold text-ink">Gold &amp; silver holdings (value)</label>
          <input id="zk-metals" type="number" inputmode="decimal" min="0" max="100000000000" step="any" placeholder="0" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0">
          <label for="zk-invest" class="block text-sm font-semibold text-ink">Zakatable shares, crypto &amp; business stock</label>
          <input id="zk-invest" type="number" inputmode="decimal" min="0" max="100000000000" step="any" placeholder="0" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0">
          <label for="zk-owed-in" class="block text-sm font-semibold text-ink">Money owed to you (likely repaid)</label>
          <input id="zk-owed-in" type="number" inputmode="decimal" min="0" max="100000000000" step="any" placeholder="0" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0 sm:col-span-2">
          <label for="zk-debts" class="block text-sm font-semibold text-ink">Deduct immediate due debts &amp; bills</label>
          <input id="zk-debts" type="number" inputmode="decimal" min="0" max="100000000000" step="any" placeholder="0" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
          <p class="mt-1 text-xs text-ink/60">Enter short-term debts and bills due now. For multi-year loans or retirement accounts, confirm your school's rule with a local scholar.</p>
        </div>
      </div>

      <div class="mt-6 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <div class="rounded-2xl border border-line bg-paper p-4 min-w-0">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Nisab threshold</p>
          <p class="mt-1 font-display text-xl font-bold text-ink tabular-nums break-words" id="zk-nisab">Enter metal price</p>
        </div>
        <div class="rounded-2xl border border-line bg-paper p-4 min-w-0">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Net zakatable wealth</p>
          <p class="mt-1 font-display text-xl font-bold text-ink tabular-nums break-words" id="zk-net">0.00</p>
        </div>
        <div class="rounded-2xl border border-ultra/30 bg-[#EEF1FF] p-4 min-w-0">
          <p class="text-xs font-semibold uppercase tracking-wide text-ultra">Zakat due (2.5%)</p>
          <p class="mt-1 font-display text-2xl font-bold text-ultra tabular-nums break-words" id="zk-due">0.00</p>
        </div>
      </div>
      <p id="zk-verdict" role="status" class="mt-3 text-sm font-semibold text-ink/75">Enter today's silver or gold price per gram and your zakatable assets above.</p>
      <div id="zk-print" hidden></div>

      <div class="mt-5 flex flex-wrap items-center gap-3 no-print">
        <button type="button" id="zk-copy" class="btn-primary min-h-[44px] !py-2.5 !px-5 !text-sm">Copy Zakat summary</button>
        <button type="button" onclick="window.print()" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Print / Save PDF</button>
        <span id="zk-status" role="status" class="text-xs font-semibold text-ultra"></span>
      </div>
      <div id="zk-fb-wrap" hidden class="mt-4 no-print">
        <label for="zk-fb" class="block text-xs font-semibold text-ink/65">Copy your Zakat summary below:</label>
        <textarea id="zk-fb" readonly rows="5" class="mt-1 w-full rounded-xl border border-line2 bg-paper p-3 text-base text-ink select-all"></textarea>
      </div>
    </div>

    <div class="prose-page mt-12 no-print">
      <p class="!mt-0"><strong>Short answer:</strong> Zakat is one of the <a href="/blog/5-pillars-of-islam/">five pillars of Islam</a>: 2.5% of net zakatable wealth held above the nisab threshold (87.48g gold or 612.36g silver) for one lunar year (<a href="https://quran.com/9/60" rel="noopener">Qur'an 9:60</a> names the eight eligible recipient categories). Updated ${UPDATED_HUMAN}.</p>

      <h2>Ramadan 2027 &amp; marriage planning tools</h2>
      <ul>
        <li><a href="/zakat-al-fitr-2027/">Zakat al-Fitr (Fitrana) 2027 guide</a> · <a href="/eid-al-fitr-2027/">Eid al-Fitr 2027 prayer windows by city</a></li>
        <li><a href="/ramadan-2027/">100 printable Ramadan 2027 city timetables</a> · <a href="/laylatul-qadr-2027/">Laylatul Qadr 2027 odd nights</a></li>
        <li><a href="/mahr-calculator/">Mahr calculator (Sunnah silver weight)</a> · <a href="/nikah-budget-calculator/">Debt-free nikah &amp; walimah budget calculator</a></li>
        <li><a href="/glossary/nafaqah/">Nafaqah (financial provision in marriage)</a> · <a href="/muslim-marriage-app/">Muslim Matching marriage app</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about calculating Zakat" })}
<div class="no-print">${ctaBand("zakat_calc_footer", "Check compatibility first before bringing a match to her walī", "Muslim Matching is the middle path: no photos, no open chat, five AI-checked written stages, and attraction checked last in person with her family.")}</div>

<script>
(function(){
  var currEl=document.getElementById("zk-curr"), basisEl=document.getElementById("zk-basis"),
      metalEl=document.getElementById("zk-metal"), metalLbl=document.getElementById("zk-metal-lbl"),
      cashEl=document.getElementById("zk-cash"), metalsEl=document.getElementById("zk-metals"),
      investEl=document.getElementById("zk-invest"), owedEl=document.getElementById("zk-owed-in"),
      debtsEl=document.getElementById("zk-debts"), nisabEl=document.getElementById("zk-nisab"),
      netEl=document.getElementById("zk-net"), dueEl=document.getElementById("zk-due"),
      verdictEl=document.getElementById("zk-verdict"), printEl=document.getElementById("zk-print"),
      statusEl=document.getElementById("zk-status"), fbWrap=document.getElementById("zk-fb-wrap"),
      fbTa=document.getElementById("zk-fb");

  function num(el,maxVal){var v=parseFloat(el.value);if(!isFinite(v)||v<=0) return 0;return maxVal&&v>maxVal?maxVal:v;}
  function fmt(v,c){
    var dec=(c==="IDR"||c==="PKR")?0:2;
    try{return new Intl.NumberFormat("en-US",{style:"currency",currency:c,minimumFractionDigits:dec,maximumFractionDigits:dec}).format(v);}
    catch(e){return c+" "+v.toFixed(dec);}
  }
  function summaryText(c,basis,nisab,net,dueText,status){
    return [
      "Islamic Zakat Calculation Summary (muslim-matching.com/zakat-calculator/)",
      "Currency: "+c+" | Basis: "+(basis==="gold"?"Gold (87.48g)":"Silver (612.36g)"),
      "Nisab threshold: "+(nisab>0?fmt(nisab,c):"Not entered"),
      "Net zakatable wealth: "+fmt(net,c),
      "Estimated Zakat due (2.5%): "+dueText,
      "Status: "+status,
      "Note: Confirm complex assets or long-term debts with a qualified local scholar."
    ].join("\\n");
  }

  var lastSummary="";
  function update(){
    var c=currEl.value, basis=basisEl.value;
    var grams=basis==="gold"?87.48:612.36;
    metalLbl.textContent=basis==="gold"?"Gold price per gram (24k)":"Silver price per gram";
    metalEl.placeholder=basis==="gold"?"e.g. 92.00":"e.g. 1.05";
    var unitPrice=num(metalEl,1e8);
    var nisab=unitPrice>0?Math.round(unitPrice*grams*100)/100:0;
    var totalAssets=num(cashEl,1e11)+num(metalsEl,1e11)+num(investEl,1e11)+num(owedEl,1e11);
    var net=Math.max(0,Math.round((totalAssets-num(debtsEl,1e11))*100)/100);
    var due=0, dueText="", msg="";
    if(nisab>0){
      nisabEl.textContent=fmt(nisab,c);
      if(net+1e-6>=nisab){
        due=net*0.025;
        dueText=fmt(due,c);
        msg="Above nisab: Zakat of "+dueText+" is due if held for one full lunar year.";
      } else {
        due=0;
        dueText=fmt(0,c);
        msg="Below nisab ("+fmt(nisab,c)+"): no obligatory Zakat al-Mal is due right now.";
      }
    } else {
      nisabEl.textContent="Enter metal price";
      dueText="Pending nisab";
      msg=net>0?"Enter today's "+basis+" price per gram to confirm whether you meet nisab (2.5% of "+fmt(net,c)+" would be "+fmt(net*0.025,c)+").":"Enter today's silver or gold price per gram and your zakatable assets above.";
    }
    netEl.textContent=fmt(net,c);
    dueEl.textContent=dueText;
    verdictEl.textContent=msg;
    lastSummary=summaryText(c,basis,nisab,net,dueText,msg);
    if(printEl) printEl.textContent=lastSummary;
    statusEl.textContent="";
  }

  [currEl,basisEl,metalEl,cashEl,metalsEl,investEl,owedEl,debtsEl].forEach(function(el){
    el.addEventListener("input",update);
    el.addEventListener("change",update);
  });
  document.getElementById("zk-copy").addEventListener("click",function(){
    function showFb(){fbTa.value=lastSummary;fbWrap.hidden=false;fbTa.focus();fbTa.select();statusEl.textContent="Select and copy the summary below.";}
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(lastSummary).then(function(){fbWrap.hidden=true;statusEl.textContent="Zakat summary copied.";}).catch(showFb);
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
      { "@type": "WebApplication", name: "Islamic Zakat Calculator", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Zakat calculator", path),
    ],
    body,
  };
}

// ── 2. Nikah & Walimah Budget Calculator (/nikah-budget-calculator/) ──────
function buildNikahBudgetCalculator({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/nikah-budget-calculator/";
  const title = "Nikah & Walimah Budget Calculator (Debt-Free Planner)";
  const description = "Plan a modest, debt-free Islamic nikah and walimah budget in your currency: prompt mahr, masjid fee, walimah meal, civil registration and home fund.";

  const faq = [
    ["Who pays for the nikah and walimah in Islam?", `In Islamic tradition, the husband gives the <a class="text-ultra underline" href="/blog/mahr-islam/">mahr</a> directly to the bride and hosts the <a class="text-ultra underline" href="/blog/walima/">walimah</a> (marriage feast) according to his honest means without extravagance or riba-based debt.`],
    ["Should we take out an interest-bearing loan for a big Muslim wedding?", "No. Taking riba (interest) loans or going deep into debt for a lavish hall contradicts Islamic principles of moderation and brings stress into the first years of marriage. A simple masjid nikah and a warm, modest walimah bring greater peace and barakah."],
    ["How does this budget planner handle prompt vs deferred mahr?", `Enter only the prompt mahr you plan to pay at or before the nikah in your cash wedding budget. Calculate your full prompt/deferred split first using our <a class="text-ultra underline" href="/mahr-calculator/">mahr calculator</a>.`],
    ["Is my budget data saved or uploaded anywhere?", "No. Every calculation runs strictly inside your own browser and clears when you close the page."],
  ];

  const body = `<style>
@media print {
  header.site-header, footer, .no-print, #faq, .blur-\\[140px\\] { display: none !important; }
  body { background: #fff !important; color: #000 !important; }
  #nb-tool > :not(#nb-print) { display: none !important; }
  #nb-print { display: block !important; white-space: pre-wrap; font-size: 12px; line-height: 1.5; border: 1px solid #ccc; padding: 12px; border-radius: 8px; margin-top: 12px; }
}
</style>
${pageHero({
  eyebrow: "Free Browser Tool · Sunnah Simplicity",
  h1: "Nikah &amp; walimah budget calculator",
  lead: "Plan a calm, debt-free Islamic wedding budget in your currency: prompt mahr, masjid nikah, walimah meal, civil registration and starting your new home without waste.",
  spot: "",
})}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="nb-tool">
      <div class="grid gap-4 sm:grid-cols-2">
        <div class="min-w-0">
          <label for="nb-curr" class="block text-sm font-semibold text-ink">Currency</label>
          <select id="nb-curr" class="mt-1.5 w-full max-w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink">
            <option value="USD">USD ($)</option>
            <option value="GBP">GBP (£)</option>
            <option value="CAD">CAD ($)</option>
            <option value="AUD">AUD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="SAR">SAR</option>
            <option value="AED">AED</option>
            <option value="PKR">PKR</option>
            <option value="MYR">MYR</option>
          </select>
        </div>
        <div class="min-w-0">
          <label for="nb-guests" class="block text-sm font-semibold text-ink">Expected walimah guests</label>
          <input id="nb-guests" type="number" inputmode="numeric" min="1" max="5000" step="1" value="80" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0">
          <label for="nb-mahr" class="block text-sm font-semibold text-ink">Prompt mahr (paid at nikah)</label>
          <input id="nb-mahr" type="number" inputmode="decimal" min="0" max="100000000" step="any" value="2500" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0">
          <label for="nb-masjid" class="block text-sm font-semibold text-ink">Masjid nikah &amp; imam donation</label>
          <input id="nb-masjid" type="number" inputmode="decimal" min="0" max="100000000" step="any" value="300" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0">
          <label for="nb-walimah" class="block text-sm font-semibold text-ink">Walimah meal &amp; venue</label>
          <input id="nb-walimah" type="number" inputmode="decimal" min="0" max="100000000" step="any" value="3200" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0">
          <label for="nb-civil" class="block text-sm font-semibold text-ink">Civil marriage license &amp; registration</label>
          <input id="nb-civil" type="number" inputmode="decimal" min="0" max="100000000" step="any" value="150" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0">
          <label for="nb-attire" class="block text-sm font-semibold text-ink">Clothing, modest gifts &amp; photography</label>
          <input id="nb-attire" type="number" inputmode="decimal" min="0" max="100000000" step="any" value="900" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0">
          <label for="nb-home" class="block text-sm font-semibold text-ink">New home deposit &amp; essentials fund</label>
          <input id="nb-home" type="number" inputmode="decimal" min="0" max="100000000" step="any" value="3000" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
      </div>

      <div class="mt-6 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <div class="rounded-2xl border border-ultra/30 bg-[#EEF1FF] p-4 min-w-0">
          <p class="text-xs font-semibold uppercase tracking-wide text-ultra">Total cash budget</p>
          <p class="mt-1 font-display text-2xl font-bold text-ultra tabular-nums break-words" id="nb-total">$10,050</p>
        </div>
        <div class="rounded-2xl border border-line bg-paper p-4 min-w-0">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Walimah cost / guest</p>
          <p class="mt-1 font-display text-xl font-bold text-ink tabular-nums break-words" id="nb-per">$40 / guest</p>
        </div>
        <div class="rounded-2xl border border-line bg-paper p-4 min-w-0">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Invested in mahr + home</p>
          <p class="mt-1 font-display text-xl font-bold text-ink tabular-nums break-words" id="nb-future">55% of budget</p>
        </div>
      </div>
      <div id="nb-print" hidden></div>

      <div class="mt-5 flex flex-wrap items-center gap-3 no-print">
        <button type="button" id="nb-copy" class="btn-primary min-h-[44px] !py-2.5 !px-5 !text-sm">Copy budget plan</button>
        <button type="button" onclick="window.print()" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Print / Save PDF</button>
        <span id="nb-status" role="status" class="text-xs font-semibold text-ultra"></span>
      </div>
      <div id="nb-fb-wrap" hidden class="mt-4 no-print">
        <label for="nb-fb" class="block text-xs font-semibold text-ink/65">Copy your nikah budget summary below:</label>
        <textarea id="nb-fb" readonly rows="6" class="mt-1 w-full rounded-xl border border-line2 bg-paper p-3 text-base text-ink select-all"></textarea>
      </div>
    </div>

    <div class="prose-page mt-12 no-print">
      <p class="!mt-0"><strong>Short answer:</strong> Putting more of your budget into the bride's <a href="/mahr-calculator/">mahr</a> and starting a debt-free home rather than a one-night hall protects your marriage from financial strain. Discuss wedding simplicity openly during Stage 5 of <a href="/how-it-works/">Muslim Matching</a> before families book venues. Updated ${UPDATED_HUMAN}.</p>

      <h2>More nikah planning tools &amp; legal guides</h2>
      <ul>
        <li><a href="/mahr-calculator/">Mahr calculator (prompt vs deferred)</a> · <a href="/nikah-checklist/">Interactive nikah checklist</a></li>
        <li><a href="/nikah-nama-conditions-builder/">Nikah nama conditions builder</a> · <a href="/blog/walima/">What is a walimah?</a></li>
        <li>Legal registration guides: <a href="/blog/is-a-nikah-legally-binding-in-uk/">UK</a> · <a href="/is-a-nikah-legally-binding-in-usa/">USA</a> · <a href="/is-a-nikah-legally-binding-in-canada/">Canada</a> · <a href="/is-a-nikah-legally-binding-in-australia/">Australia</a></li>
        <li><a href="/muslim-marriage-app-for-students/">App for Muslim students</a> · <a href="/muslim-marriage-app-for-brothers/">App for Muslim brothers</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about nikah &amp; walimah budgets" })}
<div class="no-print">${ctaBand("nikah_budget_footer", "Align on mahr, finances and lifestyle before families meet", "No photos, no open chat, five AI-checked written stages starting with deal breakers, and her walī’s contact unlocks only after both confirm yes.")}</div>

<script>
(function(){
  var currEl=document.getElementById("nb-curr"), guestsEl=document.getElementById("nb-guests"),
      mahrEl=document.getElementById("nb-mahr"), masjidEl=document.getElementById("nb-masjid"),
      walEl=document.getElementById("nb-walimah"), civilEl=document.getElementById("nb-civil"),
      attEl=document.getElementById("nb-attire"), homeEl=document.getElementById("nb-home"),
      totEl=document.getElementById("nb-total"), perEl=document.getElementById("nb-per"),
      futEl=document.getElementById("nb-future"), printEl=document.getElementById("nb-print"),
      statusEl=document.getElementById("nb-status"), fbWrap=document.getElementById("nb-fb-wrap"),
      fbTa=document.getElementById("nb-fb");

  function num(el,maxVal){var v=parseFloat(el.value);if(!isFinite(v)||v<=0) return 0;return maxVal&&v>maxVal?maxVal:v;}
  function fmt(v,c){
    try{return new Intl.NumberFormat("en-US",{style:"currency",currency:c,maximumFractionDigits:0}).format(v);}
    catch(e){return c+" "+Math.round(v);}
  }

  var lastSummary="";
  function update(){
    var c=currEl.value, g=Math.floor(num(guestsEl,5000));
    var mahr=num(mahrEl,1e11), masjid=num(masjidEl,1e11), wal=num(walEl,1e11), civil=num(civilEl,1e11), att=num(attEl,1e11), home=num(homeEl,1e11);
    var total=mahr+masjid+wal+civil+att+home;
    var perTxt=g>0?(fmt(wal/g,c)+" / guest"):(wal>0?"Enter guest count":"N/A");
    var pct=total>0?Math.round(((mahr+home)/total)*100):0;
    totEl.textContent=fmt(total,c);
    perEl.textContent=perTxt;
    futEl.textContent=pct+"% of budget";
    lastSummary=[
      "Nikah & Walimah Budget Plan (muslim-matching.com/nikah-budget-calculator/)",
      "Currency: "+c+" | Walimah guests: "+(g>0?g:"Not set"),
      "- Prompt mahr: "+fmt(mahr,c),
      "- Masjid & imam: "+fmt(masjid,c),
      "- Walimah meal & venue: "+fmt(wal,c)+(g>0?" ("+fmt(wal/g,c)+"/guest)":""),
      "- Civil registration: "+fmt(civil,c),
      "- Clothing & gifts: "+fmt(att,c),
      "- New home essentials fund: "+fmt(home,c),
      "Total cash budget: "+fmt(total,c)+" ("+pct+"% invested in mahr + new home)"
    ].join("\\n");
    if(printEl) printEl.textContent=lastSummary;
    statusEl.textContent="";
  }

  [currEl,guestsEl,mahrEl,masjidEl,walEl,civilEl,attEl,homeEl].forEach(function(el){
    el.addEventListener("input",update);
    el.addEventListener("change",update);
  });
  document.getElementById("nb-copy").addEventListener("click",function(){
    function showFb(){fbTa.value=lastSummary;fbWrap.hidden=false;fbTa.focus();fbTa.select();statusEl.textContent="Select and copy your budget below.";}
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(lastSummary).then(function(){fbWrap.hidden=true;statusEl.textContent="Budget plan copied.";}).catch(showFb);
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
      { "@type": "WebApplication", name: "Nikah & Walimah Budget Calculator", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Nikah budget calculator", path),
    ],
    body,
  };
}

// ── 3. Islamic Marriage Deal-Breaker Alignment Check (/islamic-marriage-compatibility-quiz/) ──
function buildCompatibilityCheck({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/islamic-marriage-compatibility-quiz/";
  const title = "Islamic Marriage Compatibility Check: 12 Deal Breakers";
  const description = "Map your 12 Islamic marriage deal breakers (children, living with in-laws, hijra, work, polygyny, riba & timeline) and export a private snapshot.";

  const faq = [
    ["How is this different from the nikah readiness quiz?", `Our <a class="text-ultra underline" href="/nikah-readiness-quiz/">nikah readiness quiz</a> checks whether you are personally prepared for marriage across five pillars. This compatibility check maps your 12 concrete Stage-1 deal-breaker positions so you can spot mismatches immediately.`],
    ["Why should Muslims check deal breakers before chatting?", "Weeks of polite conversation build emotional attachment before you ever find out that one person wants to live with parents or never wants to relocate. Putting all 12 deal breakers in writing first saves months of heartbreak."],
    ["Can I share my snapshot with a prospective match or walī?", "Yes. Everything stays private in your browser until you click Copy or Print. You can share the plain-text summary with your walī or compare answers with someone you are vetting."],
    ["How does Muslim Matching check compatibility inside the app?", `Muslim Matching runs five structured written stages starting with deal breakers: each round you pick 3 questions for your match to answer on a 24-hour clock, rate every reply privately, and unlock her walī's number only when both confirm yes.`],
  ];

  const topics = [
    ["t1", "Children & timing", ["Want children soon after nikah (1 to 2 years)", "Want children after a few years", "Open to discussing timing", "Do not plan to have more children"]],
    ["t2", "Living arrangements", ["Independent home for husband and wife", "Temporary shared living with family, then independent", "Open to living with parents long-term"]],
    ["t3", "Relocation & hijra", ["Open to relocating or making hijra", "Prefer to stay in my current country", "Must stay near my current city/family"]],
    ["t4", "Wife working & household", ["Prefer homemaker / focus on home and children", "Flexible: work part-time or remote if it fits family", "Both spouses plan to work full-time"]],
    ["t5", "Polygyny stance", ["Strictly monogamous marriage only", "Open to discussing with clear Islamic conditions"]],
    ["t6", "Riba (interest) & banking", ["Strictly riba-free finances (no interest mortgages/loans)", "Actively working to exit any existing interest debt", "Follow local scholarly concession if necessary"]],
    ["t7", "Children's schooling", ["Islamic school or homeschooling strongly preferred", "Local school paired with strong weekend Islamic education", "Open to discussing options together"]],
    ["t8", "Social media privacy", ["Strict privacy: no family or couple photos posted publicly", "Limited private family sharing only", "Comfortable with modest public social media"]],
    ["t9", "Nikah & walimah style", ["Simple masjid nikah and modest debt-free walimah", "Mid-size segregated family gathering", "Larger traditional celebration within halal limits"]],
    ["t10", "Prayer & masjid life", ["Five daily prayers non-negotiable; regular masjid/Islamic learning", "Consistent five daily prayers; growing in Islamic study"]],
    ["t11", "Involvement of walī", ["Ready to involve her walī as soon as deal breakers align", "Prefer structured written vetting first, then walī within weeks"]],
    ["t12", "Target timeline to nikah", ["Within 3 to 6 months", "Within 6 to 12 months", "Within 1 to 2 years"]],
  ];

  const defaultOut = [
    "My Islamic Marriage Deal-Breaker Snapshot (muslim-matching.com/islamic-marriage-compatibility-quiz/)",
    "",
    ...topics.map((t, i) => `${i + 1}. ${t[1]}: ${t[2][0]}`),
  ].join("\n");

  const fieldsHtml = topics
    .map(
      (t, i) => `<div class="min-w-0">
        <label for="ic-${t[0]}" class="block text-sm font-semibold text-ink">${i + 1}. ${escH(t[1])}</label>
        <select id="ic-${t[0]}" data-ic-lbl="${escH(t[1])}" class="mt-1.5 w-full max-w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink">
          ${t[2].map((opt) => `<option value="${escH(opt)}">${escH(opt)}</option>`).join("")}
        </select>
      </div>`,
    )
    .join("\n      ");

  const body = `<style>
@media print {
  header.site-header, footer, .no-print, #faq, .blur-\\[140px\\] { display: none !important; }
  body { background: #fff !important; color: #000 !important; }
  #ic-fields, #ic-out, label[for="ic-out"] { display: none !important; }
  #ic-print { display: block !important; white-space: pre-wrap; font-size: 12px; line-height: 1.5; border: 1px solid #ccc; padding: 12px; border-radius: 8px; }
}
</style>
${pageHero({
  eyebrow: "Free Browser Tool · Stage-1 Snapshot",
  h1: "Islamic marriage deal-breaker check",
  lead: "Lock in your real stance across the 12 core deal breakers that decide whether a Muslim marriage works, then copy or print your private snapshot to compare with a vetted match or walī.",
  spot: "",
})}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="ic-tool">
      <div class="grid gap-4 sm:grid-cols-2" id="ic-fields">
      ${fieldsHtml}
      </div>

      <div class="mt-6">
        <label for="ic-out" class="block text-xs font-semibold uppercase tracking-wide text-ink/60 mb-2">Your shareable deal-breaker snapshot (editable)</label>
        <textarea id="ic-out" rows="10" class="w-full rounded-2xl border border-line2 bg-paper p-4 text-base text-ink leading-relaxed">${escH(defaultOut)}</textarea>
        <div id="ic-print" hidden>${escH(defaultOut)}</div>
      </div>

      <div class="mt-4 flex flex-wrap items-center gap-3 no-print">
        <button type="button" id="ic-copy" class="btn-primary min-h-[44px] !py-2.5 !px-5 !text-sm">Copy deal-breaker snapshot</button>
        <button type="button" onclick="window.print()" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Print / Save PDF</button>
        <span id="ic-status" role="status" class="text-xs font-semibold text-ultra"></span>
      </div>
    </div>

    <div class="prose-page mt-12 no-print">
      <p class="!mt-0"><strong>Short answer:</strong> Real Islamic compatibility (<a href="/glossary/kafaah/">kafa'ah</a>) is tested by shared deen, character and aligned life expectations, not profile photos. Muslim Matching builds these exact Stage-1 deal breakers into a five-stage written vetting game with a 24-hour move clock before sharing her walī's number. Updated ${UPDATED_HUMAN}.</p>

      <h2>Continue preparing for nikah</h2>
      <ul>
        <li><a href="/nikah-readiness-quiz/">2-minute personal nikah readiness quiz</a> · <a href="/nikah-question-generator/">Halal marriage question generator</a></li>
        <li><a href="/nikah-nama-conditions-builder/">Nikah nama conditions builder</a> · <a href="/nikah-checklist/">Interactive nikah checklist</a></li>
        <li><a href="/muslim-marriage-app-for-brothers/">Muslim marriage app for brothers</a> · <a href="/muslim-marriage-app-for-single-parents/">App for single Muslim parents</a></li>
        <li><a href="/sunni-muslim-marriage-app/">Sunni Muslim marriage app</a> · <a href="/muslim-marriage-app-no-chat/">No-chat vetting explained</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about marriage deal breakers" })}
<div class="no-print">${ctaBand("compat_check_footer", "Check compatibility first. Leave attraction for in person, with her walī.", "No photos, no open chat, AI checks every written message before delivery on a 24-hour clock, and her walī's number unlocks only after both confirm yes.")}</div>

<script>
(function(){
  var sels=[].slice.call(document.querySelectorAll("#ic-fields select"));
  var outEl=document.getElementById("ic-out"), printEl=document.getElementById("ic-print"), statusEl=document.getElementById("ic-status");
  function syncPrint(){ if(printEl) printEl.textContent=outEl.value; }
  function rebuild(){
    var lines=["My Islamic Marriage Deal-Breaker Snapshot (muslim-matching.com/islamic-marriage-compatibility-quiz/)",""];
    sels.forEach(function(sel,i){ lines.push((i+1)+". "+sel.getAttribute("data-ic-lbl")+": "+sel.value); });
    outEl.value=lines.join("\\n");
    syncPrint();
    statusEl.textContent="";
  }
  sels.forEach(function(sel){ sel.addEventListener("change",rebuild); });
  outEl.addEventListener("input",syncPrint);
  document.getElementById("ic-copy").addEventListener("click",function(){
    var txt=outEl.value;
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(function(){statusEl.textContent="Deal-breaker snapshot copied.";}).catch(function(){outEl.focus();outEl.select();statusEl.textContent="Text selected: press Copy.";});
    }else{ outEl.focus();outEl.select();statusEl.textContent="Text selected: press Copy."; }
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
      { "@type": "WebApplication", name: "Islamic Marriage Deal-Breaker Check", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Marriage deal-breaker check", path),
    ],
    body,
  };
}

export function wave7ToolPages(helpers) {
  return [
    buildZakatCalculator(helpers),
    buildNikahBudgetCalculator(helpers),
    buildCompatibilityCheck(helpers),
  ];
}
