// Wave 8 Compounding Engine: 2 More Free Private Interactive Browser Tools (13 tools total)
// 1. /missed-fasts-calculator/ - Ramadan Qada (Missed Fasts) & Fidyah Tracker (saved locally + Monday/Thursday schedule)
// 2. /nikah-speech-template/   - Islamic Nikah Ijab/Qabul Wording & Wali/Family Welcome Speech Builder
//
// Rules enforced:
// - 100% client-side JS (nothing uploaded), 16px (text-base) inputs/textareas, >=44px touch targets, min-w-0 mobile safety.
// - Full SSR HTML parity, clamped numeric inputs, clean print-only mirrors + .no-print on ctaBand, confirm on Reset.
// - GL-007 compliant: zero Qur'an/hadith typed from memory; verse references link to quran.com; traditional Islamic roles.
// - L-05 plain English, no em-dashes, no prices, no competitor names.

const UPDATED = "2026-12-25";
const UPDATED_HUMAN = "25 December 2026";

export const WAVE8_TOOL_LINKS = [
  ["Missed fasts (Qada) tracker", "/missed-fasts-calculator/"],
  ["Nikah speech &amp; ijab/qabul builder", "/nikah-speech-template/"],
];

const escH = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// ── 1. Ramadan Missed Fasts (Qada) Tracker (/missed-fasts-calculator/) ────
function buildMissedFastsTracker({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/missed-fasts-calculator/";
  const title = "Missed Fasts Calculator: Ramadan Qada & Fidyah Tracker";
  const description = "Track and make up missed Ramadan fasts (Qada) privately before Ramadan 2027 (8 Feb 2027). Plan Monday/Thursday fasts and learn Qada vs Fidyah rules.";

  const faq = [
    ["When must I finish making up missed fasts from last Ramadan?", "Missed Ramadan fasts (Qada) should be made up before the next Ramadan begins (expected Monday 8 February 2027). If you are able to fast, do not delay without a valid excuse; if a valid excuse prevented you, make them up as soon as you are able."],
    ["Must missed fasts (Qada) be fasted consecutively?", "No. Under the majority of Sunni scholars, missed Ramadan fasts may be made up on separate days (such as Mondays and Thursdays) or consecutively, whichever is easier for you, as long as you finish the full count."],
    ["What is the difference between Qada and Fidyah?", `Qada means making up missed fasts day for day once able (for menstruation, travel or temporary illness, <a class="text-ultra underline" href="https://quran.com/2/184" rel="noopener">Qur'an 2:184</a>). Fidyah (feeding one poor person per missed day) applies only to someone permanently unable to fast due to old age or chronic illness with no expected recovery. Scholars differ on pregnant or nursing women (Qada alone vs Qada plus Fidyah), so confirm with a trusted local scholar.`],
    ["Is my missed-fasts count saved privately?", "Yes. Everything is stored strictly inside your own browser's local storage. Nothing is sent to any server."],
  ];

  const defaultSummary = `Ramadan Qada (Missed Fasts) Plan (muslim-matching.com/missed-fasts-calculator/)
Total missed fasts to make up: 7
Completed so far: 0
Remaining fasts: 7
Target deadline: Before Ramadan 2027 (expected Monday 8 February 2027)
Suggested pace: Fast Mondays & Thursdays to finish comfortably before Ramadan.`;

  const body = `<style>
@media print {
  header.site-header, footer, .no-print, #faq, .blur-\\[140px\\] { display: none !important; }
  body { background: #fff !important; color: #000 !important; }
  #qf-tool > :not(#qf-print) { display: none !important; }
  #qf-print { display: block !important; white-space: pre-wrap; font-size: 12px; line-height: 1.5; border: 1px solid #ccc; padding: 12px; border-radius: 8px; }
}
</style>
${pageHero({
  eyebrow: "Free Browser Tool · Saved Privately",
  h1: "Ramadan missed fasts (Qada) tracker",
  lead: "Count how many missed Ramadan fasts remain, track every fast you complete privately in your browser, and see the exact pace needed to finish before Ramadan 2027 (8 February 2027).",
  spot: "",
})}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="qf-tool">
      <div class="grid gap-4 sm:grid-cols-2">
        <div class="min-w-0">
          <label for="qf-total" class="block text-sm font-semibold text-ink">Total missed fasts to make up</label>
          <input id="qf-total" type="number" inputmode="numeric" min="0" max="365" step="1" value="7" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
          <p class="mt-1 text-xs text-ink/60">Include missed days from menstruation, travel or temporary illness (up to 365).</p>
        </div>
        <div class="min-w-0">
          <label for="qf-done" class="block text-sm font-semibold text-ink">Completed so far</label>
          <input id="qf-done" type="number" inputmode="numeric" min="0" max="365" step="1" value="0" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
          <p class="mt-1 text-xs text-ink/60">Or tap "+1 fast completed" each day after maghrib.</p>
        </div>
      </div>

      <div class="mt-5 flex flex-wrap gap-2.5">
        <button type="button" id="qf-inc" class="btn-primary min-h-[44px] !py-2.5 !px-5 !text-sm">+1 fast completed</button>
        <button type="button" id="qf-dec" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">-1 undo</button>
        <button type="button" id="qf-reset" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink/70 hover:text-ink transition-colors">Reset</button>
      </div>

      <div class="mt-6 h-3 w-full rounded-full bg-line overflow-hidden">
        <div id="qf-bar" class="h-full bg-[#1E3FF5] transition-all duration-200" style="width:0%"></div>
      </div>

      <div class="mt-5 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <div class="rounded-2xl border border-ultra/30 bg-[#EEF1FF] p-4 min-w-0">
          <p class="text-xs font-semibold uppercase tracking-wide text-ultra">Remaining fasts</p>
          <p class="mt-1 font-display text-2xl font-bold text-ultra tabular-nums" id="qf-rem">7 fasts</p>
        </div>
        <div class="rounded-2xl border border-line bg-paper p-4 min-w-0">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Days until Ramadan 2027</p>
          <p class="mt-1 font-display text-2xl font-bold text-ink tabular-nums" id="qf-days">8 Feb 2027</p>
        </div>
        <div class="rounded-2xl border border-line bg-paper p-4 min-w-0">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Suggested pace</p>
          <p class="mt-1 font-display text-lg font-bold text-ink leading-snug" id="qf-pace">Mondays &amp; Thursdays</p>
        </div>
      </div>

      <p id="qf-note" role="status" class="mt-4 text-sm font-medium text-ink/75">Making up 2 fasts per week (Mondays and Thursdays) helps you finish cleanly before Ramadan 2027.</p>
      <div id="qf-print" hidden>${escH(defaultSummary)}</div>

      <div class="mt-5 flex flex-wrap items-center gap-3 no-print">
        <button type="button" id="qf-copy" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Copy Qada plan</button>
        <button type="button" onclick="window.print()" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Print / Save PDF</button>
        <span id="qf-status" role="status" class="text-xs font-semibold text-ultra"></span>
      </div>
      <div id="qf-fb-wrap" hidden class="mt-4 no-print">
        <label for="qf-fb" class="block text-xs font-semibold text-ink/65">Copy your Qada plan below:</label>
        <textarea id="qf-fb" readonly rows="5" class="mt-1 w-full rounded-xl border border-line2 bg-paper p-3 text-base text-ink select-all"></textarea>
      </div>
    </div>

    <div class="prose-page mt-12 no-print">
      <p class="!mt-0"><strong>Short answer:</strong> Making up missed Ramadan fasts (<a href="/glossary/qada-fasts/">Qada</a>) before the next Ramadan arrives (<a href="https://quran.com/2/184" rel="noopener">Qur'an 2:184</a>) is easiest during short winter days; only those permanently unable to fast pay <a href="/glossary/fidyah/">Fidyah</a>. Check exact local fajr and maghrib times on our <a href="/ramadan-2027/">100 Ramadan 2027 city timetables</a> and watch our live <a href="/ramadan-2027-countdown/">Ramadan 2027 countdown</a>. Updated ${UPDATED_HUMAN}.</p>

      <h2>Ramadan 2027 preparation tools &amp; guides</h2>
      <ul>
        <li><a href="/ramadan-2027-countdown/">Live Ramadan 2027 countdown &amp; prep checklist</a> · <a href="/ramadan-2027/">100 Ramadan city timetables</a></li>
        <li><a href="/suhoor-and-iftar-duas/">Suhoor &amp; iftar duas and Sunnah etiquette</a> · <a href="/taraweeh-2027/">Taraweeh 2027 guide</a></li>
        <li><a href="/zakat-calculator/">Islamic Zakat calculator</a> · <a href="/zakat-al-fitr-2027/">Zakat al-Fitr 2027 rules</a></li>
        <li><a href="/eid-al-fitr-2027/">Eid al-Fitr 2027 prayer windows (50 cities)</a> · <a href="/laylatul-qadr-2027/">Laylatul Qadr 2027</a> · <a href="/fidyah-and-kaffarah-calculator/">Fidyah &amp; Kaffarah calculator</a> · <a href="/quran-khatam-calculator/">Qur'an Khatam tracker</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about making up missed Ramadan fasts" })}
<div class="no-print">${ctaBand("qada_tracker_footer", "Looking for marriage? Take the middle path.", "No photos, no open chat, five AI-checked written stages to check compatibility first, then attraction and chemistry in person with her walī.")}</div>

<script>
(function(){
  var KEY="mm_qada_tracker_v1";
  var totEl=document.getElementById("qf-total"), doneEl=document.getElementById("qf-done"),
      barEl=document.getElementById("qf-bar"), remEl=document.getElementById("qf-rem"),
      daysEl=document.getElementById("qf-days"), paceEl=document.getElementById("qf-pace"),
      noteEl=document.getElementById("qf-note"), printEl=document.getElementById("qf-print"),
      statusEl=document.getElementById("qf-status"), fbWrap=document.getElementById("qf-fb-wrap"),
      fbTa=document.getElementById("qf-fb");

  try{
    var s=JSON.parse(localStorage.getItem(KEY)||"null");
    if(s&&typeof s==="object"){
      if(isFinite(s.t)) totEl.value=String(Math.max(0,Math.min(365,Math.floor(s.t))));
      if(isFinite(s.d)) doneEl.value=String(Math.max(0,Math.min(365,Math.floor(s.d))));
    }
  }catch(e){}

  function clampInt(el){
    var v=parseInt(el.value,10);
    if(!isFinite(v)||v<0) return 0;
    return v>365?365:v;
  }

  var lastSummary="";
  function update(){
    var t=clampInt(totEl), rawD=clampInt(doneEl), d=rawD;
    if(d>t){
      d=t;
      if(doneEl.value!=="") doneEl.value=String(t);
    }
    var rem=Math.max(0,t-d);
    var pct=t>0?Math.round((d/t)*100):100;
    try{localStorage.setItem(KEY,JSON.stringify({t:t,d:d}));}catch(e){}
    barEl.style.width=pct+"%";
    remEl.textContent=rem===0?"All done!":(rem+(rem===1?" fast":" fasts"));

    var now=new Date();
    var todayUtc=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
    var ramadanUtc=Date.UTC(2027,1,8); // Mon 8 Feb 2027
    var daysLeft=Math.ceil((ramadanUtc-todayUtc)/86400000);
    daysEl.textContent=daysLeft>0?(daysLeft+" day"+(daysLeft===1?"":"s")):"Started / passed";

    var pace="", note="";
    var remLabel=rem===1?"your 1 remaining fast":"all "+rem+" remaining fasts";
    if(rem===0){
      pace="Complete (100%)";
      note="Alhamdulillah, all tracked missed fasts are complete.";
    } else if(daysLeft<=0){
      pace="Resume after Eid";
      note="Make up "+remLabel+" as soon as Ramadan finishes (after Eid al-Fitr).";
    } else if(rem>daysLeft){
      pace="1 fast/day ("+daysLeft+"d left)";
      note="You have "+rem+" fasts left and "+daysLeft+" days before 8 Feb 2027. Fast what you safely can now and finish the rest after Eid.";
    } else if(daysLeft<7){
      pace=rem===daysLeft?"1 fast / day":(rem+" fast"+(rem===1?"":"s")+" in "+daysLeft+" days");
      note="With "+daysLeft+" day"+(daysLeft===1?"":"s")+" left before 8 February 2027, spread "+remLabel+" across the coming days.";
    } else {
      var weeks=daysLeft/7;
      var perWeek=Math.ceil(rem/weeks);
      if(perWeek<=2){
        pace=perWeek===1?"1 fast / week":"2 fasts / week (Mon & Thu)";
        var paceNote=perWeek===1?"1 fast per week":"2 fasts per week (Mondays and Thursdays)";
        note="Fasting "+paceNote+" completes "+remLabel+" comfortably before 8 February 2027.";
      } else {
        pace=perWeek+" fasts / week";
        note="Aim for "+perWeek+" fasts per week to finish "+remLabel+" before 8 February 2027.";
      }
    }
    paceEl.textContent=pace;
    noteEl.textContent=note;
    lastSummary=[
      "Ramadan Qada (Missed Fasts) Plan (muslim-matching.com/missed-fasts-calculator/)",
      "Total missed fasts: "+t+" | Completed: "+d+" | Remaining: "+rem+" ("+pct+"%)",
      "Days until Ramadan 2027 (8 Feb 2027): "+(daysLeft>0?daysLeft:"0"),
      "Suggested pace: "+pace,
      "Note: "+note
    ].join("\\n");
    if(printEl) printEl.textContent=lastSummary;
    statusEl.textContent="";
  }

  totEl.addEventListener("input",update);
  doneEl.addEventListener("input",update);
  document.getElementById("qf-inc").addEventListener("click",function(){
    var t=clampInt(totEl), d=clampInt(doneEl);
    if(d<t){ doneEl.value=String(d+1); update(); }
  });
  document.getElementById("qf-dec").addEventListener("click",function(){
    var d=Math.min(clampInt(doneEl),clampInt(totEl));
    if(d>0){ doneEl.value=String(d-1); update(); }
  });
  document.getElementById("qf-reset").addEventListener("click",function(){
    if(!window.confirm("Reset your missed fasts tracker?")) return;
    totEl.value="7"; doneEl.value="0"; fbWrap.hidden=true; update();
    statusEl.textContent="Tracker reset.";
  });
  document.getElementById("qf-copy").addEventListener("click",function(){
    function showFb(){fbTa.value=lastSummary;fbWrap.hidden=false;fbTa.focus();fbTa.select();statusEl.textContent="Select and copy your plan below.";}
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(lastSummary).then(function(){fbWrap.hidden=true;statusEl.textContent="Qada plan copied.";}).catch(showFb);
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
      { "@type": "WebApplication", name: "Ramadan Missed Fasts (Qada) Tracker", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Missed fasts tracker", path),
    ],
    body,
  };
}

// ── 2. Nikah Speech & Ijab/Qabul Wording Builder (/nikah-speech-template/) ──
function buildNikahSpeechBuilder({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/nikah-speech-template/";
  const title = "Nikah Speech & Ijab Qabul Wording Builder (Free Templates)";
  const description = "Generate exact English & Arabic transliteration wording for nikah ijab (wali offer), qabul (groom acceptance) and short wali or groom welcome speeches.";

  const faq = [
    ["What exact words do the walī and groom say at a nikah?", `In the <a class="text-ultra underline" href="/glossary/qabul/">ijab and qabul</a>, the bride's <a class="text-ultra underline" href="/blog/what-is-a-wali/">walī</a> clearly offers her in marriage (e.g., "Zawwajtuka [bride's name] 'ala al-mahr al-muttafaq 'alayh" / "I marry my daughter [name] to you upon the agreed mahr") and the groom immediately replies "Qabiltu" ("I accept her in marriage") in front of two Muslim witnesses.`],
    ["Must the nikah offer and acceptance be spoken in Arabic?", "No. Classical scholars agree that ijab and qabul are valid in any language clearly understood by the walī, the groom and the two witnesses (such as English, Urdu, French, Turkish or Indonesian), though many families recite the short Arabic phrases alongside English."],
    ["Can the imam conduct the ijab and qabul on behalf of the walī?", "Yes. The bride's father or walī may either speak the ijab himself or appoint the officiating imam as his wakeel (representative) to speak the offer on his behalf while the walī and witnesses are present."],
    ["Does this tool store names or mahr details?", "No. Everything runs strictly in your browser and clears when you close the page."],
  ];

  const defaultText = `NIKAH IJAB (OFFER BY THE BRIDE'S WALI)

Arabic transliteration:
"Zawwajtuka [Bride's Full Name] 'ala al-mahr al-muttafaq 'alayh ([Agreed Mahr])."

Plain English:
"In the name of Allah, with the consent of [Bride's Full Name] and in the presence of these two Muslim witnesses, I hereby marry [Bride's Full Name] to you, [Groom's Full Name], upon the agreed mahr of [Agreed Mahr]."

(Note: The groom responds immediately with Qabul: "Qabiltu nikahaha" / "I accept her in marriage upon the agreed mahr.")`;

  const body = `<style>
@media print {
  header.site-header, footer, .no-print, #faq, .blur-\\[140px\\] { display: none !important; }
  body { background: #fff !important; color: #000 !important; }
  #ns-inputs, #ns-out, label[for="ns-out"] { display: none !important; }
  #ns-print { display: block !important; white-space: pre-wrap; font-size: 13px; line-height: 1.6; border: 1px solid #ccc; padding: 14px; border-radius: 8px; }
}
</style>
${pageHero({
  eyebrow: "Free Browser Tool · Nikah Ceremony",
  h1: "Nikah ijab, qabul &amp; family speech builder",
  lead: "Generate clear, dignified English and Arabic transliteration wording for the walī's offer (ijab), the groom's acceptance (qabul), or a brief family welcome at the nikah and walimah.",
  spot: "",
})}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="ns-tool">
      <div class="grid gap-4 sm:grid-cols-2" id="ns-inputs">
        <div class="sm:col-span-2 min-w-0">
          <label for="ns-role" class="block text-sm font-semibold text-ink">Choose ceremony part or speech</label>
          <select id="ns-role" class="mt-1.5 w-full max-w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink">
            <option value="ijab">Walī's Nikah Offer (Ijab: Arabic transliteration &amp; English)</option>
            <option value="qabul">Groom's Acceptance (Qabul: Arabic transliteration &amp; English)</option>
            <option value="wali-welcome">Bride's Father / Walī Short Welcome Speech</option>
            <option value="groom-thanks">Groom's Short Thank-You &amp; Walimah Welcome</option>
          </select>
        </div>
        <div class="min-w-0">
          <label for="ns-bride" class="block text-sm font-semibold text-ink">Bride's name (optional)</label>
          <input id="ns-bride" type="text" maxlength="60" placeholder="e.g. Amina bint Tariq" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0">
          <label for="ns-groom" class="block text-sm font-semibold text-ink">Groom's name (optional)</label>
          <input id="ns-groom" type="text" maxlength="60" placeholder="e.g. Yusuf ibn Khalid" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="sm:col-span-2 min-w-0" id="ns-mahr-wrap">
          <label for="ns-mahr" class="block text-sm font-semibold text-ink">Agreed mahr wording (optional)</label>
          <input id="ns-mahr" type="text" maxlength="80" placeholder="e.g. $3,000 prompt mahr" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
      </div>

      <div class="mt-6">
        <label for="ns-out" class="block text-xs font-semibold uppercase tracking-wide text-ink/60 mb-2">Ready-to-read script (editable)</label>
        <textarea id="ns-out" rows="10" class="w-full rounded-2xl border border-line2 bg-paper p-4 text-base text-ink leading-relaxed">${escH(defaultText)}</textarea>
        <div id="ns-print" hidden>${escH(defaultText)}</div>
      </div>

      <div class="mt-4 flex flex-wrap items-center gap-3 no-print">
        <button type="button" id="ns-copy" class="btn-primary min-h-[44px] !py-2.5 !px-5 !text-sm">Copy script</button>
        <button type="button" onclick="window.print()" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Print / Save PDF</button>
        <button type="button" id="ns-reset" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink/70 hover:text-ink transition-colors">Restore template</button>
        <span id="ns-status" role="status" class="text-xs font-semibold text-ultra"></span>
      </div>
    </div>

    <div class="prose-page mt-12 no-print">
      <p class="!mt-0"><strong>Short answer:</strong> A valid Islamic <a href="/blog/nikah-ceremony/">nikah ceremony</a> needs no elaborate script: clear offer (<a href="/glossary/qabul/">ijab</a>) by her <a href="/blog/what-is-a-wali/">walī</a>, immediate acceptance (qabul) by the groom, the bride's free consent, agreed <a href="/mahr-calculator/">mahr</a> and two Muslim witnesses. Always confirm your imam's exact ceremony order ahead of time. Updated ${UPDATED_HUMAN}.</p>

      <h2>More nikah ceremony guides &amp; tools</h2>
      <ul>
        <li><a href="/blog/how-to-recite-nikah/">How to recite nikah (full Khutbat al-Hajah guide)</a> · <a href="/glossary/qabul/">Ijab and qabul explained</a></li>
        <li><a href="/nikah-checklist/">Interactive nikah checklist</a> · <a href="/nikah-nama-conditions-builder/">Nikah nama conditions builder</a></li>
        <li><a href="/nikah-budget-calculator/">Debt-free nikah &amp; walimah budget calculator</a> · <a href="/shawwal-marriage-in-islam/">Getting married in Shawwal</a></li>
        <li><a href="/wali-intro-template/">Walī introduction message builder</a> · <a href="/for-walis/">Guide for walīs and families</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about nikah ceremony wording" })}
<div class="no-print">${ctaBand("nikah_speech_footer", "Check compatibility first, before her walī gets the call", "Muslim Matching replaces photo browsing and open chat with five AI-checked written stages, then hands over to her walī when both confirm yes.")}</div>

<script>
(function(){
  var roleEl=document.getElementById("ns-role"), brideEl=document.getElementById("ns-bride"),
      groomEl=document.getElementById("ns-groom"), mahrEl=document.getElementById("ns-mahr"),
      mahrWrap=document.getElementById("ns-mahr-wrap"), outEl=document.getElementById("ns-out"),
      printEl=document.getElementById("ns-print"), statusEl=document.getElementById("ns-status");

  function syncPrint(){ if(printEl) printEl.textContent=outEl.value; }
  function buildScript(){
    var r=roleEl.value;
    var b=(brideEl.value||"").trim()||"[Bride's Full Name]";
    var g=(groomEl.value||"").trim()||"[Groom's Full Name]";
    var m=(mahrEl.value||"").trim()||"[Agreed Mahr]";
    if(mahrWrap) mahrWrap.hidden=(r==="wali-welcome"||r==="groom-thanks");

    if(r==="ijab"){
      return 'NIKAH IJAB (OFFER BY THE BRIDE\\'S WALI)\\n\\nArabic transliteration:\\n"Zawwajtuka '+b+' \\'ala al-mahr al-muttafaq \\'alayh ('+m+')."\\n\\nPlain English:\\n"In the name of Allah, with the consent of '+b+' and in the presence of these two Muslim witnesses, I hereby marry '+b+' to you, '+g+', upon the agreed mahr of '+m+'."\\n\\n(Note: The groom responds immediately with Qabul: "Qabiltu nikahaha" / "I accept her in marriage upon the agreed mahr.")';
    }
    if(r==="qabul"){
      return 'NIKAH QABUL (ACCEPTANCE BY THE GROOM)\\n\\nArabic transliteration:\\n"Qabiltu nikahaha \\'ala al-mahr al-muttafaq \\'alayh."\\n\\nPlain English:\\n"I, '+g+', accept '+b+' in marriage upon the agreed mahr of '+m+', in the presence of Allah and these witnesses."\\n\\n(Spoken immediately after the wali\\'s offer in the same sitting.)';
    }
    if(r==="wali-welcome"){
      return 'SHORT WELCOME BY THE BRIDE\\'S FATHER / WALI\\n\\n"Bismillah, alhamdulillah, was-salatu was-salamu \\'ala Rasulillah. As-salamu alaykum everyone.\\n\\nThank you to our imam, witnesses, family and dear guests for joining us today for the nikah of '+b+' and '+g+'. We welcome '+g+' and his family warmly into ours.\\n\\nWe ask Allah to place barakah, sakinah, mawaddah and rahmah in their home, to protect their marriage, and to make them a coolness of the eyes for each other and for our community. Please keep them in your duas. JazakAllahu khayran."';
    }
    return 'SHORT THANK-YOU & WALIMAH WELCOME BY THE GROOM\\n\\n"Bismillah, alhamdulillah, was-salatu was-salamu \\'ala Rasulillah. As-salamu alaykum everyone.\\n\\nJazakAllahu khayran to '+b+'\\'s father, her family and all of our loved ones for trusting me, welcoming me so generously, and taking time to share this blessed meal with us today.\\n\\nI ask Allah to help me honour '+b+' with kindness, responsibility and taqwa, and to fill our home with peace and obedience to Him. Please remember us in your duas and enjoy the meal. BarakAllahu feekum."';
  }

  function refresh(){
    outEl.value=buildScript();
    syncPrint();
    statusEl.textContent="";
  }

  [roleEl,brideEl,groomEl,mahrEl].forEach(function(el){
    el.addEventListener("input",refresh);
    el.addEventListener("change",refresh);
  });
  outEl.addEventListener("input",syncPrint);
  document.getElementById("ns-reset").addEventListener("click",function(){
    if(outEl.value!==buildScript() && !window.confirm("Discard your custom edits and restore the default template?")) return;
    refresh();
    statusEl.textContent="Template restored.";
  });
  document.getElementById("ns-copy").addEventListener("click",function(){
    var txt=outEl.value;
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(function(){statusEl.textContent="Script copied to clipboard.";}).catch(function(){outEl.focus();outEl.select();statusEl.textContent="Text selected: press Copy.";});
    }else{ outEl.focus();outEl.select();statusEl.textContent="Text selected: press Copy."; }
  });
  refresh();
})();
</script>`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [
      ORG_SCHEMA,
      { "@type": "WebApplication", name: "Nikah Speech & Ijab/Qabul Wording Builder", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Nikah speech builder", path),
    ],
    body,
  };
}

export function wave8ToolPages(helpers) {
  return [
    buildMissedFastsTracker(helpers),
    buildNikahSpeechBuilder(helpers),
  ];
}
