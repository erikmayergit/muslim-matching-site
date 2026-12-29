// Wave 3 ($12K/mo Kourosh SEO + AEO Engine): 6 high-intent "painkiller" money landing pages.
// Built to RomeoSEO's landing-page-writer + ai-citable-pages rules, L-05 plain English,
// L-60 live app facts (checked 23 Dec 2026), and GL-007 Islamic content rules.
//
// Rules enforced:
// - Never say "no swiping" (live app has SwipeCard on eyeless cards; say "no photos, no chat, no calls").
// - Live v2 vetting mechanic: each person picks 3 questions for the other to answer; you never answer your own.
// - Our US Premium prices appear only on /faq/ and /is-muslim-matching-legit/, not on money pages; never claim "everything is free" (mutual match -> wali path is free; Premium is optional).
// - No competitor names (only allowed on /compare-muslim-marriage-apps/ and src/rivals.mjs).
// - Every H2 opens with a standalone 40-80 word answer naming "Muslim Matching" so AI engines can quote cleanly.
// - Real app screenshots in .phone frames, accessible HTML <table> grids, honest "who it is not for" section:
//   say what the app does not have (no photos, no chat, no calls); never send the reader to a chat or photo app
//   (Erik, 30 Dec 2026, L-86). Never "walī-led" / "walī built in": the app leads to her walī (L-80).

const UPDATED = "2026-12-24";
const UPDATED_HUMAN = "24 December 2026";

export const MONEY_PAGE_LINKS = [
  ["Muslim marriage app for reverts", "/muslim-marriage-app-for-reverts/"],
  ["Divorced &amp; widowed Muslim marriage", "/divorced-muslim-marriage-app/"],
  ["Muslim marriage app for single parents", "/muslim-marriage-app-for-single-parents/"],
  ["Muslim marriage over 30", "/muslim-marriage-over-30/"],
  ["Muslim marriage app for brothers", "/muslim-marriage-app-for-brothers/"],
  ["Muslim marriage app for students", "/muslim-marriage-app-for-students/"],
  ["Sunni Muslim marriage app", "/sunni-muslim-marriage-app/"],
  ["Muslim marriage app UK", "/muslim-marriage-app-uk/"],
  ["Muslim marriage app USA", "/muslim-marriage-app-usa/"],
  ["Muslim marriage app Canada", "/muslim-marriage-app-canada/"],
  ["Muslim marriage app Australia", "/muslim-marriage-app-australia/"],
  ["Muslim marriage app Europe", "/muslim-marriage-app-europe/"],
  ["Muslim marriage app Middle East", "/muslim-marriage-app-middle-east/"],
  ["Muslim marriage app with no chat", "/muslim-marriage-app-no-chat/"],
  ["Muslim marriage app with a walī", "/muslim-marriage-app-with-wali/"],
  ["App for practising Muslims", "/muslim-marriage-app-for-practising-muslims/"],
  ["App for hijabi &amp; niqabi sisters", "/muslim-marriage-app-for-hijabi-niqabi/"],
  ["App for Muslim professionals", "/muslim-marriage-app-professionals/"],
];

