// Wave 8 Compounding Engine: 12 High-Intent Islamic Marriage, Legal & Ramadan/Eid 2027 Guides
// 1.  /ramadan-2027-countdown/                - Live Ramadan 2027 countdown timer & 6-week prep checklist
// 2.  /suhoor-and-iftar-duas/                 - Suhoor & iftar Sunnah etiquette & verified Abu Dawud 2357 dua
// 3.  /eid-al-adha-2027-prayer-times/         - Eid al-Adha 2027 (16 May 2027), Day of Arafah & Qurbani guide
// 4.  /shawwal-marriage-in-islam/             - Getting married in Shawwal between the two Eids (Sahih Muslim 1423a)
// 5.  /is-a-nikah-legally-binding-in-europe/  - Civil-first marriage rules across France, Germany, NL, BE, AT & CH
// 6.  /rights-of-husband-and-wife-in-islam/   - Traditional Islamic spousal rights (qiwamah, nafaqah, mahr, rahmah)
// 7.  /muslim-marriage-red-flags/             - Practical Islamic red flags to catch before nikah
// 8.  /halal-engagement-rules-in-islam/       - Khitbah rules, hijab/mahram limits & avoiding khalwah before nikah
// 9.  /how-to-involve-parents-in-muslim-marriage/ - Bringing parents & wali into a marriage match respectfully
// 10. /marrying-a-divorced-muslim/            - Islamic dignity in remarriage after divorce or widowhood
// 11. /long-distance-muslim-marriage-vetting/ - How diaspora Muslims vet across cities & countries safely
// 12. /muslim-marriage-biodata-examples/      - Clean brother & sister rishta biodata examples
//
// Rules enforced:
// - GL-007: zero Qur'an/hadith typed from memory; link to quran.com / verified sunnah.com references; traditional Islamic roles.
// - L-05 plain English, no em-dashes, no prices, no competitor names, explicit faqHeading, ORG_SCHEMA on every page.
// - Titles <= 65 chars, meta descriptions <= 155 chars, zero raw '&' in HTML text.

const UPDATED = "2026-12-25";
const UPDATED_HUMAN = "25 December 2026";

