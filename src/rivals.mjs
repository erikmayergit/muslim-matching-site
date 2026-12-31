// "[app] alternative" pages (19 Dec 2026, Erik: "wheres my competitor pages?").
// One page per app people search for, plus Muzz vs Salams. Rules:
// - facts only, each with a link to that app's own page, store page or a news report,
// - a rival's features are plain facts with sources. No sentence recommends a chat or photo app, or a chat
//   her walī reads, as a good way (Erik, 30 Dec 2026, L-86). No attacks, no logos, no invented numbers,
// - we have not tested the apps as members, and the page says so,
// - our US Premium prices appear only on /faq/ and /is-muslim-matching-legit/, not on rival pages.
// Recheck every few months and change CHECKED.
import { IOS_LIVE, PLATFORM_FREE } from "./layout.mjs";
const CHECKED = "19 December 2026";
const MZ = "https://muzz.com/us/en";
const AS = (c, id) => `https://apps.apple.com/${c}/app/id${id}`;

export const RIVAL_LINKS = [
  ["Muzz", "/muzz-alternative/"],
  ["Salams", "/salams-alternative/"],
  ["SingleMuslim", "/singlemuslim-alternative/"],
  ["Muslima", "/muslima-alternative/"],
  ["Sunnah Match", "/sunnah-match-alternative/"],
  ["Pure Matrimony", "/pure-matrimony-alternative/"],
  ["Half Our Deen", "/half-our-deen-alternative/"],
  ["buzzArab", "/buzzarab-alternative/"],
];

const OURS = {
  owner: "Boring Businesses, LLC, a small company in Delaware, USA",
  members: "New and small. Fewer people near you than on a big app.",
  photos: "You never upload a photo. Everyone has a drawn, eyeless figure.",
  chat: "No open chat, no calls. Five stages of guided written Q&amp;A checked by AI before delivery.",
  wali: "The brother receives her walī's number only after both confirm yes.",
  free: "Browsing, 5 requests every 12 hours, all five stages and the walī step.",
  paid: "Premium is optional.",
};

