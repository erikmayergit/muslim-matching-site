// Wave 5 Compounding Engine: 3 More Free Interactive Private Browser Tools for muslim-matching.com
// 1. /nikah-checklist/          - Interactive 5-phase Islamic marriage & nikah checklist (saved locally + printable)
// 2. /nikah-question-generator/ - Interactive 5-stage halal marriage question deck & custom vetting builder
// 3. /wali-intro-template/      - Respectful Islamic wali introduction & proposal message generator
//
// Rules enforced:
// - 100% client-side JS (nothing uploaded), 16px (text-base) inputs (no iOS zoom), >=44px touch targets.
// - Accessible labels, aria-live, role="status", textarea clipboard fallback, print CSS.
// - GL-007 compliant: zero Qur'an/hadith typed from memory; verse references link to quran.com; traditional Islamic roles.
// - L-05 plain English, no em-dashes, no prices, no competitor names, live v2 5-stage vetting facts.

const UPDATED = "2026-12-24";
const UPDATED_HUMAN = "24 December 2026";

export const WAVE5_TOOL_LINKS = [
  ["Nikah checklist", "/nikah-checklist/"],
  ["Marriage question generator", "/nikah-question-generator/"],
  ["Walī intro template", "/wali-intro-template/"],
];

// ── 1. Interactive Nikah Checklist (/nikah-checklist/) ────────────────────
function buildNikahChecklist({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/nikah-checklist/";
  const title = "Islamic Marriage & Nikah Checklist (Free Printable Planner)";
  const description = "Free interactive nikah checklist covering vetting, wali introduction, istikhara, mahr, nikah nama, ceremony requirements, civil registration and walimah.";

  const faq = [
    ["What are the mandatory pillars required for a valid nikah?", `Across classical Sunni schools, a valid <a class="text-ultra underline" href="/blog/what-is-nikah/">nikah</a> requires clear offer and acceptance (<a class="text-ultra underline" href="/glossary/qabul/">ijab and qabul</a>), the bride's <a class="text-ultra underline" href="/blog/what-is-a-wali/">walī</a> (guardian, required by the majority of scholars), two qualified Muslim witnesses, and an agreed <a class="text-ultra underline" href="/blog/mahr-islam/">mahr</a> owed to the bride (<a class="text-ultra underline" href="https://quran.com/4/4" rel="noopener">Qur'an 4:4</a>). Confirm specific details with your local imam.`],
    ["Is my checklist progress saved privately?", "Yes. Every tick and custom task stays strictly inside your own browser's local storage. Nothing is uploaded to Muslim Matching or shared with anyone unless you copy or print it yourself."],
    ["When should the walī be involved in the marriage process?", `As early as practical once basic compatibility is confirmed, and always before private meetings or commitments. Read our <a class="text-ultra underline" href="/for-walis/">guide for walīs and families</a> or use our <a class="text-ultra underline" href="/wali-intro-template/">walī introduction message builder</a>.`],
    ["Do we also need a civil marriage registration?", `In countries like the UK, USA, Canada, Australia and much of Europe, a mosque nikah alone is often not recognized as a legal civil marriage unless conducted by an authorized registrar or paired with a civil ceremony. See our <a class="text-ultra underline" href="/blog/is-a-nikah-legally-binding-in-uk/">UK nikah legal guide</a>.`],
  ];

  const phases = [
    {
      id: "vetting",
      label: "1. Vetting &amp; Deal Breakers",
      items: [
        ["nc-1", "Clarify your own non-negotiables (deen, prayer, children, hijra, work, in-laws)"],
        ["nc-2", "Check personal readiness across faith, character and financial provision (nafaqah)"],
        ["nc-3", "Exchange written deal-breaker questions before building emotional attachment"],
        ["nc-4", "Discuss household roles (qiwamah), family visits and children's Islamic upbringing"],
        ["nc-5", "Ask honest questions about debt, income, health and past marriages if any"],
      ],
    },
    {
      id: "wali",
      label: "2. Walī, Istikhāra &amp; References",
      items: [
        ["nc-6", "Introduce the brother to her walī (or a trusted local masjid imam for a revert sister)"],
        ["nc-7", "Arrange a chaperoned family meeting in a modest, public or family setting"],
        ["nc-8", "Check two independent community references (imam, teacher or married friend)"],
        ["nc-9", "Pray Salat al-Istikhāra sincerely and seek counsel (istisharah) from wise elders"],
        ["nc-10", "Confirm clear mutual agreement from both prospective spouses and families"],
      ],
    },
    {
      id: "contract",
      label: "3. Mahr &amp; Nikah Nama",
      items: [
        ["nc-11", "Agree on a clear, lawful mahr (prompt portion at nikah and any deferred portion)"],
        ["nc-12", "Draft and review any lawful written conditions for the nikah nama"],
        ["nc-13", "Confirm exact full legal names, IDs and residency documents required by the masjid"],
        ["nc-14", "Book a qualified imam or officiant and confirm date, time and masjid rules"],
        ["nc-15", "Confirm two reliable Muslim male witnesses who will attend the contract signing"],
      ],
    },
    {
      id: "ceremony",
      label: "4. Nikah Day Requirements",
      items: [
        ["nc-16", "Bring the agreed prompt mahr (or verified transfer confirmation) to the ceremony"],
        ["nc-17", "Bring required photo IDs and divorce/death certificates if previously married"],
        ["nc-18", "Confirm the bride's explicit consent, walī's presence and both witnesses"],
        ["nc-19", "Complete the khutbah, clear ijab (offer) and qabul (acceptance), and sign the nikah nama"],
        ["nc-20", "Collect official signed copies of the nikah certificate for both spouses"],
      ],
    },
    {
      id: "after",
      label: "5. Civil Registration &amp; Walimah",
      items: [
        ["nc-21", "Complete local civil marriage registration if your mosque nikah is not legally registered"],
        ["nc-22", "Plan a modest, debt-free walimah (marriage feast) to publicly announce the marriage"],
        ["nc-23", "Send respectful nikah or walimah invitations to family and community"],
        ["nc-24", "Set up practical home logistics, joint bills plan and family visit rhythm"],
        ["nc-25", "Make ongoing dua for barakah, mawaddah and rahmah in your new home"],
      ],
    },
  ];

  const phasesHtml = phases
    .map(
      (ph) => `<div class="nc-phase mb-6" data-phase="${ph.id}">
      <h2 class="font-display text-lg font-bold text-ink mb-3">${ph.label}</h2>
      <div class="space-y-2.5">
        ${ph.items
          .map(
            ([id, text]) => `<label class="nc-row flex items-start gap-3 rounded-xl border border-line bg-paper px-4 py-3 cursor-pointer hover:border-ultra/50 transition-colors">
          <input type="checkbox" data-nc-id="${id}" class="mt-0.5 h-5 w-5 shrink-0 accent-[#1E3FF5] cursor-pointer" />
          <span class="text-sm sm:text-base text-ink leading-snug">${text}</span>
        </label>`,
          )
          .join("\n        ")}
      </div>
    </div>`,
    )
    .join("\n    ");

  const body = `<style>
@media print {
  header.site-header, footer, .no-print, #faq, .blur-\\[140px\\] { display: none !important; }
  body { background: #fff !important; color: #000 !important; }
  .card { border: none !important; box-shadow: none !important; padding: 0 !important; }
}
.nc-row.nc-done { background: #EEF1FF !important; border-color: rgba(30,63,245,.28) !important; }
.nc-row.nc-done span { text-decoration: line-through; opacity: 0.65; }
</style>
${pageHero({
  eyebrow: "Free Browser Tool · Saved Privately",
  h1: "Islamic marriage &amp; nikah checklist",
  lead: "Track every step from early deal-breaker vetting and walī introduction to mahr, nikah nama, civil registration and walimah. Saves privately in your browser and prints cleanly.",
  spot: "",
})}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="nc-tool">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Your progress</p>
          <p class="font-display text-2xl font-bold text-ultra tabular-nums" id="nc-count" aria-live="polite">0 of 25 completed (0%)</p>
        </div>
        <div class="flex flex-wrap gap-2 no-print">
          <button type="button" id="nc-copy" class="btn-primary min-h-[44px] !py-2 !px-4 !text-sm">Copy checklist</button>
          <button type="button" onclick="window.print()" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-ultra transition-colors">Print / PDF</button>
          <button type="button" id="nc-reset" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2 text-sm font-semibold text-ink/70 hover:text-ink transition-colors">Reset</button>
        </div>
      </div>

      <div class="h-2.5 w-full rounded-full bg-line overflow-hidden mb-5">
        <div id="nc-bar" class="h-full bg-[#1E3FF5] transition-all duration-200" style="width:0%"></div>
      </div>

      <div class="flex flex-wrap gap-2 mb-6 no-print" role="group" aria-label="Filter checklist by phase">
        <button type="button" data-nc-filter="all" aria-pressed="true" class="nc-chip min-h-[44px] rounded-full border border-ultra bg-ultra px-3.5 py-2 text-xs font-semibold text-white">All phases</button>
        ${phases.map((ph) => `<button type="button" data-nc-filter="${ph.id}" aria-pressed="false" class="nc-chip min-h-[44px] rounded-full border border-line2 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:border-ultra">${ph.label}</button>`).join("\n        ")}
      </div>

      <span id="nc-status" role="status" class="block mb-4 text-xs font-semibold text-ultra"></span>
      <div id="nc-fallback-wrap" hidden class="mb-5 no-print">
        <label for="nc-fallback" class="block text-xs font-semibold text-ink/65">Copy your checklist text below:</label>
        <textarea id="nc-fallback" readonly rows="6" class="mt-1 w-full rounded-xl border border-line2 bg-paper p-3 text-sm text-ink select-all"></textarea>
      </div>

      ${phasesHtml}

      <div class="mt-6 pt-5 border-t border-line no-print">
        <label for="nc-custom-input" class="block text-sm font-semibold text-ink">Add your own personal step (saved privately)</label>
        <div class="mt-2 flex flex-wrap gap-2">
          <input id="nc-custom-input" type="text" maxlength="140" placeholder="e.g. Confirm masjid hall parking or call imam" class="flex-1 min-w-[200px] min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
          <button type="button" id="nc-custom-add" class="btn-primary min-h-[46px] !py-2.5 !px-5 !text-sm">Add item</button>
        </div>
        <div id="nc-custom-list" class="mt-3 space-y-2"></div>
      </div>
    </div>

    <div class="prose-page mt-12 no-print">
      <p class="!mt-0"><strong>Short answer:</strong> A sound Islamic marriage begins long before booking a venue. Muslim Matching structures the hardest early part of this checklist into five written question stages (deal breakers, worldview, marriage views, lifestyle and next steps) with no photos and no private chat, handing over her walī's phone number only when both people confirm yes. Updated ${UPDATED_HUMAN}.</p>

      <h2>Essential guides &amp; tools linked to this checklist</h2>
      <ul>
        <li><a href="/nikah-question-generator/">Halal marriage question generator</a> · <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage in Islam</a></li>
        <li><a href="/wali-intro-template/">Walī introduction &amp; proposal message builder</a> · <a href="/blog/what-is-a-wali/">What is a walī?</a></li>
        <li><a href="/mahr-calculator/">Mahr calculator &amp; prompt/deferred split planner</a> · <a href="/nikah-readiness-quiz/">Nikah readiness quiz</a></li>
        <li><a href="/blog/nikah-nama/">Nikah nama guide</a> · <a href="/blog/nikah-ceremony/">Nikah ceremony step by step</a> · <a href="/blog/walima/">What is a walimah?</a></li>
        <li><a href="/blog/is-a-nikah-legally-binding-in-uk/">Is a nikah legally binding in the UK?</a> · <a href="/dua-for-marriage/">Authentic duas for marriage</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about preparing for nikah" })}
${ctaBand("nikah_checklist_footer", "Check compatibility in writing before families meet", "Muslim Matching is the middle path: no photos, no open chat, five AI-checked written stages, and her walī enters only after both confirm yes.")}

<script>
(function(){
  var KEY="mm_nikah_checklist_v1";
  var state={checked:{},custom:[]};
  try{var saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved&&typeof saved==="object"){state.checked=saved.checked||{};state.custom=Array.isArray(saved.custom)?saved.custom:[];}}catch(e){}
  var countEl=document.getElementById("nc-count"), barEl=document.getElementById("nc-bar"),
      statusEl=document.getElementById("nc-status"), fbWrap=document.getElementById("nc-fallback-wrap"),
      fbTa=document.getElementById("nc-fallback"), customInput=document.getElementById("nc-custom-input"),
      customAdd=document.getElementById("nc-custom-add"), customList=document.getElementById("nc-custom-list");

  function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
  function escHtml(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}

  function renderCustom(){
    customList.innerHTML="";
    state.custom.forEach(function(item){
      var row=document.createElement("div");
      row.className="nc-row flex items-center justify-between gap-3 rounded-xl border border-line bg-paper px-4 py-3"+(state.checked[item.id]?" nc-done":"");
      row.innerHTML='<label class="flex items-start gap-3 flex-1 cursor-pointer"><input type="checkbox" data-nc-id="'+escHtml(item.id)+'" '+(state.checked[item.id]?"checked":"")+' class="mt-0.5 h-5 w-5 shrink-0 accent-[#1E3FF5] cursor-pointer" /><span class="text-sm sm:text-base text-ink leading-snug">'+escHtml(item.text)+'</span></label><button type="button" data-nc-del="'+escHtml(item.id)+'" class="min-h-[44px] px-2 text-xs font-semibold text-ink/55 hover:text-ink" aria-label="Remove item">Remove</button>';
      customList.appendChild(row);
    });
  }

  function syncUI(){
    var boxes=document.querySelectorAll("input[data-nc-id]");
    var done=0;
    boxes.forEach(function(cb){
      var on=!!state.checked[cb.getAttribute("data-nc-id")];
      cb.checked=on;
      var row=cb.closest(".nc-row");
      if(row) row.classList.toggle("nc-done",on);
      if(on) done++;
    });
    var total=boxes.length;
    var pct=total?Math.round((done/total)*100):0;
    countEl.textContent=done+" of "+total+" completed ("+pct+"%)";
    barEl.style.width=pct+"%";
  }

  document.getElementById("nc-tool").addEventListener("change",function(ev){
    var cb=ev.target;
    if(cb&&cb.hasAttribute&&cb.hasAttribute("data-nc-id")){
      state.checked[cb.getAttribute("data-nc-id")]=cb.checked;
      persist();
      syncUI();
    }
  });

  document.getElementById("nc-tool").addEventListener("click",function(ev){
    var del=ev.target.closest&&ev.target.closest("[data-nc-del]");
    if(del){
      var id=del.getAttribute("data-nc-del");
      state.custom=state.custom.filter(function(x){return x.id!==id;});
      delete state.checked[id];
      persist();
      renderCustom();
      syncUI();
      return;
    }
    var chip=ev.target.closest&&ev.target.closest("[data-nc-filter]");
    if(chip){
      var target=chip.getAttribute("data-nc-filter");
      document.querySelectorAll("[data-nc-filter]").forEach(function(b){
        var active=b===chip;
        b.setAttribute("aria-pressed",active?"true":"false");
        b.className="nc-chip min-h-[44px] rounded-full border px-3.5 py-2 text-xs font-semibold "+(active?"border-ultra bg-ultra text-white":"border-line2 bg-white text-ink hover:border-ultra");
      });
      document.querySelectorAll(".nc-phase").forEach(function(ph){
        ph.hidden=(target!=="all"&&ph.getAttribute("data-phase")!==target);
      });
    }
  });

  function addCustom(){
    var txt=(customInput.value||"").trim();
    if(!txt) return;
    var id="nc-u-"+Date.now();
    state.custom.push({id:id,text:txt});
    customInput.value="";
    persist();
    renderCustom();
    syncUI();
  }
  customAdd.addEventListener("click",addCustom);
  customInput.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();addCustom();}});

  document.getElementById("nc-reset").addEventListener("click",function(){
    if(!window.confirm("Reset all ticks and custom items?")) return;
    state={checked:{},custom:[]};
    persist();
    renderCustom();
    syncUI();
    fbWrap.hidden=true;
    statusEl.textContent="Checklist reset.";
  });

  document.getElementById("nc-copy").addEventListener("click",function(){
    var lines=["Islamic Marriage & Nikah Checklist (muslim-matching.com/nikah-checklist/)",""];
    document.querySelectorAll(".nc-phase").forEach(function(ph){
      lines.push(ph.querySelector("h2").textContent.trim());
      ph.querySelectorAll("input[data-nc-id]").forEach(function(cb){
        var txt=cb.closest(".nc-row").querySelector("span").textContent.trim();
        lines.push((cb.checked?"[x] ":"[ ] ")+txt);
      });
      lines.push("");
    });
    if(state.custom.length){
      lines.push("My custom steps");
      state.custom.forEach(function(c){lines.push((state.checked[c.id]?"[x] ":"[ ] ")+c.text);});
    }
    var out=lines.join("\\n");
    function showFb(){fbTa.value=out;fbWrap.hidden=false;fbTa.focus();fbTa.select();statusEl.textContent="Select and copy the summary below.";}
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(out).then(function(){fbWrap.hidden=true;statusEl.textContent="Checklist copied to clipboard.";}).catch(showFb);
    }else{showFb();}
  });

  renderCustom();
  syncUI();
})();
</script>`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [
      ORG_SCHEMA,
      { "@type": "WebApplication", name: "Islamic Marriage & Nikah Checklist", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Nikah checklist", path),
    ],
    body,
  };
}

// ── 2. Interactive Halal Marriage Question Generator (/nikah-question-generator/) ──
function buildQuestionGenerator({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/nikah-question-generator/";
  const title = "Halal Marriage Question Generator: 5-Stage Nikah Vetting Deck";
  const description = "Draw halal marriage questions or build a custom list across all 5 stages: deal breakers, worldview, marriage views, lifestyle and next steps.";

  const faq = [
    ["How many questions should you ask before involving the walī?", "Quality matters more than volume. Start with 3 to 5 clear deal-breaker questions first so neither person invests emotion in an incompatible match, then work through worldview, family life, finances and timeline over several structured rounds."],
    ["Why does Muslim Matching use 5 stages instead of open chat?", "Open chat rewards pleasant small talk while letting both people dodge hard questions for months. Putting deal breakers first in writing, three questions per round on a 24-hour clock, reveals real compatibility in days instead of months."],
    ["Can I use this question list with someone I met through my family or masjid?", `Yes. Click any questions above to add them to your custom vetting list, copy or print them, or send a private invite link inside <a class="text-ultra underline" href="/how-it-works/">Muslim Matching</a> to vet someone you met offline through all five written stages.`],
    ["Where can I read the full 100 marriage questions in one article?", `Read our complete <a class="text-ultra underline" href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage in Islam</a> guide, organized by topic.`],
  ];

  const questions = [
    // Stage 1: Deal breakers
    ["s1", "both", "Do you want children, roughly how soon after nikah, and how many do you hope for?"],
    ["s1", "both", "Would you expect to live independently after marriage or with parents/in-laws?"],
    ["s1", "both", "What is your honest position on polygyny, and is it a deal breaker for you?"],
    ["s1", "both", "Are you open to relocating or making hijra to another city or country?"],
    ["s1", "both", "How do you view a wife working outside the home versus focusing on home and children?"],
    ["s1", "both", "What are your expectations around mahr (prompt vs deferred) and wedding simplicity?"],
    ["s1", "both", "Do you currently carry any interest-bearing (riba) loans, student debt or major financial obligations?"],
    ["s1", "both", "Have you been married before, or do you have children from a previous marriage?"],
    ["s1", "both", "Do you smoke, vape or have any habits you are actively trying to quit?"],
    ["s1", "both", "How soon do you realistically intend to involve families and complete the nikah?"],
    // Stage 2: Worldview & Deen
    ["s2", "both", "How consistent are your five daily prayers, including Fajr on time?"],
    ["s2", "both", "Which scholars, teachers or Islamic learning circles do you turn to when you have a religious question?"],
    ["s2", "both", "What does modesty and interaction with non-mahrams look like in your daily life and workplace?"],
    ["s2", "both", "How do you handle Islamic disagreements if two qualified scholars hold different opinions?"],
    ["s2", "both", "What role do Qur'an, weekly masjid attendance and Islamic classes play in your week?"],
    ["s2", "brother", "How do you currently guard your gaze, media consumption and free time online?"],
    ["s2", "sister", "What does hijab/modest dress look like for you today, and how do you feel about family gatherings with non-mahrams?"],
    ["s2", "both", "How important is avoiding riba in banking, mortgages and investments for you?"],
    ["s2", "both", "What is one area of your deen you are actively working to strengthen this year?"],
    ["s2", "both", "How do you celebrate Eid, Ramadan and milestones without drifting into cultural excess?"],
    // Stage 3: Marriage views & Household roles
    ["s3", "both", "How do you understand qiwamah (a husband's leadership and responsibility) in everyday married life?"],
    ["s3", "both", "When you are upset or disagree strongly with someone close to you, how do you typically react?"],
    ["s3", "both", "How close are you to your parents, and how do you handle family advice without violating marital privacy?"],
    ["s3", "brother", "How do you picture fulfilling nafaqah (financial provision) and supporting your wife emotionally and practically?"],
    ["s3", "sister", "What qualities do you most respect in a husband's leadership and daily presence at home?"],
    ["s3", "both", "Under what circumstances do you believe outside mediation or divorce becomes necessary?"],
    ["s3", "both", "What lessons did you take from watching your own parents' marriage (both good and difficult)?"],
    ["s3", "both", "How do you expect household chores, cooking and hosting guests to be managed day to day?"],
    ["s3", "both", "How should husband and wife repair things after a sharp disagreement?"],
    ["s3", "both", "What makes you feel respected and at peace inside a home?"],
    // Stage 4: Lifestyle & Practical life
    ["s4", "both", "How do you manage money: saving, budgeting, charity (sadaqah) and unexpected expenses?"],
    ["s4", "both", "What kind of schooling do you prefer for future children (Islamic school, homeschooling, local school plus weekend madrasah)?"],
    ["s4", "both", "What is your view on social media privacy, posting family photos or sharing life updates online?"],
    ["s4", "both", "What does a normal weekend look like for you, and how much quiet time vs social visiting do you need?"],
    ["s4", "both", "How often do you expect to visit each side of the family, especially during Ramadan and Eid?"],
    ["s4", "both", "Are there any chronic health conditions, allergies or sleep schedules a spouse should know early?"],
    ["s4", "both", "How do you handle work hours, travel for work, or shifting careers after marriage?"],
    ["s4", "both", "What habits keep you physically and mentally steady during stressful seasons?"],
    ["s4", "both", "How comfortable are you living modestly at first while building stability together?"],
    ["s4", "both", "What languages do you want spoken at home with your spouse and future children?"],
    // Stage 5: Next steps & Walī
    ["s5", "both", "Who is your walī (or family point of contact), and how does he prefer to be contacted?"],
    ["s5", "both", "What does a respectful first family meeting look like to you and your parents?"],
    ["s5", "both", "Are there any specific conditions you would want discussed for the nikah nama?"],
    ["s5", "both", "What kind of nikah and walimah do you envision (simple masjid gathering vs larger hall)?"],
    ["s5", "both", "How long an engagement period feels right between family agreement and the nikah?"],
    ["s5", "both", "Who in your local community (imam, teacher, married friend) can vouch for your character?"],
    ["s5", "both", "Is there anything important about your background or timeline we have not covered yet?"],
    ["s5", "both", "If both families are comfortable after meeting, what are the next two concrete steps?"],
  ];

  const STAGE_NAMES = { s1: "1. Deal breakers", s2: "2. Worldview", s3: "3. Marriage views", s4: "4. Lifestyle", s5: "5. Next steps" };
  const escT = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const whoTag = (w) => (w === "brother" ? " · Ask a brother" : w === "sister" ? " · Ask a sister" : "");
  const initialDrawnHtml = [0, 10, 20]
    .map((idx) => {
      const d = questions[idx];
      return `<li><span class="text-xs font-semibold text-ultra mr-1.5">[${STAGE_NAMES[d[0]]}${whoTag(d[1])}]</span> ${escT(d[2])}</li>`;
    })
    .join("\n          ");
  const initialGridHtml = questions
    .map(
      (d, idx) =>
        `<button type="button" data-qg-idx="${idx}" aria-pressed="false" class="qg-card text-left rounded-xl border border-line bg-paper p-3.5 hover:border-ultra/60 transition-colors"><span class="block text-[11px] font-semibold uppercase tracking-wide text-ultra mb-1">${STAGE_NAMES[d[0]]}${whoTag(d[1])}</span><span class="block text-sm text-ink leading-snug">${escT(d[2])}</span></button>`,
    )
    .join("\n        ");

  const body = `<style>
@media print {
  header.site-header, footer, .no-print, #faq, .blur-\\[140px\\] { display: none !important; }
  body { background: #fff !important; color: #000 !important; }
}
.qg-card.qg-picked { border-color: #1E3FF5 !important; background: #EEF1FF !important; }
</style>
${pageHero({
  eyebrow: "Free Browser Tool · 5-Stage Preview",
  h1: "Halal marriage question generator",
  lead: "Draw three random vetting questions like a real Muslim Matching round, or hand-pick your own custom list across all five Islamic marriage stages before speaking to her walī.",
  spot: "",
})}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-4xl">
    <div class="card p-6 sm:p-8" id="qg-tool">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4 no-print">
        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter by vetting stage">
          <button type="button" data-qg-stage="all" aria-pressed="true" class="min-h-[44px] rounded-full border border-ultra bg-ultra px-3.5 py-2 text-xs font-semibold text-white">All 5 stages</button>
          <button type="button" data-qg-stage="s1" aria-pressed="false" class="min-h-[44px] rounded-full border border-line2 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:border-ultra">1. Deal breakers</button>
          <button type="button" data-qg-stage="s2" aria-pressed="false" class="min-h-[44px] rounded-full border border-line2 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:border-ultra">2. Worldview</button>
          <button type="button" data-qg-stage="s3" aria-pressed="false" class="min-h-[44px] rounded-full border border-line2 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:border-ultra">3. Marriage views</button>
          <button type="button" data-qg-stage="s4" aria-pressed="false" class="min-h-[44px] rounded-full border border-line2 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:border-ultra">4. Lifestyle</button>
          <button type="button" data-qg-stage="s5" aria-pressed="false" class="min-h-[44px] rounded-full border border-line2 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:border-ultra">5. Next steps</button>
        </div>
        <button type="button" id="qg-draw" class="btn-primary min-h-[44px] !py-2 !px-4 !text-sm">Draw 3 random questions</button>
      </div>

      <div class="flex flex-wrap items-center gap-2 mb-5 no-print" role="group" aria-label="Filter by who you are asking">
        <span class="text-xs font-semibold text-ink/60 mr-1">Asking:</span>
        <button type="button" data-qg-who="all" aria-pressed="true" class="min-h-[44px] rounded-full border border-ultra bg-ultra px-3 py-1.5 text-xs font-semibold text-white">Anyone</button>
        <button type="button" data-qg-who="brother" aria-pressed="false" class="min-h-[44px] rounded-full border border-line2 bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:border-ultra">A brother</button>
        <button type="button" data-qg-who="sister" aria-pressed="false" class="min-h-[44px] rounded-full border border-line2 bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:border-ultra">A sister</button>
      </div>

      <div id="qg-drawn" class="mb-6 rounded-2xl border border-ultra/25 bg-[#EEF1FF] p-5" aria-live="polite">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p class="text-xs font-semibold uppercase tracking-wide text-ultra">Sample round (3 questions to ask a match)</p>
          <button type="button" id="qg-add-drawn" class="min-h-[44px] rounded-full border border-ultra/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-ultra hover:bg-ultra hover:text-white transition-colors no-print">Add all 3 to my list</button>
        </div>
        <ol id="qg-drawn-list" class="list-decimal pl-5 space-y-2 text-sm sm:text-base font-medium text-ink">
          ${initialDrawnHtml}
        </ol>
      </div>

      <div class="rounded-2xl border border-line bg-alt p-5 mb-6" aria-live="polite">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">My custom vetting list</p>
            <p class="font-display text-xl font-bold text-ink" id="qg-picked-count">0 questions selected</p>
          </div>
          <div class="flex flex-wrap gap-2 no-print">
            <button type="button" id="qg-copy" class="btn-primary min-h-[44px] !py-2 !px-4 !text-sm">Copy my list</button>
            <button type="button" onclick="window.print()" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-ultra transition-colors">Print</button>
            <button type="button" id="qg-clear" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2 text-sm font-semibold text-ink/70 hover:text-ink transition-colors">Clear</button>
          </div>
        </div>
        <span id="qg-status" role="status" class="block mt-2 text-xs font-semibold text-ultra"></span>
        <ol id="qg-picked-list" class="mt-3 list-decimal pl-5 space-y-1.5 text-sm text-ink/80"></ol>
        <div id="qg-fallback-wrap" hidden class="mt-3 no-print">
          <label for="qg-fallback" class="block text-xs font-semibold text-ink/65">Copy your selected questions below:</label>
          <textarea id="qg-fallback" readonly rows="5" class="mt-1 w-full rounded-xl border border-line2 bg-white p-3 text-sm text-ink select-all"></textarea>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 mb-3 no-print">
        <h2 class="font-display text-lg font-bold text-ink">Browse all <span id="qg-total-shown">${questions.length}</span> questions (click to select)</h2>
        <label class="sr-only" for="qg-search">Search questions</label>
        <input id="qg-search" type="search" placeholder="Search topic (e.g. mahr, hijra, parents)" class="w-full sm:w-64 min-h-[44px] rounded-xl border border-line2 bg-white px-3.5 py-2 text-base text-ink" />
      </div>
      <div id="qg-grid" class="grid gap-2.5 sm:grid-cols-2">
        ${initialGridHtml}
      </div>
    </div>

    <div class="prose-page mt-12 no-print">
      <p class="!mt-0"><strong>Short answer:</strong> In Muslim Matching, you never waste weeks in casual chat guessing if a match shares your values. Each round, both people pick 3 written questions for the other person to answer across five stages (deal breakers, worldview, marriage views, lifestyle and next steps) on a 24-hour move clock, then involve her <a href="/blog/what-is-a-wali/">walī</a> when both are sure. Updated ${UPDATED_HUMAN}.</p>

      <h2>More free marriage planning tools &amp; guides</h2>
      <ul>
        <li><a href="/blog/questions-to-ask-before-marriage-islam/">Read the complete 100 questions before marriage guide</a></li>
        <li><a href="/nikah-checklist/">Interactive Islamic marriage &amp; nikah checklist</a> · <a href="/wali-intro-template/">Walī introduction message builder</a></li>
        <li><a href="/mahr-calculator/">Mahr calculator</a> · <a href="/nikah-readiness-quiz/">2-minute nikah readiness quiz</a></li>
        <li><a href="/muslim-marriage-app-no-chat/">Why no-chat vetting beats endless talking stages</a> · <a href="/muslim-marriage-app-with-wali/">Muslim marriage app with a walī</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about vetting a potential spouse" })}
${ctaBand("question_gen_footer", "Run all five guided written stages inside the app", "Pick 3 questions per round for your match to answer in writing, checked by AI before delivery. Leave attraction and chemistry for in person with her walī.")}

<script>
(function(){
  var STAGE_NAME={s1:"1. Deal breakers",s2:"2. Worldview",s3:"3. Marriage views",s4:"4. Lifestyle",s5:"5. Next steps"};
  var DATA=${JSON.stringify(questions)};
  var stage="all", whoFilter="all", query="", picked=new Set(), currentDrawn=[];
  var drawnList=document.getElementById("qg-drawn-list"),
      addDrawnBtn=document.getElementById("qg-add-drawn"),
      grid=document.getElementById("qg-grid"),
      pickedCount=document.getElementById("qg-picked-count"),
      pickedList=document.getElementById("qg-picked-list"),
      totalShown=document.getElementById("qg-total-shown"),
      statusEl=document.getElementById("qg-status"),
      searchEl=document.getElementById("qg-search"),
      fbWrap=document.getElementById("qg-fallback-wrap"),
      fbTa=document.getElementById("qg-fallback");

  function escHtml(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
  function whoBadge(w){return w==="brother"?" · Ask a brother":(w==="sister"?" · Ask a sister":"");}
  function filtered(){
    var q=query.trim().toLowerCase();
    return DATA.map(function(d,i){return {i:i,s:d[0],who:d[1],t:d[2]};}).filter(function(item){
      if(stage!=="all"&&item.s!==stage) return false;
      if(whoFilter!=="all"&&item.who!=="both"&&item.who!==whoFilter) return false;
      if(q&&item.t.toLowerCase().indexOf(q)===-1&&STAGE_NAME[item.s].toLowerCase().indexOf(q)===-1) return false;
      return true;
    });
  }

  function draw3(){
    var pool=filtered();
    if(pool.length===0) pool=DATA.map(function(d,i){return {i:i,s:d[0],who:d[1],t:d[2]};}).filter(function(item){return whoFilter==="all"||item.who==="both"||item.who===whoFilter;});
    var copy=pool.slice();
    for(var k=copy.length-1;k>0;k--){var r=Math.floor(Math.random()*(k+1));var tmp=copy[k];copy[k]=copy[r];copy[r]=tmp;}
    currentDrawn=copy.slice(0,Math.min(3,copy.length));
    addDrawnBtn.textContent=currentDrawn.length===1?"Add 1 question to my list":"Add all "+currentDrawn.length+" to my list";
    drawnList.innerHTML=currentDrawn.map(function(item){
      return '<li><span class="text-xs font-semibold text-ultra mr-1.5">['+escHtml(STAGE_NAME[item.s]+whoBadge(item.who))+']</span> '+escHtml(item.t)+'</li>';
    }).join("");
  }

  function renderPicked(){
    var arr=Array.from(picked).sort(function(a,b){return a-b;});
    pickedCount.textContent=arr.length+" question"+(arr.length===1?"":"s")+" selected";
    if(!arr.length){
      pickedList.innerHTML='<li class="list-none -ml-5 text-ink/55">Click any question below (or "Add to my list") to build your custom vetting set.</li>';
      return;
    }
    pickedList.innerHTML=arr.map(function(idx){
      var d=DATA[idx];
      return '<li><span class="text-xs font-semibold text-ink/55 mr-1">['+escHtml(STAGE_NAME[d[0]]+whoBadge(d[1]))+']</span> '+escHtml(d[2])+'</li>';
    }).join("");
  }

  function renderGrid(){
    var items=filtered();
    totalShown.textContent=String(items.length);
    if(!items.length){
      grid.innerHTML='<p class="col-span-full text-sm text-ink/60 py-4">No questions match that search. Try clearing the filter.</p>';
      return;
    }
    grid.innerHTML=items.map(function(item){
      var on=picked.has(item.i);
      return '<button type="button" data-qg-idx="'+item.i+'" aria-pressed="'+(on?"true":"false")+'" class="qg-card text-left rounded-xl border border-line bg-paper p-3.5 hover:border-ultra/60 transition-colors'+(on?" qg-picked":"")+'"><span class="block text-[11px] font-semibold uppercase tracking-wide text-ultra mb-1">'+escHtml(STAGE_NAME[item.s]+whoBadge(item.who))+(on?" · Selected":"")+'</span><span class="block text-sm text-ink leading-snug">'+escHtml(item.t)+'</span></button>';
    }).join("");
  }

  document.getElementById("qg-tool").addEventListener("click",function(ev){
    var stBtn=ev.target.closest&&ev.target.closest("[data-qg-stage]");
    if(stBtn){
      stage=stBtn.getAttribute("data-qg-stage");
      document.querySelectorAll("[data-qg-stage]").forEach(function(b){
        var active=b===stBtn;
        b.setAttribute("aria-pressed",active?"true":"false");
        b.className="min-h-[44px] rounded-full border px-3.5 py-2 text-xs font-semibold "+(active?"border-ultra bg-ultra text-white":"border-line2 bg-white text-ink hover:border-ultra");
      });
      renderGrid();
      draw3();
      return;
    }
    var whoBtn=ev.target.closest&&ev.target.closest("[data-qg-who]");
    if(whoBtn){
      whoFilter=whoBtn.getAttribute("data-qg-who");
      document.querySelectorAll("[data-qg-who]").forEach(function(b){
        var active=b===whoBtn;
        b.setAttribute("aria-pressed",active?"true":"false");
        b.className="min-h-[44px] rounded-full border px-3 py-1.5 text-xs font-semibold "+(active?"border-ultra bg-ultra text-white":"border-line2 bg-white text-ink hover:border-ultra");
      });
      renderGrid();
      draw3();
      return;
    }
    var card=ev.target.closest&&ev.target.closest("[data-qg-idx]");
    if(card){
      var idx=Number(card.getAttribute("data-qg-idx"));
      if(picked.has(idx)) picked.delete(idx); else picked.add(idx);
      statusEl.textContent="";
      renderPicked();
      renderGrid();
    }
  });

  document.getElementById("qg-draw").addEventListener("click",draw3);
  addDrawnBtn.addEventListener("click",function(){
    currentDrawn.forEach(function(item){picked.add(item.i);});
    var n=currentDrawn.length;
    statusEl.textContent="Added "+n+" drawn question"+(n===1?"":"s")+" to your list.";
    renderPicked();
    renderGrid();
  });
  document.getElementById("qg-clear").addEventListener("click",function(){
    picked.clear();
    statusEl.textContent="Selection cleared.";
    fbWrap.hidden=true;
    renderPicked();
    renderGrid();
  });
  searchEl.addEventListener("input",function(){query=searchEl.value;renderGrid();});

  document.getElementById("qg-copy").addEventListener("click",function(){
    var arr=Array.from(picked).sort(function(a,b){return a-b;});
    if(!arr.length){
      currentDrawn.forEach(function(item){arr.push(item.i);});
    }
    var lines=["My Halal Marriage Vetting Questions (muslim-matching.com/nikah-question-generator/)",""];
    arr.forEach(function(idx,n){
      var d=DATA[idx];
      lines.push((n+1)+". ["+STAGE_NAME[d[0]]+"] "+d[2]);
    });
    var out=lines.join("\\n");
    function showFb(){fbTa.value=out;fbWrap.hidden=false;fbTa.focus();fbTa.select();statusEl.textContent="Select and copy your questions below.";}
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(out).then(function(){fbWrap.hidden=true;statusEl.textContent="Copied "+arr.length+" questions to clipboard.";}).catch(showFb);
    }else{showFb();}
  });

  draw3();
  renderPicked();
  renderGrid();
})();
</script>`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [
      ORG_SCHEMA,
      { "@type": "WebApplication", name: "Halal Marriage Question Generator", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Marriage question generator", path),
    ],
    body,
  };
}

// ── 3. Interactive Walī Introduction Message Builder (/wali-intro-template/) ──
function buildWaliTemplate({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/wali-intro-template/";
  const title = "How to Message a Wali for Marriage: Free Islamic Templates";
  const description = "Free Islamic templates to message a sister's father or wali, introduce a brother to your wali, or ask a local masjid imam to act as wali.";

  const faq = [
    ["Should a brother call or text her walī first?", "A short, respectful message (SMS or WhatsApp) introducing yourself first and asking for a convenient 10-minute phone call is usually best. It lets her father or walī take the call calmly without being caught off guard at work or during family time."],
    ["What should a brother include in his first message to a walī?", "Keep it clear, humble and concise: full Islamic greeting (As-salamu alaykum), your name, where you live, how you and his daughter vetted for marriage (for example, through structured written questions with no photos or chat), and a respectful request for a brief call at his convenience."],
    ["How does a revert sister approach a local imam to act as her walī?", `Introduce yourself to a trustworthy masjid imam or Islamic centre leader before a specific proposal is urgent. Explain that you are a revert sister seeking marriage the halal way and ask whether he or the masjid's marriage office can serve as your <a class="text-ultra underline" href="/blog/what-is-a-wali/">walī</a> and help vet serious brothers. See our <a class="text-ultra underline" href="/muslim-marriage-app-for-reverts/">reverts marriage guide</a>.`],
    ["Does this tool store names or messages?", "No. Everything is generated locally inside your browser and disappears when you close the tab. Nothing is sent to any server."],
  ];

  const defaultMsg = `As-salamu alaykum,

I hope you and your family are in the best of health and iman. My name is [Your Name]. Your daughter and I recently exchanged structured written questions for marriage (with no photos and no private chat), and we found strong alignment on our deen, family values and marriage goals.

Out of respect for you and Islamic etiquette, she shared your number so I could introduce myself to you properly. Would you be open to a brief 10-minute phone call at your convenience this week so I can tell you about myself, my family and my intentions, and answer any questions you have?

JazakAllahu khayran for your time,
[Your Name]`;

  const body = `${pageHero({
    eyebrow: "Free Browser Tool · Adab &amp; Respect",
    h1: "Walī introduction &amp; proposal message builder",
    lead: "Draft a calm, respectful Islamic message to reach out to her father or walī, introduce a serious brother to your family, or ask your local masjid imam to serve as walī.",
    spot: "",
  })}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-3xl">
    <div class="card p-6 sm:p-8" id="wt-tool">
      <div class="grid gap-4 sm:grid-cols-2">
        <div class="sm:col-span-2 min-w-0">
          <label for="wt-scene" class="block text-sm font-semibold text-ink">Choose your situation</label>
          <select id="wt-scene" class="mt-1.5 w-full max-w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink">
            <option value="brother-to-wali">Brother messaging her father / walī for the first time</option>
            <option value="sister-to-wali">Sister introducing a serious brother to her father / walī</option>
            <option value="revert-to-imam">Revert sister approaching a local masjid imam to act as walī</option>
            <option value="brother-followup">Brother following up respectfully after the first family meeting</option>
          </select>
        </div>
        <div class="min-w-0">
          <label for="wt-sender" class="block text-sm font-semibold text-ink">Your first name (optional)</label>
          <input id="wt-sender" type="text" maxlength="50" placeholder="e.g. Yusuf or Amina" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0">
          <label for="wt-recipient" class="block text-sm font-semibold text-ink">Recipient title / name (optional)</label>
          <input id="wt-recipient" type="text" maxlength="50" placeholder="e.g. Uncle Tariq, Baba, or Imam Khalid" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0" id="wt-city-wrap">
          <label for="wt-city" class="block text-sm font-semibold text-ink">Your city (optional)</label>
          <input id="wt-city" type="text" maxlength="50" placeholder="e.g. Birmingham, Dallas, Toronto" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
        <div class="min-w-0">
          <label for="wt-window" class="block text-sm font-semibold text-ink">Preferred call / meeting window (optional)</label>
          <input id="wt-window" type="text" maxlength="60" placeholder="e.g. weekday evenings after Maghrib" class="mt-1.5 w-full min-h-[46px] rounded-xl border border-line2 bg-white px-3.5 py-2.5 text-base text-ink" />
        </div>
      </div>

      <div class="mt-6">
        <label for="wt-output" class="block text-xs font-semibold uppercase tracking-wide text-ink/60 mb-2">Ready-to-send message (editable)</label>
        <textarea id="wt-output" rows="9" class="w-full rounded-2xl border border-line2 bg-paper p-4 text-base text-ink leading-relaxed">${defaultMsg}</textarea>
      </div>

      <div class="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" id="wt-copy" class="btn-primary min-h-[44px] !py-2.5 !px-5 !text-sm">Copy message</button>
        <button type="button" id="wt-reset" class="min-h-[44px] rounded-full border border-line2 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ultra transition-colors">Restore template</button>
        <span id="wt-status" role="status" class="text-xs font-semibold text-ultra"></span>
      </div>
    </div>

    <div class="prose-page mt-12">
      <p class="!mt-0"><strong>Short answer:</strong> Reaching out to a sister's <a href="/blog/what-is-a-wali/">walī</a> shows seriousness, honour and respect for her family. On Muslim Matching, her walī's phone number stays private until both people finish all five written vetting stages and confirm yes, so every brother who calls has already answered the deal breakers honestly. Updated ${UPDATED_HUMAN}.</p>

      <h2>Four rules of Islamic adab when contacting her walī</h2>
      <ul>
        <li><strong>Lead with respect, not pressure:</strong> ask when is convenient for him rather than calling unannounced during work or prayer times.</li>
        <li><strong>Be transparent about how you connected:</strong> fathers trust clarity far more than vague stories; explain that you vetted modestly in writing with no photos and no private chat.</li>
        <li><strong>Offer real community references:</strong> be ready to share the name of a local imam, teacher or married brother who knows your character.</li>
        <li><strong>Accept any answer with grace:</strong> whether her family proceeds or declines after istikhāra, respond politely with dua and zero bitterness.</li>
      </ul>

      <h2>Related walī &amp; nikah guides</h2>
      <ul>
        <li><a href="/for-walis/">Shareable guide for walīs and families</a> · <a href="/muslim-marriage-app-with-wali/">Muslim marriage app with a walī</a></li>
        <li><a href="/blog/first-meeting-for-marriage/">How to run a halal first meeting for marriage</a></li>
        <li><a href="/nikah-checklist/">Interactive Islamic marriage &amp; nikah checklist</a> · <a href="/nikah-question-generator/">Halal marriage question generator</a></li>
        <li><a href="/muslim-marriage-app-for-reverts/">Muslim marriage app for reverts</a> · <a href="/blog/istikhara/">How to pray istikhāra</a></li>
      </ul>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about contacting a walī" })}
${ctaBand("wali_template_footer", "Call her walī with compatibility already settled", "No photos, no open chat, five AI-checked written stages, and her walī's number is shared only after both confirm yes.")}

<script>
(function(){
  var sceneEl=document.getElementById("wt-scene"),
      senderEl=document.getElementById("wt-sender"),
      recipEl=document.getElementById("wt-recipient"),
      cityEl=document.getElementById("wt-city"),
      cityWrap=document.getElementById("wt-city-wrap"),
      winEl=document.getElementById("wt-window"),
      outEl=document.getElementById("wt-output"),
      statusEl=document.getElementById("wt-status");

  function buildText(){
    var s=sceneEl.value;
    var sender=(senderEl.value||"").trim()||"[Your Name]";
    var recip=(recipEl.value||"").trim();
    var city=(cityEl.value||"").trim();
    var win=(winEl.value||"").trim()||"at your convenience this week";
    var fromCity=city?(" based in "+city):"";

    if(s==="brother-to-wali"){
      var greet=recip?("As-salamu alaykum "+recip+","):"As-salamu alaykum,";
      return greet+"\\n\\nI hope you and your family are in the best of health and iman. My name is "+sender+fromCity+". Your daughter and I recently exchanged structured written questions for marriage (with no photos and no private chat), and we found strong alignment on our deen, family values and marriage goals.\\n\\nOut of respect for you and Islamic etiquette, she shared your number so I could introduce myself to you properly. Would you be open to a brief 10-minute phone call "+win+" so I can tell you about myself, my family and my intentions, and answer any questions you have?\\n\\nJazakAllahu khayran for your time,\\n"+sender;
    }
    if(s==="sister-to-wali"){
      var greet2=recip?("As-salamu alaykum "+recip+","):"As-salamu alaykum Baba,";
      return greet2+"\\n\\nI wanted to share something respectfully with you. I have been vetting a serious brother for marriage through structured written questions (no photos and no private chat), and we are aligned on deen, family expectations and timeline.\\n\\nBefore anything goes any further, I would love for him to speak directly with you so you can evaluate his character and family background. Are you comfortable if I share your phone number so he can message you to arrange a quick call "+win+"?\\n\\nJazakAllahu khayran,\\n"+sender;
    }
    if(s==="revert-to-imam"){
      var greet3=recip?("As-salamu alaykum "+recip+","):"As-salamu alaykum Imam,";
      return greet3+"\\n\\nMy name is "+sender+fromCity+". I am a revert Muslim sister who is seeking marriage in a modest, halal way. Because I do not have a Muslim male guardian in my family, I wanted to introduce myself to you early and ask whether you or the masjid's marriage office would be willing to serve as my wali and help vet serious marriage proposals when the time comes.\\n\\nCould I schedule a brief meeting or call "+win+" to introduce myself properly?\\n\\nJazakAllahu khayran,\\n"+sender;
    }
    var greet4=recip?("As-salamu alaykum "+recip+","):"As-salamu alaykum,";
    return greet4+"\\n\\nJazakAllahu khayran to you and your family for welcoming me and taking the time to speak. I left the conversation with genuine respect for your family and would be grateful to continue getting to know your daughter in whatever modest, chaperoned manner you prefer.\\n\\nPlease take all the time you need for istikhara and family discussion, and let me know whenever you are comfortable speaking again "+win+". I am also glad to share references from my local masjid or community if helpful.\\n\\nJazakAllahu khayran,\\n"+sender;
  }

  function refresh(){
    var s=sceneEl.value;
    if(cityWrap) cityWrap.hidden=(s==="sister-to-wali"||s==="brother-followup");
    outEl.value=buildText();
    statusEl.textContent="";
  }

  [sceneEl,senderEl,recipEl,cityEl,winEl].forEach(function(el){
    el.addEventListener("input",refresh);
    el.addEventListener("change",refresh);
  });
  document.getElementById("wt-reset").addEventListener("click",function(){
    refresh();
    statusEl.textContent="Template restored.";
  });
  document.getElementById("wt-copy").addEventListener("click",function(){
    var txt=outEl.value;
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(function(){statusEl.textContent="Message copied to clipboard.";}).catch(function(){outEl.focus();outEl.select();statusEl.textContent="Message selected: press Copy.";});
    }else{
      outEl.focus();outEl.select();statusEl.textContent="Message selected: press Copy.";
    }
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
      { "@type": "WebApplication", name: "Walī Introduction Message Builder", url: SITE + path, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Walī intro template", path),
    ],
    body,
  };
}

export function wave5ToolPages(helpers) {
  return [
    buildNikahChecklist(helpers),
    buildQuestionGenerator(helpers),
    buildWaliTemplate(helpers),
  ];
}
