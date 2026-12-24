// Wave 7, Wave 8 & Wave 9 Compounding Engine: Eid al-Fitr 2027 Hub + 50 Major City Prayer-Window Guides (51 pages)
// All Fajr & Sunrise times read dynamically from verified src/ramadan-2027-times.json (AlAdhan, Feb-Mar 2027).
// Eid prayer window begins ~15 minutes after sunrise (once the sun rises a spear's length above the horizon)
// and extends until just before solar zenith (Dhuhr). Exact jama'ah times are set by each local masjid.
//
// Rules enforced:
// - GL-007: zero Qur'an/hadith typed from memory; link to verified pages/sources.
// - L-05 plain English, no em-dashes, no prices, no competitor names, ORG_SCHEMA on every page.
// - Titles <= 65 chars, meta descriptions <= 155 chars, zero raw '&' in HTML text.

import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = dirname(fileURLToPath(import.meta.url));
const TIMES = JSON.parse(readFileSync(join(DIR, "ramadan-2027-times.json"), "utf8"));
const UPDATED = "2026-12-25";
const UPDATED_HUMAN = "25 December 2026";

function addMins(hhmm, delta) {
  const [h, m] = hhmm.split(":").map(Number);
  const tot = h * 60 + m + delta;
  return `${String(Math.floor(tot / 60) % 24).padStart(2, "0")}:${String(tot % 60).padStart(2, "0")}`;
}