export function rivalPages({ src, table, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const muzzSite = src(MZ + "/", "Muzz"), muzzGB = src(AS("gb", "969997496"), "App Store"), muzzUS = src(AS("us", "969997496"), "App Store");
  const salUS = src(AS("us", "965359176"), "App Store");
  const smGB = src(AS("gb", "1116597910"), "App Store");
  const muUS = src(AS("us", "1580680952"), "App Store"), muSite = src("https://www.muslima.com/", "Muslima");
  const snHow = src("https://www.sunnahmatch.com/how-it-works", "Sunnah Match"), snPrice = src("https://www.sunnahmatch.com/pricing", "Sunnah Match prices"), snFaq = src("https://www.sunnahmatch.com/faqs", "Sunnah Match FAQ");
  const pmApp = src("https://purematrimony.com/muslim-marriage-app", "Pure Matrimony"), pmGB = src(AS("gb", "1132189906"), "App Store");
  const hodFaq = src("https://www.halfourdeen.com/faq", "Half Our Deen FAQ"), hod = src("https://www.halfourdeen.com/", "Half Our Deen");
  const bzSite = src("https://www.buzzarab.com/", "buzzArab"), bzUS = src(AS("us", "911410294"), "App Store"), love = src("https://www.lovehabibi.com/", "LoveHabibi");

  const R = {
    muzz: {
      owner: `Muzz Ltd. It says it is Muslim-owned. ${muzzUS}`,
      members: `20 million, by its own count. ${muzzUS}`,
      photos: `Yes. Women can blur theirs, men can't. ${src(MZ + "/help/safety-and-privacy/why-cant-i-blur-my-photos-on-my-muzz-profile/", "Muzz help")}`,
      chat: `Yes, after a match. Voice and video calls too. ${muzzUS}`,
      wali: `Optional. Chaperone mode emails him the chats once a week. ${src(MZ + "/help/muzz-101/how-do-i-include-a-chaperone-on-muzz/", "Muzz help")}`,
      free: `Matching and chatting. ${muzzUS}`,
      paid: `Gold. The UK App Store lists it from £14.99 to £34.99, and doesn't say for how long each one runs. ${muzzGB}`,
    },
    salams: {
      owner: `Match Group, which also runs OkCupid. ${salUS}`,
      members: `Over 6 million in its App Store text. Its website says 3.8 million. ${salUS}, ${src("https://www.salams.app/", "Salams")}`,
      photos: `Yes. Screenshots are blocked. ${salUS}`,
      chat: `Yes, after both swipe right. ${salUS}`,
      wali: `Its store text asks “Require a Wali or Just Muslim?”. The store page and the website do not say how a walī takes part. ${salUS}`,
      free: `Its store page says the main features are free. It also lists unlimited messages and matches. ${salUS}`,
      paid: `Gold and Diamond. The US App Store lists one week of Gold at $19.99 and one month at $19.99 or $34.99. ${salUS}`,
    },
    sunnah: {
      owner: `Muslim Matrimony Co Ltd, since 2017. ${src(AS("gb", "1547984105"), "App Store")}, ${snHow}`,
      members: `"Thousands", in its App Store text. ${src(AS("gb", "1547984105"), "App Store")}`,
      photos: `None now. Photo sharing is marked "coming soon". ${snFaq}`,
      chat: `Yes, with a time limit. ${src(AS("gb", "1547984105"), "App Store")}`,
      wali: `A woman records his details before she accepts a request. He can be invited to read along. ${snHow}`,
      free: `A profile, browsing, and replies to requests you receive. ${snPrice}`,
      paid: `£24.99 a month for 10 requests a month, or £249 once for unlimited requests (UK website). ${snPrice}`,
    },
    pure: {
      owner: `TSQ Media Ltd, Bradford, since 2010. ${pmApp}`,
      members: `Over 400,000 have joined, by its own count. ${pmApp}`,
      photos: `Yes. You decide who can see them. ${pmApp}`,
      chat: `Yes. ${pmApp}`,
      wali: `Optional. He can be in the conversation from the first message. ${pmApp}`,
      free: `The download and a profile. ${pmApp}`,
      paid: `The UK App Store lists one month from £12.99 to £18.99, and 12 months from £59.99 to £89.99. ${pmGB}`,
    },
    single: {
      owner: `Single Muslim Limited. It says it is run by Muslims. ${smGB}`,
      members: `Over 2 million, by its own count. ${smGB}`,
      photos: `Yes, with a photo gallery. ${smGB}`,
      chat: `Yes. Sending, reading and replying are part of the paid plan. ${smGB}`,
      wali: `We found nothing about a walī on its App Store page. ${smGB}`,
      free: `A profile and search. ${smGB}`,
      paid: `1 month £29.99, 6 months £59.99, 12 months £119.99. ${smGB}`,
    },
    muslima: {
      owner: `Cupid Media, Australia, which runs over 30 dating sites. ${muSite}`,
      members: `7.5 million, by its own count. ${muSite}`,
      photos: `Yes. ${muSite}`,
      chat: `Yes. ${muUS}`,
      wali: `We found nothing about a walī on its home page or App Store page. ${muUS}`,
      free: `Joining and a profile. ${muSite}`,
      paid: `The US App Store lists one month of Gold at $35.99 and Platinum at $40.99. Three months of Gold is $69.99. ${muUS}`,
    },
    hod: {
      owner: `Half Our Deen, run by Muslims, since 2010. ${hodFaq}`,
      members: `No number given. Most are in the USA, the UK and Canada. ${hodFaq}`,
      photos: `Yes. You choose who sees which photo, and only members can see profiles. ${hod}`,
      chat: `Yes, between members. ${hodFaq}`,
      wali: `A parent or guardian can run the profile for a son or daughter, with a tag that says so. ${hodFaq}`,
      free: `No free plan and no trial. ${hodFaq}`,
      paid: `$19 a month, $39 for 3 months or $84 a year. Event tickets cost extra. ${hodFaq}`,
    },
    buzz: {
      owner: `Buzzmedia Inc. ${bzUS}`,
      members: `Over 420,000, by its own count. ${bzSite}`,
      photos: `Yes, with a photo gallery. ${bzSite}`,
      chat: `Yes, with free voice calls and photo messages. ${bzUS}`,
      wali: `We found nothing about a walī on its home page or App Store page. ${bzSite}`,
      free: `Joining, searching and messages. ${bzSite}`,
      paid: `Hiding the ads is $44.99 and profile verification $2.99 on the US App Store. ${bzUS}`,
    },
  };
  const LABELS = [["owner", "Who runs it"], ["members", "Members"], ["photos", "Photos"], ["chat", "Private chat"], ["wali", "The walī"], ["free", "Free"], ["paid", "Paid"]];
  const duo = (a, an, b, bn, cap) => table(["", an, bn], LABELS.map(([k, l]) => ({ name: l, cells: [a[k], b[k]] })), cap);
  const a = (href, t) => `<a href="${href}">${t}</a>`;
  const CMP = "/compare-muslim-marriage-apps/";
  const byline = `<p class="!mt-0 !text-sm">By the Muslim Matching team. Checked on ${CHECKED}. We make one of the apps on this page, so each fact about the other app has a link to its source.</p>`;
  const method = `<h2>How we checked</h2><p>We read the app's own website, help pages and store page on ${CHECKED}. We didn't test it as members. Where we found nothing, we say so. Prices change, so look at the price in the app before you pay.</p><p>Do you work there and see a mistake? Write to <a href="mailto:support@muslim-matching.com">support@muslim-matching.com</a> and we'll correct it.</p>`;

  const P = [
    {
      key: "muzz", name: "Muzz", path: "/muzz-alternative/",
      title: "Muzz Alternative: Photos, Chat, Wali and Cost Compared",
      desc: "Looking for a Muzz alternative? See what Muzz has and what it costs, next to an app with no photos and no chat that leads to her wali.",
      h1: "Looking for a Muzz alternative?",
      lead: "Muzz is the biggest of the apps we compared. It has photos and private chat. If those two are what you'd like to leave, try Muslim Matching, which is ours. It has no photos, no chat and no calls, and far fewer people.",
      body: `<h2>What Muzz has</h2>
<p>Muzz is the biggest one, with 20 million members by its own count. You can match and chat without paying, and a woman can blur her photos. It also checks each profile with a selfie. It has photos, private chat, and voice and video calls.</p>
<h2>What people want to change</h2>
<ul>
  <li><strong>You don't want your face online.</strong> On Muzz a man can't blur his photos. Muslim Matching has no photos at all, only avatars.</li>
  <li><strong>You're tired of chats that go nowhere.</strong> On Muslim Matching there is no open chat. Each side picks 3 written questions per round for the other to answer, starting with deal breakers, checked by AI before delivery.</li>
  <li><strong>You want it to go through her walī.</strong> On Muzz he gets the chats by email once a week, if you turn that on. The chat itself is between the two. On Muslim Matching there is no chat. When both say yes, the brother gets her walī's number and calls him.</li>
  <li><strong>You want to meet in person.</strong> On Muslim Matching the brother gets her walī's number when both say yes. The meeting is then with her walī or mahram in the room.</li>
  <li><strong>You compare it with Salams.</strong> Salams works in a similar way, with photos and private chat. Here is ${a("/muzz-vs-salams/", "Muzz and Salams side by side")}.</li>
</ul>
<h2>What Muslim Matching does not have</h2>
<p>No photos, no chat and no calls. It is also new and small, so you will find far fewer people than on Muzz.</p>`,
      faq: [
        ["Is Muzz free?", "You can make a profile, match and chat for free. Muzz Gold is the paid plan. It gives you more likes a day, a weekly boost and must-have filters. The UK App Store lists Gold from £14.99 to £34.99."],
        ["Is Muzz only for Muslims?", "Muzz says it is open to all Muslim sects and levels of practice, and every new member accepts its Islamic oath."],
        ["Is Muzz worth it?", "It has the most profiles, and it has photos and open chat. If those two are the problem for you, paying for Gold won't change them."],
        ["What is the best Muzz alternative without photos?", "Muslim Matching, which is ours, has no photos, only avatars, and no chat. Sunnah Match shows no photos now and marks photo sharing as coming soon. It has a chat."],
      ],
    },
    {
      key: "salams", name: "Salams", path: "/salams-alternative/",
      title: "Salams Alternative: Who Owns It, Cost, Chat and Wali",
      desc: "Salams (once Minder) now belongs to Match Group. See what it costs and what it has, next to an app with no photos and no chat.",
      h1: "Looking for a Salams alternative?",
      lead: "Salams, which was called Minder before, now belongs to Match Group, the company that also runs OkCupid. If you'd like an app for marriage only, with no photos and no open chat, try Muslim Matching, which is ours.",
      body: `<h2>Who owns Salams now?</h2>
<p>The seller on the App Store is Match Group Americas, LLC (${salUS}). The sale became widely known in April 2025. ${src("https://muslimmatters.org/2025/04/09/pro-israeli-dating-company-quietly-buys-out-popular-muslim-marriage-app/", "MuslimMatters")} and ${src("https://www.newarab.com/news/muslim-app-under-fire-after-spotlighting-pro-israel-ceo", "The New Arab")} wrote about it, and some members called for a boycott. Read the reports and decide for yourself.</p>
<h2>What Salams has</h2>
<p>Salams says its main features are free, and it lists unlimited messages and matches. It has photos and private chat. It also has a part for finding friends.</p>
<p>More on Salams: ${a("/blog/salams/", "who owns it, what it costs, and why we say no")}.</p>
<h2>What people want to change</h2>
<ul>
  <li><strong>The owner.</strong> Muzz says it is Muslim-owned. It works in a similar way, with photos and private chat. See ${a("/muzz-vs-salams/", "Muzz and Salams side by side")}.</li>
  <li><strong>You want marriage only.</strong> Salams calls itself an app for dating, friendship and networking. Muslim Matching, ${a("/pure-matrimony-alternative/", "Pure Matrimony")} and ${a("/sunnah-match-alternative/", "Sunnah Match")} are for marriage only. Of the three, only Muslim Matching has no chat.</li>
  <li><strong>You don't want to swipe on photos.</strong> On Muslim Matching you read about the person's deen, family and background. Nobody has a photo.</li>
  <li><strong>You want it to lead to her walī.</strong> Salams' store text asks “Require a Wali or Just Muslim?” and does not say how a walī takes part. On Muslim Matching the last step is that the brother gets his number.</li>
</ul>`,
      faq: [
        ["Is Salams the same as Minder?", "Yes. Minder changed its name to Salams. Some of its plans on the App Store still have the name Minder Premium."],
        ["Who owns the Salams app?", "Match Group. Its name is on the App Store page as the seller. Match Group also runs OkCupid."],
        ["Is Salams free?", "Its store page says the main features are free, and it lists unlimited messages and matches. Gold and Diamond are paid. The US App Store lists one week of Gold at $19.99."],
        ["Is the Salams app only for Muslims?", "It's made for Muslims, but its store text also welcomes people who are \"just interested in meeting Muslims\"."],
      ],
    },
    {
      key: "single", name: "SingleMuslim", path: "/singlemuslim-alternative/",
      title: "SingleMuslim Alternative: Cost, Messages and Options",
      desc: "On SingleMuslim.com you pay to send, read and reply to messages. See the prices, next to an app where the way to her wali is free.",
      h1: "Looking for a SingleMuslim.com alternative?",
      lead: "On SingleMuslim you can make a profile and search for free, but you pay to send, read and answer messages. If you want to get all the way to her walī without paying, try Muslim Matching, which is ours. It has no photos, no chat and no calls.",
      body: `<h2>What SingleMuslim has</h2>
<p>It's a well-known name in the UK, with over 2 million members by its own count. It's a classic website: you search with filters and write to people, and profiles have a photo gallery. A longer plan costs much less per month: £119.99 for a year is about £10 a month.</p>
<h2>What people want to change</h2>
<ul>
  <li><strong>You don't want to pay to read a message.</strong> On Muslim Matching all five stages of questions are free, and so is the walī step.</li>
  <li><strong>You don't want your photo in a gallery.</strong> Muslim Matching has only avatars. Nobody uploads a photo.</li>
  <li><strong>You want it to lead to her walī.</strong> We found nothing about a walī on SingleMuslim's App Store page. On Muslim Matching the brother gets his number at the end.</li>
  <li><strong>You want to know how many people are near you.</strong> Look at our numbers of ${a("/blog/single-muslims-uk/", "single Muslims in 76 UK cities and boroughs")}.</li>
</ul>`,
      faq: [
        ["How much does SingleMuslim cost?", "Its App Store page gives £29.99 for 1 month, £59.99 for 6 months and £119.99 for 12 months in the UK. A profile and search are free."],
        ["Can you message for free on SingleMuslim?", "Its App Store page lists \"send, read and reply to messages\" as part of the paid plan."],
        ["What rating does SingleMuslim have?", "On 19 December 2026 its app had 3.4 out of 5 from 2,619 ratings on the UK App Store. Muzz had 4.4 and Pure Matrimony 4.1."],
        ["Is there a free alternative to SingleMuslim?", "Muslim Matching is free to browse, send 5 requests every 12 hours and do all five stages. It has no photos and no chat."],
      ],
    },
    {
      key: "muslima", name: "Muslima", path: "/muslima-alternative/",
      title: "Muslima Alternative: Who Runs It, Cost and Options",
      desc: "Muslima.com belongs to Cupid Media in Australia, which runs over 30 dating sites. See the prices, next to an app with no photos and no chat.",
      h1: "Looking for a Muslima.com alternative?",
      lead: "Muslima has members in many countries. It's run by Cupid Media, an Australian company with over 30 dating sites. If you want an app built around written questions that leads to her walī, try Muslim Matching, which is ours.",
      body: `<h2>What Muslima has</h2>
<p>Muslima has been online since 2006 and works in more than 20 languages. It has 7.5 million members by its own count, in many countries. It has photos and chat.</p>
<h2>What people want to change</h2>
<ul>
  <li><strong>The price.</strong> One month of Gold is $35.99 on the US App Store. On Muslim Matching all five stages are free.</li>
  <li><strong>Who runs it.</strong> Muzz, ${a("/half-our-deen-alternative/", "Half Our Deen")} and ${a("/singlemuslim-alternative/", "SingleMuslim")} each say they are run by Muslims. All three have photos and chat.</li>
  <li><strong>You worry about fake profiles.</strong> Muslima says it has fraud protection. On any app, never send money to someone you haven't met. A sister tells her walī before she joins.</li>
  <li><strong>You want it to lead to her walī.</strong> We found nothing about him on Muslima's pages. On Muslim Matching the brother calls him at the end.</li>
</ul>
<p>If one of you would have to move, ask about it at the start. Our ${a("/blog/questions-to-ask-before-marriage-islam/", "100 questions to ask before marriage")} have a part on that.</p>`,
      faq: [
        ["Is Muslima free?", "Joining and making a profile are free. Gold and Platinum are paid. The US App Store lists one month of Gold at $35.99 and one week at $19.99."],
        ["Who owns Muslima?", "Cupid Media Pty Ltd, a company in Queensland, Australia. It runs over 30 dating sites for different groups."],
        ["Is Muslima a real site?", "Yes. It has been online since 2006 and has a known company behind it. That doesn't mean every profile is real, so take the same care as on any other site."],
        ["What is an alternative to Muslima with a walī?", "On Muslim Matching, which is ours, there is no chat, and the brother gets her walī's number when both are sure. Pure Matrimony has a chat, and a walī can be added to it."],
      ],
    },
    {
      key: "sunnah", name: "Sunnah Match", path: "/sunnah-match-alternative/",
      title: "Sunnah Match Alternative: Price, Wali and Photos",
      desc: "Sunnah Match costs £24.99 a month or £249 once in the UK. See what you get, and which marriage app to use if you want to send requests for free.",
      h1: "Looking for a Sunnah Match alternative?",
      lead: "Sunnah Match and Muslim Matching have a lot in common: no photos, and the walī has a clear place. The big differences are the price and the chat. On Sunnah Match you pay to send a request and then you chat. On Muslim Matching, which is ours, you send 5 requests every 12 hours for free and there's no chat.",
      body: `<h2>What Sunnah Match has</h2>
<p>It's made for practising Muslims, and its profiles go deep into the deen. A woman records her walī's details before she accepts a request, and he can be invited to read the conversation. The two still chat with each other, with a time limit.</p>
<h2>What people want to change</h2>
<ul>
  <li><strong>The price.</strong> Sunnah Match is free to browse and to answer. To send requests you pay £24.99 a month for 10 a month, or £249 once. On Muslim Matching 5 requests every 12 hours are free.</li>
  <li><strong>You want no chat at all.</strong> On Muslim Matching each side picks 3 written questions per round for the other to answer across five stages, checked by AI before delivery.</li>
  <li><strong>The number of people.</strong> Sunnah Match speaks of thousands of members. Muslim Matching is new and small too. ${a("/muzz-alternative/", "Muzz")} says 20 million, and it has photos and open chat.</li>
</ul>`,
      faq: [
        ["Is Sunnah Match free?", "You can make a profile, browse and reply to requests for free. To send requests you pay. The UK website lists £24.99 a month or £249 once."],
        ["Does Sunnah Match show photos?", "Its FAQ says the public list has no profile photos, and that the app marks photo sharing as coming soon."],
        ["Is there an app like Sunnah Match without a monthly fee?", "Muslim Matching, which is ours, has no photos either. Browsing, 5 requests every 12 hours, all five stages and the walī step are free."],
        ["Are Sunnah Match and Muslim Matching the same?", "No. They're two different apps from two different companies. The names sound alike, so check the name before you download."],
      ],
    },
    {
      key: "pure", name: "Pure Matrimony", path: "/pure-matrimony-alternative/",
      title: "Pure Matrimony Alternative: Cost, Wali and Photos",
      desc: "Pure Matrimony is for practising Muslims, with private photos and a wali chat. See the prices and what is free, next to an app with no photos and no chat.",
      h1: "Looking for a Pure Matrimony alternative?",
      lead: "Pure Matrimony is for practising Muslims and for marriage only. It has photos you control, and a chat that a walī can join. If you want no photos, no chat and no fee to get to her walī, try Muslim Matching, which is ours.",
      body: `<h2>What Pure Matrimony has</h2>
<p>It has been running since 2010, and it's for marriage only. You decide who sees your photo, each profile is checked with a selfie, and a walī can be in the conversation from the first message.</p>
<h2>What people want to change</h2>
<ul>
  <li><strong>The price.</strong> A profile is free, but parts of it need a paid membership. One month is £12.99 to £18.99 on the UK App Store. On Muslim Matching the way to her walī is free.</li>
  <li><strong>You want no photos at all.</strong> Muslim Matching has only avatars, and no chat. ${a("/sunnah-match-alternative/", "Sunnah Match")} shows no photos right now, and it has a chat.</li>
  <li><strong>You want clear questions, not small talk.</strong> On Muslim Matching the first stage is the deal breakers: polygyny, hijra, children, the in-laws.</li>
  <li><strong>The number of people.</strong> Muslim Matching is new and small. ${a("/muzz-alternative/", "Muzz")} is much bigger, and it has photos and open chat.</li>
</ul>`,
      faq: [
        ["Is Pure Matrimony free?", "The app and a profile are free. Some features are part of a paid membership. The UK App Store lists one month from £12.99 to £18.99."],
        ["Who owns Pure Matrimony?", "TSQ Media Ltd, a company in Bradford, UK."],
        ["Can my walī be in the chat on Pure Matrimony?", "Yes. Its website says you can include your walī in conversations from the first message."],
        ["What is like Pure Matrimony but without photos?", "Muslim Matching, which is ours. Everyone has an avatar, and there's no chat either."],
      ],
    },
    {
      key: "hod", name: "Half Our Deen", path: "/half-our-deen-alternative/",
      title: "Half Our Deen Alternative: Cost, Events and Options",
      desc: "Half Our Deen costs $19 a month or $84 a year and has no free plan. See what it has, next to an app with no photos and no chat that is free to start.",
      h1: "Looking for a Half Our Deen alternative?",
      lead: "Half Our Deen is a paid marriage site that also runs live events for singles. It has no free plan. If you want to ask the deal breaker questions first without paying, try Muslim Matching, which is ours.",
      body: `<h2>What Half Our Deen has</h2>
<p>It has profiles with photos and a chat between members. Only members can see profiles, and it has no ads. It also runs HOD Live events, where singles sit at tables and do guided activities (${hodFaq}). Our view: these are events where men and women who are not mahram sit and talk. The pages of this site do not recommend that.</p>
<h2>What people want to change</h2>
<ul>
  <li><strong>You want to start for free.</strong> Half Our Deen has no trial. Muslim Matching is free to browse, send 5 requests every 12 hours and do all five stages.</li>
  <li><strong>You like the deal breaker questions.</strong> So do we. On Half Our Deen you put five on your profile. On Muslim Matching the whole first stage is deal breakers, with each side picking 3 questions for the other to answer in writing.</li>
</ul>
<p>The two biggest apps are ${a("/muzz-vs-salams/", "Muzz and Salams")}. Both have photos and private chat.</p>
<p>You live in the US? See ${a("/blog/muslim-population-usa/", "how many Muslims live in each state")}.</p>`,
      faq: [
        ["How much does Half Our Deen cost?", "$19 a month, $39 for 3 months or $84 for a year. Event tickets are extra, and each organiser sets its own price."],
        ["Does Half Our Deen have a free trial?", "No. Its FAQ says so. New members can cancel within 3 business days for a full refund."],
        ["What is HOD Live?", "An in-person event for Muslim singles, run by Half Our Deen. They sit at tables and do guided activities. These are events where men and women who are not mahram sit and talk, and the pages of this site do not recommend that."],
        ["Is there a free app like Half Our Deen?", "Muslim Matching, which is ours, also starts with deal breaker questions. All five stages and the walī step are free. It has no events."],
      ],
    },
    {
      key: "buzz", name: "buzzArab", path: "/buzzarab-alternative/",
      title: "buzzArab Alternative for Muslims Who Want Marriage",
      desc: "buzzArab and LoveHabibi are for friends, dating and marriage, and for all religions. If you want a Muslim marriage app, these are your options.",
      h1: "Looking for a buzzArab alternative?",
      lead: "buzzArab is for friends, dating or a life partner, and it welcomes people of every religion. If you want to marry a Muslim and nothing else, use an app made for that. Ours is Muslim Matching, with no photos and no chat.",
      body: `<h2>What buzzArab has</h2>
<p>buzzArab has members from many countries and religions, and it is for friends, dating or a life partner. Messages are free and buzzArab says they always will be.</p>
<h2>What about LoveHabibi?</h2>
<p>It's close to buzzArab. LoveHabibi says it is for Arabs, Muslims, Arab Christians and others who look for friends, dating and marriage, and it counts over 1.5 million people (${love}). We found no price list on its home page.</p>
<h2>What people want to change</h2>
<ul>
  <li><strong>You want people who are there to get married.</strong> Muslim Matching, ${a("/pure-matrimony-alternative/", "Pure Matrimony")} and ${a("/sunnah-match-alternative/", "Sunnah Match")} are for marriage only. Of the three, only Muslim Matching has no chat.</li>
  <li><strong>You want an Arab spouse.</strong> Muslim Matching works in Arabic, and a profile shows roots and languages.</li>
  <li><strong>You don't want strangers to see your photo.</strong> On Muslim Matching nobody has one.</li>
  <li><strong>You want it to lead to her walī.</strong> On Muslim Matching the brother gets his number when both are sure.</li>
</ul>`,
      faq: [
        ["Is buzzArab free?", "Joining, searching and messages are free. Hiding the ads costs $44.99 and profile verification $2.99 on the US App Store."],
        ["Is buzzArab only for Muslims?", "No. Its store page says it has members of all religions, and names Muslims, Christians, Copts, Yazidis and Druze."],
        ["Is buzzArab for marriage?", "Marriage is one of its uses. It says it is for friends, dating or a life partner."],
        ["Which app is for Muslim marriage only?", "Muslim Matching, which is ours, Pure Matrimony and Sunnah Match are all for marriage only. Of the three, only Muslim Matching has no chat."],
      ],
    },
  ];

  const pages = P.map((p) => ({
    path: p.path, title: p.title, description: p.desc,
    schema: [articleSchema(p.h1, p.path, "2026-12-19"), faqSchema(p.faq), breadcrumbSchema(`${p.name} alternative`, p.path)],
    body: `${pageHero({ eyebrow: `${p.name} alternative`, h1: p.h1, lead: p.lead, spot: p.key + "_alt_hero" })}
<section class="wrap mt-10" data-reveal>
  <div class="prose-page max-w-3xl">${byline}
<h2>${p.name} and Muslim Matching side by side</h2></div>
  <div class="prose-page mt-2 duo">${duo(R[p.key], p.name, OURS, "Muslim Matching <small>(ours)</small>", `${p.name} and Muslim Matching compared`)}</div>
  <div class="prose-page max-w-3xl">
${p.body}
<p>All apps in one table: ${a(CMP, "nine Muslim marriage apps compared")}.</p>
${method}
<h2>Other apps people compare</h2>
<p>${RIVAL_LINKS.filter(([, h]) => h !== p.path).map(([n, h]) => a(h, `${n} alternative`)).join(" · ")}</p>
</div>
</section>
<div class="mt-20"></div>
${faqBlock(p.faq, { heading: `Questions about ${p.name}` })}
${ctaBand(p.key + "_alt_footer", "Check compatibility first, before her walī gets the call", `Muslim Matching is ${PLATFORM_FREE.charAt(0).toLowerCase() + PLATFORM_FREE.slice(1)}`)}`,
  }));

  const VS = [
    ["Which is bigger, Muzz or Salams?", "Muzz. It says 20 million members. Salams says over 6 million in its App Store text and 3.8 million on its website."],
    ["Which one is cheaper?", "Both let you match and chat for free. The paid plans cost about the same. Muzz Gold is £14.99 to £34.99 on the UK App Store, and Salams lists one month of Gold there at £17.99 or £29.99."],
    ["Are Muzz and Salams owned by the same company?", "No. Muzz belongs to Muzz Ltd, which says it is Muslim-owned. Salams belongs to Match Group, which also runs OkCupid."],
    ["Is it haram to use Muzz or Salams?", `Shaykh <a class="text-ultra underline" href="https://al-fatawa.com/fatwa/5395">Ibn Uthaymeen</a> and Shaykh <a class="text-ultra underline" href="https://al-fatawa.com/fatwa/1061673">al-Fawzan</a> do not allow private chat between a man and a woman who are not mahram, also when they want to marry. Muzz and Salams both have private chat, and photos. For your own case, ask a scholar you trust.`],
  ];
  pages.push({
    path: "/muzz-vs-salams/",
    title: "Muzz vs Salams: Size, Owner, Cost and Wali Compared",
    description: "Muzz or Salams? Both have photos and private chat. On Muzz her wali can get the chats by email once a week. Salams belongs to Match Group. Facts with sources.",
    schema: [articleSchema("Muzz vs Salams", "/muzz-vs-salams/", "2026-12-19"), faqSchema(VS), breadcrumbSchema("Muzz vs Salams", "/muzz-vs-salams/")],
    body: `${pageHero({ eyebrow: "Muzz vs Salams", h1: "Muzz or Salams: how they differ", lead: "Muzz has the most people. Salams says its main features are free and has a part for finding friends. Both have photos and private chat. On Muzz her walī can get the chats by email once a week, but the chat itself is between the two. If photos and private chat are what bother you, neither one will fix it.", spot: "muzz_salams_hero" })}
<section class="wrap mt-10" data-reveal>
  <div class="prose-page max-w-3xl">${byline}
<h2>Side by side</h2></div>
  <div class="prose-page mt-2 duo">${duo(R.muzz, "Muzz", R.salams, "Salams", "Muzz and Salams compared")}</div>
  <div class="prose-page max-w-3xl">
<h2>How they differ</h2>
<h3>The owner</h3>
<p>Muzz says it is Muslim-owned. Salams was sold to Match Group, and some members left over that. More on the ${a("/salams-alternative/", "Salams page")}, and on Salams itself: ${a("/blog/salams/", "who owns it, what it costs, and why we say no")}.</p>
<h3>The photos</h3>
<p>On Muzz a woman can blur her photos for everyone and show them when she's ready. A man can't. Salams blocks screenshots.</p>
<h3>The rating</h3>
<p>On 19 December 2026 Muzz had 4.5 out of 5 from 56,189 ratings on the US App Store, and Salams 4.4 from 49,363. That's almost the same.</p>
<h3>The walī</h3>
<p>On Muzz you can add his email address, and he gets your chats by email once a week. Muzz calls this chaperone mode. The chat itself is between the two. Salams' store text asks “Require a Wali or Just Muslim?”, but it does not say how a walī takes part.</p>
<h2>And if you want neither?</h2>
<p>We make Muslim Matching. You never upload a photo, and there is no open chat and no calls. Matched users go through five guided written stages checked by AI before delivery, and then the brother receives her walī's number so attraction and chemistry are checked in person with her family. It's new and has far fewer people than these two. See ${a("/muslim-marriage-app-no-photos/", "how it works without photos or chat")}.</p>
<p>All apps in one table: ${a(CMP, "nine Muslim marriage apps compared")}.</p>
${method}</div>
</section>
<div class="mt-20"></div>
${faqBlock(VS, { heading: "Questions about Muzz and Salams" })}
${ctaBand("muzz_salams_footer", "Check compatibility first, before her walī gets the call", `Muslim Matching is ${PLATFORM_FREE.charAt(0).toLowerCase() + PLATFORM_FREE.slice(1)}`)}`,
  });
  return pages;
}
