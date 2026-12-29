// Wave 4 Compounding Engine: 3 Free Interactive Browser Tools for muslim-matching.com
// 1. /mahr-calculator/       - Classical silver/gold benchmark + Prompt/Deferred Nikah Nama Split Planner
// 2. /nikah-readiness-quiz/  - 10-question private browser assessment across 5 Islamic marriage pillars
// 3. /iddah-calculator/      - Qur'anic waiting-period guide & lunar date range estimator
//
// Rules enforced:
// - 100% client-side JS (nothing uploaded), 16px (text-base) inputs (no iOS zoom), >=44px touch targets, accessible labels & status.
// - GL-007 compliant: zero Qur'an/hadith typed from memory; verse references link to quran.com; traditional Islamic roles.
// - L-05 plain English, no em-dashes, no hardcoded fake spot prices, no Muslim Matching prices, no competitor names.

const UPDATED = "2026-12-24";
const UPDATED_HUMAN = "24 December 2026";

export const TOOL_LINKS = [
  ["Mahr calculator", "/mahr-calculator/"],
  ["Nikah readiness quiz", "/nikah-readiness-quiz/"],
  ["Iddah calculator", "/iddah-calculator/"],
];

// ── 1. Mahr Calculator (/mahr-calculator/) ────────────────────────────────
function buildMahrCalculator({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/mahr-calculator/";
  const title = "Mahr Calculator: Sunnah Silver Weight & Nikah Split Planner";
  const description = "Free Islamic mahr calculator: compute Mahr Fatimi (500 dirhams silver) or custom mahr in your currency, and split prompt vs deferred mahr for your nikah nama.";

  const faq = [
    ["How much silver is Mahr Fatimi (Sunnah mahr)?", "Classical scholars state Mahr Fatimi is 500 silver dirhams. Depending on the dirham weight standard used by your local scholars (2.975g or 3.06g per dirham), that equals roughly 1,487.5 grams to 1,530 grams of pure silver. Enter today's local silver price per gram in the calculator above to see the exact value in your currency."],
    ["Is there a mandatory minimum or maximum mahr in Islam?", "Islam sets no global maximum, while the Sunnah encourages ease and moderation so marriage stays accessible. On minimums, the Hanafi school sets 10 silver dirhams (about 29.75g to 30.6g of silver), the Maliki school sets a quarter gold dinar (about 1.06g of gold), and the Shafi'i and Hanbali schools allow any lawful item of real value freely agreed by the bride."],
    ["Who does the mahr belong to?", `Under <a class="text-ultra underline" href="https://quran.com/4/4" rel="noopener">Qur'an 4:4</a>, the mahr (<a class="text-ultra underline" href="/glossary/sadaq/">sadaq</a>) belongs 100% to the bride herself, not to her father, family or husband, unless she freely chooses to gift part of it.`],
    ["What is the difference between prompt and deferred mahr?", `Prompt mahr (mu'ajjal) is paid at or before the <a class="text-ultra underline" href="/blog/nikah-ceremony/">nikah ceremony</a>. Deferred mahr (mu'akhkhar) is a binding debt written into the <a class="text-ultra underline" href="/blog/nikah-nama/">nikah nama</a>, payable at an agreed future date, upon <a class="text-ultra underline" href="/glossary/talaq/">talaq</a>, or from the husband's estate.`],
  ];

  const body = `${pageHero({
    eyebrow: "Free Browser Tool · Privacy First",
    h1: "Mahr calculator &amp; nikah nama split planner",
    lead: "Calculate classical silver benchmarks (Mahr Fatimi and Hanafi minimum) using today's local silver price, or split any agreed mahr into prompt and deferred portions for your nikah contract.",
    spot: "",
  })}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="mahr-tool">
      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label for="mc-curr" class="block text-sm font-semibold text-ink">Currency</label>
          <select id="mc-curr" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink">
            <option value="USD">USD (US Dollar)</option>
            <option value="GBP">GBP (British Pound)</option>
            <option value="CAD">CAD (Canadian Dollar)</option>
            <option value="AUD">AUD (Australian Dollar)</option>
            <option value="EUR">EUR (Euro)</option>
            <option value="SAR">SAR (Saudi Riyal)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="QAR">QAR (Qatari Riyal)</option>
            <option value="PKR">PKR (Pakistani Rupee)</option>
            <option value="MYR">MYR (Malaysian Ringgit)</option>
            <option value="IDR">IDR (Indonesian Rupiah)</option>
          </select>
        </div>
        <div>
          <label for="mc-silver" class="block text-sm font-semibold text-ink">Today's silver price per gram</label>
          <input id="mc-silver" type="number" inputmode="decimal" min="0" max="1000000000" step="any" placeholder="e.g. 1.05" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
          <p class="mt-1 text-xs text-ink/60">Check your local bullion rate and enter price for 1 gram of fine silver.</p>
        </div>
      </div>

      <div class="mt-5 grid gap-3 sm:grid-cols-2" id="mc-bench" aria-live="polite">
        <div class="rounded-2xl border border-line bg-paper p-4 min-w-0">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Mahr Fatimi (500 dirhams)</p>
          <p class="mt-1 font-display text-2xl font-bold text-ultra tabular-nums break-words" id="mc-fatimi">Enter silver price</p>
          <p class="mt-1 text-xs text-ink/60 break-words" id="mc-fatimi-sub">1,487.5g silver (2.975g standard) · up to 1,530g (3.06g)</p>
        </div>
        <div class="rounded-2xl border border-line bg-paper p-4 min-w-0">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Hanafi minimum (10 dirhams)</p>
          <p class="mt-1 font-display text-2xl font-bold text-ink tabular-nums break-words" id="mc-min">Enter silver price</p>
          <p class="mt-1 text-xs text-ink/60 break-words" id="mc-min-sub">29.75g silver (2.975g standard) · up to 30.6g (3.06g)</p>
        </div>
      </div>

      <hr class="my-6 border-line" />

      <h2 class="font-display text-xl font-bold text-ink">Prompt vs deferred mahr split planner</h2>
      <p class="mt-1 text-sm text-ink/65">Enter any agreed total mahr (or click "Use Mahr Fatimi" once calculated) to plan what is paid at the nikah vs recorded as deferred.</p>
      <div class="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label for="mc-total" class="block text-sm font-semibold text-ink">Agreed total mahr</label>
          <input id="mc-total" type="number" inputmode="decimal" min="0" max="1000000000000" step="any" placeholder="e.g. 5000" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div>
          <label for="mc-pct" class="block text-sm font-semibold text-ink">Prompt paid at nikah (<span id="mc-pct-lbl" class="tabular-nums text-ultra">50%</span>)</label>
          <input id="mc-pct" type="range" min="0" max="100" step="5" value="50" class="mt-1 w-full min-h-[44px] accent-[#1E3FF5] cursor-pointer" />
          <div class="flex justify-between text-xs text-ink/60"><span>0% (all deferred)</span><span>50%</span><span>100% (all prompt)</span></div>
        </div>
      </div>

      <div class="mt-5 grid gap-3 sm:grid-cols-2">
        <div class="rounded-2xl border border-line bg-alt p-4 min-w-0">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Prompt mahr (at nikah)</p>
          <p class="mt-1 font-display text-2xl font-bold text-ink tabular-nums break-words" id="mc-prompt">Enter total mahr</p>
        </div>
        <div class="rounded-2xl border border-line bg-alt p-4 min-w-0">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Deferred mahr (in nikah nama)</p>
          <p class="mt-1 font-display text-2xl font-bold text-ink tabular-nums break-words" id="mc-deferred">Enter total mahr</p>
        </div>
      </div>

      <div class="mt-5 flex flex-wrap gap-3">
        <button type="button" id="mc-use-fatimi" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Use Mahr Fatimi amount</button>
        <button type="button" id="mc-copy" class="btn-primary min-h-[44px] !py-2.5 !px-5 !text-sm">Copy nikah nama summary</button>
        <span id="mc-copied" role="status" class="self-center text-xs font-semibold text-ultra"></span>
      </div>
      <div id="mc-fallback-wrap" hidden class="mt-4">
        <label for="mc-fallback" class="block text-xs font-semibold text-ink/65">Copy your nikah nama summary below:</label>
        <textarea id="mc-fallback" readonly rows="4" class="mt-1 w-full rounded-xl border border-line2 bg-paper p-3 text-sm text-ink select-all"></textarea>
      </div>
    </div>

    <div class="prose-page mt-12">
      <p class="!mt-0"><strong>Short answer:</strong> In Islam, mahr (<a href="/glossary/sadaq/">sadaq</a>) is the mandatory marital gift owed by the husband directly to his wife (<a href="https://quran.com/4/4" rel="noopener">Qur'an 4:4</a>). There is no fixed global price; scholars use classical silver weights (500 dirhams ≈ 1,487.5g to 1,530g for Mahr Fatimi; 10 dirhams ≈ 29.75g to 30.6g for the Hanafi minimum) as reference points while emphasizing ease and honest agreement before the <a href="/glossary/qabul/">ijab and qabul</a>. Updated ${UPDATED_HUMAN}.</p>

      <h2>How to agree on a fair mahr before nikah</h2>
      <p>Mahr should never become a last-minute shock two weeks before the wedding or a source of crushing debt. Discuss mahr openly while checking deal breakers, write the exact total and prompt/deferred terms clearly in the <a href="/blog/nikah-nama/">nikah nama</a>, and ensure both families respect the bride's right to choose. On <a href="/muslim-marriage-app-with-wali/">Muslim Matching</a>, mahr expectations are built right into Stage 1 (Deal breakers) so both sides know where they stand before involving her walī.</p>

      <h2>Related mahr &amp; nikah guides</h2>
      <ul>
        <li><a href="/blog/mahr-islam/">Mahr in Islam: complete rules, examples &amp; questions</a></li>
        <li><a href="/glossary/sadaq/">Sadaq meaning in Islam</a> · <a href="/glossary/qabul/">Ijab &amp; qabul</a> · <a href="/glossary/nafaqah/">Nafaqah</a></li>
        <li><a href="/blog/nikah-nama/">What the nikah nama contract contains</a></li>
        <li>More free tools: <a href="/nikah-readiness-quiz/">Nikah readiness quiz</a> · <a href="/iddah-calculator/">Iddah calculator</a> · <a href="/blog/muslim-marriage-cv/">Marriage CV maker</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about calculating mahr" })}
${ctaBand("mahr_calc_footer", "Settle mahr and deal breakers in Stage 1, before her walī gets the call", "Muslim Matching is the middle path: no photos, no open chat, AI checks every written message before delivery, and her walī’s contact unlocks only after both say yes.")}

<script>
(function(){
  var curr=document.getElementById("mc-curr"), silver=document.getElementById("mc-silver"),
      fat=document.getElementById("mc-fatimi"), fatSub=document.getElementById("mc-fatimi-sub"),
      minEl=document.getElementById("mc-min"), minSub=document.getElementById("mc-min-sub"),
      tot=document.getElementById("mc-total"), pct=document.getElementById("mc-pct"),
      pctLbl=document.getElementById("mc-pct-lbl"), prEl=document.getElementById("mc-prompt"),
      dfEl=document.getElementById("mc-deferred"), useBtn=document.getElementById("mc-use-fatimi"),
      cpBtn=document.getElementById("mc-copy"), cpMsg=document.getElementById("mc-copied"),
      fbWrap=document.getElementById("mc-fallback-wrap"), fbTxt=document.getElementById("mc-fallback");
  if(!curr||!silver) return;
  var lastFatimi=0, MAX_S=1e9, MAX_T=1e12;
  function fmt(n,c){
    if(!isFinite(n)) return "Number too large";
    try{return new Intl.NumberFormat("en",{style:"currency",currency:c,maximumFractionDigits:2}).format(n);}
    catch(e){return c+" "+n.toFixed(2);}
  }
  function update(){
    var c=curr.value, rawS=silver.value.trim(), s=parseFloat(rawS);
    if(rawS&&(!(s>0&&isFinite(s))||s>MAX_S)){
      lastFatimi=0;
      fat.textContent="Enter a realistic rate";
      fatSub.textContent="Enter a positive silver price per gram (up to 1,000,000,000).";
      minEl.textContent="Enter a realistic rate";
      minSub.textContent="Check your local silver price per gram.";
    } else if(s>0&&isFinite(s)){
      var fLow=s*1487.5, fHigh=s*1530, mLow=s*29.75, mHigh=s*30.6;
      lastFatimi=Math.round(fLow*100)/100;
      fat.textContent=fmt(fLow,c);
      fatSub.textContent="1,487.5g silver ("+fmt(fLow,c)+") to 1,530g ("+fmt(fHigh,c)+")";
      minEl.textContent=fmt(mLow,c);
      minSub.textContent="29.75g silver ("+fmt(mLow,c)+") to 30.6g ("+fmt(mHigh,c)+")";
    } else {
      lastFatimi=0;
      fat.textContent="Enter silver price";
      fatSub.textContent="1,487.5g silver (2.975g standard) · up to 1,530g (3.06g)";
      minEl.textContent="Enter silver price";
      minSub.textContent="29.75g silver (2.975g standard) · up to 30.6g (3.06g)";
    }
    var p=parseInt(pct.value,10)||0;
    pctLbl.textContent=p+"%";
    var rawT=tot.value.trim(), t=parseFloat(rawT);
    if(rawT&&(!(t>0&&isFinite(t))||t>MAX_T)){
      prEl.textContent="Enter a valid total";
      dfEl.textContent="Enter a valid total";
    } else if(t>0&&isFinite(t)){
      var pr=t*(p/100), df=t-pr;
      prEl.textContent=fmt(pr,c);
      dfEl.textContent=fmt(df,c);
    } else {
      prEl.textContent="Enter total mahr";
      dfEl.textContent="Enter total mahr";
    }
  }
  [curr,silver,tot,pct].forEach(function(el){el.addEventListener("input",update);el.addEventListener("change",update);});
  useBtn.addEventListener("click",function(){
    if(lastFatimi>0){tot.value=String(lastFatimi);update();cpMsg.textContent="Filled Mahr Fatimi amount.";}
    else{cpMsg.textContent="Enter today's silver price per gram first.";}
  });
  function showFallback(text){
    fbTxt.value=text;
    fbWrap.hidden=false;
    fbTxt.focus();
    fbTxt.select();
  }
  cpBtn.addEventListener("click",function(){
    var c=curr.value, t=parseFloat(tot.value), p=parseInt(pct.value,10)||0;
    if(!(t>0&&isFinite(t))||t>MAX_T){cpMsg.textContent="Enter a valid agreed total mahr first.";return;}
    var pr=t*(p/100), df=t-pr;
    var text="Mahr Agreement Summary (for Nikah Nama)\\nTotal Mahr: "+fmt(t,c)+"\\nPrompt (paid at nikah, "+p+"%): "+fmt(pr,c)+"\\nDeferred (recorded in nikah nama, "+(100-p)+"%): "+fmt(df,c);
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){fbWrap.hidden=true;cpMsg.textContent="Copied summary to clipboard.";},function(){cpMsg.textContent="Clipboard blocked. Copy from the box below.";showFallback(text);});
    } else {
      cpMsg.textContent="Copy from the box below.";
      showFallback(text);
    }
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
      { "@type": "WebApplication", name: "Islamic Mahr Calculator", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Mahr calculator", path),
    ],
    body,
  };
}

// ── 2. Nikah Readiness Quiz (/nikah-readiness-quiz/) ──────────────────────
function buildNikahQuiz({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/nikah-readiness-quiz/";
  const title = "Are You Ready for Nikah? Free Islamic Marriage Quiz";
  const description = "Take our free 10-question private nikah readiness check covering prayer, deal breakers, qiwamah, wali involvement and family expectations. Instant score.";

  const QUESTIONS = [
    ["Deen &amp; prayer", "Are your five daily prayers consistent, even on busy or stressful days?"],
    ["Deen &amp; prayer", "Do you know your basic Islamic rights and duties as a husband or wife?"],
    ["Deal breakers", "Can you list your top 5 non-negotiables clearly (children, housing, work/home, hijra, mahr)?"],
    ["Deal breakers", "If a prospect disagrees on a core deal breaker early, can you end it cleanly without clinging?"],
    ["Home &amp; responsibility", "Brothers: can you cover basic housing and groceries (nafaqah), or have a real near-term plan? Sisters: are you ready to build and care for a Muslim home?"],
    ["Home &amp; responsibility", "Are you free of major hidden debts, addictions or unresolved past attachments?"],
    ["Family &amp; walī", "Are you ready to involve her walī (or a trusted local imam for a revert sister) within weeks of finding a strong match?"],
    ["Family &amp; walī", "Have you discussed realistic marriage expectations with your own parents or family?"],
    ["Character &amp; conflict", "When you get angry or stressed, do you hold your tongue and resolve issues without insult or silent punishment?"],
    ["Timeline &amp; action", "If you met a compatible practising spouse this month, could you realistically move toward nikah within 3 to 9 months?"],
  ];

  const faq = [
    ["Does this nikah readiness quiz save or share my answers?", "No. Everything runs 100% locally in your browser and nothing is sent to any server or stored on your account."],
    ["Do I need to be financially rich before getting married in Islam?", `No. In <a class="text-ultra underline" href="https://quran.com/24/32" rel="noopener">Qur'an 24:32</a>, Allah promises to enrich those who marry from His bounty. A brother needs honesty, a realistic plan for basic <a class="text-ultra underline" href="/glossary/nafaqah/">nafaqah</a> and willingness to work hard, not luxury wealth.`],
    ["What should I do once I know I am ready for nikah?", `Write down your deal breakers using our <a class="text-ultra underline" href="/blog/questions-to-ask-before-marriage-islam/">100 marriage questions</a>, make sincere <a class="text-ultra underline" href="/dua-for-marriage/">dua for marriage</a>, prepare your <a class="text-ultra underline" href="/blog/muslim-marriage-cv/">marriage CV</a>, and start structured halal vetting with her walī involved.`],
  ];

  const qHtml = QUESTIONS.map(
    ([cat, text], i) => `<fieldset class="rounded-2xl border border-line bg-paper p-5 transition-colors" data-q="${i}">
      <legend class="text-xs font-semibold uppercase tracking-wide text-ultra">${i + 1} of ${QUESTIONS.length} · ${cat}</legend>
      <p class="mt-1.5 text-base font-semibold text-ink">${text}</p>
      <div class="mt-3 grid gap-2 sm:grid-cols-3">
        <label class="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-2.5 min-h-[44px] cursor-pointer text-sm text-ink"><input type="radio" name="nq${i}" value="5" class="accent-[#1E3FF5]" /><span>Yes, solidly</span></label>
        <label class="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-2.5 min-h-[44px] cursor-pointer text-sm text-ink"><input type="radio" name="nq${i}" value="3" class="accent-[#1E3FF5]" /><span>Working on it</span></label>
        <label class="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-2.5 min-h-[44px] cursor-pointer text-sm text-ink"><input type="radio" name="nq${i}" value="1" class="accent-[#1E3FF5]" /><span>Not yet</span></label>
      </div>
    </fieldset>`,
  ).join("\n    ");

  const body = `${pageHero({
    eyebrow: "Free Browser Check · 2 Minutes",
    h1: "Are you ready for nikah?",
    lead: "Answer 10 honest questions covering deen, deal breakers, household responsibility and walī readiness. Runs privately in your browser with instant feedback.",
    spot: "",
  })}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <form id="nq-form" class="space-y-4">
      ${qHtml}
      <div class="flex flex-wrap items-center gap-3 pt-2">
        <button type="submit" class="btn-primary min-h-[44px] !px-6 !py-3">See my readiness score</button>
        <button type="button" id="nq-reset" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Reset</button>
        <span id="nq-progress" role="status" class="text-sm text-ink/65">0 of 10 answered</span>
      </div>
    </form>

    <div aria-live="polite" class="mt-8">
      <div id="nq-result" hidden class="rounded-2xl border-2 border-ultra bg-white p-6 sm:p-8">
        <p class="eyebrow">Your result</p>
        <h2 id="nq-band" tabindex="-1" class="font-display text-2xl sm:text-3xl font-bold text-ink mt-1"></h2>
        <p id="nq-score-line" class="mt-2 text-base font-semibold text-ultra tabular-nums"></p>
        <p id="nq-advice" class="mt-3 text-base leading-relaxed text-ink/70"></p>
        <div id="nq-focus" class="mt-4 rounded-xl bg-alt p-4 text-sm text-ink/80"></div>
        <div class="mt-6 flex flex-wrap gap-3">
          <a href="/download/" data-cta="download" data-spot="nikah_quiz_result" class="btn-primary">Start vetting on Muslim Matching</a>
          <a href="/blog/questions-to-ask-before-marriage-islam/" class="min-h-[44px] inline-flex items-center rounded-full border border-line2 bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Open 100 marriage questions</a>
        </div>
      </div>
    </div>

    <div class="prose-page mt-14">
      <p class="!mt-0"><strong>Short answer:</strong> Being ready for nikah in Islam does not mean being perfect or wealthy; it means having consistent core worship, clear non-negotiables, basic readiness to carry your Islamic role (<a href="/glossary/qiwamah/">qiwamah</a> and <a href="/glossary/nafaqah/">nafaqah</a> for the husband, caring for the home for the wife), and willingness to involve her <a href="/blog/what-is-a-wali/">walī</a> early. Updated ${UPDATED_HUMAN}.</p>
      <h2>Next steps after your check</h2>
      <ul>
        <li><a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage in Islam</a></li>
        <li><a href="/mahr-calculator/">Mahr calculator &amp; nikah nama split planner</a> · <a href="/blog/muslim-marriage-cv/">Free Muslim marriage CV maker</a></li>
        <li><a href="/dua-for-marriage/">Authentic Qur'an duas for marriage</a> · <a href="/muslim-marriage-app-with-wali/">How an app that leads to her walī works</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about nikah readiness" })}
${ctaBand("nikah_quiz_footer", "Check compatibility first, leave attraction for in person with her walī", "No photos, no open chat, five AI-checked written stages starting with deal breakers, and her walī’s contact unlocks only after both say yes.")}

<script>
(function(){
  var form=document.getElementById("nq-form"), res=document.getElementById("nq-result"),
      band=document.getElementById("nq-band"), sLine=document.getElementById("nq-score-line"),
      adv=document.getElementById("nq-advice"), foc=document.getElementById("nq-focus"),
      prog=document.getElementById("nq-progress"), rst=document.getElementById("nq-reset");
  if(!form) return;
  var cats=["Deen & prayer","Deen & prayer","Deal breakers","Deal breakers","Home & responsibility","Home & responsibility","Family & walī","Family & walī","Character & conflict","Timeline & action"];
  var scored=false;
  function clearMarks(){
    [].forEach.call(form.querySelectorAll("[data-q]"),function(fs){fs.style.borderColor="";});
  }
  function score(scrollToResult){
    clearMarks();
    var total=0, missing=[], weak=[];
    for(var i=0;i<10;i++){
      var c=form.querySelector('input[name="nq'+i+'"]:checked');
      if(!c){missing.push(i+1);continue;}
      var v=parseInt(c.value,10);
      total+=v;
      if(v<5&&weak.indexOf(cats[i])===-1) weak.push(cats[i]);
    }
    if(missing.length){
      res.hidden=true;
      scored=false;
      missing.forEach(function(num){
        var fs=form.querySelector('[data-q="'+(num-1)+'"]');
        if(fs) fs.style.borderColor="#E84A78";
      });
      prog.textContent="Please answer question"+(missing.length>1?"s ":" ")+missing.join(", ")+" first.";
      var first=form.querySelector('[data-q="'+(missing[0]-1)+'"]');
      if(first){
        first.scrollIntoView({behavior:"smooth",block:"center"});
        var inp=first.querySelector("input");
        if(inp) inp.focus({preventScroll:true});
      }
      return;
    }
    scored=true;
    res.hidden=false;
    sLine.textContent="Score: "+total+" out of 50";
    if(total>=42){
      band.textContent="Ready to search seriously for nikah";
      adv.textContent="Your foundation is strong. Avoid drifting into open chat apps; put your deal breakers in writing early, make sincere dua, and involve her walī as soon as compatibility is clear.";
    } else if(total>=28){
      band.textContent="Close to ready: tighten 1 or 2 areas first";
      adv.textContent="You have real seriousness, with a couple of practical gaps to clarify before families meet. Spend two focused weeks writing out your deal breakers and aligning expectations with your family or walī.";
    } else {
      band.textContent="Build your foundation before actively searching";
      adv.textContent="Jumping into a search before your daily prayer, finances or deal breakers are steady usually leads to burnout. Focus on your top gap for 60 to 90 days, make dua daily, then start vetting with clarity.";
    }
    foc.textContent=weak.length?("Areas to strengthen most: "+weak.join(", ")+"."):"Every area scored strongly. Stay consistent with istikhāra and involve family early.";
    if(scrollToResult){
      res.scrollIntoView({behavior:"smooth",block:"center"});
      band.focus({preventScroll:true});
    }
  }
  function countAnswered(){
    var n=0;
    for(var i=0;i<10;i++){if(form.querySelector('input[name="nq'+i+'"]:checked')) n++;}
    prog.textContent=n+" of 10 answered";
    return n;
  }
  form.addEventListener("change",function(e){
    var fs=e.target&&e.target.closest&&e.target.closest("[data-q]");
    if(fs) fs.style.borderColor="";
    var n=countAnswered();
    if(scored&&n===10) score(false);
  });
  form.addEventListener("submit",function(e){e.preventDefault();score(true);});
  rst.addEventListener("click",function(){form.reset();clearMarks();res.hidden=true;scored=false;countAnswered();});
})();
</script>`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [
      ORG_SCHEMA,
      { "@type": "WebApplication", name: "Nikah Readiness Check", url: SITE + path, applicationCategory: "LifestyleApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Nikah readiness quiz", path),
    ],
    body,
  };
}