export const EID_CITIES = [
  {
    name: "London", slug: "london", country: "UK", tzLabel: "UK Time (GMT)",
    moneyHref: "/muslim-marriage-app-uk/", moneyLabel: "UK Muslim marriage app guide",
    localNote: "Major London mosques (such as East London Mosque, London Central Mosque at Regent's Park and Wembley/park congregations) typically run multiple Eid jama'ahs between 7:00 AM and 10:00 AM on GMT. Confirm whether your local mosque observes Tuesday 9 March or Wednesday 10 March after Monday evening's crescent announcement.",
  },
  {
    name: "Birmingham", slug: "birmingham", country: "UK", tzLabel: "UK Time (GMT)",
    moneyHref: "/muslim-marriage-app-uk/", moneyLabel: "UK Muslim marriage app guide",
    localNote: "Birmingham hosts some of Britain's largest outdoor Eid in the Park congregations alongside multiple early indoor jama'ahs at Green Lane Masjid, Birmingham Central Mosque and local masjids on GMT. Check your mosque's moon sighting announcement on Monday evening, 8 March 2027.",
  },
  {
    name: "Manchester", slug: "manchester", country: "UK", tzLabel: "UK Time (GMT)",
    moneyHref: "/muslim-marriage-app-uk/", moneyLabel: "UK Muslim marriage app guide",
    localNote: "Across Manchester, Rusholme, Cheetham Hill and Salford, mosques announce the confirmed Eid day via local UK sighting committees or Saudi alignment, running back-to-back Eid prayers from around 7:15 AM through mid-morning on GMT.",
  },
  {
    name: "New York", slug: "new-york", country: "USA", tzLabel: "Eastern Time (EST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "New York City public schools are officially closed on Tuesday 9 March 2027 for Eid al-Fitr, matching the Fiqh Council of North America calendar. Because Ramadan finishes before the 14 March US daylight saving switch, Eid morning stays on Eastern Standard Time.",
  },
  {
    name: "Chicago", slug: "chicago", country: "USA", tzLabel: "Central Time (CST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "Greater Chicago mosques and suburban Islamic centres (including Bridgeview, Villa Park and Schaumburg) schedule multiple indoor and convention-hall Eid prayers on Central Standard Time, with most FCNA-aligned mosques marking Tuesday 9 March 2027.",
  },
  {
    name: "Houston", slug: "houston", country: "USA", tzLabel: "Central Time (CST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "Houston's Islamic Society of Greater Houston (ISGH) and local mosques typically organize large morning Eid gatherings across Greater Houston on Central Standard Time. Pay Zakat al-Fitr before heading to the Eid prayer.",
  },
  {
    name: "Los Angeles", slug: "los-angeles", country: "USA", tzLabel: "Pacific Time (PST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "Southern California mosques divide between FCNA calculation (Tuesday 9 March) and local sighting committees (which may announce Wednesday 10 March). All Eid prayers fall on Pacific Standard Time before the 14 March clock change.",
  },
  {
    name: "Dallas", slug: "dallas", country: "USA", tzLabel: "Central Time (CST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "Across Dallas, Plano, Richardson and Irving, major DFW masjids (such as EPIC, IANT and Valley Ranch) run several morning Eid shifts on Central Standard Time; verify your masjid's confirmed day on Monday evening, 8 March.",
  },
  {
    name: "Toronto", slug: "toronto", country: "Canada", tzLabel: "Eastern Time (EST)",
    moneyHref: "/muslim-marriage-app-canada/", moneyLabel: "Canada Muslim marriage app guide",
    localNote: "Across Toronto, Mississauga, Brampton and Scarborough, mosques and Islamic centres run early and mid-morning Eid prayers on Eastern Standard Time before Canada's 14 March clock change. Confirm Tuesday 9 March vs Wednesday 10 March with your local masjid.",
  },
  {
    name: "Sydney", slug: "sydney", country: "Australia", tzLabel: "Australian Eastern Daylight Time (AEDT)",
    moneyHref: "/muslim-marriage-app-australia/", moneyLabel: "Australia Muslim marriage app guide",
    localNote: "Australian National Imams Council (ANIC) and local sighting committees confirm Sydney's exact Eid day after 29 Ramadan sunset. Outdoor park congregations and major western Sydney mosques hold early morning prayers on AEDT.",
  },
  {
    name: "Dubai", slug: "dubai", country: "UAE", tzLabel: "Gulf Standard Time (GST)",
    moneyHref: "/muslim-marriage-app-middle-east/", moneyLabel: "Middle East Muslim marriage app guide",
    localNote: "Dubai's Islamic Affairs and Charitable Activities Department (IACAD) sets the official unified Eid prayer time shortly after sunrise (around 15 to 20 minutes after shuruq) across all Dubai mosques and musallas on Gulf Standard Time.",
  },
  {
    name: "Paris", slug: "paris", country: "France", tzLabel: "Central European Time (CET)",
    moneyHref: "/muslim-marriage-app-europe/", moneyLabel: "European Muslim marriage app guide",
    localNote: "Across Paris and Île-de-France, the Grande Mosquée de Paris and local Islamic councils confirm Eid al-Fitr (expected Tuesday 9 March 2027) on Central European Time before Europe's late-March daylight saving shift.",
  },
  {
    name: "Bradford", slug: "bradford", country: "UK", tzLabel: "UK Time (GMT)",
    moneyHref: "/muslim-marriage-app-uk/", moneyLabel: "UK Muslim marriage app guide",
    localNote: "Many Bradford mosques follow local UK moon sighting announcements, so confirm Monday evening, 8 March whether your masjid marks Tuesday 9 March or Wednesday 10 March. Multiple early and mid-morning jama'ahs run across the city on GMT.",
  },
  {
    name: "Leicester", slug: "leicester", country: "UK", tzLabel: "UK Time (GMT)",
    moneyHref: "/muslim-marriage-app-uk/", moneyLabel: "UK Muslim marriage app guide",
    localNote: "Leicester's mosques and community Eid parks hold consecutive morning Eid congregations starting roughly 30 to 45 minutes after sunrise on GMT. Confirm your mosque's announced day and jama'ah slots on 29 Ramadan evening.",
  },
  {
    name: "Glasgow", slug: "glasgow", country: "UK", tzLabel: "UK Time (GMT)",
    moneyHref: "/muslim-marriage-app-uk/", moneyLabel: "UK Muslim marriage app guide",
    localNote: "Glasgow Central Mosque and Scottish Islamic centres host multiple morning Eid shifts on GMT to accommodate families across Strathclyde, with sunrise at 06:49 on Tuesday 9 March 2027.",
  },
  {
    name: "Leeds", slug: "leeds", country: "UK", tzLabel: "UK Time (GMT)",
    moneyHref: "/muslim-marriage-app-uk/", moneyLabel: "UK Muslim marriage app guide",
    localNote: "Across Leeds and West Yorkshire, Leeds Grand Mosque, Makkah Masjid and neighbouring centres announce Eid timing after 29 Ramadan sunset on GMT, running multiple shifts across the morning.",
  },
  {
    name: "Detroit", slug: "detroit", country: "USA", tzLabel: "Eastern Time (EST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "Greater Detroit and Dearborn sit near the western edge of Eastern Standard Time, placing 9 March sunrise at 06:55 and opening the earliest Eid prayer window around 07:10 before Michigan's 14 March clock change.",
  },
  {
    name: "Washington DC", slug: "washington-dc", country: "USA", tzLabel: "Eastern Time (EST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "Across Washington DC, Northern Virginia (ADAMS Center, Dar Al-Hijrah) and Maryland, large masjids run multiple morning Eid jama'ahs on Eastern Standard Time, mostly aligned with Tuesday 9 March 2027.",
  },
  {
    name: "Philadelphia", slug: "philadelphia", country: "USA", tzLabel: "Eastern Time (EST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "Philadelphia masjids and Delaware Valley Islamic centres hold morning Eid prayers on Eastern Standard Time (9 March sunrise 06:22) prior to the mid-March US daylight saving switch.",
  },
  {
    name: "Atlanta", slug: "atlanta", country: "USA", tzLabel: "Eastern Time (EST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "Greater Atlanta mosques and community convention centres schedule morning Eid prayers on Eastern Standard Time, with 9 March sunrise at 06:56 and earliest Eid window around 07:11.",
  },
  {
    name: "San Francisco", slug: "san-francisco", country: "USA", tzLabel: "Pacific Time (PST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "Across San Francisco, Oakland and the Bay Area, mosques announce Tuesday 9 March (FCNA) or Wednesday 10 March (local sighting) on Pacific Standard Time before the 14 March clock change.",
  },
  {
    name: "Montreal", slug: "montreal", country: "Canada", tzLabel: "Eastern Time (EST)",
    moneyHref: "/muslim-marriage-app-canada/", moneyLabel: "Canada Muslim marriage app guide",
    localNote: "Montreal's mosques and community centres hold multiple early morning Eid jama'ahs in French, Arabic and English on Eastern Standard Time (9 March sunrise 06:18, earliest window around 06:33).",
  },
  {
    name: "Ottawa", slug: "ottawa", country: "Canada", tzLabel: "Eastern Time (EST)",
    moneyHref: "/muslim-marriage-app-canada/", moneyLabel: "Canada Muslim marriage app guide",
    localNote: "Ottawa-Gatineau's major mosques and convention venues run organized morning Eid prayers on Eastern Standard Time before Canada's 14 March daylight saving switch.",
  },
  {
    name: "Melbourne", slug: "melbourne", country: "Australia", tzLabel: "Australian Eastern Daylight Time (AEDT)",
    moneyHref: "/muslim-marriage-app-australia/", moneyLabel: "Australia Muslim marriage app guide",
    localNote: "Melbourne mosques and Board of Imams Victoria confirm Eid al-Fitr after 29 Ramadan sunset, with late-summer 9 March sunrise at 07:12 on AEDT opening the earliest Eid prayer window around 07:27.",
  },
  {
    name: "Berlin", slug: "berlin", country: "Germany", tzLabel: "Central European Time (CET)",
    moneyHref: "/muslim-marriage-app-europe/", moneyLabel: "European Muslim marriage app guide",
    localNote: "Berlin mosques (including DITIB and local Islamic centres) follow the European / Diyanet calendar placing Eid al-Fitr on Tuesday 9 March 2027 on CET, with earliest Eid prayer window opening around 06:51.",
  },
  {
    name: "Amsterdam", slug: "amsterdam", country: "Netherlands", tzLabel: "Central European Time (CET)",
    moneyHref: "/muslim-marriage-app-europe/", moneyLabel: "European Muslim marriage app guide",
    localNote: "Amsterdam mosques hold early morning Eid prayers on Central European Time prior to Europe's late-March clock change, with 9 March sunrise at 07:09 opening the earliest prayer window around 07:24.",
  },
  {
    name: "Istanbul", slug: "istanbul", country: "Türkiye", tzLabel: "Turkey Time (TRT)",
    moneyHref: "/muslim-marriage-app-europe/", moneyLabel: "European Muslim marriage app guide",
    localNote: "Türkiye's Diyanet calendar schedules Ramazan Bayramı (Eid al-Fitr) on Tuesday 9 March 2027 on permanent Turkey Time (UTC+3), with unified bayram namazı held shortly after 07:19 sunrise.",
  },
  {
    name: "Riyadh", slug: "riyadh", country: "Saudi Arabia", tzLabel: "Arabia Standard Time (AST)",
    moneyHref: "/muslim-marriage-app-middle-east/", moneyLabel: "Middle East Muslim marriage app guide",
    localNote: "Saudi Arabia's Supreme Court confirms Eid al-Fitr after 29 Ramadan sighting. Across Riyadh, official Eid prayers are held about 15 to 20 minutes after sunrise (06:09 on 9 March, opening the window around 06:24 AST).",
  },
  {
    name: "Doha", slug: "doha", country: "Qatar", tzLabel: "Arabia Standard Time (AST)",
    moneyHref: "/muslim-marriage-app-middle-east/", moneyLabel: "Middle East Muslim marriage app guide",
    localNote: "Qatar's Ministry of Endowments and Islamic Affairs (Awqaf) announces the official unified Doha Eid prayer time shortly after sunrise (05:50 on 9 March, opening the window around 06:05 AST).",
  },
  {
    name: "Kuala Lumpur", slug: "kuala-lumpur", country: "Malaysia", tzLabel: "Malaysia Time (MYT)",
    moneyHref: "/muslim-marriage-app/", moneyLabel: "Muslim Matching marriage app",
    localNote: "Malaysia's Keeper of the Rulers' Seal announces Hari Raya Aidilfitri (Eid al-Fitr) officially on the evening of 29 Ramadan. Masjids across Kuala Lumpur typically begin Solat Sunat Aidilfitri around 08:00 to 08:30 MYT after 07:22 sunrise.",
  },
  // ── Wave 9 Expansion: +20 Verified Eid al-Fitr 2027 Cities (30 -> 50 Milestone) ──
  {
    name: "Luton", slug: "luton", country: "UK", tzLabel: "UK Time (GMT)",
    moneyHref: "/muslim-marriage-app-uk/", moneyLabel: "UK Muslim marriage app guide",
    localNote: "Across Luton (including Bury Park and Central Mosque), masjids announce Tuesday 9 March or Wednesday 10 March after 29 Ramadan sighting on GMT, with 9 March sunrise at 06:30 opening the earliest Eid prayer window around 06:45.",
  },
  {
    name: "Sheffield", slug: "sheffield", country: "UK", tzLabel: "UK Time (GMT)",
    moneyHref: "/muslim-marriage-app-uk/", moneyLabel: "UK Muslim marriage app guide",
    localNote: "Sheffield's major mosques and South Yorkshire Islamic centres run consecutive morning Eid prayers on GMT (9 March sunrise 06:36, earliest window around 06:51) before Britain's late-March clock change.",
  },
  {
    name: "Cardiff", slug: "cardiff", country: "UK", tzLabel: "UK Time (GMT)",
    moneyHref: "/muslim-marriage-app-uk/", moneyLabel: "UK Muslim marriage app guide",
    localNote: "Across Cardiff and South Wales, Dar Ul-Isra, Noor El-Islam and community park venues run morning Eid prayers on GMT, with 9 March sunrise at 06:41 opening the earliest window around 06:56.",
  },
  {
    name: "Edinburgh", slug: "edinburgh", country: "UK", tzLabel: "UK Time (GMT)",
    moneyHref: "/muslim-marriage-app-uk/", moneyLabel: "UK Muslim marriage app guide",
    localNote: "Edinburgh Central Mosque and local Scottish centres host multiple morning Eid jama'ahs on GMT (9 March sunrise 06:45, earliest prayer window around 07:00).",
  },
  {
    name: "Nottingham", slug: "nottingham", country: "UK", tzLabel: "UK Time (GMT)",
    moneyHref: "/muslim-marriage-app-uk/", moneyLabel: "UK Muslim marriage app guide",
    localNote: "Nottingham's mosques and East Midlands Islamic centres schedule staggered morning Eid prayers on GMT, with 9 March sunrise at 06:34 opening the earliest Eid window around 06:49.",
  },
  {
    name: "Boston", slug: "boston", country: "USA", tzLabel: "Eastern Time (EST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "Greater Boston's ISBCC (Roxbury), Islamic Society of Boston (Cambridge) and suburban masjids run multiple Eid shifts on Eastern Standard Time (9 March sunrise 06:07, earliest window around 06:22) before the 14 March US clock change.",
  },
  {
    name: "Minneapolis", slug: "minneapolis", country: "USA", tzLabel: "Central Time (CST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "Minneapolis-St. Paul hosts large stadium and masjid Eid congregations across the Twin Cities on Central Standard Time, with 9 March sunrise at 06:37 opening the earliest prayer window around 06:52.",
  },
  {
    name: "Seattle", slug: "seattle", country: "USA", tzLabel: "Pacific Time (PST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "Across Seattle, Bellevue, Redmond and Tacoma, Pacific Northwest mosques hold indoor and convention-centre Eid prayers on Pacific Standard Time (9 March sunrise 06:34, earliest window around 06:49) before the 14 March clock change.",
  },
  {
    name: "Miami", slug: "miami", country: "USA", tzLabel: "Eastern Time (EST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "South Florida mosques across Miami, Broward and Palm Beach schedule morning Eid prayers on Eastern Standard Time, with 9 March sunrise at 06:36 opening the earliest Eid window around 06:51.",
  },
  {
    name: "San Diego", slug: "san-diego", country: "USA", tzLabel: "Pacific Time (PST)",
    moneyHref: "/muslim-marriage-app-usa/", moneyLabel: "US Muslim marriage app guide",
    localNote: "San Diego's Islamic Center of San Diego and community park venues run early morning Eid prayers on Pacific Standard Time (9 March sunrise 06:07, earliest window around 06:22).",
  },
  {
    name: "Calgary", slug: "calgary", country: "Canada", tzLabel: "Permanent Alberta Time (UTC-6)",
    moneyHref: "/muslim-marriage-app-canada/", moneyLabel: "Canada Muslim marriage app guide",
    localNote: "Following Alberta's permanent UTC-6 (Alberta Time), 9 March sunrise in Calgary falls at 08:04, opening the earliest Eid prayer window around 08:19 across major mosques and convention centres.",
  },
  {
    name: "Vancouver", slug: "vancouver", country: "Canada", tzLabel: "Permanent Pacific Time (UTC-7)",
    moneyHref: "/muslim-marriage-app-canada/", moneyLabel: "Canada Muslim marriage app guide",
    localNote: "Following British Columbia's permanent Pacific Time (UTC-7), 9 March sunrise in Metro Vancouver falls at 07:39, opening the earliest Eid prayer window around 07:54 across Vancouver, Burnaby, Surrey and Richmond mosques.",
  },
  {
    name: "Perth", slug: "perth", country: "Australia", tzLabel: "Australian Western Standard Time (AWST)",
    moneyHref: "/muslim-marriage-app-australia/", moneyLabel: "Australia Muslim marriage app guide",
    localNote: "Perth mosques and Western Australian Islamic councils confirm Eid al-Fitr after 29 Ramadan sunset, with 9 March sunrise at 06:12 on AWST opening the earliest Eid window around 06:27.",
  },
  {
    name: "Brisbane", slug: "brisbane", country: "Australia", tzLabel: "Australian Eastern Standard Time (AEST)",
    moneyHref: "/muslim-marriage-app-australia/", moneyLabel: "Australia Muslim marriage app guide",
    localNote: "Across Brisbane, Kuraby and Logan, mosques hold early morning Eid prayers on AEST (no daylight saving in Queensland), with 9 March sunrise at 05:45 opening the earliest prayer window around 06:00.",
  },
  {
    name: "Brussels", slug: "brussels", country: "Belgium", tzLabel: "Central European Time (CET)",
    moneyHref: "/muslim-marriage-app-europe/", moneyLabel: "European Muslim marriage app guide",
    localNote: "Brussels mosques (including the Great Mosque of Brussels and local community centres) hold morning Eid prayers on Central European Time prior to Europe's 28 March clock change, with 9 March sunrise at 07:10.",
  },
  {
    name: "Vienna", slug: "vienna", country: "Austria", tzLabel: "Central European Time (CET)",
    moneyHref: "/muslim-marriage-app-europe/", moneyLabel: "European Muslim marriage app guide",
    localNote: "Vienna's Islamic Centre (Islamisches Zentrum Wien) and Austrian Muslim associations schedule morning Eid prayers on CET, with 9 March sunrise at 06:21 opening the earliest Eid window around 06:36.",
  },
  {
    name: "Zurich", slug: "zurich", country: "Switzerland", tzLabel: "Central European Time (CET)",
    moneyHref: "/muslim-marriage-app-europe/", moneyLabel: "European Muslim marriage app guide",
    localNote: "Mosques across Zurich and neighbouring Swiss cantons hold early morning Eid prayers on Central European Time (9 March sunrise 06:52, earliest prayer window around 07:07).",
  },
  {
    name: "Dublin", slug: "dublin", country: "Ireland", tzLabel: "Irish Time (GMT)",
    moneyHref: "/muslim-marriage-app-europe/", moneyLabel: "European Muslim marriage app guide",
    localNote: "The Islamic Cultural Centre of Ireland (Clonskeagh) and Dublin mosques run multiple morning Eid shifts on GMT, with 9 March sunrise at 06:55 opening the earliest Eid prayer window around 07:10.",
  },
  {
    name: "Abu Dhabi", slug: "abu-dhabi", country: "UAE", tzLabel: "Gulf Standard Time (GST)",
    moneyHref: "/muslim-marriage-app-middle-east/", moneyLabel: "Middle East Muslim marriage app guide",
    localNote: "Across Abu Dhabi (including Sheikh Zayed Grand Mosque and neighbourhood musallas), the UAE General Authority of Islamic Affairs announces the unified Eid prayer time shortly after 06:38 sunrise (opening around 06:53 GST).",
  },
  {
    name: "Singapore", slug: "singapore", country: "Singapore", tzLabel: "Singapore Time (SGT)",
    moneyHref: "/muslim-marriage-app/", moneyLabel: "Muslim Matching marriage app",
    localNote: "MUIS (Majlis Ugama Islam Singapura) confirms Hari Raya Puasa officially after 29 Ramadan calculations and sighting, scheduling multiple organized morning Eid prayer sessions across Singapore mosques after 07:12 sunrise on SGT.",
  },
];