const GUIDES = [
  {
    path: "/ramadan-2027-countdown/",
    crumb: "Ramadan 2027 countdown",
    faqHeading: "Questions about the Ramadan 2027 countdown",
    eyebrow: "Ramadan 1448 AH · Live Timer",
    title: "Ramadan 2027 Countdown: Days Left & Preparation Checklist",
    desc: "Live countdown to Ramadan 2027 (expected Monday 8 February 2027). See exact days left, make up missed fasts, and check timetables for 100 cities.",
    h1: "Ramadan 2027 countdown: how many days are left?",
    lead: "Ramadan 1448 AH is expected to begin on Monday 8 February 2027 (with the first Taraweeh on Sunday night, 7 February), subject to crescent moon sighting.",
    spot: "guide_ramadan_countdown",
    extraTopHtml: `<div class="mx-auto max-w-3xl mb-10">
      <div class="card p-6 sm:p-8 text-center">
        <p class="text-xs font-semibold uppercase tracking-wider text-ink/60">Countdown to 1 Ramadan 1448 AH (Expected 8 Feb 2027)</p>
        <div class="mt-4 grid grid-cols-4 gap-2 sm:gap-4 max-w-lg mx-auto">
          <div class="rounded-2xl border border-line bg-paper p-3"><p class="font-display text-2xl sm:text-4xl font-bold text-ultra tabular-nums" id="rcd-d">--</p><p class="text-[11px] uppercase tracking-wide text-ink/60 mt-1">Days</p></div>
          <div class="rounded-2xl border border-line bg-paper p-3"><p class="font-display text-2xl sm:text-4xl font-bold text-ink tabular-nums" id="rcd-h">--</p><p class="text-[11px] uppercase tracking-wide text-ink/60 mt-1">Hours</p></div>
          <div class="rounded-2xl border border-line bg-paper p-3"><p class="font-display text-2xl sm:text-4xl font-bold text-ink tabular-nums" id="rcd-m">--</p><p class="text-[11px] uppercase tracking-wide text-ink/60 mt-1">Mins</p></div>
          <div class="rounded-2xl border border-line bg-paper p-3"><p class="font-display text-2xl sm:text-4xl font-bold text-ink tabular-nums" id="rcd-s">--</p><p class="text-[11px] uppercase tracking-wide text-ink/60 mt-1">Secs</p></div>
        </div>
        <p class="mt-4 text-sm text-ink/70" id="rcd-msg" aria-live="polite">Expected first fast: Monday 8 February 2027 (first Taraweeh Sunday evening, 7 February 2027).</p>
      </div>
    </div>`,
    extraScript: `<script>
(function(){
  var dEl=document.getElementById("rcd-d"), hEl=document.getElementById("rcd-h"),
      mEl=document.getElementById("rcd-m"), sEl=document.getElementById("rcd-s"),
      msgEl=document.getElementById("rcd-msg");
  if(!dEl) return;
  var target=new Date(2027,1,8,0,0,0).getTime();
  var iv=null;
  function tick(){
    var diff=target-Date.now();
    if(diff<=0){
      dEl.textContent="0"; hEl.textContent="00"; mEl.textContent="00"; sEl.textContent="00";
      msgEl.textContent=diff<-30*86400000
        ? "Ramadan 2027 (1448 AH) has concluded. Explore our Eid al-Adha 2027 and Hijri calendar guides below."
        : "Ramadan 2027 has arrived! Open your city's daily suhoor and iftar timetable below.";
      if(iv){ clearInterval(iv); iv=null; }
      return;
    }
    var days=Math.floor(diff/86400000);
    var hrs=Math.floor((diff%86400000)/3600000);
    var mins=Math.floor((diff%3600000)/60000);
    var secs=Math.floor((diff%60000)/1000);
    dEl.textContent=String(days);
    hEl.textContent=String(hrs).padStart(2,"0");
    mEl.textContent=String(mins).padStart(2,"0");
    sEl.textContent=String(secs).padStart(2,"0");
  }
  tick();
  if(target-Date.now()>0){ iv=setInterval(tick,1000); }
})();
</script>`,
    body: `<h2>Five-step Ramadan 2027 preparation checklist</h2>
<ol>
  <li><strong>Finish any missed fasts from last Ramadan:</strong> track and complete your Qada fasts before 8 February with our <a href="/missed-fasts-calculator/">missed fasts (Qada) tracker</a>.</li>
  <li><strong>Print your city's 30-day timetable:</strong> download your exact suhoor (fajr) and iftar (maghrib) times from our <a href="/ramadan-2027/">100 Ramadan 2027 city timetables</a>.</li>
  <li><strong>Calculate your annual Zakat early:</strong> check your nisab and 2.5% Zakat privately with our <a href="/zakat-calculator/">Zakat calculator</a>, and note <a href="/zakat-al-fitr-2027/">Zakat al-Fitr 2027</a> before Eid.</li>
  <li><strong>Plan your night worship:</strong> mark Sunday evening 7 February for <a href="/taraweeh-2027/">first Taraweeh</a> and 27 February to 7 March for <a href="/laylatul-qadr-2027/">Laylatul Qadr odd nights</a>.</li>
  <li><strong>Review Eid al-Fitr &amp; Shawwal plans:</strong> see <a href="/eid-al-fitr-2027/">Eid al-Fitr 2027 prayer windows (50 cities)</a>, <a href="/eid-al-fitr-2027-sunnah-checklist/">Eid Sunnah checklist</a>, <a href="/ramadan-2027-last-10-nights/">last 10 nights</a>, <a href="/ramadan-2027-fasting-rules/">fasting rules</a>, <a href="/quran-khatam-calculator/">Qur'an Khatam tracker</a>, <a href="/fidyah-and-kaffarah-calculator/">Fidyah calculator</a> and <a href="/suhoor-and-iftar-duas/">suhoor &amp; iftar duas</a>.</li>
</ol>`,
    faq: [
      ["When is the first fast of Ramadan 2027?", "Ramadan 1448 AH is expected to begin on Monday 8 February 2027 (with first Taraweeh Sunday night, 7 February). Mosques that wait for a local crescent sighting may start Tuesday 9 February."],
      ["When is Eid al-Fitr 2027?", `Eid al-Fitr 2027 is expected on Tuesday 9 March 2027 (if Ramadan is 29 days) or Wednesday 10 March 2027 (if 30 days). See <a class="text-ultra underline" href="/eid-al-fitr-2027/">Eid al-Fitr 2027 by city</a>.`],
      ["Does Ramadan 2027 overlap with daylight saving time in the US, UK or Europe?", "No. US and Canadian clocks spring forward on 14 March 2027, and UK/European clocks change on 28 March 2027, both after Ramadan 2027 finishes."],
    ],
  },
  {
    path: "/suhoor-and-iftar-duas/",
    crumb: "Suhoor and iftar duas",
    faqHeading: "Questions about suhoor and iftar in Ramadan",
    eyebrow: "Ramadan Sunnah · 1448 AH",
    title: "Suhoor & Iftar Duas: Authentic Sunnah Etiquette for Fasting",
    desc: "Learn the authentic Sunnah of suhoor intention (niyyah in the heart), breaking the fast with dates and water, and the verified iftar dua (Abu Dawud 2357).",
    h1: "Suhoor and iftar duas: authentic Sunnah etiquette",
    lead: "Keep your Ramadan mornings and evenings rooted in authentic Sunnah: sincere intention in the heart for suhoor, hastening to break the fast at maghrib, and making heartfelt dua.",
    spot: "guide_suhoor_iftar",
    body: `<h2>Suhoor: intention (niyyah) and barakah</h2>
<p>The Prophet ﷺ encouraged eating suhoor even with a sip of water because there is blessing (barakah) in it. Stop eating and drinking before your local fajr time begins (check our <a href="/ramadan-2027/">100 Ramadan 2027 city timetables</a>).</p>
<ul>
  <li><strong>No special spoken dua is required to begin the fast:</strong> classical scholars explain that the niyyah (intention) to fast Ramadan is a firm resolve in the heart before fajr, not a mandatory spoken formula.</li>
  <li><strong>Delay suhoor safely close to fajr:</strong> eating shortly before fajr follows the Sunnah and keeps energy steadier through the day.</li>
</ul>
<h2>Breaking the fast (iftar) and the authentic iftar dua</h2>
<p>Follow the Sunnah by hastening to break the fast as soon as maghrib enters, beginning with fresh dates, dried dates or water before praying Maghrib.</p>
<ul>
  <li><strong>Authentic dua upon breaking the fast:</strong> in <a href="https://sunnah.com/abudawud:2357" rel="noopener">Sunan Abi Dawud 2357</a> (graded hasan by Al-Albani), the Prophet ﷺ would say after breaking his fast: <em>Dhahaba al-zama'u wabtallatil-'uruqu wa thabatal-ajru in sha' Allah</em> ("Thirst has gone, the arteries are moist, and the reward is sure, if Allah wills.").</li>
  <li><strong>Ask Allah freely at iftar:</strong> the moments right before and at breaking the fast are a precious time for personal dua, including asking Allah for forgiveness, guidance and a righteous spouse (<a href="/dua-for-marriage/">verified Qur'an duas for marriage</a>).</li>
</ul>
<p>Continue preparing with our <a href="/ramadan-2027-countdown/">Ramadan 2027 countdown</a>, <a href="/missed-fasts-calculator/">missed fasts (Qada) tracker</a> and <a href="/taraweeh-2027/">Taraweeh 2027 guide</a>.</p>`,
    faq: [
      ["Do I have to say a specific Arabic sentence out loud at suhoor for my fast to count?", "No. Niyyah (intention) is in the heart. Waking up for suhoor intending to fast the day of Ramadan for Allah is itself a valid intention."],
      ["What if I accidentally eat or drink while forgetting I am fasting?", "If you genuinely forgot and ate or drank, stop immediately once you remember and continue your fast; your fast remains valid and does not need to be made up."],
      ["When do I say the authentic iftar dua?", "Say Bismillah before taking your first date or sip of water at maghrib, then recite the Sunan Abi Dawud 2357 dua right after moistening your throat."],
    ],
  },
  {
    path: "/eid-al-adha-2027-prayer-times/",
    crumb: "Eid al-Adha 2027 prayer times",
    faqHeading: "Questions about Eid al-Adha 2027 and Qurbani",
    eyebrow: "10 Dhul Hijjah 1448 AH",
    title: "Eid al-Adha 2027 Prayer Window, Arafah & Qurbani Guide",
    desc: "Expected Eid al-Adha 2027 date (Sun 16 May 2027), Day of Arafah fast (Sat 15 May), Eid prayer window after sunrise, and Qurbani / Udhiyah rules.",
    h1: "Eid al-Adha 2027 prayer window, Arafah and Qurbani guide",
    lead: "Eid al-Adha (10 Dhul Hijjah 1448 AH) is expected on Sunday 16 May 2027 (following the Day of Arafah on Saturday 15 May 2027), subject to the Dhul Hijjah crescent sighting.",
    spot: "guide_eid_adha_prayer",
    body: `<h2>Key Dhul Hijjah 1448 AH dates in May 2027</h2>
<ul>
  <li><strong>First ten days of Dhul Hijjah:</strong> expected to begin Friday 7 May 2027 (check our <a href="/hijri-date-today/">Hijri calendar 2027</a>).</li>
  <li><strong>Day of Arafah (9 Dhul Hijjah):</strong> expected Saturday 15 May 2027. Fasting Arafah is a beloved Sunnah for those not performing Hajj.</li>
  <li><strong>Eid al-Adha (10 Dhul Hijjah):</strong> expected Sunday 16 May 2027 (or Monday 17 May in regions confirming a later local sighting). See our full <a href="/blog/eid-al-adha-2027/">Eid al-Adha 2027 guide</a>.</li>
</ul>
<h2>Eid al-Adha prayer window and Qurbani (Udhiyah) timing</h2>
<p>Like <a href="/eid-al-fitr-2027/">Eid al-Fitr</a>, the Eid al-Adha prayer window opens roughly 15 to 20 minutes after local sunrise and runs until just before solar zenith (Dhuhr). Two key differences apply on Eid al-Adha morning:</p>
<ol>
  <li><strong>Delay eating until after Eid prayer (if offering Qurbani):</strong> unlike Eid al-Fitr where you eat dates before leaving, it is Sunnah on Eid al-Adha to eat after returning from the Eid prayer.</li>
  <li><strong>Qurbani / Udhiyah happens ONLY after the Eid prayer:</strong> animal sacrifice takes place from after Eid prayer on 10 Dhul Hijjah through sunset on the final day of Tashriq (13 Dhul Hijjah), distributed to family, neighbours and the poor.</li>
  <li><strong>Takbirat of Tashriq:</strong> recite the Eid takbirat aloud after obligatory prayers from Fajr on the Day of Arafah (9 Dhul Hijjah) through Asr on 13 Dhul Hijjah.</li>
</ol>
<p>Review your annual charity obligations with our <a href="/zakat-calculator/">Zakat calculator</a> and check <a href="/shawwal-marriage-in-islam/">getting married in Shawwal between the two Eids</a>.</p>`,
    faq: [
      ["When is Eid al-Adha 2027 expected?", "10 Dhul Hijjah 1448 AH is expected on Sunday 16 May 2027 under the Umm al-Qura calendar, confirmed roughly ten days earlier upon sighting the Dhul Hijjah crescent."],
      ["Can Qurbani be performed before the Eid al-Adha prayer?", "No. Any sacrifice offered before the Eid prayer does not count as valid Udhiyah/Qurbani; it must take place after the Eid prayer finishes."],
      ["Do I fast on Eid al-Adha?", "No. Fasting is prohibited on Eid al-Adha (10 Dhul Hijjah) and the three days of Tashriq (11–13 Dhul Hijjah). Fast on the Day of Arafah (9 Dhul Hijjah) instead."],
    ],
  },
  {
    path: "/shawwal-marriage-in-islam/",
    crumb: "Shawwal marriage in Islam",
    faqHeading: "Questions about getting married in Shawwal",
    eyebrow: "Sunnah of Nikah · Shawwal 1448 AH",
    title: "Getting Married in Shawwal: Sunnah Between the Two Eids",
    desc: "Is it Sunnah to marry in Shawwal (between Eid al-Fitr and Eid al-Adha)? Learn the authentic proof (Sahih Muslim 1423a) and plan a simple 2027 nikah.",
    h1: "Getting married in Shawwal: why it is blessed in Islam",
    lead: "Some cultural myths claim marrying between Eid al-Fitr and Eid al-Adha brings bad luck. Islam refutes that superstition completely: the Prophet ﷺ married Aisha in Shawwal.",
    spot: "guide_shawwal_marriage",
    body: `<h2>The authentic Sunnah on Shawwal marriages</h2>
<p>In <a href="https://sunnah.com/muslim:1423a" rel="noopener">Sahih Muslim 1423a</a>, Aisha (may Allah be pleased with her) specifically pointed out that the Messenger of Allah ﷺ married her in Shawwal and consummated the marriage in Shawwal, directly answering pre-Islamic superstitions about the month between the two Eids. Muslims may contract a valid <a href="/blog/what-is-nikah/">nikah</a> in any Islamic month, and Shawwal carries special warmth in the Sunnah.</p>
<h2>Why Shawwal 2027 (March–April) is a practical window for nikah</h2>
<ul>
  <li><strong>Hearts are spiritually renewed after Ramadan:</strong> families are already gathered for <a href="/eid-al-fitr-2027/">Eid al-Fitr 2027</a> (expected 9 March 2027), making family meetings and modest masjid nikahs easy to coordinate.</li>
  <li><strong>No superstition, no astrology, no lucky dates:</strong> choose your wedding date based on family convenience, local masjid availability and <a href="/blog/istikhara/">istikhāra</a>, never omens.</li>
  <li><strong>Keep the celebration simple and debt-free:</strong> plan your <a href="/mahr-calculator/">mahr</a>, <a href="/nikah-budget-calculator/">nikah &amp; walimah budget</a>, <a href="/nikah-checklist/">interactive nikah checklist</a> and <a href="/nikah-speech-template/">nikah ijab/qabul wording</a> cleanly in advance.</li>
</ul>
<p>Still looking for a serious spouse before or after Ramadan 2027? Start structured five-stage written vetting on <a href="/muslim-marriage-app/">Muslim Matching</a> with no photos and no private chat, and mark <a href="/eid-al-adha-2027-prayer-times/">Eid al-Adha 2027</a> on your calendar.</p>`,
    faq: [
      ["Is it forbidden or unlucky to marry between Eid al-Fitr and Eid al-Adha?", "Not at all. That belief is a cultural superstition with zero basis in Islam. The Prophet ﷺ married Aisha in Shawwal (Sahih Muslim 1423a)."],
      ["When is Shawwal 1448 AH in 2027?", "Shawwal 1448 AH begins on Eid al-Fitr (expected Tuesday 9 March 2027) and runs through early April 2027."],
      ["Can we contract a nikah during Ramadan itself?", "Yes, a nikah contract during Ramadan is valid in Islam, though spouses must still strictly observe all daytime fasting rules until maghrib. Many couples simply hold the nikah in Shawwal right after Eid."],
    ],
  },
  {
    path: "/is-a-nikah-legally-binding-in-europe/",
    crumb: "Is a nikah legally binding in Europe?",
    faqHeading: "Questions about legal nikah registration in Europe",
    eyebrow: "Europe Nikah Legal Guide",
    title: "Is a Nikah Legally Binding in Europe? Civil Marriage Guide",
    desc: "Is an Islamic nikah legally valid in France, Germany, Netherlands, Belgium, Austria or Switzerland? Understand civil-first laws before your nikah.",
    h1: "Is a nikah legally binding in Europe?",
    lead: "Across Western and Central Europe (including France, Germany, the Netherlands, Belgium, Austria and Switzerland), a mosque nikah alone is NOT legally binding; civil marriage at the municipality governs legal status.",
    spot: "guide_nikah_europe",
    body: `<h2>Civil-first rules across major European countries</h2>
<p>Unlike parts of the UK, USA or Canada where an authorized imam can sometimes combine religious and civil registration, continental European countries strictly separate civil registration from religious ceremonies:</p>
<ul>
  <li><strong>France, Belgium, the Netherlands &amp; Switzerland:</strong> civil marriage at the municipality (<em>mairie / gemeente / Zivilstandsamt</em>) is legally required <em>before</em> holding a religious nikah ceremony. In France (Penal Code Art. 433-21), Belgium (Penal Code Art. 267) and the Netherlands (Civil Code Art. 1:68 &amp; Penal Code Art. 449), conducting a religious marriage prior to civil marriage is unlawful and punishable for the officiant; in Switzerland (Civil Code Art. 97(3)), performing a religious marriage before civil marriage is likewise legally prohibited.</li>
  <li><strong>Germany &amp; Austria:</strong> only a civil marriage at the registry office (<em>Standesamt</em>) creates legal spousal status (taxes, residency, inheritance and custody). Germany (since 2009) and Austria (since 1983) no longer prohibit holding a religious ceremony first, yet a religious-only nikah grants zero civil legal rights.</li>
</ul>
<h2>Practical checklist for European Muslim couples</h2>
<ol>
  <li><strong>Book your municipal registry date early:</strong> gathering birth certificates, translations and residency papers across EU countries often takes 1 to 3 months.</li>
  <li><strong>Complete civil registration alongside your Islamic nikah:</strong> honour both your local country's civil law and every Islamic pillar (<a href="/blog/what-is-a-wali/">walī</a>, consent, two witnesses, <a href="/mahr-calculator/">mahr</a>) so your spouse and future children stay legally protected.</li>
  <li><strong>Check marital property rules:</strong> European default matrimonial regimes differ sharply; consult a local notary if drafting a <a href="/nikah-nama-conditions-builder/">nikah nama / marriage contract</a>.</li>
</ol>
<p>Looking for a practising spouse across Europe? Read our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a> (many languages, including French, German, Turkish and Arabic) and check legal guides for the <a href="/blog/is-a-nikah-legally-binding-in-uk/">UK</a>, <a href="/is-a-nikah-legally-binding-in-usa/">USA</a>, <a href="/is-a-nikah-legally-binding-in-canada/">Canada</a> and <a href="/is-a-nikah-legally-binding-in-australia/">Australia</a>.</p>`,
    faq: [
      ["Can a mosque imam perform a legally binding marriage in France or Germany?", "No. In France, Germany, the Netherlands, Belgium, Austria and Switzerland, only the municipal civil registrar can create a legally binding marriage."],
      ["In France, Belgium, the Netherlands or Switzerland, can we do the nikah first and civil marriage later?", "No. French, Belgian, Dutch and Swiss laws all require the civil marriage at the municipality to take place before the religious nikah ceremony. Always check current municipal rules before booking your imam."],
      ["Does a religious nikah give residency or spouse visa rights in the EU?", "Generally no. EU immigration authorities require an officially registered civil marriage certificate."],
    ],
  },
  {
    path: "/rights-of-husband-and-wife-in-islam/",
    crumb: "Rights of husband and wife in Islam",
    faqHeading: "Questions about husband and wife rights in Islam",
    eyebrow: "Islamic Marriage Roles",
    title: "Rights of Husband and Wife in Islam: Qur'an & Sunnah Guide",
    desc: "Plain-English Islamic guide to husband and wife rights: qiwamah, nafaqah, mahr, kind treatment, mutual consultation and guarding privacy in a Muslim home.",
    h1: "Rights of husband and wife in Islam",
    lead: "Islam builds marriage on clear, complementary responsibilities under Allah rather than competition: leadership paired with full financial care for the husband, honour, protection and care of the home for the wife, and kindness from both.",
    spot: "guide_spousal_rights",
    body: `<h2>Core rights of the wife in Islam</h2>
<ul>
  <li><strong>Full ownership of her <a href="/blog/mahr-islam/">mahr</a> (<a href="/glossary/sadaq/">sadaq</a>):</strong> commanded in <a href="https://quran.com/4/4" rel="noopener">Qur'an 4:4</a>, belonging solely to her.</li>
  <li><strong>Financial maintenance (<a href="/glossary/nafaqah/">nafaqah</a>):</strong> housing, food, clothing and essential care are the husband's Islamic responsibility according to his honest means, even if his wife has personal savings or income.</li>
  <li><strong>Kind, honourable treatment:</strong> <a href="https://quran.com/4/19" rel="noopener">Qur'an 4:19</a> commands husbands to live with their wives in kindness and fairness, never harm, harshness or humiliation.</li>
  <li><strong>Private living quarters &amp; guarding her honour:</strong> a modest private space where she feels secure and respected, alongside keeping marital privacy confidential.</li>
</ul>
<h2>Core rights of the husband in Islam</h2>
<ul>
  <li><strong>Respect for his <a href="/glossary/qiwamah/">qiwamah</a> (leadership &amp; guardianship):</strong> as outlined in <a href="https://quran.com/4/34" rel="noopener">Qur'an 4:34</a>, the husband carries the primary accountability before Allah for protecting and providing for the family, met with cooperation and obedience in all that is lawful and good (never in disobedience to Allah).</li>
  <li><strong>Guarding the home &amp; trust:</strong> protecting his honour, household privacy and property in his presence and absence.</li>
  <li><strong>Affection, gratitude &amp; peace (<a href="/glossary/sakinah/">sakinah</a>):</strong> building a warm home of <a href="/glossary/mawaddah/">mawaddah</a> and <a href="/glossary/rahmah/">rahmah</a> (<a href="https://quran.com/30/21" rel="noopener">Qur'an 30:21</a>).</li>
</ul>
<h2>Discuss roles clearly before nikah</h2>
<p>Most marital conflict comes from unspoken assumptions rather than malice. Discuss household roles, <a href="/glossary/shura/">shura</a>, <a href="/glossary/muasharah/">kind companionship</a>, finances and family visits openly during Stages 3 and 4 of <a href="/how-it-works/">Muslim Matching</a>, read <a href="/halal-engagement-rules-in-islam/">halal engagement rules</a>, use our <a href="/islamic-marriage-compatibility-quiz/">12 deal-breaker check</a>, and explore our <a href="/sunni-muslim-marriage-app/">Sunni Muslim marriage app</a>.</p>`,
    faq: [
      ["Is a wife Islamically obligated to spend her own salary on household bills?", "No. Financial maintenance (nafaqah) is the husband's Islamic responsibility. If a wife chooses voluntarily to contribute out of goodwill and mutual agreement, it counts as generosity and charity, not a forced obligation."],
      ["Does qiwamah mean a husband makes decisions without consulting his wife?", "No. Qiwamah means carrying ultimate responsibility and protection with gentleness and shura (mutual consultation), following the Prophet's ﷺ example of consulting his wives on weighty matters."],
      ["Where can we agree on practical expectations before nikah?", `Put key expectations in writing early using our <a class="text-ultra underline" href="/nikah-question-generator/">5-stage halal question generator</a> and <a class="text-ultra underline" href="/nikah-nama-conditions-builder/">nikah nama conditions builder</a>.`],
    ],
  },
  {
    path: "/muslim-marriage-red-flags/",
    crumb: "Muslim marriage red flags",
    faqHeading: "Questions about spotting marriage red flags in Islam",
    eyebrow: "Smart Halal Vetting",
    title: "Muslim Marriage Red Flags: 9 Warning Signs Before Nikah",
    desc: "Spot serious Muslim marriage red flags early: avoiding her wali, pushing for private chat or photos, neglecting salah, financial secrecy and anger.",
    h1: "9 Muslim marriage red flags to catch before nikah",
    lead: "Chemistry and polite text messages hide serious flaws until it is too late. Catching these nine Islamic warning signs during early vetting protects your deen, peace and future family.",
    spot: "guide_red_flags",
    body: `<h2>Nine red flags never to ignore before nikah</h2>
<ol>
  <li><strong>Refusing or delaying involving her <a href="/blog/what-is-a-wali/">walī</a>:</strong> anyone genuinely ready for nikah goes to her father or guardian; excuses to stay secret are a major warning sign.</li>
  <li><strong>Pushing for photos, flirting or private chat:</strong> pressuring a sister to bend <a href="/glossary/haya/">haya</a> or to meet alone (<a href="/glossary/khalwah/">khalwah</a>) shows weak self-restraint before marriage even starts.</li>
  <li><strong>Neglecting the five daily prayers (salah):</strong> someone careless with their duty to Allah will rarely protect your rights when life gets hard.</li>
  <li><strong>Dodging Stage-1 deal breakers:</strong> giving vague answers on children, living with parents, <a href="/blog/mahr-islam/">mahr</a>, debt or work usually means hoping you get attached before discovering a mismatch.</li>
  <li><strong>Financial secrecy or unaddressed riba debt:</strong> hiding major loans, unstable income or unwillingness to fulfil <a href="/glossary/nafaqah/">nafaqah</a> leads to severe post-nikah conflict.</li>
  <li><strong>Harsh anger or blaming everyone else:</strong> watch how they talk about parents, ex-spouses, teachers and service workers; repeated bitterness predicts how they handle stress at home.</li>
  <li><strong>Zero real-world community references:</strong> refusing to share a local imam, teacher or married friend who knows their character in person.</li>
  <li><strong>Rushing into secret or unverified commitments (or asking for money):</strong> never send money to anyone you met online, and never rush past <a href="/glossary/istisharah/">istisharah</a> and <a href="/blog/istikhara/">istikhāra</a>.</li>
  <li><strong>Disrespecting your family or Islamic roles:</strong> mocking <a href="/glossary/qiwamah/">qiwamah</a>, family honour or your faith practice during vetting only worsens after marriage.</li>
</ol>
<p>Muslim Matching filters out most time-wasters structurally: zero face photos, zero private chat, automated blocks on flirting and phone numbers, five written stages on a 24-hour clock, and her walī's number after Stage 5. Try our <a href="/nikah-question-generator/">halal marriage question generator</a>, <a href="/islamic-marriage-compatibility-quiz/">12 deal-breaker check</a> and <a href="/muslim-marriage-biodata-examples/">clean biodata examples</a>.</p>`,
    faq: [
      ["What is the fastest way to test if a brother is serious about marriage?", `See if he goes to your walī. A brother who goes to your family shows he's serious about marriage. One who hides it, or pushes for photos and calls, shows the opposite. Read <a class="text-ultra underline" href="/blog/is-he-serious-about-marriage/">how to tell if he is serious about marriage</a>.`],
      ["Should I overlook a major red flag hoping they will change after nikah?", "No. Marry someone for the deen and character they already demonstrate today, not an imaginary version you hope they become later."],
      ["How do I end vetting respectfully if I spot a red flag?", "Be brief, polite and clear without harsh insults: thank them for their time, say you do not see the right fit after reflection and istikhāra, and make dua for their best."],
    ],
  },
  {
    path: "/halal-engagement-rules-in-islam/",
    crumb: "Halal engagement rules in Islam",
    faqHeading: "Questions about halal engagement (khitbah) rules",
    eyebrow: "Khitbah &amp; Modesty",
    title: "Halal Engagement Rules in Islam: What Is Allowed Before Nikah?",
    desc: "Understand halal engagement (khitbah) rules in Islam: why an engaged couple are still non-mahram until nikah, hijab, no private talk and the timeline.",
    h1: "Halal engagement rules in Islam: what is allowed before nikah?",
    lead: "In Islam, engagement (khitbah) is a serious mutual promise to marry, NOT a marriage contract. Until the nikah is formally completed, both people remain non-mahrams and Islamic modesty rules stay in place.",
    spot: "guide_engagement_rules",
    body: `<h2>What IS allowed during a halal engagement (khitbah)</h2>
<ul>
  <li><strong>Planning the marriage through her walī:</strong> the <a href="/nikah-checklist/">nikah checklist</a>, <a href="/mahr-calculator/">mahr</a>, housing, <a href="/nikah-nama-conditions-builder/">nikah nama conditions</a> and moving-in timeline. What has to be arranged, he arranges with her walī.</li>
  <li><strong>Chaperoned meetings (<a href="/glossary/nazrah/">nazrah</a> &amp; family visits):</strong> meeting in the presence of her <a href="/blog/what-is-a-wali/">walī</a> or <a href="/mahram-checker/">mahram</a> so both families build comfort honourably.</li>
  <li><strong>Praying <a href="/blog/istikhara/">istikhāra</a> and seeking <a href="/glossary/istisharah/">istisharah</a>:</strong> either side may still step back respectfully if a serious issue arises before the nikah.</li>
</ul>
<h2>What is NOT allowed before the nikah contract</h2>
<ul>
  <li><strong>No private seclusion (<a href="/glossary/khalwah/">khalwah</a>):</strong> going on solo dates, private drives or sitting alone behind closed doors is not permitted before nikah.</li>
  <li><strong>Full hijab &amp; modesty still apply:</strong> check our <a href="/mahram-checker/">Islamic mahram checker</a> because a fiancé or fiancée is still a non-mahram until <a href="/glossary/qabul/">ijab and qabul</a>.</li>
  <li><strong>No private talk, calls or texting:</strong> the Permanent Committee of scholars says <a href="https://al-fatawa.com/fatwa/108033">she is a stranger to him until the contract</a>. Shaykh Ibn Uthaymeen says <a href="https://al-fatawa.com/fatwa/67665">he does not talk to her on the phone</a> after the proposal either, and that he asks her family what he wants to know. Keep the engagement short so <a href="/glossary/fitna/">fitna</a> does not creep in.</li>
</ul>
<p>See our full <a href="/glossary/khitbah/">khitbah glossary guide</a>, <a href="/muslim-marriage-app-no-chat/">no-chat vetting guide</a> and <a href="/how-to-involve-parents-in-muslim-marriage/">how to involve parents respectfully</a>.</p>`,
    faq: [
      ["Can an engaged Muslim couple hold hands or go out alone together?", "No. Engagement (khitbah) does not make a couple halal for physical contact or private outings. Those become halal only after the nikah contract is completed."],
      ["Can an engaged Muslim couple text or call each other?", "No. She is a stranger to him until the nikah. What has to be arranged, he arranges with her walī."],
      ["How long should a Muslim engagement last?", "Our advice: keep the gap between agreement and nikah short, weeks or a few months and not years. A long wait brings fitna."],
      ["Can another man propose to a sister who is already engaged?", "In Islam, once a sister and her family have accepted a man's proposal, another man is not permitted to propose over his brother's proposal unless the first proposal is withdrawn or ended."],
    ],
  },
  {
    path: "/how-to-involve-parents-in-muslim-marriage/",
    crumb: "Involving parents in Muslim marriage",
    faqHeading: "Questions about involving Muslim parents and walī",
    eyebrow: "Family &amp; Walī Guide",
    title: "How to Involve Parents in a Muslim Marriage Match",
    desc: "Practical step-by-step guide to telling Muslim parents about a serious match, introducing a brother to her father/wali, and handling cultural pushback.",
    h1: "How to involve your parents and walī smoothly",
    lead: "Many practising singles delay telling their parents because they fear awkward questions or cultural pushback. Telling them at the start earns far more trust than hiding a match for months.",
    spot: "guide_involve_parents",
    body: `<h2>When is the right time to tell your parents?</h2>
<p>At the start. Abu Khadeejah writes that it is important for a woman to <a href="https://abukhadeejah.com/advice-on-polygynous-marriages-and-to-women-seeking-marriage/">involve her guardian from the outset</a>. A sister tells her <a href="/blog/what-is-a-wali/">walī</a> before she joins an app or answers a proposal. A brother tells his parents that he is looking, and goes to her walī when he wants to propose.</p>
<ol>
  <li><strong>Tell them how the search works:</strong> on <a href="/how-it-works/">Muslim Matching</a> there are no photos and no chat. Both answer five written stages on prayer, children, living arrangements, work and timeline, and her walī's number is shared when both confirm yes.</li>
  <li><strong>Introduce the match calmly and honestly:</strong> explain clearly how you vetted modestly (no photos, no private chat) and share a clean summary using our <a href="/wali-intro-template/">sister-to-walī introduction template</a>.</li>
  <li><strong>Give your father a structured role:</strong> share our <a href="/for-walis/">For Walīs page</a> so he immediately understands the modest process and knows what questions to ask the brother on his first 10-minute phone call.</li>
</ol>
<h2>Handling cultural vs Islamic objections with adab</h2>
<p>Always speak to parents with gentleness, patience and gratitude. If a parent raises a valid concern about character, stability or deen, listen seriously (<a href="/glossary/istisharah/">istisharah</a>). If the concern is purely cultural or tribal despite strong deen and character (<a href="/glossary/kafaah/">kafa'ah</a>), involve a respected elder or local masjid imam gently to help bridge the conversation without disrespecting your parents.</p>
<p>Also read our <a href="/halal-engagement-rules-in-islam/">halal engagement rules</a>, <a href="/muslim-marriage-red-flags/">9 marriage red flags</a>, <a href="/muslim-marriage-biodata-examples/">biodata examples</a>, <a href="/revert-muslim-nikah-guide/">revert Muslim nikah guide</a>, <a href="/blog/first-meeting-for-marriage/">first chaperoned meeting guide</a> and <a href="/muslim-marriage-app-with-wali/">guide to a marriage app that leads to her walī</a>.</p>`,
    faq: [
      ["Should a sister tell her father before she talks to a match?", "She tells her father or walī first, and she does not talk, call or chat with a match in private at all. A man who wants to marry her goes to her walī. On Muslim Matching, there is no private chat at all, and her walī's number is shared once both confirm yes after Stage 5."],
      ["What if my parents are embarrassed that we met on an app?", `Share our plain-English <a class="text-ultra underline" href="/for-walis/">For Walīs page</a>: once fathers see there are zero photos, zero open chat and that they speak directly to the brother before any meeting, most welcome the structure.`],
      ["What should the brother prepare before calling her father?", "Be ready to explain your deen practice, family background, occupation, living plan, marriage timeline and two local community references calmly and humbly."],
    ],
  },
  {
    path: "/marrying-a-divorced-muslim/",
    crumb: "Marrying a divorced Muslim",
    faqHeading: "Questions about remarriage after divorce in Islam",
    eyebrow: "Remarriage With Dignity",
    title: "Marrying a Divorced Muslim: Islamic View & Practical Advice",
    desc: "What Islam actually says about marrying a divorced or widowed Muslim: Sunnah examples, iddah rules, honest vetting questions and building a peaceful home.",
    h1: "Marrying a divorced Muslim: Islamic dignity and practical steps",
    lead: "Cultural stigma treats divorce as a permanent stain, yet Islam honours remarriage completely. Most of the Mothers of the Believers were divorced or widowed before marrying the Prophet ﷺ.",
    spot: "guide_marrying_divorced",
    body: `<h2>Islam rejects cultural stigma around divorce</h2>
<p>When a marriage ends through <a href="/glossary/talaq/">talaq</a>, <a href="/glossary/khula/">khula</a> or <a href="/glossary/faskh/">faskh</a> and the woman's <a href="/glossary/iddah/">iddah</a> waiting period finishes (estimate dates with our <a href="/iddah-calculator/">iddah calculator</a>), both spouses are completely free to remarry with honour. Judging a practising Muslim by cultural gossip rather than their present deen and character goes against Islamic justice.</p>
<h2>Smart questions to ask when vetting for remarriage</h2>
<ul>
  <li><strong>Lessons learned, without airing sins:</strong> focus on what both people want to build differently going forward rather than interrogating private past details or backbiting an ex-spouse.</li>
  <li><strong>Children &amp; family schedules:</strong> if either person has children, clarify living arrangements, schooling, visitation schedules and <a href="/glossary/nafaqah/">nafaqah</a> upfront in Stage 1.</li>
  <li><strong>Emotional &amp; legal closure:</strong> confirm that both the Islamic divorce (and iddah) and any civil divorce paperwork are cleanly finalized before moving toward a new <a href="/blog/nikah-ceremony/">nikah</a>.</li>
</ul>
<p>Explore our dedicated <a href="/divorced-muslim-marriage-app/">divorced &amp; widowed Muslim marriage app</a> and <a href="/muslim-marriage-app-for-single-parents/">app for single Muslim parents</a>, where deal breakers come first with zero public face photos.</p>`,
    faq: [
      ["Does a previously married sister still need a walī for remarriage?", `Yes. The Prophet ﷺ said, "There is no marriage without the permission of a guardian" (<a class="text-ultra underline" href="https://sunnah.com/abudawud:2085">Sunan Abi Dawud 2085</a>). Her explicit spoken consent is required too. For your own case, ask your local scholar.`],
      ["Should you ask every detail about why someone's first marriage ended?", "Ask enough to check for serious safety, character or ongoing legal/custody issues, while avoiding unnecessary probing into private past faults."],
      ["Is it allowed for a never-married Muslim to marry a divorced or widowed Muslim?", "Yes, completely permissible and praiseworthy when both share strong deen, character and compatibility. Khadijah (may Allah be pleased with her) was twice widowed when she married the Prophet ﷺ."],
    ],
  },
  {
    path: "/long-distance-muslim-marriage-vetting/",
    crumb: "Long-distance Muslim marriage vetting",
    faqHeading: "Questions about long-distance Muslim marriage vetting",
    eyebrow: "Diaspora &amp; Relocation",
    title: "Long-Distance Muslim Marriage Vetting: Step-by-Step Guide",
    desc: "How practising Muslims vet a potential spouse in another city or country safely: relocation deal breakers, community references, chaperoned visits & visas.",
    h1: "How to vet a long-distance Muslim marriage match safely",
    lead: "Many practising Muslims across the UK, USA, Canada, Australia, Europe and the Gulf meet a great match in another city or country. Distance works smoothly when you verify relocation, references and family alignment before anyone buys a flight.",
    spot: "guide_long_distance",
    body: `<h2>Five steps to vet across cities or borders without wasted trips</h2>
<ol>
  <li><strong>Lock down relocation &amp; visa realism in week one:</strong> before feelings grow, clarify in writing who is genuinely willing to move, whether work licenses transfer across countries, and realistic spousal-visa timelines.</li>
  <li><strong>Complete all five written stages first:</strong> structured Q&amp;A across deal breakers, worldview, marriage views, lifestyle and next steps (like <a href="/how-it-works/">Muslim Matching</a>) prevents flying across borders only to discover a Stage-1 mismatch.</li>
  <li><strong>Verify independent local references in their city:</strong> her <a href="/blog/what-is-a-wali/">walī</a> should speak directly with two people in the brother's actual city (his masjid imam, teacher or married friend) who know his real-world reputation.</li>
  <li><strong>Let the families speak first:</strong> let both fathers or families speak on a phone or video call before booking travel. The two do not call, video-call or message each other in private. See <a href="/glossary/khalwah/">khalwah and private chat</a>.</li>
  <li><strong>Plan a chaperoned in-person family visit (<a href="/glossary/nazrah/">nazrah</a>):</strong> never contract marriage solely from online text without proper family verification and an in-person chaperoned meeting whenever feasible.</li>
</ol>
<p>Explore our regional guides for the <a href="/muslim-marriage-app-uk/">UK</a>, <a href="/muslim-marriage-app-usa/">USA</a>, <a href="/muslim-marriage-app-canada/">Canada</a>, <a href="/muslim-marriage-app-australia/">Australia</a>, <a href="/muslim-marriage-app-europe/">Europe</a> and the <a href="/muslim-marriage-app-middle-east/">Middle East</a>, check <a href="/muslim-marriage-red-flags/">9 marriage red flags</a>, and use our <a href="/islamic-marriage-compatibility-quiz/">12 deal-breaker check</a>.</p>`,
    faq: [
      ["Is it safe to marry someone you only spoke to online in another country?", "Do not rely on online text alone. Always involve your walī, verify independent references in their city (imam/community), check legal residency status honestly, and arrange a chaperoned in-person family visit before nikah."],
      ["Should I ever send visa or travel money to someone I met online?", "No. Never send money to anyone you have not married, regardless of how sincere their messages sound."],
      ["Can Muslim Matching help vet someone I met through family abroad?", "Yes. Inside Muslim Matching you can send a private invite link to someone you met offline and walk through all five structured written stages together."],
    ],
  },
  {
    path: "/muslim-marriage-biodata-examples/",
    crumb: "Muslim marriage biodata examples",
    faqHeading: "Questions about Muslim marriage biodata profiles",
    eyebrow: "Rishta &amp; Profile Examples",
    title: "Muslim Marriage Biodata Examples: Brother & Sister Templates",
    desc: "Clean Muslim marriage biodata (rishta CV) examples for brothers and sisters: what to include on deen, work, family and deal breakers without over-sharing.",
    h1: "Muslim marriage biodata examples (brother &amp; sister)",
    lead: "A strong Muslim marriage biodata gives families honest, useful facts in one crisp page without bragging, vague clichés or exposing private details online. Copy the structure below or build one free in your browser.",
    spot: "guide_biodata_examples",
    body: `<h2>Example 1: Practising brother's biodata structure</h2>
<ul>
  <li><strong>Basics:</strong> Age 27 · Born and raised in Birmingham, UK · Pakistani heritage · English &amp; Urdu · Never married.</li>
  <li><strong>Deen &amp; lifestyle:</strong> Sunni, prays five daily prayers consistently, attends Friday khutbah and weekly masjid halaqah, avoids riba, non-smoker.</li>
  <li><strong>Work &amp; living plan:</strong> Civil engineer (full-time, debt-free) · Ready to provide independent rented accommodation after nikah.</li>
  <li><strong>What I am looking for:</strong> A practising, kind sister aged 22–27 who prioritizes salah, modesty and building a calm family home; open to UK relocation; ready to involve her walī within weeks.</li>
</ul>
<h2>Example 2: Practising sister's biodata structure</h2>
<ul>
  <li><strong>Basics:</strong> Age 25 · Toronto, Canada · Arab-Canadian · English &amp; Arabic · Hijabi · Never married.</li>
  <li><strong>Deen &amp; lifestyle:</strong> Sunni, guards five daily prayers, memorising Juz Amma/Tabarak, values modesty and keeping family life private off social media.</li>
  <li><strong>Education &amp; family:</strong> BSc Nursing (open to part-time or focusing on home once children arrive) · Close-knit practising family; father is walī.</li>
  <li><strong>Deal breakers:</strong> Monogamous marriage only, independent home, riba-free finances, serious intent for nikah within 6 to 12 months.</li>
</ul>
<h2>Go beyond a 1-page biodata</h2>
<p>Build and download your own private PDF instantly with our <a href="/blog/muslim-marriage-cv/">free Muslim marriage CV maker</a>, map your 12 stances with our <a href="/islamic-marriage-compatibility-quiz/">deal-breaker check</a>, and see how <a href="/muslim-matrimony/">Muslim Matching</a> goes beyond static biodatas through five written vetting stages before her walī gets the call.</p>`,
    faq: [
      ["Should I put my photo or personal phone number on a circulated marriage biodata?", "No. Keep face photos off circulated PDFs and list your walī's or family contact email/number instead of your personal phone number so your privacy stays protected."],
      ["How long should a Muslim marriage biodata be?", "One clean, scannable page covering basics, religious practice, education/work, family overview and 3 to 5 honest deal breakers."],
      ["What is the biggest mistake people make on rishta profiles?", "Listing income and degrees while leaving out real religious practice, living arrangements and marriage timeline, which leads to avoidable rejections later."],
    ],
  },
];

export function wave8GuidePages({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  return GUIDES.map((g) => ({
    path: g.path,
    title: g.title,
    description: g.desc,
    priority: "0.8",
    schema: [
      ORG_SCHEMA,
      articleSchema(g.title, g.path, UPDATED, g.desc),
      faqSchema(g.faq),
      breadcrumbSchema(g.crumb, g.path),
    ],
    body: `${pageHero({ eyebrow: g.eyebrow, h1: g.h1, lead: g.lead, spot: "" })}

<section class="wrap -mt-4">
  ${g.extraTopHtml || ""}
  <div class="prose-page mx-auto max-w-3xl">
    <p class="!mt-0 !text-sm !text-ink/60">Updated ${UPDATED_HUMAN}.</p>
    ${g.body}
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(g.faq, { heading: g.faqHeading })}
${ctaBand(g.spot + "_footer", "Looking for a righteous spouse the halal way?", "Muslim Matching has no photos and no private chat. Answer five stages of written questions, then the brother gets her walī's contact. Free to start.")}
${g.extraScript || ""}`,
  }));
}