function buildPages(IOS_LIVE) {
  const platforms = IOS_LIVE ? "iPhone, Android and desktop browsers" : "Android, iPhone (via the web app) and desktop browsers";
  const ctaSub = IOS_LIVE
    ? "Compatibility first, attraction and chemistry last in person with her walī. No photos, no open chat, AI checks every written message before delivery. Free to start on iPhone, Android and in your browser."
    : "Compatibility first, attraction and chemistry last in person with her walī. No photos, no open chat, AI checks every written message before delivery. Free to start on Android and in your browser (including iPhone).";

  return [
    {
      path: "/muslim-marriage-app-for-reverts/",
      crumb: "Muslim marriage app for reverts",
      faqHeading: "Questions about Muslim marriage for reverts",
      spot: "money_reverts",
      eyebrow: "For Reverts &amp; New Muslims",
      title: "Muslim Marriage App for Reverts: No Photos, Then Her Wali",
      desc: "A Muslim marriage app built for reverts and new Muslims: no photos, no private chat, five written stages on deen and deal breakers, then the wali.",
      h1: "A Muslim marriage app built for reverts and new Muslims",
      lead: "When you are a revert, you rarely have an extended Muslim family network to vet proposals for you. Muslim Matching replaces months of risky private chat with five structured written stages, then hands over to her walī.",
      img1: "03-full-profile",
      alt1: "A full profile on Muslim Matching showing roots, faith practice, languages and background without a photo",
      img2: "game-ask",
      alt2: "Picking three written marriage questions for a match to answer in Muslim Matching",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a free-to-start Muslim marriage app for practising Muslims aged 18 and over, including reverts and new Muslims, on ${platforms}. It uses eyeless avatars instead of profile photos, has no private chat or calls, runs five written question stages starting with deal breakers, and ends by sharing the walī's phone number when both people say yes. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why mainstream apps fail revert Muslims</h2>
<p>Revert Muslims face two sharp risks on typical photo-and-chat marriage apps: no family network to check someone's background, and high pressure to share photos or spend months in private messaging. Muslim Matching removes both photos and open chat from the product so neither side can pull the search into a talking stage.</p>
<ul>
  <li><strong>No public face photos:</strong> everyone browses drawn, eyeless avatars built from basic profile facts (covering or beard, height, build, roots, languages and prayer habits). Sisters can also keep hair and skin details private until matched.</li>
  <li><strong>Deal breakers come first:</strong> stage 1 puts family expectations, polygyny, hijra, children, work, living with in-laws and <a href="/blog/mahr-islam/">mahr</a> on the table before hearts get attached.</li>
  <li><strong>AI checks every written message before delivery:</strong> flirting, phone numbers, social handles, links and plans to meet are blocked before delivery so both sides stay focused on compatibility.</li>
</ul>

<h2>How a revert sister prepares for the walī step</h2>
<p>In Islamic marriage law, a bride's <a href="/blog/what-is-a-wali/">walī</a> (guardian) contracts her <a href="/blog/what-is-nikah/">nikah</a>. Shaykh al-Fawzan says that where there is no Muslim judge, <a href="https://al-fatawa.com/fatwa/1060876">the head of the Islamic centre stands in that place and marries her off</a> when she has no Muslim walī. Confirm your exact situation with a local scholar or imam you trust.</p>
<p>On Muslim Matching, her walī's contact details stay hidden throughout all five written stages. Only when both people finish stage 5 and confirm yes does the brother receive her walī's phone number, so your guardian or imam is never flooded with unvetted strangers. Introduce yourself to your local masjid early so they know you before that call arrives.</p>

<h2>What the five written stages cover</h2>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="Five written stages on Muslim Matching for reverts">
  <table class="cmp cmp-3">
    <caption class="sr-only">Five written stages on Muslim Matching for reverts</caption>
    <thead><tr><th scope="col">Stage</th><th scope="col">What you ask each other in writing</th><th scope="col">Why it protects reverts</th></tr></thead>
    <tbody>
      <tr><th scope="row">1. Deal breakers</th><td>Children, living with in-laws, career or home, hijra, polygyny, mahr</td><td>Spots family or cultural clashes in days, not after months of chat</td></tr>
      <tr><th scope="row">2. Worldview</th><td>Prayer habits, scholars followed, Islamic learning, non-mahram limits</td><td>Checks real Islamic practice rather than performed piety</td></tr>
      <tr><th scope="row">3. Marriage views</th><td>Household roles (<a href="/glossary/qiwamah/">qiwamah</a>), family expectations, views on divorce</td><td>Clarifies how both sides expect a Muslim home to run</td></tr>
      <tr><th scope="row">4. Lifestyle</th><td>Finances (<a href="/glossary/nafaqah/">nafaqah</a>), schooling, social media, travel, family visits</td><td>Tests practical day-to-day compatibility before families meet</td></tr>
      <tr><th scope="row">5. Next steps</th><td>How her walī gets involved, <a href="/blog/nikah-ceremony/">nikah</a> timing and conditions</td><td>Confirms a real timeline before sharing the walī's number</td></tr>
    </tbody>
  </table>
</div>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching fits reverts and born Muslims who want structured, modest vetting without face photos or endless messaging, and who are ready to involve her walī once compatibility is clear. Browsing profiles, sending five requests every 12 hours, completing all five written stages on a mutual match, and reaching the walī step are free (Premium is optional for seeing incoming requests and sending more requests).</p>
<p>Muslim Matching has no photos, no chat and no calls, so it is not for you if you want those. It is also new and small: in a small town you may find few profiles nearby yet. Read our honest breakdown on <a href="/is-muslim-matching-legit/">who runs Muslim Matching</a> and <a href="/compare-muslim-marriage-apps/">how Muslim marriage apps compare</a>.</p>

<h2>Helpful guides for reverts preparing for nikah</h2>
<ul>
  <li><a href="/revert-muslim-nikah-guide/">Step-by-step revert Muslim nikah guide</a> · <a href="/wali-intro-template/">Walī &amp; imam introduction templates</a></li>
  <li><a href="/blog/how-to-get-married-in-islam/">How to get married in Islam, step by step</a></li>
  <li><a href="/muslim-marriage-app-for-single-parents/">Muslim marriage app for single parents</a> · <a href="/iddah-calculator/">Islamic iddah calculator</a></li>
  <li><a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage in Islam</a></li>
  <li><a href="/dua-for-marriage/">Authentic Qur'an duas for marriage and best times</a></li>
  <li><a href="/glossary/">Islamic marriage glossary (44 terms explained in plain English)</a></li>
  <li>Also see: <a href="/muslim-marriage-app-with-wali/">Muslim marriage app with a walī</a> and <a href="/divorced-muslim-marriage-app/">divorced &amp; widowed Muslim marriage</a>.</li>
</ul>`,
      faq: [
        ["Can a revert sister use Muslim Matching if her family is not Muslim?", `Yes, she can use the app. Speak with your local masjid ahead of time so they are ready when a match finishes stage 5. Who her walī is, is a separate question. Shaykh al-Fawzan says that where there is no Muslim judge, <a class="text-ultra underline" href="https://al-fatawa.com/fatwa/1060876">the head of the Islamic centre stands in that place and marries her off</a> when she has no walī among the Muslims.`],
        ["Does Muslim Matching verify identities or background-check members?", "No. Muslim Matching checks written answers for contact details and inappropriate content, but it does not run ID or background checks. Always involve your walī, local masjid references and trusted advisors before agreeing to nikah, and never send money to anyone you meet online."],
        ["Is Muslim Matching free for reverts?", "Browsing profiles, sending 5 requests every 12 hours, matching on a mutual request, completing all five written stages and reaching the walī step are free. Optional Premium features add incoming-request visibility and more requests, and sisters who genuinely cannot afford Premium have an in-app option."],
      ],
      ctaSub,
    },
    {
      path: "/divorced-muslim-marriage-app/",
      crumb: "Divorced & widowed Muslim marriage",
      faqHeading: "Questions about divorced &amp; widowed Muslim marriage",
      spot: "money_divorced",
      eyebrow: "Remarriage · Divorced &amp; Widowed",
      title: "Divorced & Widowed Muslim Marriage App | Muslim Matching",
      desc: "A Muslim marriage app for divorced, widowed and single-parent Muslims. You never upload a photo, no open chat, AI-checked deal breakers first, then her wali.",
      h1: "A Muslim marriage app built for divorced and widowed Muslims",
      lead: "If you have been married before or are raising children, you do not have months to waste on private chats or people who treat your past as baggage. Put the real deal breakers first, privately, before anyone sees your face or gets your number.",
      img1: "game-map",
      alt1: "The five-stage vetting map in Muslim Matching showing Deal breakers, Worldview, Marriage views, Lifestyle and Next steps",
      img2: "game-notes",
      alt2: "Private color-coded rating notes in Muslim Matching helping compare answers across all five stages",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a marriage app for practising Muslims aged 18 and over, including divorced Muslims, widows, widowers and single parents, who want to remarry without face photos or open chat. Both sides answer five written stages starting with deal breakers, rate answers privately, stay on a 24-hour move clock, and involve her walī only when both confirm yes. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why remarriage needs deal breakers before emotional attachment</h2>
<p>Divorced and widowed Muslims often arrive exhausted from photo-first apps where matches spend weeks chatting and then disappear the moment children, co-parenting, living arrangements or family acceptance come up. Muslim Matching puts those exact questions in stage 1 so incompatible matches end cleanly in days rather than draining months of energy.</p>
<ul>
  <li><strong>No photos on public profiles:</strong> keep your dignity and privacy in your community without putting pictures of yourself online.</li>
  <li><strong>24-hour move clock:</strong> every round has a 24-hour response window, cutting out chronic ghosting and the talking stage.</li>
  <li><strong>Private answer notes:</strong> rate every written answer good, neutral or bad into one summary screen so you decide with clarity instead of guesswork.</li>
</ul>

<h2>How Muslim Matching works for divorced &amp; widowed singles</h2>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="How Muslim Matching works for divorced and widowed Muslims">
  <table class="cmp cmp-3">
    <caption class="sr-only">How Muslim Matching works for divorced and widowed Muslims</caption>
    <thead><tr><th scope="col">Step</th><th scope="col">What happens in Muslim Matching</th><th scope="col">Why it helps remarriage</th></tr></thead>
    <tbody>
      <tr><th scope="row">Profile</th><td>Set marital history, children, roots, deen and eyeless avatar</td><td>Clear upfront expectations without public face photos</td></tr>
      <tr><th scope="row">Match</th><td>Mutual request unlocks full profiles (free up to 5 requests every 12 hours)</td><td>No flooded inbox of unvetted messages</td></tr>
      <tr><th scope="row">5 written stages</th><td>Each side picks 3 questions per round from gender-specific banks or writes their own</td><td>Ask directly about kids, blended homes, finances and family support</td></tr>
      <tr><th scope="row">Walī handoff</th><td>If both confirm yes after stage 5, the brother receives her walī's number</td><td>Families meet only after the hard questions are already answered</td></tr>
    </tbody>
  </table>
</div>

<h2>Islamic clarity on remarriage after divorce or widowhood</h2>
<p>In Islam, remarriage after <a href="/glossary/talaq/">talaq</a>, <a href="/glossary/khula/">khula</a>, <a href="/glossary/faskh/">faskh</a> or widowhood carries no shame once the <a href="/glossary/iddah/">iddah</a> waiting period has finished. Several of the Mothers of the Believers were divorced or widowed before marrying the Prophet ﷺ. A calm, written vetting process honours both your past and your future home.</p>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching is built for divorced and widowed Muslims ready for nikah who value modesty, written clarity and family involvement. The path from a mutual request through all five stages to her walī's number is free (optional Premium lets you see incoming requests and send up to 25 requests every 12 hours, and rematch requests are free for sisters to accept).</p>
<p>Because Muslim Matching is newer and smaller than giant photo-swipe apps, you may see fewer nearby profiles in smaller cities right now. Our advice: keep your family and a local masjid service in the search too. See all apps side by side on our <a href="/compare-muslim-marriage-apps/">Muslim marriage apps comparison</a>.</p>

<h2>Related guides for remarriage</h2>
<ul>
  <li><a href="/muslim-marriage-app-for-single-parents/">Muslim marriage app for single parents</a> · <a href="/marrying-a-divorced-muslim/">Marrying a divorced Muslim</a> · <a href="/iddah-calculator/">Free iddah calculator</a></li>
  <li><a href="/glossary/iddah/">Iddah waiting period rules in Islam</a> · <a href="/glossary/talaq/">Talaq</a>, <a href="/glossary/khula/">khula</a> and <a href="/glossary/faskh/">faskh</a></li>
  <li><a href="/muslim-marriage-over-30/">Muslim marriage app for singles over 30</a> · <a href="/muslim-marriage-app-no-chat/">Muslim marriage app with no chat</a></li>
  <li><a href="/muslim-marriage-app-with-wali/">Muslim marriage app with a walī</a> · <a href="/nikah-readiness-quiz/">Nikah readiness quiz</a></li>
</ul>`,
      faq: [
        ["Can a woman join Muslim Matching during her iddah period?", "In Islam, a woman may not contract a new nikah or receive explicit proposals during her iddah waiting period. Wait until your iddah is completely finished before actively searching for a spouse, and check with a trusted scholar if unsure."],
        ["Can single parents ask about children and blended-family plans right away?", "Yes. Stage 1 is specifically for deal breakers, and in every round you can pick from pre-written marriage questions or type your own questions about children, schooling, housing and co-parenting."],
        ["Are rematch requests free if a conversation timed out?", "Accepting a rematch request is free for sisters and resumes right where the vetting paused instead of starting over from stage 1. Sending a rematch request is a Premium feature."],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-over-30/",
      crumb: "Muslim marriage over 30",
      faqHeading: "Questions about Muslim marriage over 30",
      spot: "money_over30",
      eyebrow: "Muslims Over 30 · Nikah",
      title: "Muslim Marriage App for Singles Over 30 | Muslim Matching",
      desc: "Tired of the talking stage in your 30s? Muslim Matching skips photos and chat: five written stages on deal breakers, 24h clock, then her wali.",
      h1: "Muslim marriage over 30: stop repeating the talking stage",
      lead: "In your 30s, you already know what kind of Muslim home you want to build. You do not need another app full of blurry selfies and three-week text threads that end in ghosting.",
      img1: "01-browse",
      alt1: "Browsing eyeless profiles on Muslim Matching with deen, roots, languages and bio first",
      img2: "game-rate",
      alt2: "Reading and privately rating written answers in Muslim Matching",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a marriage app for practising Muslim men and women, including singles in their 30s and 40s, who want structured vetting instead of casual dating apps. Every profile uses an eyeless avatar with no photos, there is no open chat or calling, each match moves through five written question stages on a 24-hour clock, and the brother receives her walī's number once both say yes. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why singles over 30 burn out on photo-first apps</h2>
<p>Practising brothers and sisters over 30 report the same frustrating loop on mainstream apps: sisters get flooded with low-effort requests from men who ghost when the <a href="/blog/what-is-a-wali/">walī</a> is mentioned, while practising brothers get judged on surface photos or wealth before anyone reads their deen and character. Muslim Matching changes the structure of the app itself so only people willing to answer real marriage questions move forward.</p>
<ul>
  <li><strong>Substance before appearance:</strong> profiles show deen, prayer, roots, languages, work, education and life goals without photos. Attraction is checked properly in person with her walī present.</li>
  <li><strong>No pen-pal drift:</strong> there is no chat box to turn on. Each move has a 24-hour timer, so you reach a real yes or no in days instead of losing another six months.</li>
  <li><strong>Written clarity you can review with family:</strong> both sides answer the five stages in writing and rate each answer privately before deciding to share the walī's number.</li>
</ul>

<h2>How Muslim Matching compares to typical swipe apps</h2>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="Muslim Matching compared with typical Muslim dating apps for singles over 30">
  <table class="cmp cmp-3">
    <caption class="sr-only">Muslim Matching compared with typical Muslim dating apps for singles over 30</caption>
    <thead><tr><th scope="col">What matters at 30+</th><th scope="col">Typical Muslim dating apps</th><th scope="col">Muslim Matching</th></tr></thead>
    <tbody>
      <tr><th scope="row">First filter</th><td>Face photo and short bio</td><td>Deen, roots, languages, eyeless avatar (no photos)</td></tr>
      <tr><th scope="row">Getting to know each other</th><td>Open private chat and calls</td><td>Five written question stages, deal breakers first</td></tr>
      <tr><th scope="row">Time wasted on ghosting</th><td>Weeks or months in a talking stage</td><td>24-hour clock per move; clear exit after stage 1 or 5</td></tr>
      <tr><th scope="row">Involving her walī</th><td>Optional or left until last</td><td>The ending of every match that goes ahead: brother gets her walī's number after stage 5</td></tr>
    </tbody>
  </table>
</div>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching is built for Muslims aged 18+ who are genuinely ready for <a href="/blog/what-is-nikah/">nikah</a>, especially busy professionals and singles over 30 who value privacy, traditional Islamic roles (<a href="/glossary/qiwamah/">qiwamah</a> and <a href="/glossary/nafaqah/">nafaqah</a>) and direct family involvement. Browsing, five requests every 12 hours, all five written stages on a mutual match and the walī step are free; Premium is optional.</p>
<p>Muslim Matching has no photos, no chat and no calls, so it is not for you if you insist on seeing photos before reading a profile. It is also newer and smaller than the big apps, so the local pool is smaller. Our advice: keep your family and masjid network in the search too. See <a href="/compare-muslim-marriage-apps/">our full comparison of nine Muslim marriage apps</a>.</p>

<h2>Next reads for singles over 30</h2>
<ul>
  <li><a href="/blog/is-he-serious-about-marriage/">How to tell if a Muslim man is serious about marriage</a></li>
  <li><a href="/muslim-marriage-app-for-single-parents/">Muslim marriage app for single parents</a> · <a href="/iddah-calculator/">Islamic iddah calculator</a></li>
  <li><a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage in Islam</a></li>
  <li><a href="/dua-for-marriage/">Authentic Qur'an duas for marriage</a></li>
  <li>Also see: <a href="/divorced-muslim-marriage-app/">divorced &amp; widowed Muslim marriage</a> and <a href="/muslim-marriage-app-uk/">Muslim marriage app UK</a>.</li>
</ul>`,
      faq: [
        ["Is Muslim Matching only for people over 30?", "No. Muslim Matching is open to practising Muslims aged 18 and over, and you can set age and core preferences. Singles in their 30s and 40s often prefer it because it eliminates the talking stage."],
        ["How do we check physical attraction if there are no photos?", "Profiles show a drawn eyeless avatar built from real look facts (height, build, covering or beard) so there are no surprises, and attraction is assessed properly in person during the chaperoned meeting with her walī."],
        ["Can I use Muslim Matching on iPhone, Android and web?", IOS_LIVE ? "Yes. It works on iPhone via the App Store, on Android via Google Play, and in any browser at app.muslim-matching.com in many languages." : "Yes. It works on Android via Google Play and on iPhone and desktop via the web app at app.muslim-matching.com in many languages."],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-uk/",
      crumb: "Muslim marriage app UK",
      faqHeading: "Questions about the UK Muslim marriage app",
      spot: "money_uk",
      eyebrow: "United Kingdom · Halal Nikah",
      title: "Muslim Marriage App UK: No Photos, No Chat, Wali First",
      desc: "Looking for a halal Muslim marriage app in the UK? Muslim Matching skips photos and private chat: five written stages, then her wali's number.",
      h1: "Muslim marriage app UK: compatibility first, no photos or open chat",
      lead: "Nearly 4 million Muslims live across London, Birmingham, Bradford, Manchester, Leicester and Leeds, yet practising singles still struggle to avoid photo apps and months-long chats. Muslim Matching gives UK Muslims a direct written path to her walī.",
      img1: "01-browse",
      alt1: "Muslim Matching browse screen with eyeless avatar, deen and family details",
      img2: "game-wali",
      alt2: "The walī handoff screen in Muslim Matching after both sides complete all five written stages",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a Muslim marriage app available across the United Kingdom (England, Scotland, Wales and Northern Ireland) on ${platforms}. Unlike photo-and-chat apps, Muslim Matching uses eyeless avatars, has zero private chat or calls, runs five written vetting stages starting with deal breakers, and shares her walī's number when both confirm yes. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why UK Muslims want an alternative to photo-swipe apps</h2>
<p>According to the 2021 to 2022 UK censuses, <strong>3,998,875 Muslims</strong> live in the United Kingdom (6.0% of the population), with large practising communities in London, Birmingham, Bradford, Manchester, Leicester, Luton and Leeds. Yet many UK sisters worry about local community privacy when uploading face photos, and both brothers and sisters complain about months wasted in private chats. See our full <a href="/blog/muslim-population-uk/">UK Muslim population breakdown</a> and <a href="/blog/single-muslims-uk/">single Muslims in 76 UK cities</a>.</p>
<ul>
  <li><strong>Community privacy built in:</strong> zero profile photos on Muslim Matching means no screenshots of your face circulating in WhatsApp groups or local circles.</li>
  <li><strong>Works cleanly with UK family &amp; rishta expectations:</strong> both sides answer written questions on living with in-laws, work, finances, children and <a href="/glossary/rishta/">rishta</a> expectations before the parents ever get on the phone.</li>
  <li><strong>Civil + Islamic clarity:</strong> check our UK legal guide on <a href="/blog/is-a-nikah-legally-binding-in-uk/">whether a nikah is legally binding in the UK</a> while preparing for marriage.</li>
</ul>

<h2>How Muslim Matching works for UK brothers and sisters</h2>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="How Muslim Matching works in the UK">
  <table class="cmp cmp-3">
    <caption class="sr-only">How Muslim Matching works in the UK</caption>
    <thead><tr><th scope="col">Stage</th><th scope="col">How it works</th><th scope="col">Included free?</th></tr></thead>
    <tbody>
      <tr><th scope="row">Browse &amp; request</th><td>Browse eyeless profiles showing country, deen, roots and languages (5 requests every 12 hours)</td><td>Yes (Premium adds 25/12h, more filters &amp; incoming requests)</td></tr>
      <tr><th scope="row">5 written stages</th><td>Deal breakers, worldview, marriage views, lifestyle and next steps (24h per move)</td><td>Yes, on every mutual match</td></tr>
      <tr><th scope="row">Walī handoff</th><td>If both confirm yes after stage 5, the brother receives her walī's phone number</td><td>Yes</td></tr>
    </tbody>
  </table>
</div>

<h2>Honest note on UK member size</h2>
<p>Muslim Matching is a new, small app compared with established UK apps that have millions of profiles. In big UK hubs like London, Birmingham, Bradford and Manchester you are more likely to find matches than in smaller towns, and we recommend using Muslim Matching alongside your local masjid and family network. Read our sourced <a href="/compare-muslim-marriage-apps/">comparison of 9 Muslim marriage apps</a> (including UK options).</p>

<h2>UK Muslim guides and tools</h2>
<ul>
  <li><a href="/blog/muslim-population-uk/">Muslim population in the UK (331 council areas)</a> &amp; <a href="/blog/single-muslims-uk/">Single Muslims in the UK by city</a></li>
  <li><a href="/ramadan-2027/london/">Ramadan 2027 timetable London</a> · <a href="/ramadan-2027/birmingham/">Birmingham</a> · <a href="/ramadan-2027/bradford/">Bradford</a> · <a href="/ramadan-2027/manchester/">Manchester</a></li>
  <li><a href="/blog/is-a-nikah-legally-binding-in-uk/">Is a nikah legally binding in the UK?</a></li>
  <li>Also see: <a href="/muslim-marriage-app-usa/">Muslim marriage app USA</a> and <a href="/muslim-marriage-app-with-wali/">Muslim marriage app with a walī</a>.</li>
</ul>`,
      faq: [
        ["Does Muslim Matching work across England, Scotland, Wales and Northern Ireland?", IOS_LIVE ? "Yes. Anyone 18 or older in the UK can use Muslim Matching on iPhone, Android or in any browser at app.muslim-matching.com." : "Yes. Anyone 18 or older in the UK can use Muslim Matching on Android or in any mobile or desktop browser at app.muslim-matching.com."],
        ["Does the app track my exact UK city or GPS location?", "No. Muslim Matching asks for country only and does not track GPS location, helping protect your privacy in tight-knit UK Muslim communities."],
        ["How does Muslim Matching compare with larger UK Muslim marriage apps?", `We keep a sourced, fact-checked side-by-side table on our <a class="text-ultra underline" href="/compare-muslim-marriage-apps/">Muslim marriage apps comparison page</a> so you can compare photos, chat and walī rules yourself.`],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-usa/",
      crumb: "Muslim marriage app USA",
      faqHeading: "Questions about the USA Muslim marriage app",
      spot: "money_usa",
      eyebrow: "United States · Halal Nikah",
      title: "Muslim Marriage App USA: No Photos, No Chat, Wali First",
      desc: "Looking for a halal Muslim marriage app in the US? Muslim Matching has no photos and no private chat: five written stages on deal breakers, then her wali.",
      h1: "Muslim marriage app USA: halal vetting without the talking stage",
      lead: "Across New York, California, Texas, Illinois, Michigan and New Jersey, about 5.5 million US Muslims are searching for marriage, and many are done with mainstream dating-style apps. Muslim Matching gives American Muslims a modest written path to her walī.",
      img1: "02-matches",
      alt1: "Active matches screen in Muslim Matching showing each vetting stage and hours remaining",
      img2: "game-wali",
      alt2: "Final walī contact handoff in Muslim Matching once both sides say yes",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a US-registered Muslim marriage app (run by Boring Businesses, LLC in Delaware) built for practising Muslims aged 18+ across all 50 states and worldwide. It has no profile photos and no private chat or calls; instead, matches complete five written question stages on a 24-hour clock, and the brother receives her walī's number when both confirm yes. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why American Muslims are stepping away from swipe-and-chat apps</h2>
<p>Pew Research Center (2026) estimates about <strong>5.5 million Muslims</strong> live in the United States (1.6% of the country), spread across major hubs like New York, California, Illinois, New Jersey, Texas, Michigan, Florida and Minnesota. Because US Muslim communities are spread across long distances, many singles default to photo-and-chat apps and end up trapped in long-distance texting that leads nowhere. See our <a href="/blog/muslim-population-usa/">US Muslim population guide by state</a>.</p>
<ul>
  <li><strong>Built for long-distance clarity:</strong> before anyone buys a flight or brings two families across state lines, both sides have already answered five stages of written questions on relocation, work, children, prayer and <a href="/blog/mahr-islam/">mahr</a>.</li>
  <li><strong>No private chat and no calls:</strong> private chat is a door to <a href="/glossary/fitna/">fitna</a> of its own. Shaykh al-Fawzan says correspondence between a man and a woman <a href="https://al-fatawa.com/fatwa/1061673">without her walī is haram</a>, because it leads to evil.</li>
  <li><strong>Independent &amp; ad-free:</strong> operated by Boring Businesses, LLC in Delaware, USA, with zero ads and zero data-broker tracking. Read <a href="/is-muslim-matching-legit/">who runs Muslim Matching</a>.</li>
</ul>

<h2>How the 5-stage process works for US singles</h2>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="How Muslim Matching works for US singles">
  <table class="cmp cmp-3">
    <caption class="sr-only">How Muslim Matching works for US singles</caption>
    <thead><tr><th scope="col">Stage</th><th scope="col">What you decide in writing</th><th scope="col">Outcome</th></tr></thead>
    <tbody>
      <tr><th scope="row">Browse</th><td>Browse eyeless profiles showing country, deen, roots and languages</td><td>Send up to 5 free requests every 12 hours</td></tr>
      <tr><th scope="row">Stages 1 to 5</th><td>Deal breakers, worldview, marriage views, lifestyle and next steps (24h per move)</td><td>Rate every answer privately; no endless chat</td></tr>
      <tr><th scope="row">Walī step</th><td>Both confirm yes after stage 5</td><td>Brother gets her walī's phone number to continue off the app</td></tr>
    </tbody>
  </table>
</div>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching fits practising US and Canadian Muslims who want a halal, marriage-only structure that leads to her walī and puts deal breakers first. The full path from a mutual match through all five stages to her walī's number is free (Premium is optional for seeing incoming requests, more filters and sending more requests).</p>
<p>Because Muslim Matching is newer and smaller than giant apps, states with smaller Muslim populations may have fewer profiles right now. You can use Muslim Matching alongside local masjid matchmakers and your family network. See our sourced <a href="/compare-muslim-marriage-apps/">Muslim marriage apps comparison</a>.</p>

<h2>US Muslim population &amp; Ramadan resources</h2>
<ul>
  <li><a href="/blog/muslim-population-usa/">Muslim population in America (all 50 states)</a> · <a href="/blog/muslim-population-new-york/">New York</a> · <a href="/blog/muslim-population-california/">California</a> · <a href="/blog/muslim-population-texas/">Texas</a> · <a href="/blog/muslim-population-michigan/">Michigan</a> · <a href="/blog/muslim-population-illinois/">Illinois</a></li>
  <li><a href="/ramadan-2027/new-york/">Ramadan 2027 New York</a> · <a href="/ramadan-2027/chicago/">Chicago</a> · <a href="/ramadan-2027/houston/">Houston</a> · <a href="/ramadan-2027/dallas/">Dallas</a> · <a href="/ramadan-2027/detroit/">Detroit</a></li>
  <li>Also see: <a href="/muslim-marriage-app-uk/">Muslim marriage app UK</a> and <a href="/muslim-marriage-app-for-reverts/">Muslim marriage app for reverts</a>.</li>
</ul>`,
      faq: [
        ["Who owns and operates Muslim Matching in the US?", "Muslim Matching is run by Boring Businesses, LLC, a small independent company registered in Delaware, USA, with no ads and no tracking brokers."],
        ["Can I use Muslim Matching across US states or with Canada?", "Yes. You can browse by country and discuss relocation or hijra right in Stage 1 (deal breakers) before families meet."],
        ["Is Muslim Matching available on iPhone in the US?", IOS_LIVE ? "Yes. US iPhone users can install Muslim Matching from the App Store, Android users from Google Play, and anyone can also use app.muslim-matching.com." : "While our App Store review finishes, US iPhone users can open the full app directly in Safari at app.muslim-matching.com, and Android users can install directly from Google Play."],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-with-wali/",
      crumb: "Muslim marriage app with a walī",
      faqHeading: "Questions about the walī step in Muslim Matching",
      spot: "money_wali",
      eyebrow: "Leads to Her Walī · No Talking Stage",
      title: "Muslim Marriage App With a Wali: How It Works Before Nikah",
      desc: "How a Muslim marriage app with a wali works: no photos, no private chat, five written stages on deal breakers, then the brother receives her wali's number.",
      h1: "A Muslim marriage app that leads to her walī",
      lead: "Involving her walī should not mean handing a father's phone number to 30 strangers who know nothing about each other, and it should not mean waiting a year after secret chats. Muslim Matching sits right in the middle.",
      img1: "game-wali",
      alt1: "The walī handoff step in Muslim Matching where the brother receives her walī's number after stage 5",
      img2: "game-answer",
      alt2: "Answering three written marriage questions picked by a match in Muslim Matching",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a Muslim marriage app where every match that goes ahead leads to her walī. Instead of open chat or calling her father cold, both people first complete five written question stages (deal breakers, worldview, marriage views, lifestyle, next steps) with no photos and a 24-hour move clock; when both say yes after stage 5, the brother receives her walī's phone number and the process continues with family off the app. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why the timing of the walī step matters</h2>
<p>Practising Muslims usually run into two flawed extremes: photo-and-chat apps where matches ghost the second a sister mentions her <a href="/blog/what-is-a-wali/">walī</a>, or raw contact lists that push a brother to call her father before they even know if they agree on prayer, children or living arrangements. Muslim Matching solves the gap between "matched" and "calling the walī" so the first family call is a confirmation, not a blind interrogation.</p>
<ul>
  <li><strong>No photos and no private chat:</strong> protects modesty and prevents emotional attachment before her walī is involved.</li>
  <li><strong>Each person picks 3 questions for the other:</strong> in each round you choose three questions from gender-specific banks (or write your own) for your match to answer, and you never answer your own questions, cutting out generic copy-paste replies.</li>
  <li><strong>Her number is never shared:</strong> only her walī's name and phone number are revealed, only to the brother, and only after both confirm yes at the end of stage 5.</li>
</ul>

<h2>Exact step-by-step path to her walī</h2>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="Step-by-step path to her wali on Muslim Matching">
  <table class="cmp cmp-3">
    <caption class="sr-only">Step-by-step path to her wali on Muslim Matching</caption>
    <thead><tr><th scope="col">Step</th><th scope="col">What the sister does</th><th scope="col">What the brother does</th></tr></thead>
    <tbody>
      <tr><th scope="row">1. Browse</th><td>Swipes eyeless profiles with deen, roots and bio first (5 free requests every 12 hours)</td><td>Swipes eyeless profiles with deen, roots and bio first (5 free requests every 12 hours)</td></tr>
      <tr><th scope="row">2. Match</th><td>Mutual request unlocks full profiles (or invite link for someone met offline)</td><td>Mutual request unlocks full profiles</td></tr>
      <tr><th scope="row">3. Five written stages</th><td>Picks 3 questions per round for him, answers his, rates answers privately</td><td>Picks 3 questions per round for her, answers hers, rates answers privately</td></tr>
      <tr><th scope="row">4. Final decision</th><td>Reviews color-coded notes and confirms yes or ends match</td><td>Reviews notes and confirms yes or ends match</td></tr>
      <tr><th scope="row">5. Walī handoff</th><td>Her walī is ready for a pre-vetted call</td><td>Receives her walī's name and number; continues off the app</td></tr>
    </tbody>
  </table>
</div>

<h2>Can you use Muslim Matching to vet someone you met offline?</h2>
<p>Yes. Every member gets a private direct vetting invite link so you can take someone introduced through family, a masjid or a <a href="/glossary/rishta/">rishta</a> group through the exact same five written stages before setting up the full family meeting. Share our <a href="/for-walis/">guide for walīs and fathers</a> so her guardian sees exactly how the process protects her.</p>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching is built for brothers who are genuinely ready to call a walī and sisters who refuse to trade modesty for a marriage search. Completing all five written stages on a mutual match and reaching her walī's number is free (Premium is optional for extra requests, more filters and seeing incoming requests).</p>
<p>Muslim Matching has no photos, no chat and no calls, so it is not for you if you want those. How other apps handle the walī is in our <a href="/compare-muslim-marriage-apps/">Muslim marriage apps comparison</a>.</p>

<h2>Related walī &amp; nikah guides</h2>
<ul>
  <li><a href="/for-walis/">Muslim Matching for walīs and parents</a> &amp; <a href="/for-sisters/">For sisters</a></li>
  <li><a href="/blog/what-is-a-wali/">What is a walī in Islam?</a> &amp; <a href="/blog/first-meeting-for-marriage/">First meeting for marriage</a></li>
  <li><a href="/glossary/khalwah/">Khalwah rules</a> · <a href="/glossary/khitbah/">Khitbah rules</a> · <a href="/glossary/qabul/">Ijab and qabul</a> · <a href="/mahr-calculator/">Mahr calculator</a></li>
  <li>Also see: <a href="/muslim-marriage-app-no-chat/">no-chat marriage app</a> · <a href="/muslim-marriage-app-canada/">Canada</a> · <a href="/muslim-marriage-app-australia/">Australia</a> · <a href="/nikah-readiness-quiz/">nikah readiness quiz</a>.</li>
</ul>`,
      faq: [
        ["Can a walī create an account on Muslim Matching for his daughter?", "Accounts belong to the single Muslim looking to marry (18+). The sister completes the five written stages herself, and her walī’s contact unlocks after stage 5, when the brother receives his phone number to continue off the app."],
        ["Does a brother ever see the sister's personal phone number?", "No. Phone numbers, links and off-app meet-up plans are blocked inside the written answers, and at stage 5 only her walī's name and phone number are shared."],
        ["What if a revert sister does not have a Muslim father to act as walī?", `Shaykh al-Fawzan says that where there is no Muslim judge, <a class="text-ultra underline" href="https://al-fatawa.com/fatwa/1060876">the head of the Islamic centre stands in that place and marries her off</a> when she has no Muslim walī. Confirm your case with a scholar or imam you trust. Read our dedicated guide on <a class="text-ultra underline" href="/muslim-marriage-app-for-reverts/">Muslim Matching for reverts and new Muslims</a>.`],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-canada/",
      crumb: "Muslim marriage app Canada",
      faqHeading: "Questions about the Canada Muslim marriage app",
      spot: "money_canada",
      eyebrow: "Canada · Halal Nikah",
      title: "Muslim Marriage App Canada: Compatibility First, No Chat",
      desc: "Looking for a halal Muslim marriage app in Canada? Muslim Matching has no photos and no private chat: five written stages, then her wali's number.",
      h1: "Muslim marriage app Canada: compatibility first, no photos or open chat",
      lead: "Nearly 1.8 million Muslims live across Toronto, Montréal, Ottawa, Vancouver, Calgary and Edmonton. Muslim Matching gives Canadian Muslims a calm, modest written path to her walī with zero face photos or endless texting.",
      img1: "01-browse",
      alt1: "Browsing eyeless profiles on Muslim Matching with roots, languages and deen first",
      img2: "game-wali",
      alt2: "The walī handoff step in Muslim Matching after completing all five written stages",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a Muslim marriage app available across Canada (Ontario, Quebec, Alberta, British Columbia and all provinces) on ${platforms}. It uses drawn eyeless avatars with no profile photos, has zero private chat or calls, runs five structured written question stages on a 24-hour clock, and shares her walī's phone number when both confirm yes. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why Canadian Muslims want a structured alternative to photo apps</h2>
<p>According to the 2021 Statistics Canada Census, <strong>1,775,715 Muslims</strong> live in Canada (4.9% of the population), led by Greater Toronto (626,010), Montréal (365,670), Ottawa-Gatineau (114,780), Vancouver (110,645), Calgary (100,825) and Edmonton (86,120). Across both English-speaking and French-speaking Canadian Muslim communities, practising singles often struggle with photo privacy and months wasted in open chat. See our full <a href="/blog/muslim-population-canada/">Muslim population in Canada breakdown</a>.</p>
<ul>
  <li><strong>Available in English, French, Arabic &amp; Urdu:</strong> Muslim Matching runs in many languages with one-tap bio translation, making it easy for bilingual Canadian families across Ontario, Quebec and Alberta.</li>
  <li><strong>Built for inter-city clarity:</strong> before two families arrange flights between Toronto, Calgary or Montréal, both sides answer five written stages on relocation, work, children, prayer and <a href="/mahr-calculator/">mahr</a>.</li>
  <li><strong>No photos and no private chat:</strong> every profile uses an eyeless avatar and every written answer is checked before sending.</li>
</ul>

<h2>How Muslim Matching works for Canadian singles</h2>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="How Muslim Matching works in Canada">
  <table class="cmp cmp-3">
    <caption class="sr-only">How Muslim Matching works in Canada</caption>
    <thead><tr><th scope="col">Step</th><th scope="col">What happens</th><th scope="col">Included free?</th></tr></thead>
    <tbody>
      <tr><th scope="row">Browse</th><td>Browse eyeless profiles showing country, deen, roots and languages (5 requests every 12 hours)</td><td>Yes (Premium adds 25/12h, more filters &amp; incoming requests)</td></tr>
      <tr><th scope="row">5 written stages</th><td>Each side picks 3 questions per round for the other across deal breakers, worldview, marriage, lifestyle and next steps</td><td>Yes, on every mutual match</td></tr>
      <tr><th scope="row">Walī handoff</th><td>If both confirm yes after stage 5, the brother receives her walī's number</td><td>Yes</td></tr>
    </tbody>
  </table>
</div>

<h2>Honest note on Canadian member size</h2>
<p>Muslim Matching is newer and smaller than giant photo-swipe apps. You are more likely to see nearby profiles in Toronto, Montréal, Ottawa and Calgary than in smaller Canadian towns, so it helps to keep local masjid matchmakers and your family network in the search too. See all apps side by side on our <a href="/compare-muslim-marriage-apps/">Muslim marriage apps comparison</a>.</p>

<h2>Canadian Muslim resources &amp; tools</h2>
<ul>
  <li><a href="/blog/muslim-population-canada/">Muslim population in Canada (105 cities &amp; provinces)</a></li>
  <li><a href="/ramadan-2027/toronto/">Ramadan 2027 Toronto</a> · <a href="/ramadan-2027/montreal/">Montreal</a> · <a href="/ramadan-2027/ottawa/">Ottawa</a> · <a href="/ramadan-2027/calgary/">Calgary</a> · <a href="/ramadan-2027/edmonton/">Edmonton</a></li>
  <li>Free tools: <a href="/mahr-calculator/">Mahr calculator</a> · <a href="/nikah-readiness-quiz/">Nikah readiness quiz</a> · <a href="/blog/muslim-marriage-cv/">Marriage CV maker</a></li>
  <li>Also see: <a href="/muslim-marriage-app-usa/">Muslim marriage app USA</a> and <a href="/muslim-marriage-app-uk/">Muslim marriage app UK</a>.</li>
</ul>`,
      faq: [
        ["Does Muslim Matching support French for Muslims in Quebec and Montréal?", "Yes. Muslim Matching works in many languages, including French, English, Arabic and Urdu, and member bios include one-tap translation."],
        ["Can Canadian Muslims match with practising spouses in the US or UK?", "Yes. Profiles show country of residence and Stage 1 (Deal breakers) covers relocation and hijra upfront so both sides agree early."],
        ["Is Muslim Matching free to use in Canada?", "Browsing, sending 5 requests every 12 hours, completing all five written stages on a mutual match and reaching her walī's number are free. Premium is optional."],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-australia/",
      crumb: "Muslim marriage app Australia",
      faqHeading: "Questions about the Australia Muslim marriage app",
      spot: "money_australia",
      eyebrow: "Australia · Halal Nikah",
      title: "Muslim Marriage App Australia: Halal Nikah Without Chat",
      desc: "Looking for a halal Muslim marriage app in Australia? Muslim Matching skips photos and private chat: five written stages on deal breakers, then her wali.",
      h1: "Muslim marriage app Australia: modest vetting without photos or chat",
      lead: "Over 813,000 Muslims live across Sydney, Melbourne, Perth, Brisbane and Adelaide, mostly in close-knit communities where privacy matters. Muslim Matching keeps photos and private chat out of your marriage search.",
      img1: "03-full-profile",
      alt1: "Full Muslim Matching profile showing roots, prayer practice and life goals without a face photo",
      img2: "game-ask",
      alt2: "Choosing written marriage questions in Muslim Matching across five stages",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a Muslim marriage app available across Australia (NSW, Victoria, WA, Queensland, South Australia and ACT) on ${platforms}. Every profile uses an eyeless avatar with zero face photos, there is no open chat or calling, matches complete five written question stages starting with deal breakers, and the brother receives her walī's number once both say yes. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why Australian Muslims care deeply about privacy &amp; structure</h2>
<p>In the 2021 ABS Census, <strong>813,392 Muslims</strong> lived in Australia (3.2% of the country), with nearly three in four living in Sydney (329,566) and Melbourne (258,250), alongside growing communities in Perth (62,899), Brisbane (46,604) and Adelaide (38,597). Because Australian Muslim communities are tight-knit, many sisters avoid uploading photos on public apps. See our full <a href="/blog/muslim-population-australia/">Muslim population in Australia breakdown</a>.</p>
<ul>
  <li><strong>Zero profile photos:</strong> browse eyeless avatars built from real look facts, with no face pictures exposed to local circles.</li>
  <li><strong>Clear written answers across interstate distances:</strong> whether you are vetting someone in Western Sydney, Northern Melbourne, Perth or Brisbane, both sides answer five written stages before families invest in travel.</li>
  <li><strong>24-hour response clock:</strong> stops drifting and moves matches directly to her <a href="/blog/what-is-a-wali/">walī</a>.</li>
</ul>

<h2>How Muslim Matching works for Australian brothers and sisters</h2>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="How Muslim Matching works in Australia">
  <table class="cmp cmp-3">
    <caption class="sr-only">How Muslim Matching works in Australia</caption>
    <thead><tr><th scope="col">Step</th><th scope="col">What happens</th><th scope="col">Included free?</th></tr></thead>
    <tbody>
      <tr><th scope="row">Browse</th><td>Browse eyeless profiles showing country, deen, roots and languages (5 requests every 12 hours)</td><td>Yes (Premium adds 25/12h, more filters &amp; incoming requests)</td></tr>
      <tr><th scope="row">5 written stages</th><td>Each side picks 3 questions per round for the other on deal breakers, deen, roles, lifestyle and next steps</td><td>Yes, on every mutual match</td></tr>
      <tr><th scope="row">Walī handoff</th><td>When both confirm yes after stage 5, the brother receives her walī's phone number</td><td>Yes</td></tr>
    </tbody>
  </table>
</div>

<h2>Honest note on Australian member size</h2>
<p>Muslim Matching is a new, smaller app compared with established global photo apps. Right now you will see fewer local Australian profiles than on a giant app, so we recommend running Muslim Matching alongside your local Sydney, Melbourne, Perth or Brisbane masjid networks. Compare options honestly on our <a href="/compare-muslim-marriage-apps/">Muslim marriage apps comparison</a>.</p>

<h2>Australian Muslim guides &amp; tools</h2>
<ul>
  <li><a href="/blog/muslim-population-australia/">Muslim population in Australia (cities &amp; 202 council areas)</a></li>
  <li><a href="/ramadan-2027/sydney/">Ramadan 2027 Sydney</a> · <a href="/ramadan-2027/melbourne/">Melbourne</a> · <a href="/ramadan-2027/perth/">Perth</a> · <a href="/ramadan-2027/brisbane/">Brisbane</a></li>
  <li>Free tools: <a href="/mahr-calculator/">Mahr calculator</a> · <a href="/nikah-readiness-quiz/">Nikah readiness quiz</a> · <a href="/iddah-calculator/">Iddah calculator</a></li>
  <li>Also see: <a href="/muslim-marriage-app-uk/">Muslim marriage app UK</a> and <a href="/muslim-marriage-app-canada/">Muslim marriage app Canada</a>.</li>
</ul>`,
      faq: [
        ["Does Muslim Matching work across Sydney, Melbourne, Perth, Brisbane and Adelaide?", IOS_LIVE ? "Yes. Anyone 18+ across Australia can use Muslim Matching on iPhone, Android or in any browser at app.muslim-matching.com." : "Yes. Anyone 18+ across Australia can use Muslim Matching on Android or in any mobile or desktop browser at app.muslim-matching.com."],
        ["Does Muslim Matching show my suburb or exact city in Australia?", "No. The app asks for country only and never tracks GPS location, protecting your privacy in close-knit local communities."],
        ["Is Muslim Matching free to start in Australia?", "Yes. Browsing, 5 requests every 12 hours, all five written stages on a mutual match and reaching her walī's number are free. Premium is optional."],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-no-chat/",
      crumb: "Muslim marriage app with no chat",
      faqHeading: "Questions about a Muslim marriage app with no chat",
      spot: "money_nochat",
      eyebrow: "No Open Chat · End the Talking Stage",
      title: "Muslim Marriage App With No Chat: End the Talking Stage",
      desc: "Done with months of halal-branded texting that goes nowhere? Muslim Matching has zero chat or calls: five written question stages, then her wali.",
      h1: "A Muslim marriage app with no chat: end the talking stage for good",
      lead: "Open chat is where practising Muslims lose months to emotional attachment, dry small talk and ghosting. Muslim Matching removes chat and calls completely so every match answers real marriage questions and reaches a clear decision.",
      img1: "game-map",
      alt1: "Five structured vetting stages replacing open chat in Muslim Matching",
      img2: "game-notes",
      alt2: "Color-coded written answer notes in Muslim Matching for reviewing compatibility",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a Muslim marriage app built with zero private chat, zero voice notes and zero video calls. Instead of an open chat box, every match progresses through five written question stages (deal breakers, worldview, marriage views, lifestyle, next steps) on a 24-hour move clock, ending with her walī's phone number when both confirm yes. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why open chat ruins halal marriage searches</h2>
<p>Most practising Muslims do not fail to get married because they cannot send messages. They burn out because open chat rewards daily texting ("how was your day?") while letting both sides avoid hard deal breakers for months, opening the door to <a href="/glossary/fitna/">fitna</a> and attachment before her <a href="/blog/what-is-a-wali/">walī</a> even knows the other person exists. Private chat is a door of its own. Shaykh al-Fawzan says correspondence between a man and a woman <a href="https://al-fatawa.com/fatwa/1061673">without her walī is haram</a>, because it leads to evil.</p>
<ul>
  <li><strong>No chat box exists in the product:</strong> you cannot drift into private messaging because there is no free-form chat feature to turn on.</li>
  <li><strong>Each side picks 3 questions per round:</strong> you choose from gender-specific marriage question banks (or write your own) for your match to answer, and you never answer your own questions.</li>
  <li><strong>Automated safety check on every reply:</strong> phone numbers, links, flirting and off-app meet-up plans are blocked before an answer is delivered.</li>
  <li><strong>24-hour move clock:</strong> if someone stops engaging, the match closes automatically instead of dragging on for weeks.</li>
</ul>

<h2>Open chat apps vs Muslim Matching's 5 written stages</h2>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="Open chat apps compared with Muslim Matching's written stages">
  <table class="cmp cmp-3">
    <caption class="sr-only">Open chat apps compared with Muslim Matching's written stages</caption>
    <thead><tr><th scope="col">Feature</th><th scope="col">Open-chat marriage apps</th><th scope="col">Muslim Matching (no chat)</th></tr></thead>
    <tbody>
      <tr><th scope="row">Messaging</th><td>Unlimited private text, voice notes &amp; video calls</td><td>No chat, no voice notes, no calls: written Q&amp;A stages only</td></tr>
      <tr><th scope="row">Deal breakers</th><td>Often avoided for weeks to keep chat polite</td><td>Forced into Stage 1 before anything else</td></tr>
      <tr><th scope="row">Accountability</th><td>Easy to ghost or juggle 10 casual chats</td><td>24-hour clock per move; private rating notes</td></tr>
      <tr><th scope="row">End point</th><td>Unclear; many chats fade out after months</td><td>Brother receives her walī's number after stage 5</td></tr>
    </tbody>
  </table>
</div>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching is designed for practising brothers and sisters who want to decide fast and modestly without chatting, face photos or small talk. Browsing, five requests every 12 hours, all five written stages on a mutual match and reaching her walī's number are free; Premium is optional.</p>
<p>Muslim Matching has no free-form messaging, no calls and no photos, so it is not for you if you want those. See our honest side-by-side <a href="/compare-muslim-marriage-apps/">comparison of 9 Muslim marriage apps</a>.</p>

<h2>Tools &amp; guides to prepare before vetting</h2>
<ul>
  <li><a href="/nikah-readiness-quiz/">Take the 2-minute nikah readiness quiz</a> · <a href="/mahr-calculator/">Mahr calculator</a></li>
  <li><a href="/muslim-marriage-app-for-single-parents/">Muslim marriage app for single parents</a> · <a href="/iddah-calculator/">Islamic iddah calculator</a></li>
  <li><a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage in Islam</a></li>
  <li><a href="/muslim-marriage-app-no-photos/">Muslim marriage app without photos</a> · <a href="/muslim-marriage-app-with-wali/">Muslim marriage app with a walī</a></li>
  <li><a href="/halal-dating/">What to do instead of halal dating</a> · <a href="/glossary/khalwah/">Khalwah in Islam</a></li>
</ul>`,
      faq: [
        ["How do you actually get to know someone without private chat?", "Through five focused written stages: deal breakers, worldview, marriage views, lifestyle and next steps. Each round you pick 3 specific questions for the other person to answer, read their written replies, and rate them privately before deciding to involve her walī."],
        ["Can we ask follow-up questions if an answer needs clarity?", "Yes. At the end of a round you can choose one more round of 3 questions inside the same stage before moving on to the next stage."],
        ["What happens if someone tries to sneak their phone number or Instagram into an answer?", "Every written answer is checked before delivery; phone numbers, links, flirting and off-app meet-up plans are blocked automatically."],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-for-practising-muslims/",
      crumb: "App for practising Muslims",
      faqHeading: "Questions about marriage apps for practising Muslims",
      spot: "money_practising",
      eyebrow: "Strictly Modest · Sunnah-Minded",
      title: "Muslim Marriage App for Practising Muslims | Muslim Matching",
      desc: "A modest marriage app built for practising Muslims: no face photos, no private chat, five written stages on deen and deal breakers, then her wali.",
      h1: "A marriage app built for practising Muslims",
      lead: "Most marriage apps copy Western dating apps and slap a crescent on top. Muslim Matching removes photos, calls and open chat completely so practising brothers and sisters can vet for nikah with haya.",
      img1: "01-browse",
      alt1: "Browsing eyeless avatars and deen details on Muslim Matching without photos",
      img2: "game-ask",
      alt2: "Picking three written deen and deal-breaker questions on Muslim Matching",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a marriage app built specifically for practising Muslims aged 18 and over on ${platforms}. It removes public profile photos, voice calls and free-form chat altogether, guiding matches through five structured written stages (deal breakers, worldview, marriage views, lifestyle and next steps) before sharing her walī's phone number when both confirm yes. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why practising Muslims leave mainstream marriage apps</h2>
<p>Practising Muslims who guard their gaze and avoid <a href="/glossary/khalwah/">khalwah</a> (being alone with someone who is not mahram) rarely feel comfortable on apps built around face photos and private messaging. Muslim Matching redesigns the product from Islamic modesty up rather than bolting optional blur filters onto a dating app.</p>
<ul>
  <li><strong>Guard your gaze from screen one:</strong> every profile uses a drawn, eyeless avatar showing faith practice, salah consistency, languages, roots and covering/beard basics instead of photos.</li>
  <li><strong>Deen and worldview in writing:</strong> Stage 2 asks directly about five daily prayers, scholars followed, non-mahram limits and avoiding riba.</li>
  <li><strong>No private chat or secret numbers:</strong> automated checks block phone numbers, social handles, flirting and off-app meet-up plans. The only number the app shares is her <a href="/blog/what-is-a-wali/">walī</a>'s.</li>
</ul>

<h2>How Muslim Matching compares for practising singles</h2>
<p>Unlike photo-first apps that monetize long chat threads, Muslim Matching replaces profile photos and private messaging with eyeless avatars, five structured written stages starting with deal breakers, and a handoff to her walī at stage 5 so practising singles decide clearly and modestly.</p>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="Comparison for practising Muslims">
  <table class="cmp cmp-3">
    <caption class="sr-only">Comparison of casual apps and Muslim Matching for practising Muslims</caption>
    <thead><tr><th scope="col">Area</th><th scope="col">Photo-first apps</th><th scope="col">Muslim Matching</th></tr></thead>
    <tbody>
      <tr><th scope="row">Photos</th><td>Selfies and photo galleries drive likes</td><td>Zero photos; drawn eyeless avatars only</td></tr>
      <tr><th scope="row">Conversation</th><td>Unlimited 1-on-1 chat, voice notes &amp; video</td><td>No chat; 5 structured written Q&amp;A stages</td></tr>
      <tr><th scope="row">Deal breakers</th><td>Often hidden behind weeks of small talk</td><td>Asked first in Stage 1 (polygyny, hijra, children, mahr)</td></tr>
      <tr><th scope="row">Family role</th><td>Walī optional or added late</td><td>The final step: brother gets her walī's number</td></tr>
    </tbody>
  </table>
</div>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching fits practising brothers and sisters who prioritize prayer, haya and family involvement over looks-first browsing. Browsing, five requests every 12 hours, all five written stages on a mutual match and reaching her walī's number are free; Premium is optional.</p>
<p>Muslim Matching has no face photos, no chat and no calls, so it is not for you if you want those. Read <a href="/compare-muslim-marriage-apps/">how 9 Muslim marriage apps compare</a> and <a href="/is-muslim-matching-legit/">who runs Muslim Matching</a>.</p>

<h2>Tools &amp; guides for practising Muslims preparing for nikah</h2>
<ul>
  <li><a href="/nikah-question-generator/">Halal marriage question generator (5 stages)</a> · <a href="/nikah-checklist/">Nikah checklist</a></li>
  <li><a href="/wali-intro-template/">Walī introduction message builder</a> · <a href="/mahr-calculator/">Mahr calculator</a></li>
  <li><a href="/muslim-marriage-app-for-hijabi-niqabi/">Muslim marriage app for hijabi &amp; niqabi sisters</a> · <a href="/muslim-marriage-app-with-wali/">Muslim marriage app with a walī</a></li>
  <li><a href="/dua-for-marriage/">Authentic Qur'an duas for marriage</a> · <a href="/glossary/">Islamic marriage glossary</a></li>
</ul>`,
      faq: [
        ["Does Muslim Matching allow any profile photos?", "No. Neither brothers nor sisters upload face photos. Every profile uses an eyeless drawn avatar so both sides focus on deen, character and family alignment first."],
        ["When do we see each other in person?", "After both people finish all five written stages and confirm yes, the brother receives her walī's phone number. The families then arrange a proper, chaperoned Islamic meeting (nazrah) offline."],
        ["Is Muslim Matching free for practising singles?", "Browsing, five requests every 12 hours, completing all five written stages on a mutual match and unlocking her walī's number are free. Optional Premium adds incoming-request visibility and more requests, and sisters who genuinely cannot afford Premium have an in-app option."],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-for-hijabi-niqabi/",
      crumb: "App for hijabi & niqabi sisters",
      faqHeading: "Questions from hijabi &amp; niqabi sisters",
      spot: "money_hijabi_niqabi",
      eyebrow: "Modesty First · Zero Photos",
      title: "Muslim Marriage App for Hijabi & Niqabi Sisters (No Photos)",
      desc: "Built for hijabi and niqabi sisters who refuse to post photos online: eyeless avatars, private hair/skin toggle, no chat, 5 written stages, then your wali.",
      h1: "A marriage app where hijabi and niqabi sisters never upload a photo",
      lead: "You should not have to choose between guarding your hijab or niqab and searching seriously for a righteous husband. On Muslim Matching there is no photo upload anywhere in the app.",
      img1: "03-full-profile",
      alt1: "A sister's modest profile on Muslim Matching using an eyeless avatar with zero photos",
      img2: "game-wali",
      alt2: "Final stage on Muslim Matching revealing her wali's contact number only after both confirm yes",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a Muslim marriage app built with zero photo uploads on ${platforms}, making it a natural fit for hijabi and niqabi sisters. Every member appears as a drawn, eyeless avatar, sisters can hide hair and skin details until matched, there is no private chat or video calling, and her walī's number is shared only when both confirm yes after five written stages. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why photo-blur apps still fail modest sisters</h2>
<p>Even on apps that offer a "blur photo" toggle, sisters routinely face instant unblur requests, screenshots saved without consent, and algorithms that bury profiles without clear selfies. Muslim Matching solves the problem structurally: photos do not exist in the product at all.</p>
<ul>
  <li><strong>Zero face photos ever:</strong> you cannot be pressured to unblur or send selfies because there is no photo upload or image chat feature in the app.</li>
  <li><strong>Extra privacy toggle for sisters:</strong> keep hair and skin details hidden on your drawn avatar until a mutual match unlocks full profiles.</li>
  <li><strong>No private chat or voice notes:</strong> every interaction happens through five written Q&amp;A stages where each side picks 3 questions for the other to answer, checked automatically for flirting or contact details.</li>
  <li><strong>Your walī stays protected:</strong> her walī's phone number is never visible on public profiles and is revealed only after both people complete stage 5 and say yes.</li>
</ul>

<h2>How hijabi and niqabi sisters vet safely step by step</h2>
<p>Muslim Matching protects hijabi and niqabi sisters at every step by removing photo uploads, voice calls and open chat completely. Brothers see only an eyeless drawn avatar and written answers across five structured stages, and her walī's phone number is shared only when both confirm yes at stage 5.</p>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="Privacy protection for hijabi and niqabi sisters on Muslim Matching">
  <table class="cmp cmp-3">
    <caption class="sr-only">Privacy protection for hijabi and niqabi sisters on Muslim Matching</caption>
    <thead><tr><th scope="col">Step</th><th scope="col">What brothers see</th><th scope="col">How your privacy stays intact</th></tr></thead>
    <tbody>
      <tr><th scope="row">Browsing</th><td>Eyeless avatar, deen, roots, languages, basic life facts</td><td>Zero photos, zero real phone number, optional hair/skin privacy</td></tr>
      <tr><th scope="row">Stages 1 to 5</th><td>Written answers to 3 questions per round on a 24h clock</td><td>No open chat, no voice calls, automated check blocks flirting/links</td></tr>
      <tr><th scope="row">Stage 5 yes</th><td>Her walī's phone number only</td><td>Her father or walī vets the brother before any chaperoned family meeting</td></tr>
    </tbody>
  </table>
</div>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching is built for hijabi, jilbabi and niqabi sisters who want to screen practising brothers on deen, character and deal breakers without exposing their face or phone number online. Browsing, five requests every 12 hours, all five written stages and reaching your walī step are free; sisters who genuinely cannot afford optional Premium also have a free in-app option.</p>
<p>Because Muslim Matching is newer than large photo apps, smaller cities can still have fewer nearby brothers, so pairing it with your local masjid network or family contacts is wise. Read <a href="/for-sisters/">our sisters guide</a> and <a href="/safety/">how safety works</a>.</p>

<h2>Helpful tools &amp; guides for sisters</h2>
<ul>
  <li><a href="/wali-intro-template/">Walī introduction &amp; proposal message builder</a> · <a href="/for-walis/">Shareable page for your father or walī</a></li>
  <li><a href="/nikah-question-generator/">Halal marriage question generator</a> · <a href="/nikah-checklist/">Nikah preparation checklist</a></li>
  <li><a href="/mahr-calculator/">Mahr calculator</a> · <a href="/muslim-marriage-app-for-practising-muslims/">App for practising Muslims</a></li>
  <li><a href="/muslim-marriage-app-for-reverts/">Guide for revert sisters</a> · <a href="/blog/first-meeting-for-marriage/">First chaperoned meeting guide</a></li>
</ul>`,
      faq: [
        ["Can a niqabi sister use Muslim Matching without uploading any photo?", "Yes. Nobody uploads a photo on Muslim Matching, not for verification display and not on profiles. Everyone uses a drawn, eyeless avatar."],
        ["Can a brother see my walī's phone number just by matching with me?", "No. Your walī's phone number stays hidden through browsing and all five written stages. It is shared only if both of you finish stage 5 and explicitly confirm yes."],
        ["Is there a free option for sisters who cannot afford Premium?", "Yes. The core path from browsing through 5 requests every 12 hours, all five written stages and the walī step is free for everyone, and sisters who genuinely cannot afford optional Premium have an in-app option."],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-europe/",
      crumb: "Muslim marriage app Europe",
      faqHeading: "Questions about Muslim marriage in Europe",
      spot: "money_europe",
      eyebrow: "European Muslims · Many Languages",
      title: "Halal Muslim Marriage App Europe: No Photos, Many Languages",
      desc: "Halal Muslim marriage app for European Muslims in France, Germany, Netherlands, Belgium, Sweden, Austria, Switzerland & Ireland. No photos, many languages.",
      h1: "A halal Muslim marriage app built for European Muslims",
      lead: "Whether you live in Paris, Berlin, Frankfurt, Amsterdam, Brussels, Stockholm, Munich, Vienna, Zurich or Dublin, Muslim Matching lets you vet seriously in many languages with no photos, no chat and your walī at the end.",
      img1: "01-browse",
      alt1: "Browsing European Muslim profiles on Muslim Matching without photos",
      img2: "game-map",
      alt2: "Five-stage written vetting map on Muslim Matching for European Muslims",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a free-to-start halal marriage app available across Europe on ${platforms} in many languages (including English, French, German, Turkish, Arabic, Urdu, Indonesian and Spanish). Instead of looks-first photo browsing or endless private chat, matches complete five structured written stages starting with deal breakers before the brother receives her walī's phone number. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why European Muslims struggle on mainstream apps</h2>
<p>Muslims across Western and Central Europe often navigate cross-border searches, language differences between generations, and dating-style apps that feel out of step with Islamic family values. Muslim Matching focuses on practising singles across Europe who want structured written clarity before involving families.</p>
<ul>
  <li><strong>8 built-in languages:</strong> use the app comfortably in English, French, German, Turkish, Arabic, Urdu, Indonesian or Spanish.</li>
  <li><strong>Cross-border deal breakers first:</strong> Stage 1 covers relocation, hijra, living near parents, children and <a href="/blog/mahr-islam/">mahr</a> early so you do not waste months with someone who will never move countries.</li>
  <li><strong>Modest privacy in close-knit European communities:</strong> no face photos on public profiles and no private chat history floating around.</li>
</ul>

<h2>How Muslim Matching works across Europe</h2>
<p>Muslim Matching supports European singles in many languages (including English, French, German, Turkish, Arabic, Urdu, Indonesian and Spanish) while putting cross-border relocation and family deal breakers into Stage 1, protecting local privacy with eyeless avatars, and handing off to her walī after Stage 5.</p>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="Muslim Matching features for European Muslims">
  <table class="cmp cmp-3">
    <caption class="sr-only">Muslim Matching features for European Muslims</caption>
    <thead><tr><th scope="col">Need in Europe</th><th scope="col">Typical photo-chat apps</th><th scope="col">Muslim Matching</th></tr></thead>
    <tbody>
      <tr><th scope="row">Languages</th><td>Mostly English-only prompts</td><td>many languages, including French, German, Turkish &amp; Arabic</td></tr>
      <tr><th scope="row">Relocation / country</th><td>Left vague for months of chat</td><td>Asked directly in Stage 1 deal breakers</td></tr>
      <tr><th scope="row">Community privacy</th><td>Photos visible to local acquaintances</td><td>Zero photos; drawn eyeless avatars only</td></tr>
      <tr><th scope="row">Walī involvement</th><td>Often awkward to introduce late</td><td>Stage 5 handoff: brother gets her walī's number</td></tr>
    </tbody>
  </table>
</div>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching fits practising European Muslims who want structured written vetting and family involvement without face photos or chatting. Browsing, five requests every 12 hours, all five written stages and the walī step are free; Premium is optional.</p>
<p>Because Muslim Matching is newer than large international apps, smaller European towns may still have fewer local profiles, so consider searching across neighbouring EU countries or pairing it with your local masjid network. Also see our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a> and <a href="/compare-muslim-marriage-apps/">9-app comparison</a>.</p>

<h2>European Ramadan 2027 timetables &amp; marriage tools</h2>
<ul>
  <li>Ramadan 2027 city timetables: <a href="/ramadan-2027/paris/">Paris</a>, <a href="/ramadan-2027/berlin/">Berlin</a>, <a href="/ramadan-2027/frankfurt/">Frankfurt</a>, <a href="/ramadan-2027/munich/">Munich</a>, <a href="/ramadan-2027/amsterdam/">Amsterdam</a>, <a href="/ramadan-2027/brussels/">Brussels</a>, <a href="/ramadan-2027/stockholm/">Stockholm</a>, <a href="/ramadan-2027/vienna/">Vienna</a>, <a href="/ramadan-2027/zurich/">Zurich</a> &amp; <a href="/ramadan-2027/dublin/">Dublin</a></li>
  <li><a href="/mahr-calculator/">Mahr calculator (EUR supported)</a> · <a href="/nikah-checklist/">Nikah preparation checklist</a></li>
  <li><a href="/nikah-question-generator/">Halal marriage question generator</a> · <a href="/wali-intro-template/">Walī introduction message builder</a></li>
  <li><a href="/muslim-population-world/">World Muslim population hub</a> · <a href="/glossary/">Islamic marriage glossary</a></li>
</ul>`,
      faq: [
        ["Which European languages does Muslim Matching support?", "Muslim Matching supports many languages, including English, French, German, Turkish, Arabic, Urdu, Indonesian and Spanish."],
        ["Can I match with Muslims in neighbouring European countries?", "Yes. You can filter and match across borders, and Stage 1 deal breakers let both people clarify relocation and living arrangements right at the start."],
        ["Does a masjid nikah count as a legal marriage in Europe?", "In most European countries (including France, Germany, the Netherlands, Belgium, Austria and Switzerland), a civil marriage at the municipality is legally required separately from or prior to a religious nikah. Always check your local municipal law."],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-professionals/",
      crumb: "App for Muslim professionals",
      faqHeading: "Questions from busy Muslim professionals",
      spot: "money_professionals",
      eyebrow: "Doctors · Engineers · Founders · Lawyers",
      title: "Muslim Marriage App for Practising Professionals | Muslim Matching",
      desc: "Built for busy Muslim doctors, engineers, lawyers and professionals who refuse to waste evenings in endless chat. 5 written stages, 24h clock, then her wali.",
      h1: "A Muslim marriage app that respects a professional's time",
      lead: "When you work demanding hours as a doctor, engineer, lawyer, teacher or founder, spending three months texting someone who won't commit is exhausting. Vet deal breakers in writing on a 24-hour clock, then the brother gets her walī's number.",
      img1: "game-notes",
      alt1: "Structured private rating notes comparing written answers on Muslim Matching",
      img2: "game-map",
      alt2: "Five structured vetting stages on Muslim Matching with a 24-hour move clock",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a structured Muslim marriage app for busy practising professionals aged 18 and over on ${platforms}. It eliminates endless small talk, looks-first photo browsing and chronic ghosting by replacing chat with five focused written question stages on a 24-hour move clock, private good/neutral/bad answer notes, and a direct handoff to her walī's phone number once both confirm yes. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why busy Muslim professionals burn out on standard apps</h2>
<p>Practising professionals rarely lack ambition; they lack spare hours to nurse ten lukewarm chat threads that fizzle out the moment marriage timeline, relocation, children or household roles come up. Muslim Matching replaces the talking stage with a clear, time-boxed decision process.</p>
<ul>
  <li><strong>Asynchronous written rounds:</strong> answer three meaningful questions thoughtfully when your shift or workday ends, instead of being chained to real-time texting.</li>
  <li><strong>24-hour move clock:</strong> every turn has a 24-hour deadline, filtering out low-effort browsers automatically without awkward chasing.</li>
  <li><strong>Private structured rating notes:</strong> rate every written reply good, neutral or bad across all five stages so you review facts clearly before calling her walī.</li>
  <li><strong>Total workplace discretion:</strong> zero public face photos means colleagues, patients or clients will never stumble across your profile photos online.</li>
</ul>

<h2>Endless texting vs structured 5-stage vetting</h2>
<p>Muslim Matching saves busy doctors, engineers, lawyers and founders dozens of wasted hours by replacing open chat with five time-boxed written stages on a 24-hour move clock, private good/neutral/bad answer notes, and zero public face photos so workplace privacy stays completely protected.</p>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="Endless texting compared with structured vetting for busy professionals">
  <table class="cmp cmp-3">
    <caption class="sr-only">Endless texting compared with structured vetting for busy professionals</caption>
    <thead><tr><th scope="col">Factor</th><th scope="col">Typical photo-chat apps</th><th scope="col">Muslim Matching</th></tr></thead>
    <tbody>
      <tr><th scope="row">Time cost</th><td>Weeks of daily small talk before real questions</td><td>5 focused written stages, finishable in days</td></tr>
      <tr><th scope="row">Workplace privacy</th><td>Public selfies visible to anyone nearby</td><td>Zero photos; drawn eyeless avatars only</td></tr>
      <tr><th scope="row">Ghosting</th><td>Threads sit dead for days with no closure</td><td>24-hour turn clock keeps momentum real</td></tr>
      <tr><th scope="row">Decision clarity</th><td>Scattered chat history and emotion</td><td>Color-coded private notes across all 5 stages</td></tr>
    </tbody>
  </table>
</div>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching fits practising Muslim professionals who value discretion, honesty and structured vetting over volume browsing. Browsing, five requests every 12 hours, all five written stages on a mutual match and reaching her walī's number are free; optional Premium adds incoming-request visibility and more requests.</p>
<p>Muslim Matching is not a degree-gated directory, and it has no video calls, no chat and no photos. It is not for you if you want those. See our <a href="/compare-muslim-marriage-apps/">9-app comparison</a> and <a href="/muslim-marriage-over-30/">guide for Muslims over 30</a>.</p>

<h2>Time-saving tools &amp; guides for professionals</h2>
<ul>
  <li><a href="/nikah-question-generator/">Halal marriage question generator (build your 15-question list)</a></li>
  <li><a href="/nikah-checklist/">Interactive nikah preparation checklist</a> · <a href="/wali-intro-template/">Walī introduction message builder</a></li>
  <li><a href="/mahr-calculator/">Mahr calculator</a> · <a href="/nikah-readiness-quiz/">2-minute nikah readiness quiz</a></li>
  <li><a href="/muslim-marriage-app-no-chat/">Muslim marriage app with no chat</a> · <a href="/muslim-marriage-app-usa/">USA</a> · <a href="/muslim-marriage-app-uk/">UK</a> · <a href="/muslim-marriage-app-canada/">Canada</a></li>
</ul>`,
      faq: [
        ["Will coworkers, patients or clients see my photos on Muslim Matching?", "No. Nobody uploads face photos on Muslim Matching. Every member uses a drawn, eyeless avatar, protecting your privacy at work and in your local community."],
        ["How much time does a round take if I work long shifts?", "Each round is just 3 written questions with a 24-hour window to reply, taking roughly 5 to 10 focused minutes per day with zero pressure to stay glued to live chat."],
        ["Is Muslim Matching only for doctors or specific degrees?", "No. Muslim Matching is open to all practising Muslims aged 18 and over from every background, and its structured written format is especially popular with busy professionals who value clarity and time."],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-for-brothers/",
      crumb: "Muslim marriage app for brothers",
      faqHeading: "Questions from Muslim brothers",
      spot: "money_brothers",
      eyebrow: "For Practising Brothers",
      title: "Muslim Marriage App for Brothers: No Photos, Then Her Wali",
      desc: "Built for practising Muslim men ready for nikah: zero face photos so you guard your gaze, no time-wasting chat, 5 written stages, then call her wali.",
      h1: "A Muslim marriage app built for practising brothers",
      lead: "Lowering your gaze while searching on selfie-heavy apps is exhausting, and endless texting with people who are not ready to involve their father wastes months. Vet clearly in five written stages, then call her walī.",
      img1: "01-browse",
      alt1: "Browsing eyeless profiles on Muslim Matching without photos so brothers guard their gaze",
      img2: "game-wali",
      alt2: "Receiving her wali's phone number after completing all five stages on Muslim Matching",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a halal marriage app for practising Muslim brothers aged 18 and over on ${platforms}. Every profile uses a drawn, eyeless avatar so brothers can lower their gaze while screening deen, family background and deal breakers across five written stages before receiving her walī's phone number when both confirm yes. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why practising brothers switch away from selfie-and-chat apps</h2>
<p>Many sincere Muslim men want to marry soon, provide <a href="/glossary/nafaqah/">nafaqah</a> honourably and step into <a href="/glossary/qiwamah/">qiwamah</a>, yet mainstream apps trap them in photo galleries and open chat threads that stall before family ever hears about them. Muslim Matching removes photos and open messaging altogether so every match moves straight to real compatibility.</p>
<ul>
  <li><strong>Guard your gaze from the first screen:</strong> browse drawn, eyeless avatars paired with real facts (salah, covering, languages, roots, education and life goals) instead of endless selfies.</li>
  <li><strong>No guessing her intentions:</strong> sisters on Muslim Matching actively choose a path with no photos that leads to their walī, cutting out casual attention-seekers.</li>
  <li><strong>Direct handoff to her father or walī:</strong> once both people confirm yes after Stage 5, you receive her walī's phone number so you can call him honourably and arrange a proper <a href="/glossary/nazrah/">nazrah</a> meeting.</li>
</ul>

<h2>Selfie apps vs Muslim Matching for brothers</h2>
<p>Muslim Matching gives brothers a calm, structured way to evaluate deen, household expectations and marriage readiness without compromising haya or burning hours in chat. Both sides pick 3 written questions per round on a 24-hour move clock before involving her walī.</p>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="Selfie apps compared with Muslim Matching for brothers">
  <table class="cmp cmp-3">
    <caption class="sr-only">Selfie apps compared with Muslim Matching for brothers</caption>
    <thead><tr><th scope="col">Factor</th><th scope="col">Photo-first apps</th><th scope="col">Muslim Matching (for brothers)</th></tr></thead>
    <tbody>
      <tr><th scope="row">Guarding the gaze</th><td>Constant feed of non-mahram photos</td><td>Zero photos; drawn eyeless avatars only</td></tr>
      <tr><th scope="row">Time efficiency</th><td>Weeks of texting before checking deal breakers</td><td>Stage 1 covers deal breakers immediately on a 24h clock</td></tr>
      <tr><th scope="row">Walī involvement</th><td>Often delayed or avoided</td><td>Stage 5: brother gets her walī's phone number</td></tr>
      <tr><th scope="row">Honour &amp; clarity</th><td>Ambiguous talking stages</td><td>AI-checked written Q&amp;A, then her walī’s contact unlocks</td></tr>
    </tbody>
  </table>
</div>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching fits practising brothers ready to step up, answer hard questions honestly in writing and speak directly with a sister's walī. Browsing, five requests every 12 hours, all five written stages on a mutual match and unlocking her walī's number are free; optional Premium adds incoming-request visibility and more requests.</p>
<p>Muslim Matching has no face photos, no chat and no calls, so it is not for you if you want those. Read <a href="/for-brothers/">how Muslim Matching works for brothers</a>, <a href="/compare-muslim-marriage-apps/">our 9-app comparison</a> and <a href="/blog/how-to-find-a-muslim-wife/">how to find a practising Muslim wife</a>.</p>

<h2>Tools &amp; guides for brothers preparing for nikah</h2>
<ul>
  <li><a href="/tools/">All free pre-marriage tools &amp; calculators</a> · <a href="/for-brothers/">For brothers overview</a></li>
  <li><a href="/wali-intro-template/">How to message her father or walī (templates)</a> · <a href="/nikah-budget-calculator/">Debt-free nikah &amp; walimah budget calculator</a></li>
  <li><a href="/mahr-calculator/">Mahr calculator (Sunnah silver weight)</a> · <a href="/islamic-marriage-compatibility-quiz/">12 marriage deal-breaker check</a></li>
  <li><a href="/zakat-calculator/">Private Zakat calculator</a> · <a href="/for-walis/">Guide for walīs and families</a></li>
  <li><a href="/sunni-muslim-marriage-app/">Sunni Muslim marriage app</a> · <a href="/muslim-marriage-app-for-practising-muslims/">App for practising Muslims</a></li>
</ul>`,
      faq: [
        ["When does a brother see what a sister looks like?", "Muslim Matching has no profile photos. After both people complete all five written stages and confirm yes, you receive her walī's phone number so both families can arrange a proper, chaperoned Islamic meeting (nazrah)."],
        ["How many requests can a brother send for free?", "Every member can browse profiles, send 5 requests every 12 hours, complete all five written stages on any mutual match and unlock her walī's phone number for free. Optional Premium raises the limit to 25 requests every 12 hours and unlocks extra features."],
        ["What should I say when I contact her walī for the first time?", `Keep it brief, humble and clear: greet him with As-salamu alaykum, state your name and intentions, and ask for a 10-minute call at his convenience. Use our free <a class="text-ultra underline" href="/wali-intro-template/">walī introduction message builder</a>.`],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-for-single-parents/",
      crumb: "Muslim marriage app for single parents",
      faqHeading: "Questions from single Muslim parents",
      spot: "money_single_parents",
      eyebrow: "Single Mothers &amp; Fathers",
      title: "Muslim Marriage App for Single Parents | Muslim Matching",
      desc: "A dignified marriage app for single Muslim mothers and fathers: zero public photos, children & custody deal breakers in Stage 1, no chat, then the wali.",
      h1: "A Muslim marriage app built with single parents in mind",
      lead: "When you are raising children, you cannot afford months of careless texting or putting photos online where your family's privacy is exposed. Put children, custody and family values into Stage 1 before anything else.",
      img1: "game-map",
      alt1: "Five-stage vetting map in Muslim Matching putting deal breakers first for single parents",
      img2: "game-notes",
      alt2: "Private rating notes helping single Muslim parents compare written answers clearly",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a private, no-photo marriage app for practising Muslims aged 18 and over, including single Muslim mothers and single fathers, on ${platforms}. Every profile uses an eyeless avatar, there is no open chat, and Stage 1 puts parenting, children, living arrangements and timeline in writing before her walī's phone number is shared. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why single Muslim parents need deal breakers before emotion</h2>
<p>Single mothers and fathers frequently experience matches who say they are open to children during casual texting, only to back out weeks later when real co-parenting schedules, schooling or family acceptance come up. Muslim Matching forces honest written clarity right at Stage 1 so you protect your time, your heart and your children's peace.</p>
<ul>
  <li><strong>Complete family discretion:</strong> zero public face photos means neighbours, ex-in-laws or school parents will never screenshot your profile online.</li>
  <li><strong>Parenting &amp; home realities upfront:</strong> ask directly about welcoming children, custody rhythms, <a href="/glossary/nafaqah/">nafaqah</a> and extended-family acceptance in Stage 1.</li>
  <li><strong>Fits a parent's real schedule:</strong> answer 3 focused written questions within a 24-hour window after the kids are asleep, without being glued to live chat.</li>
</ul>

<h2>How single parents vet safely on Muslim Matching</h2>
<p>Muslim Matching replaces high-volume photo browsing with five structured written stages, private good/neutral/bad notes, and automated safety checks that block phone numbers and off-app meet-ups. When both sides confirm yes, the brother gets her walī's number.</p>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="How single Muslim parents vet safely on Muslim Matching">
  <table class="cmp cmp-3">
    <caption class="sr-only">How single Muslim parents vet safely on Muslim Matching</caption>
    <thead><tr><th scope="col">Priority for parents</th><th scope="col">Typical photo-chat apps</th><th scope="col">Muslim Matching</th></tr></thead>
    <tbody>
      <tr><th scope="row">Children's privacy</th><td>Public photos &amp; open profile visibility</td><td>Zero photos; drawn eyeless avatars only</td></tr>
      <tr><th scope="row">Kids &amp; custody clarity</th><td>Often glossed over during casual chat</td><td>Written directly into Stage 1 deal breakers</td></tr>
      <tr><th scope="row">Time commitment</th><td>Hours of evening messaging</td><td>3 written questions per round on a 24h clock</td></tr>
      <tr><th scope="row">Family protection</th><td>Direct phone/meeting pressure</td><td>Walī's number shared only after Stage 5 yes</td></tr>
    </tbody>
  </table>
</div>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching fits single Muslim mothers and fathers who want a calm, dignified, family-involved remarriage without photo galleries or a talking stage. Browsing, five requests every 12 hours, all five written stages and the walī step are free, and sisters who genuinely cannot afford optional Premium have an in-app option.</p>
<p>Because Muslim Matching is newer than large photo apps, some local areas may still have fewer nearby matches, so keeping your family and your local masjid network in the search makes sense. Also see our <a href="/divorced-muslim-marriage-app/">divorced &amp; widowed Muslim marriage guide</a> and <a href="/iddah-calculator/">iddah calculator</a>.</p>

<h2>Tools &amp; guides for remarriage with children</h2>
<ul>
  <li><a href="/islamic-marriage-compatibility-quiz/">12 marriage deal-breaker check</a> · <a href="/nikah-nama-conditions-builder/">Nikah nama conditions builder</a></li>
  <li><a href="/iddah-calculator/">Islamic iddah waiting-period calculator</a> · <a href="/marrying-a-divorced-muslim/">Marrying a divorced Muslim</a> · <a href="/glossary/khula/">Khula</a> · <a href="/glossary/talaq/">Talaq</a></li>
  <li><a href="/muslim-marriage-over-30/">Muslim marriage over 30</a> · <a href="/muslim-marriage-app-with-wali/">Muslim marriage app with a walī</a></li>
  <li><a href="/wali-intro-template/">Walī introduction message builder</a> · <a href="/nikah-checklist/">Interactive nikah checklist</a></li>
</ul>`,
      faq: [
        ["Can a single mother use Muslim Matching without showing her photo?", "Yes. Nobody uploads a photo anywhere in Muslim Matching, protecting your dignity and your children's privacy."],
        ["Should I finish my iddah before starting to search for remarriage?", `Yes. Wait until your <a class="text-ultra underline" href="/iddah-calculator/">iddah</a> waiting period is completely finished before accepting marriage proposals or contracting a new nikah.`],
        ["Is Muslim Matching free for single mothers who cannot afford Premium?", "The core path (browsing, 5 requests every 12 hours, all five written stages and reaching the walī step) is free for everyone, and sisters who genuinely cannot afford optional Premium have a free in-app option."],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-for-students/",
      crumb: "Muslim marriage app for students",
      faqHeading: "Questions from Muslim students &amp; young singles",
      spot: "money_students",
      eyebrow: "University &amp; Young Adults (18+)",
      title: "Muslim Marriage App for Students & Young Adults (18+)",
      desc: "Seeking early halal nikah during university? Free core vetting on Muslim Matching: no photos, no campus fitna, 5 written stages, then her wali's number.",
      h1: "A halal marriage app for Muslim students seeking early nikah",
      lead: "Waiting until thirty is not the only path. If you are 18 or older and want to protect your deen through a simple, modest nikah instead of campus fitna, vet honestly in writing and involve both families from the start.",
      img1: "game-ask",
      alt1: "Picking three written marriage questions on Muslim Matching for young Muslim adults",
      img2: "03-full-profile",
      alt2: "Profile showing faith practice, studies and background without a photo on Muslim Matching",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a free-to-start halal marriage app for practising Muslim students and young adults aged 18 and over on ${platforms}. Browsing profiles, sending five requests every 12 hours, completing all five written vetting stages and unlocking her walī's phone number are free, with zero profile photos and zero private chat. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why young Muslims struggle with modern marriage apps</h2>
<p>Muslim university students who want to marry young face two roadblocks: dating-style apps full of casual browsers who have no intention of calling a father, and high paywalls designed for older earners. Muslim Matching keeps the entire core path from first request to her <a href="/blog/what-is-a-wali/">walī</a> free while filtering strictly for marriage intent.</p>
<ul>
  <li><strong>Avoid campus <a href="/glossary/fitna/">fitna</a> &amp; secret chats:</strong> no profile photos, no DMs and no talking stage.</li>
  <li><strong>Honest financial &amp; study alignment upfront:</strong> Stage 1 and Stage 4 let you align clearly on finishing degrees, modest living (<a href="/nikah-budget-calculator/">debt-free nikah budget</a>), student debt and parents' expectations before getting attached.</li>
  <li><strong>Parents respect structure:</strong> showing your father or walī five stages of calm written answers proves you are approaching marriage maturely.</li>
</ul>

<h2>Casual student apps vs Muslim Matching</h2>
<p>Muslim Matching helps Muslim students aged 18+ move from shared Islamic values to real family introductions without spending months in ambiguous campus chats or paying to message a mutual match.</p>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="Casual apps compared with Muslim Matching for Muslim students">
  <table class="cmp cmp-3">
    <caption class="sr-only">Casual apps compared with Muslim Matching for Muslim students</caption>
    <thead><tr><th scope="col">Area</th><th scope="col">Casual photo apps</th><th scope="col">Muslim Matching (18+)</th></tr></thead>
    <tbody>
      <tr><th scope="row">Seriousness</th><td>Mixed dating &amp; casual chatting</td><td>Written marriage vetting only, ending at her walī</td></tr>
      <tr><th scope="row">Student budget</th><td>Key steps locked behind paid tiers</td><td>Browse, 5 requests/12h, all 5 stages &amp; walī step free</td></tr>
      <tr><th scope="row">Campus privacy</th><td>Selfies visible to classmates</td><td>Zero photos; drawn eyeless avatars only</td></tr>
      <tr><th scope="row">Study &amp; money plan</th><td>Avoided until late</td><td>Clarified clearly in written stages before families meet</td></tr>
    </tbody>
  </table>
</div>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching fits practising Muslim students aged 18 and older who have genuine readiness (or a concrete near-term plan) for nikah and are willing to involve their families. Browsing, five requests every 12 hours, all five stages on a mutual match and unlocking her walī's number are free.</p>
<p>If you are under 18, only browsing out of curiosity, or years away from being willing to speak to a sister's walī, wait until you are genuinely ready for marriage. Check your readiness first with our <a href="/nikah-readiness-quiz/">2-minute nikah readiness quiz</a>.</p>

<h2>Tools &amp; guides for young Muslims planning a simple nikah</h2>
<ul>
  <li><a href="/nikah-readiness-quiz/">2-minute nikah readiness quiz</a> · <a href="/nikah-budget-calculator/">Simple debt-free nikah budget planner</a></li>
  <li><a href="/islamic-marriage-compatibility-quiz/">12 marriage deal-breaker check</a> · <a href="/nikah-checklist/">Interactive nikah checklist</a></li>
  <li><a href="/wali-intro-template/">How to introduce a vetted match to your parents/walī</a> · <a href="/for-walis/">Shareable page for parents</a></li>
  <li><a href="/muslim-marriage-app-for-brothers/">Guide for brothers</a> · <a href="/muslim-marriage-app-for-hijabi-niqabi/">Guide for hijabi &amp; niqabi sisters</a></li>
</ul>`,
      faq: [
        ["What is the minimum age to use Muslim Matching?", "You must be at least 18 years old to create an account on Muslim Matching."],
        ["Can a student afford Muslim Matching?", "Yes. Browsing, sending 5 requests every 12 hours, matching mutually, completing all five written stages and receiving her walī's phone number are free. Optional Premium is never required to get married through the app."],
        ["How do I convince my parents I am serious about marrying young?", "Show maturity through preparation: keep your search modest, pray istikhāra, clarify your financial and study plan honestly, and tell your parents from the start. A sister can show her walī our For Walīs guide."],
      ],
      ctaSub,
    },
    {
      path: "/sunni-muslim-marriage-app/",
      crumb: "Sunni Muslim marriage app",
      faqHeading: "Questions about Sunni Muslim marriage vetting",
      spot: "money_sunni",
      eyebrow: "Qur'an &amp; Sunnah Focus",
      title: "Sunni Muslim Marriage App: Modest, No Photos, No Chat",
      desc: "A marriage app built around orthodox Sunni principles: zero profile photos, no private chat, Stage-2 worldview & scholars vetting, then her wali.",
      h1: "A marriage app built around Sunni Islamic marriage principles",
      lead: "Mainstream apps ignore the basic Islamic guardrails of lowering the gaze, avoiding khalwah and involving the bride's walī. Muslim Matching builds those principles straight into the app.",
      img1: "03-full-profile",
      alt1: "Profile on Muslim Matching showing sect, salah and Islamic practice without photos",
      img2: "game-map",
      alt2: "Five structured vetting stages on Muslim Matching including Worldview and Deal breakers",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a modest Muslim marriage app on ${platforms} that leads to her walī and is aligned with orthodox Islamic marriage guardrails: zero face photos, zero private chat or calls, profile visibility on sect and salah habits, five written vetting stages including worldview and scholars followed, and her walī's phone number shared only when both confirm yes. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>How Muslim Matching respects Sunni marriage guardrails</h2>
<p>In Sunni jurisprudence, a valid <a href="/blog/what-is-nikah/">nikah</a> centres on honesty, modesty (<a href="/glossary/haya/">haya</a>), free consent, <a href="/blog/mahr-islam/">mahr</a>, witnesses and the bride's <a href="/blog/what-is-a-wali/">walī</a>, while guarding against pre-marital <a href="/glossary/fitna/">fitna</a>. Muslim Matching removes the dating-app mechanics that clash with those limits.</p>
<ul>
  <li><strong>Clear faith &amp; worldview alignment:</strong> profiles show sect and prayer habits, and Stage 2 asks directly about scholars followed, hadith acceptance, Islamic learning and non-mahram limits.</li>
  <li><strong>No photos and no private chat:</strong> eyeless avatars protect modesty for both brothers and sisters; automated checks block flirting, contact numbers and plans to meet. Private chat is a door of its own. Shaykh al-Fawzan says correspondence between a man and a woman <a href="https://al-fatawa.com/fatwa/1061673">without her walī is haram</a>, because it leads to evil.</li>
  <li><strong>It ends with her walī:</strong> the app never substitutes for family; when both people say yes after Stage 5, the brother calls her walī to arrange a proper chaperoned <a href="/glossary/nazrah/">nazrah</a>.</li>
</ul>

<h2>Sunni marriage guardrails: typical apps vs Muslim Matching</h2>
<p>Muslim Matching aligns every product screen with modest Islamic courtship so practising Sunni Muslims can vet compatibility thoroughly before families meet, without compromising their deen.</p>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="Sunni marriage guardrails on Muslim Matching">
  <table class="cmp cmp-3">
    <caption class="sr-only">Sunni marriage guardrails on Muslim Matching</caption>
    <thead><tr><th scope="col">Islamic guardrail</th><th scope="col">Standard marriage apps</th><th scope="col">Muslim Matching</th></tr></thead>
    <tbody>
      <tr><th scope="row">Lowering the gaze</th><td>Photo galleries drive matching</td><td>Zero photos; drawn eyeless avatars only</td></tr>
      <tr><th scope="row">No private chat or calls</th><td>Unlimited private 1-on-1 chat &amp; calls</td><td>No chat; 5 written Q&amp;A stages checked for adab</td></tr>
      <tr><th scope="row">Deen &amp; manhaj clarity</th><td>Short bio tags only</td><td>Dedicated Stage 2 Worldview written questions</td></tr>
      <tr><th scope="row">Walī involvement</th><td>Optional or ignored</td><td>Stage 5: brother gets her walī's phone number</td></tr>
    </tbody>
  </table>
</div>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching fits practising Sunni brothers and sisters who want structured marriage vetting grounded in modesty, honest deen questions and real family involvement. Browsing, five requests every 12 hours, all five written stages and reaching her walī's number are free; Premium is optional.</p>
<p>Muslim Matching is open to all practising Muslims aged 18+, and profiles display sect clearly so every member chooses their own fit. Muslim Matching has no photo directory, no chat and no calls, so it is not for you if you want those. Read <a href="/blog/shiite-muslim-vs-sunni/">Sunni and Shia overview</a> and <a href="/compare-muslim-marriage-apps/">our 9-app comparison</a>.</p>

<h2>Sunnah marriage guides &amp; tools</h2>
<ul>
  <li><a href="/mahram-checker/">Interactive Islamic mahram checker</a> · <a href="/glossary/nazrah/">Nazrah (halal viewing) rules</a></li>
  <li><a href="/glossary/haya/">Haya in marriage search</a> · <a href="/glossary/istisharah/">Istisharah &amp; istikhāra</a></li>
  <li><a href="/islamic-marriage-compatibility-quiz/">12 marriage deal-breaker check</a> · <a href="/nikah-question-generator/">5-stage halal question generator</a></li>
  <li><a href="/muslim-marriage-app-for-practising-muslims/">App for practising Muslims</a> · <a href="/muslim-marriage-app-for-brothers/">Guide for brothers</a></li>
</ul>`,
      faq: [
        ["Can I filter or see a member's sect and prayer consistency on Muslim Matching?", "Yes. Profiles display sect, salah habits, roots, languages and modest profile details without photos, and Stage 2 lets you ask specific written questions about scholars, Islamic learning and daily practice."],
        ["Does Muslim Matching support traditional Islamic marriage roles?", "Yes. Stage 3 and Stage 4 directly cover qiwamah (household leadership and responsibility), nafaqah (financial provision), family expectations and children's upbringing so both spouses align before nikah."],
        ["Are nikah mut'ah or casual arrangements allowed on Muslim Matching?", "No. Muslim Matching is strictly for permanent Islamic nikah with walī involvement."],
      ],
      ctaSub,
    },
    {
      path: "/muslim-marriage-app-middle-east/",
      crumb: "Muslim marriage app Middle East",
      faqHeading: "Questions about Muslim marriage in the Middle East &amp; GCC",
      spot: "money_middle_east",
      eyebrow: "UAE · Saudi · Qatar · Kuwait · GCC",
      title: "Muslim Marriage App in UAE, Saudi & GCC | Muslim Matching",
      desc: "A modest marriage app for Muslims in Dubai, Abu Dhabi, Riyadh, Jeddah, Doha, Kuwait, Muscat, Manama & Amman. Arabic & English, no photos, no chat.",
      h1: "A modest Muslim marriage app for the Middle East and GCC",
      lead: "Whether you are a local resident or expat professional in Dubai, Abu Dhabi, Riyadh, Jeddah, Doha, Kuwait City, Muscat, Manama or Amman, vet seriously in Arabic, English or Urdu with zero photos and full family respect.",
      img1: "01-browse",
      alt1: "Modest eyeless profiles on Muslim Matching for Muslims across the UAE, Saudi Arabia and GCC",
      img2: "game-wali",
      alt2: "Wali phone number handoff in Muslim Matching respecting Middle Eastern family traditions",
      introAnswer: `<p class="!mt-0"><strong>Short answer:</strong> Muslim Matching is a free-to-start halal marriage app available across the UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, Jordan and Egypt on ${platforms} in many languages, including Arabic, English, Urdu and Turkish. It uses eyeless avatars with zero profile photos, no private chat, five written vetting stages, and hands over to her walī once both confirm yes. Updated ${UPDATED_HUMAN}.</p>`,
      sections: `
<h2>Why GCC &amp; Middle East residents prefer no photos and a path to her walī</h2>
<p>Across the Gulf and Middle East, family honour, community privacy and expat mobility make public selfie-based dating apps unacceptable for most practising families. Muslim Matching keeps profiles modest and photo-free while letting both sides check relocation, family expectations and <a href="/blog/mahr-islam/">mahr</a> clearly in writing.</p>
<ul>
  <li><strong>Complete modesty &amp; family respect:</strong> zero face photos online, zero chats, and a handoff to her father or <a href="/blog/what-is-a-wali/">walī</a> after Stage 5.</li>
  <li><strong>Built for expat &amp; cross-border clarity:</strong> whether you live in Dubai, Riyadh, Doha or plan future hijra, Stage 1 puts country of residence, family visits and long-term plans on the table immediately.</li>
  <li><strong>Works in Arabic, English, Urdu &amp; 5 more languages:</strong> switch app language effortlessly across 8 supported languages.</li>
</ul>

<h2>How Muslim Matching fits Middle Eastern &amp; GCC families</h2>
<p>Muslim Matching combines the family dignity of traditional introductions with structured written compatibility checks, protecting privacy across tight-knit Gulf communities while saving families months of mismatched meetings.</p>
<p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
<div class="cmp-wrap" tabindex="0" role="region" aria-label="Muslim Matching features for Middle East and GCC families">
  <table class="cmp cmp-3">
    <caption class="sr-only">Muslim Matching features for Middle East and GCC families</caption>
    <thead><tr><th scope="col">Need in the GCC</th><th scope="col">Mainstream photo apps</th><th scope="col">Muslim Matching</th></tr></thead>
    <tbody>
      <tr><th scope="row">Privacy &amp; honour</th><td>Public photos visible locally</td><td>Zero photos; drawn eyeless avatars only</td></tr>
      <tr><th scope="row">Languages</th><td>Often English-only prompts</td><td>Arabic, English, Urdu, Turkish, French, German, Spanish &amp; Indonesian</td></tr>
      <tr><th scope="row">Expat relocation</th><td>Unclear for weeks</td><td>Asked directly in Stage 1 deal breakers</td></tr>
      <tr><th scope="row">Family step</th><td>Informal messaging</td><td>Brother receives her walī's number after Stage 5 yes</td></tr>
    </tbody>
  </table>
</div>

<h2>Who Muslim Matching is for, and who it is not for</h2>
<p>Muslim Matching fits practising Arab, South Asian and international Muslim singles living in the UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, Jordan and Egypt who want structured marriage vetting with full family involvement. Browsing, five requests every 12 hours, all five written stages and the walī step are free; Premium is optional.</p>
<p>Because Muslim Matching is newer than large global apps, some Gulf cities may still have a growing member pool, so combining it with family introductions and masjid networks is smart. See <a href="/compare-muslim-marriage-apps/">how 9 Muslim marriage apps compare</a> and <a href="/muslim-marriage-app-professionals/">our professionals guide</a>.</p>

<h2>Middle East Ramadan &amp; Eid 2027 timetables &amp; tools</h2>
<ul>
  <li>Ramadan 2027 timetables: <a href="/ramadan-2027/dubai/">Dubai</a>, <a href="/ramadan-2027/abu-dhabi/">Abu Dhabi</a>, <a href="/ramadan-2027/riyadh/">Riyadh</a>, <a href="/ramadan-2027/jeddah/">Jeddah</a>, <a href="/ramadan-2027/makkah/">Makkah</a>, <a href="/ramadan-2027/madinah/">Madinah</a>, <a href="/ramadan-2027/doha/">Doha</a>, <a href="/ramadan-2027/kuwait-city/">Kuwait City</a>, <a href="/ramadan-2027/muscat/">Muscat</a>, <a href="/ramadan-2027/manama/">Manama</a>, <a href="/ramadan-2027/amman/">Amman</a> &amp; <a href="/ramadan-2027/cairo/">Cairo</a></li>
  <li><a href="/eid-al-fitr-2027/dubai/">Eid al-Fitr 2027 in Dubai</a> · <a href="/mahr-calculator/">Mahr calculator (SAR, AED, QAR supported)</a></li>
  <li><a href="/zakat-calculator/">Zakat calculator (SAR &amp; AED)</a> · <a href="/nikah-budget-calculator/">Nikah &amp; walimah budget calculator</a></li>
  <li><a href="/wali-intro-template/">Walī introduction message builder</a> · <a href="/mahram-checker/">Islamic mahram checker</a></li>
</ul>`,
      faq: [
        ["Is Muslim Matching available in Arabic?", "Yes. Muslim Matching works in many languages, including Arabic, English, Urdu, Turkish, Indonesian, French, Spanish and German."],
        ["Can expats in Dubai, Riyadh or Doha match with Muslims in the UK, US or home countries?", "Yes. You can filter by location and background, and Stage 1 deal breakers immediately clarify relocation and long-term living plans."],
        ["Are profile photos ever shown on Muslim Matching?", "No. Nobody uploads face photos on Muslim Matching. Every member uses a drawn, eyeless avatar, and families arrange offline meetings once both people confirm yes at Stage 5."],
      ],
      ctaSub,
    },
  ];
}

export function moneyPages({ SITE, IOS_LIVE, APP_SCHEMA, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand, IMG }) {
  return buildPages(IOS_LIVE).map((p) => ({
    path: p.path,
    title: p.title,
    description: p.desc,
    priority: "0.9",
    schema: [
      ORG_SCHEMA,
      APP_SCHEMA,
      articleSchema(p.h1, p.path, UPDATED, p.desc),
      faqSchema(p.faq),
      breadcrumbSchema(p.crumb, p.path),
    ],
    body: `${pageHero({ eyebrow: p.eyebrow, h1: p.h1, lead: p.lead, spot: p.spot + "_hero" })}

<section class="wrap mt-12 grid lg:grid-cols-[1.45fr_1fr] gap-12 items-start">
  <div class="prose-page max-w-2xl min-w-0" data-reveal>
    ${p.introAnswer}
    ${p.sections}
  </div>
  <div class="mx-auto w-full max-w-[290px] space-y-6 lg:sticky lg:top-24" data-reveal="2">
    <div class="phone">${IMG(p.img1, p.alt1)}</div>
    <div class="phone hidden lg:block">${IMG(p.img2, p.alt2)}</div>
  </div>
</section>

<div class="mt-20"></div>
${faqBlock(p.faq, { heading: p.faqHeading })}
${ctaBand(p.spot + "_footer", "Start vetting the halal way today", p.ctaSub)}`,
  }));
}