function buildEidHub({ SITE, ORG_SCHEMA, articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand }) {
  const path = "/eid-al-fitr-2027/";
  const title = "Eid al-Fitr 2027 Prayer Windows & Dates by City";
  const description = `Expected Eid al-Fitr 2027 date (Tue 9 Mar or Wed 10 Mar), earliest Eid prayer sunrise windows for ${EID_CITIES.length} major cities, and Zakat al-Fitr deadline.`;

  const faq = [
    ["When is Eid al-Fitr 2027 expected?", "Eid al-Fitr (1 Shawwal 1448 AH) is expected on Tuesday 9 March 2027 (if Ramadan is 29 days) or Wednesday 10 March 2027 (if Ramadan is 30 days), confirmed by crescent moon sighting on Monday evening, 8 March 2027."],
    ["When does the Eid al-Fitr prayer window start and end?", "Under classical Sunni fiqh, the Eid prayer window opens roughly 15 to 20 minutes after local sunrise (once the sun rises a spear's length above the horizon) and closes just before solar zenith (Dhuhr). Each local masjid picks a fixed jama'ah time inside that window."],
    ["When is the deadline to pay Zakat al-Fitr?", `Pay <a class="text-ultra underline" href="/zakat-al-fitr-2027/">Zakat al-Fitr (Fitrana)</a> before the Eid al-Fitr prayer begins so needy families receive it in time for Eid. Many mosques collect it in the last few days of Ramadan to distribute ahead of Eid morning.`],
    ["Is fasting allowed on Eid al-Fitr?", "No. Fasting is prohibited on Eid al-Fitr (1 Shawwal) and Eid al-Adha. It is Sunnah to eat an odd number of dates before heading out to the Eid al-Fitr prayer."],
  ];

  const EID_ALIAS = {
    "Türkiye": "turkey",
    "UK": "united kingdom britain england scotland wales",
    "USA": "united states america us",
    "UAE": "united arab emirates",
    "Saudi Arabia": "ksa",
    "Ireland": "eire",
    "Switzerland": "schweiz suisse",
    "Austria": "osterreich",
  };
  const cards = EID_CITIES.map((c) => {
    const d9 = TIMES[c.name].days["09-03-2027"];
    const eidWin = addMins(d9[1], 15);
    const extra = EID_ALIAS[c.country] ? " " + EID_ALIAS[c.country] : "";
    return `<a href="/eid-al-fitr-2027/${c.slug}/" data-eid-city="${(c.name + " " + c.country + extra).toLowerCase()}" class="card p-5 block hover:border-ultra transition-colors group">
      <div class="flex items-baseline justify-between gap-2">
        <h3 class="font-display text-xl font-bold text-ink group-hover:text-ultra transition-colors">${c.name}</h3>
        <span class="text-xs text-ink/60">${c.country}</span>
      </div>
      <p class="mt-2 text-xs text-ink/65 tabular-nums">9 Mar Sunrise: <strong class="text-ink">${d9[1]}</strong> · Earliest Eid window: <strong class="text-ultra">${eidWin}</strong></p>
      <p class="mt-1 text-xs text-ink/60 tabular-nums">Fajr: ${d9[0]} (${c.tzLabel})</p>
    </a>`;
  }).join("\n      ");

  const body = `${pageHero({
    eyebrow: `Eid al-Fitr 1448 AH · ${EID_CITIES.length} Cities`,
    h1: "Eid al-Fitr 2027 dates &amp; prayer windows by city",
    lead: "Expected date: Tuesday 9 March 2027 (or Wednesday 10 March depending on moon sighting). Pick your city for verified Fajr, sunrise and earliest Eid prayer times.",
    spot: "",
  })}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-5xl">
    <div class="mb-6 flex flex-wrap gap-2.5 text-sm">
      <a href="/eid-al-fitr-2027-sunnah-checklist/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Eid morning Sunnah checklist</a>
      <a href="/blog/eid-al-fitr-2027/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Full Eid al-Fitr 2027 guide</a>
      <a href="/zakat-al-fitr-2027/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Zakat al-Fitr 2027 rules</a>
      <a href="/zakat-calculator/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Zakat calculator</a>
      <a href="/shawwal-marriage-in-islam/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Shawwal nikah guide</a>
      <a href="/eid-al-adha-2027-prayer-times/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Eid al-Adha 2027</a>
      <a href="/ramadan-2027/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">100 Ramadan city timetables</a>
    </div>

    <div class="mb-6">
      <label for="eid-filter" class="block text-sm font-semibold text-ink">Find your city</label>
      <input id="eid-filter" type="search" autocomplete="off" placeholder="Type London, Bradford, Detroit, Toronto, Dubai, Istanbul…" class="mt-1.5 w-full max-w-md min-h-[46px] rounded-xl border border-line2 bg-white px-4 py-2.5 text-base text-ink" />
      <p id="eid-status" role="status" class="mt-2 text-sm text-ink/60">Showing all ${EID_CITIES.length} cities.</p>
    </div>

    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      ${cards}
    </div>
    <p id="eid-empty" hidden class="mt-6 text-sm text-ink/65">No matching city found. See our <a class="text-ultra underline" href="/ramadan-2027/">100 Ramadan 2027 city timetables</a> for sunrise times in more cities.</p>

<script>
(function(){
  var q=document.getElementById("eid-filter"), st=document.getElementById("eid-status"), em=document.getElementById("eid-empty");
  if(!q) return;
  var cards=[].slice.call(document.querySelectorAll("[data-eid-city]"));
  var norm=function(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").replace(/\\./g,"").replace(/[,’'-]+/g," ").replace(/\\s+/g," ").trim();};
  q.addEventListener("input",function(){
    var v=norm(q.value), shown=0;
    cards.forEach(function(c){
      var ok=!v||norm(c.getAttribute("data-eid-city")).indexOf(v)!==-1;
      c.style.display=ok?"":"none";
      if(ok) shown++;
    });
    if(em) em.hidden=shown>0;
    if(st) st.textContent=v?(shown===0?"No matching cities.":(shown===1?"Showing 1 city.":"Showing "+shown+" of "+cards.length+" cities.")):"Showing all "+cards.length+" cities.";
  });
})();
</script>

    <div class="prose-page mx-auto max-w-3xl mt-14">
      <h2>Sunnah checklist for Eid al-Fitr morning</h2>
      <ol>
        <li><strong>Pay <a href="/zakat-al-fitr-2027/">Zakat al-Fitr</a> before Eid prayer:</strong> obligatory for every Muslim household member so the poor celebrate with dignity.</li>
        <li><strong>Perform ghusl and wear your best clean, modest clothes:</strong> honouring the day of gratitude after Ramadan.</li>
        <li><strong>Eat an odd number of dates before leaving for prayer:</strong> marking the end of the Ramadan fast.</li>
        <li><strong>Recite the Eid takbirat aloud on the way to prayer</strong> and greet family and neighbours with <em>TaqabbalAllahu minna wa minkum</em>.</li>
      </ol>
      <p>Preparing for marriage in Shawwal 2027? The Prophet ﷺ married Aisha in Shawwal, making the months after Eid a blessed time for nikah. Explore our <a href="/nikah-checklist/">interactive nikah checklist</a>, <a href="/mahr-calculator/">mahr calculator</a> and <a href="/muslim-marriage-app/">Muslim Matching</a>. Updated ${UPDATED_HUMAN}.</p>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about Eid al-Fitr 2027" })}
${ctaBand("eid_hub_footer", "Shawwal is a blessed month for nikah", "Muslim Matching helps practising Muslims vet for marriage in five written stages with no photos and no private chat.")}`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [
      ORG_SCHEMA,
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      breadcrumbSchema("Eid al-Fitr 2027 by city", path),
    ],
    body,
  };
}