// ── 3. Iddah Calculator (/iddah-calculator/) ──────────────────────────────
function buildIddahCalculator({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/iddah-calculator/";
  const title = "Iddah Calculator in Islam: Waiting Period Date Estimator";
  const description = "Estimate your Islamic iddah waiting period after widowhood (4 lunar months + 10 days) or divorce (3 lunar months / 3 cycles) with Qur'an references.";

  const faq = [
    ["Why does an iddah calculator give a date range for lunar months?", "Islamic iddah is counted by the Hijri lunar calendar, where each month is 29 or 30 days depending on moon sighting. Three lunar months run 87 to 90 days (88 to 90 in most years), and four lunar months plus ten days run 127 to 130 days (126 days is theoretically possible if four sighted months are all 29 days)."],
    ["Can an online calculator replace a scholar for my iddah?", "No. Use this tool only as an educational estimate. Personal cases (exact time of divorce or passing, revocable vs irrevocable talaq, khula, irregular cycles or pregnancy) should always be verified with a qualified local scholar or Islamic council."],
    ["Can a woman receive marriage proposals or remarry once iddah ends?", `Once the iddah waiting period is completely finished, a woman is free to consider marriage again and contract a new <a class="text-ultra underline" href="/blog/what-is-nikah/">nikah</a>. When ready, see our guide for <a class="text-ultra underline" href="/divorced-muslim-marriage-app/">divorced and widowed Muslims seeking remarriage</a>.`],
  ];

  const body = `${pageHero({
    eyebrow: "Free Browser Estimator · Lunar Calendar",
    h1: "Iddah calculator in Islam",
    lead: "Estimate the Islamic waiting period (iddah) after widowhood or divorce using lunar month counts from the Qur'an. Educational guide only; always confirm exact dates with a qualified local scholar.",
    spot: "",
  })}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="iddah-tool">
      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label for="id-type" class="block text-sm font-semibold text-ink">Situation</label>
          <select id="id-type" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink">
            <option value="widow">Widow (not pregnant): 4 lunar months + 10 days</option>
            <option value="divorce-lunar">Divorce (does not menstruate): 3 lunar months</option>
            <option value="divorce-cycles">Divorce (menstruates): 3 menstrual cycles</option>
            <option value="pregnant">Pregnant (divorce or widowhood): until birth</option>
            <option value="khula">After khula: scholarly difference (1 or 3 cycles)</option>
            <option value="unconsummated">Divorce before consummation: no iddah</option>
          </select>
        </div>
        <div id="id-date-wrap">
          <label for="id-start" class="block text-sm font-semibold text-ink">Start date (date of passing or divorce)</label>
          <input id="id-start" type="date" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
      </div>

      <div class="mt-6 rounded-2xl border border-line bg-paper p-5" id="id-out" aria-live="polite">
        <p class="text-xs font-semibold uppercase tracking-wide text-ultra" id="id-ref">Qur'an 2:234</p>
        <p class="mt-1 font-display text-2xl font-bold text-ink" id="id-main">Pick a start date to see your estimated lunar range</p>
        <p class="mt-2 text-sm leading-relaxed text-ink/70" id="id-detail">Four lunar months and ten days equal roughly 127 to 130 Gregorian days depending on 29-day vs 30-day lunar months (126 days is theoretically possible with four consecutive 29-day sighted months).</p>
      </div>
      <p class="mt-3 text-xs text-ink/60">Important: this tool gives a general Gregorian estimate only. Always verify your exact iddah start, end and rules with a qualified scholar or recognised local Islamic council.</p>
    </div>

    <div class="prose-page mt-12">
      <p class="!mt-0"><strong>Short answer:</strong> Iddah (<a href="/glossary/iddah/">عدة</a>) is the Qur'anic waiting period a Muslim woman observes after divorce or her husband's passing before contracting a new marriage. It is four lunar months and ten days for a non-pregnant widow (<a href="https://quran.com/2/234" rel="noopener">Qur'an 2:234</a>), three menstrual cycles after divorce (<a href="https://quran.com/2/228" rel="noopener">Qur'an 2:228</a>), three lunar months if she does not menstruate (<a href="https://quran.com/65/4" rel="noopener">Qur'an 65:4</a>), until childbirth if pregnant (<a href="https://quran.com/65/4" rel="noopener">Qur'an 65:4</a>), and no iddah if divorced before consummation (<a href="https://quran.com/33/49" rel="noopener">Qur'an 33:49</a>). Updated ${UPDATED_HUMAN}.</p>

      <h2>Related guides for after iddah</h2>
      <ul>
        <li><a href="/glossary/iddah/">Iddah meaning, length and rules explained</a></li>
        <li><a href="/glossary/talaq/">Talaq</a> · <a href="/glossary/khula/">Khula</a> · <a href="/glossary/faskh/">Faskh</a></li>
        <li><a href="/hijri-date-today/">Live Hijri date today &amp; lunar calendar converter</a></li>
        <li>When ready to remarry: <a href="/divorced-muslim-marriage-app/">Divorced &amp; widowed Muslim marriage app</a> · <a href="/mahr-calculator/">Mahr calculator</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about calculating iddah" })}
${ctaBand("iddah_calc_footer", "When your iddah is complete, check compatibility before involving your walī", "You never upload a photo, there is no open chat, AI checks every written message before delivery, and her walī's number is shared only after both say yes.")}

<script>
(function(){
  var sel=document.getElementById("id-type"), dt=document.getElementById("id-start"),
      wrap=document.getElementById("id-date-wrap"), ref=document.getElementById("id-ref"),
      main=document.getElementById("id-main"), det=document.getElementById("id-detail");
  if(!sel||!dt) return;
  var today=new Date();
  dt.value=today.getFullYear()+"-"+String(today.getMonth()+1).padStart(2,"0")+"-"+String(today.getDate()).padStart(2,"0");
  function fmtDate(d){
    return d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
  }
  function addDays(iso,n){
    var m=/^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(iso||"");
    if(!m) return "";
    var y=+m[1], mo=+m[2], da=+m[3];
    if(mo<1||mo>12||da<1||da>31) return "";
    var d=new Date(Date.UTC(y,mo-1,da+n));
    if(y<100) d.setUTCFullYear(y);
    return isNaN(d.getTime())?"":fmtDate(d);
  }
  function update(){
    var v=sel.value, iso=dt.value;
    var needsDate=(v==="widow"||v==="divorce-lunar");
    wrap.style.opacity=needsDate?"1":"0.45";
    dt.disabled=!needsDate;
    if(v==="widow"){
      var a=addDays(iso,127), b=addDays(iso,130);
      ref.textContent="Qur'an 2:234 · 4 lunar months + 10 days";
      main.textContent=(a&&b)?(a+" to "+b):"Pick a valid start date";
      det.textContent="Estimated Gregorian range (127 to 130 days; 126 is theoretically possible with four consecutive 29-day sighted months). Exact day depends on lunar month lengths and exact timing. Confirm with your local scholar.";
    } else if(v==="divorce-lunar"){
      var c=addDays(iso,87), e=addDays(iso,90);
      ref.textContent="Qur'an 65:4 · 3 lunar months";
      main.textContent=(c&&e)?(c+" to "+e):"Pick a valid start date";
      det.textContent="Estimated Gregorian range (87 to 90 days; typically 88 to 90 in Umm al-Qura) for a woman who does not menstruate. Confirm the exact lunar month calculation with a qualified scholar.";
    } else if(v==="divorce-cycles"){
      ref.textContent="Qur'an 2:228 · 3 menstrual cycles (quru')";
      main.textContent="Tracked by 3 complete menstrual cycles (not fixed calendar days)";
      det.textContent="Because cycle lengths vary per woman, a calendar day count is not reliable. Count three full cycles from the divorce and confirm the exact completion rule with a scholar according to your school.";
    } else if(v==="pregnant"){
      ref.textContent="Qur'an 65:4 · Until childbirth";
      main.textContent="Ends when she gives birth";
      det.textContent="Whether after divorce or widowhood, a pregnant woman's iddah finishes upon delivery, whether that is sooner or later than four months.";
    } else if(v==="khula"){
      ref.textContent="Consult a local scholar · 1 cycle or 3 cycles";
      main.textContent="1 menstrual cycle (or 3 cycles in other schools)";
      det.textContent="Scholars differ on whether iddah after khula is one menstrual cycle or three cycles. Confirm which opinion applies to your separation with a trusted local scholar or Islamic council.";
    } else {
      ref.textContent="Qur'an 33:49 · Divorce before consummation";
      main.textContent="No iddah waiting period required";
      det.textContent="If divorce takes place before the marriage is consummated (and without valid seclusion in schools that count it), there is no iddah waiting period.";
    }
  }
  sel.addEventListener("change",update);
  dt.addEventListener("input",update);
  dt.addEventListener("change",update);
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
      { "@type": "WebApplication", name: "Islamic Iddah Calculator", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Iddah calculator", path),
    ],
    body,
  };
}

export function toolPages(helpers) {
  return [
    buildMahrCalculator(helpers),
    buildNikahQuiz(helpers),
    buildIddahCalculator(helpers),
  ];
}