function buildEidCityPage(city, { SITE, ORG_SCHEMA, articleSchema, faqSchema, pageHero, faqBlock, ctaBand }) {
  const data = TIMES[city.name];
  if (!data) throw new Error(`Missing times for Eid city ${city.name}`);
  const d9 = data.days["09-03-2027"];
  const d10 = data.days["10-03-2027"];
  const win9 = addMins(d9[1], 15);
  const win10 = addMins(d10[1], 15);

  const locLabel = city.name === city.country ? city.name : `${city.name}, ${city.country}`;
  const path = `/eid-al-fitr-2027/${city.slug}/`;
  const title = `Eid al-Fitr 2027 ${city.name}: Date & Prayer Window`;
  const description = `Eid al-Fitr 2027 in ${locLabel}: expected Tue 9 Mar (or Wed 10 Mar). Sunrise ${d9[1]}, earliest Eid prayer window ${win9}, Zakat al-Fitr deadline.`;

  const siblings = EID_CITIES.filter((c) => c.slug !== city.slug);

  const faq = [
    [`When is Eid al-Fitr 2027 in ${city.name}?`, `Eid al-Fitr in ${city.name} is expected on Tuesday 9 March 2027 (if Ramadan is 29 days) or Wednesday 10 March 2027 (if Ramadan is 30 days), confirmed by your local masjid or moon sighting council on Monday evening, 8 March.`],
    [`What time can Eid prayer start in ${city.name}?`, `On Tuesday 9 March 2027, sunrise in ${city.name} is at ${d9[1]} (${city.tzLabel}), so the earliest permissible Eid prayer window opens around ${win9}. On Wednesday 10 March, sunrise is ${d10[1]} (earliest window around ${win10}). Always check your specific mosque's scheduled jama'ah time.`],
    [`When is the Zakat al-Fitr deadline in ${city.name}?`, `Zakat al-Fitr (Fitrana) must be paid before the Eid al-Fitr prayer begins in ${city.name}. Pay through your local mosque or trusted charity a few days early so it reaches needy families before Eid morning.`],
  ];

  const crumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Muslim Matching", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "Eid al-Fitr 2027", item: SITE + "/eid-al-fitr-2027/" },
      { "@type": "ListItem", position: 3, name: city.name, item: SITE + path },
    ],
  };

  const body = `${pageHero({
    eyebrow: `Eid al-Fitr 2027 · ${city.country}`,
    h1: `Eid al-Fitr 2027 in ${city.name}`,
    lead: `Expected date: Tuesday 9 March 2027 (or Wednesday 10 March after local moon sighting). Sunrise in ${city.name} is ${d9[1]}, opening the earliest Eid prayer window around ${win9} (${city.tzLabel}).`,
    spot: "",
  })}

<section class="wrap -mt-6">
  <div class="mx-auto max-w-3xl">
    <div class="grid gap-3 sm:grid-cols-3">
      <div class="card p-5 text-center">
        <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Expected Eid Date</p>
        <p class="mt-2 font-display text-2xl font-bold text-ultra">Tue 9 Mar 2027</p>
        <p class="mt-1 text-xs text-ink/60">or Wed 10 Mar (moon sighting)</p>
      </div>
      <div class="card p-5 text-center">
        <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">9 Mar Sunrise</p>
        <p class="mt-2 font-display text-2xl font-bold text-ink tabular-nums">${d9[1]}</p>
        <p class="mt-1 text-xs text-ink/60">Fajr ${d9[0]} · ${city.tzLabel}</p>
      </div>
      <div class="card p-5 text-center">
        <p class="text-xs font-semibold uppercase tracking-wide text-ink/60">Earliest Eid Window</p>
        <p class="mt-2 font-display text-2xl font-bold text-ultra tabular-nums">${win9}</p>
        <p class="mt-1 text-xs text-ink/60">~15 min after sunrise until Dhuhr</p>
      </div>
    </div>

    <div class="prose-page mt-12">
      <h2>Eid al-Fitr 2027 prayer window in ${city.name}</h2>
      <p>Because mosques confirm 1 Shawwal 1448 AH after sunset on Monday 8 March 2027, both possible Eid morning windows for ${city.name} are shown below (times via AlAdhan, ${city.tzLabel}). Updated ${UPDATED_HUMAN}.</p>
      <p class="!mt-2 !mb-1 !text-xs !text-ink/60 sm:hidden">Swipe sideways to see all columns →</p>
      <div class="cmp-wrap" tabindex="0" role="region" aria-label="Eid al-Fitr 2027 morning times in ${city.name}">
        <table class="cmp cmp-3">
          <caption class="sr-only">Eid al-Fitr 2027 morning prayer window in ${city.name}</caption>
          <thead><tr><th scope="col">Possible Eid Day</th><th scope="col">Fajr / Sunrise</th><th scope="col">Earliest Eid Prayer Window</th></tr></thead>
          <tbody>
            <tr><th scope="row">Tuesday 9 March 2027</th><td>Fajr ${d9[0]} · Sunrise ${d9[1]}</td><td>From ~${win9} until before Dhuhr</td></tr>
            <tr><th scope="row">Wednesday 10 March 2027</th><td>Fajr ${d10[0]} · Sunrise ${d10[1]}</td><td>From ~${win10} until before Dhuhr</td></tr>
          </tbody>
        </table>
      </div>
      <p>${city.localNote}</p>

      <h2>Before you leave for Eid prayer in ${city.name}</h2>
      <ul>
        <li><strong>Pay <a href="/zakat-al-fitr-2027/">Zakat al-Fitr (Fitrana)</a> before prayer:</strong> confirm your local ${city.name} mosque's 2027 per-person rate and pay for every household member.</li>
        <li><strong>Check annual Zakat al-Mal:</strong> calculate your 2.5% Zakat privately with our <a href="/zakat-calculator/">Zakat calculator</a>.</li>
        <li><strong>Review the last ten nights:</strong> see <a href="/laylatul-qadr-2027/">Laylatul Qadr 2027 odd nights</a> and your full <a href="/ramadan-2027/${city.slug}/">Ramadan 2027 ${city.name} timetable</a>.</li>
        <li><strong>Planning for marriage in Shawwal?</strong> Read our <a href="${city.moneyHref}">${city.moneyLabel}</a> or browse our <a href="/nikah-checklist/">interactive nikah checklist</a>.</li>
      </ul>

      <h2>Other Eid al-Fitr 2027 city guides</h2>
      <p><a href="/eid-al-fitr-2027/">All ${EID_CITIES.length} Eid cities</a> · ${siblings.map((s) => `<a href="/eid-al-fitr-2027/${s.slug}/">${s.name}</a>`).join(" · ")}</p>
    </div>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: `Questions about Eid al-Fitr 2027 in ${city.name}` })}
${ctaBand(`eid_${city.slug}_footer`, "Looking for a righteous spouse after Ramadan?", "Muslim Matching helps practising Muslims vet for marriage in five written stages with no photos and no private chat.")}`;

  return {
    path,
    title,
    description,
    priority: "0.7",
    schema: [
      ORG_SCHEMA,
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      crumb,
    ],
    body,
  };
}

export function wave7EidPages(helpers) {
  return [
    buildEidHub(helpers),
    ...EID_CITIES.map((c) => buildEidCityPage(c, helpers)),
  ];
}
