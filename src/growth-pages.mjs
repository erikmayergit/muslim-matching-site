// Wave 1 SEO growth engines for muslim-matching.com (23 Dec 2026):
// 1. Live Hijri Date Today & Islamic Calendar 2027 (/hijri-date-today/)
// 2. Ramadan 2027 City Hub (/ramadan-2027/) + 100 city timetable pages (/ramadan-2027/<city>/)
// 3. Islamic Marriage Glossary hub (/glossary/) + 4 zero-difficulty missing term pages
//    (/glossary/fitna/, /glossary/rishta/, /glossary/iddah/, /glossary/khula/)
//
// Facts and rules:
// - Prayer times come strictly from src/ramadan-2027-times.json (AlAdhan, verified 23 Dec 2026).
// - 2027 Islamic dates verified against Umm al-Qura / FCNA / USNO (23 Dec 2026).
// - Religious rules follow GL-007: no Qur'an or hadith text typed from memory; reference verse
//   numbers and verified scholarly pages instead. Plain, friendly voice (L-05). No prices.

import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { WAVE2_GLOSSARY_TERMS } from "./wave2-pages.mjs";
import { WAVE6_GLOSSARY_TERMS } from "./wave6-glossary.mjs";
import { WAVE9_GLOSSARY_TERMS } from "./wave9-glossary.mjs";

const DIR = dirname(fileURLToPath(import.meta.url));
const TIMES = JSON.parse(readFileSync(join(DIR, "ramadan-2027-times.json"), "utf8"));
const UPDATED = "2026-12-24";
const UPDATED_HUMAN = "24 December 2026";

const TZ_LABEL = {
  "America/New_York": "Eastern Time (EST)",
  "America/Detroit": "Eastern Time (EST)",
  "America/Indiana/Indianapolis": "Eastern Time (EST)",
  "America/Toronto": "Eastern Time (EST)",
  "America/Halifax": "Atlantic Standard Time (AST)",
  "America/Chicago": "Central Time (CST)",
  "America/Winnipeg": "Central Time (UTC-5, permanent)",
  "America/Phoenix": "Mountain Standard Time (MST)",
  "America/Denver": "Mountain Standard Time (MST)",
  "America/Edmonton": "Alberta Time (UTC-6, permanent)",
  "America/Los_Angeles": "Pacific Time (PST)",
  "America/Vancouver": "Pacific Time (UTC-7, permanent)",
  "Europe/London": "UK Time (GMT)",
  "Europe/Dublin": "Ireland Time (GMT)",
  "Europe/Paris": "Central European Time (CET)",
  "Europe/Amsterdam": "Central European Time (CET)",
  "Europe/Berlin": "Central European Time (CET)",
  "Europe/Brussels": "Central European Time (CET)",
  "Europe/Stockholm": "Central European Time (CET)",
  "Europe/Vienna": "Central European Time (CET)",
  "Europe/Zurich": "Central European Time (CET)",
  "Europe/Rome": "Central European Time (CET)",
  "Europe/Istanbul": "Turkey Time (TRT)",
  "Asia/Dubai": "Gulf Standard Time (GST)",
  "Asia/Muscat": "Gulf Standard Time (GST)",
  "Asia/Riyadh": "Arabia Standard Time (AST)",
  "Asia/Qatar": "Arabia Standard Time (AST)",
  "Asia/Bahrain": "Arabia Standard Time (AST)",
  "Asia/Kuwait": "Arabia Standard Time (AST)",
  "Asia/Amman": "Arabia Standard Time (AST)",
  "Africa/Cairo": "Eastern European Time (EET)",
  "Africa/Lagos": "West Africa Time (WAT)",
  "Asia/Karachi": "Pakistan Standard Time (PKT)",
  "Asia/Dhaka": "Bangladesh Standard Time (BST)",
  "Asia/Jakarta": "Western Indonesia Time (WIB)",
  "Asia/Kuala_Lumpur": "Malaysia Time (MYT)",
  "Asia/Singapore": "Singapore Time (SGT)",
  "Australia/Sydney": "Australian Eastern Daylight Time (AEDT)",
  "Australia/Melbourne": "Australian Eastern Daylight Time (AEDT)",
  "Australia/Adelaide": "Australian Central Daylight Time (ACDT)",
  "Australia/Brisbane": "Australian Eastern Standard Time (AEST)",
  "Australia/Perth": "Australian Western Standard Time (AWST)",
  "Pacific/Auckland": "New Zealand Daylight Time (NZDT)",
  "Africa/Johannesburg": "South Africa Standard Time (SAST)",
};

const cleanMethod = (m) =>
  String(m)
    .replace("Diyanet İşleri Başkanlığı, Turkey (experimental)", "Diyanet İşleri Başkanlığı (Türkiye)")
    .trim();

export const CITY_GROUPS = [
  {
    region: "United States",
    note: "Times use the Islamic Society of North America (ISNA) method. The Fiqh Council of North America has announced Monday 8 February 2027 as the first fast and Tuesday 9 March 2027 as Eid al-Fitr. Mosques that wait for a local sighting may start on Tuesday 9 February.",
    cities: [
      {
        name: "New York", slug: "new-york", country: "USA",
        localNote: "New York City public schools are closed on Tuesday 9 March 2027 for Eid al-Fitr. Because Ramadan 2027 finishes before the US daylight saving switch on 14 March, all 30 days in New York stay on Eastern Standard Time.",
        communityHtml: `Explore our data on <a href="/blog/muslim-population-new-york/">Muslims in New York</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or read <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Chicago", slug: "chicago", country: "USA",
        localNote: "Chicago sits in winter throughout Ramadan 2027, keeping early February fasts relatively short before daylight stretches out toward March. All 30 days fall on Central Standard Time before the mid-March clock change.",
        communityHtml: `Explore our data on <a href="/blog/muslim-population-illinois/">Muslims in Illinois</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or read <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Dallas", slug: "dallas", country: "USA",
        localNote: "At Dallas's southern latitude, winter daylight changes more gradually than in northern US cities, so suhoor and iftar shift by about two minutes every few days across February and early March.",
        communityHtml: `Explore our data on <a href="/blog/muslim-population-texas/">Muslims in Texas</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or read <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Detroit", slug: "detroit", country: "USA",
        localNote: "Greater Detroit and Dearborn sit near the western edge of Eastern Standard Time, so both fajr and maghrib occur noticeably later on the clock than in New York even though both share Eastern Time.",
        communityHtml: `Explore our data on <a href="/blog/muslim-population-michigan/">Muslims in Michigan</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or read <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Houston", slug: "houston", country: "USA",
        localNote: "Houston's milder February weather and closer proximity to the equator mean fasting hours stay steady around twelve to thirteen hours across the month, with maghrib after 6:00 PM from Day 1.",
        communityHtml: `Explore our data on <a href="/blog/muslim-population-texas/">Muslims in Texas</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or read <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Los Angeles", slug: "los-angeles", country: "USA",
        localNote: "Southern California mosques vary between the Fiqh Council of North America calendar (starting 8 February) and local crescent sighting committees (which may start 9 February). All Ramadan dates stay on Pacific Standard Time.",
        communityHtml: `Explore our data on <a href="/blog/muslim-population-california/">Muslims in California</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or read <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Minneapolis", slug: "minneapolis", country: "USA",
        localNote: "Minneapolis's northern latitude gives it some of the shortest early-Ramadan fasts in the United States, with daylight lengthening rapidly by nearly an hour and a half between 8 February and 9 March.",
        communityHtml: `Explore our data on <a href="/blog/muslim-population-minnesota/">Muslims in Minnesota</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or read <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Philadelphia", slug: "philadelphia", country: "USA",
        localNote: "Philadelphia's suhoor and iftar times run roughly four to six minutes after New York each day on Eastern Standard Time, finishing before the US spring clock change on 14 March 2027.",
        communityHtml: `Explore our data on <a href="/blog/muslim-population-usa/">Muslims in the USA</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or read <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Washington DC", slug: "washington-dc", country: "USA",
        localNote: "Across Washington DC, Northern Virginia and Maryland, mosques follow either ISNA/FCNA calculation or local moon sighting. Maghrib moves from roughly 5:37 PM on Day 1 to past 6:08 PM by the end of Ramadan.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-usa/">Muslims in the USA</a>, or <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Atlanta", slug: "atlanta", country: "USA",
        localNote: "Atlanta sits near the western side of Eastern Standard Time, placing both fajr and maghrib over thirty minutes later on the clock than in New York, with mild winter temperatures across Ramadan 2027.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-usa/">Muslims in the USA</a>, or <a href="/mahr-calculator/">free mahr calculator</a>.`,
      },
      {
        name: "Boston", slug: "boston", country: "USA",
        localNote: "Sitting near the eastern edge of Eastern Standard Time, Boston breaks its fast roughly fifteen minutes earlier than New York each evening before clocks spring forward on 14 March.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-usa/">Muslims in the USA</a>, or <a href="/nikah-readiness-quiz/">nikah readiness quiz</a>.`,
      },
      {
        name: "Columbus", slug: "columbus", country: "USA",
        localNote: "Greater Columbus has one of the fastest-growing Muslim communities in the Midwest. All 30 days of Ramadan 2027 stay on Eastern Standard Time before the mid-March daylight saving change.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-usa/">Muslims in the USA</a>, or <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Orlando", slug: "orlando", country: "USA",
        localNote: "At Orlando's southern latitude, fasting lengths stay between twelve and thirteen hours throughout February and early March, with maghrib after 6:10 PM from Day 1 on Eastern Standard Time.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-florida/">Muslims in Florida</a>, or <a href="/dua-for-marriage/">authentic duas for marriage</a>.`,
      },
      {
        name: "Phoenix", slug: "phoenix", country: "USA",
        localNote: "Arizona does not observe daylight saving time, keeping Phoenix on Mountain Standard Time year-round. Mild desert winter evenings bring iftar after 6:05 PM from Day 1.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-usa/">Muslims in the USA</a>, or <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "San Francisco", slug: "san-francisco", country: "USA",
        localNote: "Across San Francisco, Oakland and the Bay Area, mosques announce the start date via either FCNA calculation or local moon sighting. All Ramadan dates fall on Pacific Standard Time.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-california/">Muslims in California</a>, or <a href="/nikah-readiness-quiz/">nikah readiness quiz</a>.`,
      },
      {
        name: "Seattle", slug: "seattle", country: "USA",
        localNote: "Seattle's northern Pacific latitude starts Ramadan 2027 with crisp eleven-and-a-half-hour fasts that lengthen rapidly by nearly ninety minutes before Eid al-Fitr.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-usa/">Muslims in the USA</a>, or <a href="/mahr-calculator/">free mahr calculator</a>.`,
      },
      {
        name: "San Diego", slug: "san-diego", country: "USA",
        localNote: "At Southern California's mild coastal latitude on Pacific Standard Time, San Diego starts Ramadan 2027 at just under twelve hours and reaches roughly twelve hours and fifty minutes by Day 30.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-california/">Muslims in California</a>, or <a href="/nikah-checklist/">interactive nikah checklist</a>.`,
      },
      {
        name: "Miami", slug: "miami", country: "USA",
        localNote: "Miami sits farther south than most major US cities, keeping daily fasting hours steady between twelve hours thirteen minutes and just under thirteen hours across Ramadan 2027 on Eastern Standard Time.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-florida/">Muslims in Florida</a>, or <a href="/nikah-question-generator/">halal marriage question generator</a>.`,
      },
      {
        name: "Austin", slug: "austin", country: "USA",
        localNote: "Central Texas stays on Central Standard Time through all of Ramadan 2027, with iftar from 6:14 PM on Day 1 and mild late-winter evenings across the month.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-texas/">Muslims in Texas</a>, or <a href="/wali-intro-template/">walī introduction template</a>.`,
      },
      {
        name: "Denver", slug: "denver", country: "USA",
        localNote: "Denver stays on Mountain Standard Time throughout Ramadan 2027 before the mid-March US clock change, with fasts growing by about seventy minutes from Day 1 to Day 30.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-usa/">Muslims in the USA</a>, or <a href="/nikah-checklist/">interactive nikah checklist</a>.`,
      },
      {
        name: "Charlotte", slug: "charlotte", country: "USA",
        localNote: "Charlotte observes Eastern Standard Time across Ramadan 2027, with suhoor ending near 6:06 AM and iftar arriving around 5:59 PM on Day 1, lengthening by roughly one hour by Eid.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-usa/">Muslims in the USA</a>, or <a href="/muslim-marriage-app-professionals/">Muslim professionals guide</a>.`,
      },
      {
        name: "Raleigh", slug: "raleigh", country: "USA",
        localNote: "Across Raleigh, Durham and Chapel Hill, mosques announce Ramadan via FCNA calculation or local sighting. Sitting slightly east of Charlotte on EST, iftar arrives about ten minutes earlier each evening.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-usa/">Muslims in the USA</a>, or <a href="/nikah-question-generator/">halal marriage question generator</a>.`,
      },
      {
        name: "San Jose", slug: "san-jose", country: "USA",
        localNote: "Across Silicon Valley and South Bay mosques, Ramadan 2027 falls entirely on Pacific Standard Time before the 14 March clock change, with fasts rising from eleven hours forty-nine minutes on Day 1 to nearly thirteen hours by Day 30.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/muslim-marriage-app-professionals/">Muslim professionals guide</a>, or <a href="/nikah-nama-conditions-builder/">nikah nama conditions builder</a>.`,
      },
      {
        name: "Tampa", slug: "tampa", country: "USA",
        localNote: "Tampa's Gulf Coast latitude keeps February fasts comfortable and steady on Eastern Standard Time, starting at twelve hours nine minutes (iftar at 6:16 PM) and lengthening by forty-four minutes across the month.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-florida/">Muslims in Florida</a>, or <a href="/mahram-checker/">Islamic mahram checker</a>.`,
      },
      {
        name: "Baltimore", slug: "baltimore", country: "USA",
        localNote: "Located just north-east of Washington DC on Eastern Standard Time, Baltimore's suhoor and iftar sit roughly two minutes ahead of DC each day before clocks spring forward on 14 March.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-usa/">Muslims in the USA</a>, or <a href="/nikah-checklist/">interactive nikah checklist</a>.`,
      },
      {
        name: "Indianapolis", slug: "indianapolis", country: "USA",
        localNote: "Sitting near the far western edge of Eastern Standard Time, Indianapolis sees fajr near 6:30 AM and sunset past 6:12 PM on Day 1, roughly fifty minutes later on the clock than New York.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-usa/">Muslims in the USA</a>, or <a href="/wali-intro-template/">walī introduction template</a>.`,
      },
      {
        name: "St Louis", slug: "st-louis", country: "USA",
        localNote: "St Louis stays on Central Standard Time through all 30 days of Ramadan 2027, with fasts growing by sixty-seven minutes from eleven hours forty-six minutes on Day 1 to nearly thirteen hours by Eid.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-usa/">US Muslim marriage app guide</a>, <a href="/blog/muslim-population-usa/">Muslims in the USA</a>, or <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
    ],
  },
  {
    region: "Canada",
    note: "Times use the Islamic Society of North America (ISNA) method. Many Canadian mosques follow the Fiqh Council of North America (expected start Monday 8 February 2027), while others wait for a local sighting and may start on Tuesday 9 February.",
    cities: [
      {
        name: "Toronto", slug: "toronto", country: "Canada",
        localNote: "Ramadan 2027 falls in mid-winter in Toronto and the Greater Toronto Area, before clocks spring forward on 14 March. Expect fasts to lengthen steadily as March approaches.",
        communityHtml: `Explore our data on <a href="/blog/muslim-population-canada/">Muslims in Canada</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or read <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Montreal", slug: "montreal", country: "Canada",
        localNote: "Because Montreal lies farther east than Toronto in the same Eastern Standard Time zone, both fajr and maghrib arrive roughly twenty to twenty-five minutes earlier on the clock each day.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-canada/">Canada Muslim marriage app guide</a>, <a href="/blog/muslim-population-canada/">Muslims in Canada</a>, or <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Ottawa", slug: "ottawa", country: "Canada",
        localNote: "Ottawa-Gatineau holds over 114,000 Muslims on Eastern Standard Time, with suhoor and iftar sitting roughly ten minutes after Montreal and roughly fifteen minutes ahead of Toronto.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-canada/">Canada Muslim marriage app guide</a>, <a href="/blog/muslim-population-canada/">Muslims in Canada</a>, or <a href="/nikah-readiness-quiz/">nikah readiness quiz</a>.`,
      },
      {
        name: "Calgary", slug: "calgary", country: "Canada",
        localNote: "Following Alberta's move to permanent Alberta Time (UTC-6), Calgary's sunrise and iftar sit an hour later on the clock in early February, with total fasting hours stretching by over an hour and forty minutes between Day 1 and Eid al-Fitr.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-canada/">Canada Muslim marriage app guide</a>, <a href="/blog/muslim-population-canada/">Muslims in Canada</a>, or <a href="/mahr-calculator/">free mahr calculator</a>.`,
      },
      {
        name: "Edmonton", slug: "edmonton", country: "Canada",
        localNote: "As one of Canada's northernmost major Muslim communities on Alberta's permanent UTC-6 (Alberta Time), Edmonton sees rapid daylight growth across February and early March without a seasonal clock change.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-canada/">Canada Muslim marriage app guide</a>, <a href="/blog/muslim-population-canada/">Muslims in Canada</a>, or <a href="/dua-for-marriage/">authentic duas for marriage</a>.`,
      },
      {
        name: "Vancouver", slug: "vancouver", country: "Canada",
        localNote: "Following British Columbia's move to permanent Pacific Time (UTC-7), both suhoor (around 7:04 AM on Day 1) and iftar (around 6:21 PM) sit an hour later on the clock than in nearby Seattle while total fasting hours grow by roughly an hour and forty minutes across the month.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-canada/">Canada Muslim marriage app guide</a>, <a href="/blog/muslim-population-canada/">Muslims in Canada</a>, or <a href="/nikah-checklist/">interactive nikah checklist</a>.`,
      },
      {
        name: "Winnipeg", slug: "winnipeg", country: "Canada",
        localNote: "Under Manitoba's permanent Central Daylight Time (UTC-5), Winnipeg's suhoor ends after 7:15 AM and sunset falls at 6:35 PM on Day 1, with fasts lengthening by about an hour and forty-two minutes through Ramadan 2027.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-canada/">Canada Muslim marriage app guide</a>, <a href="/blog/muslim-population-canada/">Muslims in Canada</a>, or <a href="/wali-intro-template/">walī introduction template</a>.`,
      },
      {
        name: "Mississauga", slug: "mississauga", country: "Canada",
        localNote: "Home to one of Canada's largest Muslim communities just west of Toronto on Eastern Standard Time, Mississauga's suhoor and iftar sit roughly one minute after Toronto across all 30 days of Ramadan 2027.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-canada/">Canada Muslim marriage app guide</a>, <a href="/blog/muslim-population-canada/">Muslims in Canada</a>, or <a href="/nikah-nama-conditions-builder/">nikah nama conditions builder</a>.`,
      },
      {
        name: "Halifax", slug: "halifax", country: "Canada",
        localNote: "On Canada's Atlantic coast (Atlantic Standard Time), Halifax starts Ramadan 2027 at eleven hours thirty minutes on Day 1 and adds roughly an hour and twenty-four minutes before Eid al-Fitr.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-canada/">Canada Muslim marriage app guide</a>, <a href="/blog/muslim-population-canada/">Muslims in Canada</a>, or <a href="/mahram-checker/">Islamic mahram checker</a>.`,
      },
    ],
  },
  {
    region: "United Kingdom",
    note: "Times use the Muslim World League method. In the UK, mosques differ more on fajr than on maghrib, so use this timetable to plan and check your local mosque timetable before you fast. The expected start is Monday 8 February 2027, or Tuesday 9 February for mosques that wait for a local moon sighting.",
    cities: [
      {
        name: "London", slug: "london", country: "UK",
        localNote: "London's entire Ramadan 2027 sits on Greenwich Mean Time before UK clocks change at the end of March. Central London mosques (such as East London Mosque and Regent's Park) publish their own unified fajr schedules each year, which can differ by several minutes from standard MWL calculation.",
        communityHtml: `Explore our census data on <a href="/blog/muslim-population-london/">Muslims in London</a> and <a href="/blog/single-muslims-uk/">single Muslims in the UK</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Birmingham", slug: "birmingham", country: "UK",
        localNote: "Birmingham sits slightly north and west of London, so fajr starts a few minutes later and maghrib sets about five minutes after London throughout February and early March on GMT.",
        communityHtml: `Explore our census data on <a href="/blog/single-muslims-uk/">single Muslims in Birmingham and the UK</a> and <a href="/blog/muslim-population-uk/">Muslims in the UK</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Manchester", slug: "manchester", country: "UK",
        localNote: "Manchester's northern latitude causes daylight to expand by almost two hours across Ramadan 2027, taking fasts from just over eleven hours at the start to more than thirteen hours by Eid.",
        communityHtml: `Explore our census data on <a href="/blog/single-muslims-uk/">single Muslims in Manchester and the UK</a> and <a href="/blog/muslim-population-uk/">Muslims in the UK</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Bradford", slug: "bradford", country: "UK",
        localNote: "Many Bradford mosques follow local UK moon sighting announcements, which can place Day 1 on Tuesday 9 February if the crescent is not confirmed locally on Sunday evening.",
        communityHtml: `Explore our census data on <a href="/blog/muslim-population-bradford/">Muslims in Bradford</a> and <a href="/blog/single-muslims-uk/">single Muslims in the UK</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Leicester", slug: "leicester", country: "UK",
        localNote: "Leicester's fajr and maghrib times sit closely between London and Birmingham on GMT, with all 30 days of Ramadan 2027 finishing well before British Summer Time begins on 28 March.",
        communityHtml: `Explore our census data on <a href="/blog/muslim-population-uk/">Muslims in the UK</a> and <a href="/blog/single-muslims-uk/">single Muslims in Leicester and the UK</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Glasgow", slug: "glasgow", country: "UK",
        localNote: "Alongside Edinburgh at Scotland's northern latitude, Glasgow sees the biggest shift in UK fasting length across Ramadan 2027, growing by just over two hours from early February to early March.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/muslim-population-uk/">Muslims in the UK</a>, or <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Leeds", slug: "leeds", country: "UK",
        localNote: "Leeds sits right beside Bradford in West Yorkshire on GMT, so suhoor and iftar fall within one to two minutes of Bradford's timetable throughout Ramadan 2027.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/muslim-population-uk/">Muslims in the UK</a>, or <a href="/blog/single-muslims-uk/">single Muslims in the UK</a>.`,
      },
      {
        name: "Luton", slug: "luton", country: "UK",
        localNote: "Nearly a third of Luton's residents are Muslim (2021 Census). Sitting just north of London on GMT, Luton's fajr and maghrib sit within two minutes of London's times.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/single-muslims-uk/">single Muslims in Luton and the UK</a>, or <a href="/mahr-calculator/">free mahr calculator</a>.`,
      },
      {
        name: "Blackburn", slug: "blackburn", country: "UK",
        localNote: "Blackburn with Darwen has one of Britain's highest Muslim population shares (35.0%). Many Lancashire mosques confirm Ramadan start and Eid via local UK moon sighting announcements.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/muslim-population-uk/">Muslims in the UK</a>, or <a href="/nikah-readiness-quiz/">nikah readiness quiz</a>.`,
      },
      {
        name: "Oldham", slug: "oldham", country: "UK",
        localNote: "Sitting just east of Manchester in Greater Manchester on GMT, Oldham's suhoor and iftar track Manchester's times closely, lengthening by almost two hours across the month.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/single-muslims-uk/">single Muslims in the UK</a>, or <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Sheffield", slug: "sheffield", country: "UK",
        localNote: "Sheffield's South Yorkshire latitude places suhoor and iftar closely between Leeds and Leicester on GMT, finishing well before British Summer Time starts on 28 March.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/muslim-population-uk/">Muslims in the UK</a>, or <a href="/dua-for-marriage/">authentic duas for marriage</a>.`,
      },
      {
        name: "Cardiff", slug: "cardiff", country: "UK",
        localNote: "Because Cardiff sits farther west than England's major cities while sharing GMT, maghrib arrives roughly twelve to fifteen minutes later on the clock than in London each evening.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/muslim-population-uk/">Muslims in the UK</a>, or <a href="/blog/is-a-nikah-legally-binding-in-uk/">UK nikah legal guide</a>.`,
      },
      {
        name: "Nottingham", slug: "nottingham", country: "UK",
        localNote: "Located in the East Midlands on GMT, Nottingham's suhoor and iftar sit closely beside Leicester and Sheffield, expanding from eleven hours twenty-three minutes on Day 1 to just over thirteen hours by Eid.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/single-muslims-uk/">single Muslims in the UK</a>, or <a href="/nikah-checklist/">interactive nikah checklist</a>.`,
      },
      {
        name: "Bristol", slug: "bristol", country: "UK",
        localNote: "Sitting in South West England on GMT, Bristol breaks its fast roughly ten minutes after London each evening, with fasting hours growing by nearly an hour and fifty minutes across Ramadan 2027.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/muslim-population-uk/">Muslims in the UK</a>, or <a href="/nikah-question-generator/">halal marriage question generator</a>.`,
      },
      {
        name: "Coventry", slug: "coventry", country: "UK",
        localNote: "Coventry sits just east of Birmingham in the West Midlands on GMT, so fajr and maghrib fall within two minutes of Birmingham's timetable throughout February and early March.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/single-muslims-uk/">single Muslims in the UK</a>, or <a href="/wali-intro-template/">walī introduction template</a>.`,
      },
      {
        name: "Newcastle", slug: "newcastle", country: "UK",
        localNote: "In North East England on GMT, Newcastle starts Ramadan 2027 with fasts around eleven hours seventeen minutes before lengthening by over two hours before Eid al-Fitr.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/muslim-population-uk/">Muslims in the UK</a>, or <a href="/muslim-marriage-app-for-hijabi-niqabi/">hijabi &amp; niqabi marriage app guide</a>.`,
      },
      {
        name: "Edinburgh", slug: "edinburgh", country: "UK",
        localNote: "At Scotland's northern latitude on GMT, Edinburgh starts Ramadan 2027 with crisp eleven-hour-fourteen-minute fasts that expand by just over two hours before Eid, arriving four minutes earlier on the clock than Glasgow.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/muslim-population-uk/">Muslims in the UK</a>, or <a href="/muslim-marriage-app-for-practising-muslims/">app for practising Muslims</a>.`,
      },
      {
        name: "Liverpool", slug: "liverpool", country: "UK",
        localNote: "Sitting just west of Manchester on GMT, Liverpool's fajr and maghrib fall roughly three minutes after Manchester each day, with fasting length expanding by almost two hours across Ramadan 2027.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/single-muslims-uk/">single Muslims in the UK</a>, or <a href="/nikah-nama-conditions-builder/">nikah nama conditions builder</a>.`,
      },
      {
        name: "Southampton", slug: "southampton", country: "UK",
        localNote: "On England's south coast on GMT, Southampton enjoys slightly milder winter fasts that start at eleven hours thirty minutes on Day 1 and lengthen by an hour and forty-six minutes before Eid.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/blog/muslim-population-uk/">Muslims in the UK</a>, or <a href="/mahram-checker/">Islamic mahram checker</a>.`,
      },
      {
        name: "Oxford", slug: "oxford", country: "UK",
        localNote: "Oxford's suhoor and iftar sit roughly four to five minutes after London on GMT throughout February and early March, finishing well before British Summer Time begins on 28 March.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/muslim-marriage-app-professionals/">Muslim professionals guide</a>, or <a href="/nikah-checklist/">interactive nikah checklist</a>.`,
      },
      {
        name: "Cambridge", slug: "cambridge", country: "UK",
        localNote: "Sitting slightly north-east of London on GMT, Cambridge breaks its fast roughly two to three minutes earlier than London each evening across Ramadan 2027.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-uk/">UK Muslim marriage app guide</a>, <a href="/muslim-marriage-app-professionals/">Muslim professionals guide</a>, or <a href="/nikah-question-generator/">halal marriage question generator</a>.`,
      },
    ],
  },
  {
    region: "Ireland",
    note: "Times use the Muslim World League method in Ireland Time (GMT). Irish mosques announce the confirmed start date through local Islamic centres such as Clonskeagh and Dublin City mosques.",
    cities: [
      {
        name: "Dublin", slug: "dublin", country: "Ireland",
        localNote: "Because Dublin sits farther west than Britain while sharing GMT in winter, both suhoor and iftar occur around twenty minutes later on the clock than in London.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, read our <a href="/blog/ramadan-2027/">Ramadan 2027 guide</a>, or see <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
    ],
  },
  {
    region: "Europe",
    note: "The European Council for Fatwa and Research and Türkiye's Diyanet have announced Monday 8 February 2027 as the first day of fasting and Tuesday 9 March 2027 as Eid al-Fitr. Mosques that wait for a local sighting may start one day later.",
    cities: [
      {
        name: "Paris", slug: "paris", country: "France",
        localNote: "Paris stays on Central European Time (CET) throughout Ramadan 2027. Because France uses CET while sitting relatively far west, both fajr and maghrib fall roughly an hour later on the clock than in London.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or see <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Amsterdam", slug: "amsterdam", country: "Netherlands",
        localNote: "Amsterdam's latitude brings a rapid daylight jump across Ramadan 2027, adding nearly two hours to the daily fast between 8 February and 9 March on Central European Time.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or see <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Berlin", slug: "berlin", country: "Germany",
        localNote: "Berlin sits toward the eastern side of Central European Time, so fajr and maghrib fall roughly thirty-five minutes earlier on the clock than in Amsterdam and forty-five minutes earlier than in Paris.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or see <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Istanbul", slug: "istanbul", country: "Türkiye",
        localNote: "Times follow Türkiye's Diyanet calendar, which places 1 Ramadan on Monday 8 February 2027 and Eid al-Fitr (Ramazan Bayramı) on Tuesday 9 March 2027 on permanent Turkey Time (UTC+3).",
        communityHtml: `Read our full <a href="/blog/ramadan-2027/">Ramadan 2027 guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or see <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Brussels", slug: "brussels", country: "Belgium",
        localNote: "Brussels observes Central European Time (CET) throughout Ramadan 2027 before Europe's late-March clock change, with fasting length expanding by nearly two hours from 8 February to 9 March.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or take our <a href="/nikah-readiness-quiz/">nikah readiness quiz</a>.`,
      },
      {
        name: "Frankfurt", slug: "frankfurt", country: "Germany",
        localNote: "Located in western Germany on Central European Time, Frankfurt breaks its fast roughly twenty minutes after Berlin and fifteen minutes before Brussels each evening.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or try our <a href="/mahr-calculator/">free mahr calculator</a>.`,
      },
      {
        name: "Stockholm", slug: "stockholm", country: "Sweden",
        localNote: "At Stockholm's northern Nordic latitude, winter Ramadan 2027 starts with one of Europe's shortest fasts (around eleven hours) before daylight expands rapidly by nearly two and a half hours before Eid.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or read <a href="/dua-for-marriage/">authentic duas for marriage</a>.`,
      },
      {
        name: "Munich", slug: "munich", country: "Germany",
        localNote: "Located in southern Germany on Central European Time, Munich starts Ramadan 2027 around eleven hours thirty-seven minutes and lengthens by roughly an hour and thirty-seven minutes before Eid al-Fitr.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, try our <a href="/mahr-calculator/">mahr calculator</a>, or use our <a href="/nikah-checklist/">nikah checklist</a>.`,
      },
      {
        name: "Vienna", slug: "vienna", country: "Austria",
        localNote: "Sitting near the eastern edge of Central European Time, Vienna breaks its fast roughly twenty minutes earlier on the clock than Munich and almost an hour earlier than Paris each evening.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, try our <a href="/nikah-question-generator/">marriage question generator</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Zurich", slug: "zurich", country: "Switzerland",
        localNote: "Zurich stays on Central European Time throughout Ramadan 2027 before late-March daylight saving, with fasts growing from eleven hours forty minutes on Day 1 to just over thirteen hours by Day 30.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, explore our <a href="/muslim-marriage-app-professionals/">Muslim professionals guide</a>, or try our <a href="/wali-intro-template/">walī intro template</a>.`,
      },
      {
        name: "Lyon", slug: "lyon", country: "France",
        localNote: "Sitting south-east of Paris on Central European Time, Lyon starts Ramadan 2027 at eleven hours forty-three minutes (sunset at 5:56 PM) and lengthens by roughly an hour and twenty-nine minutes by Day 30.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, try our <a href="/nikah-nama-conditions-builder/">nikah nama conditions builder</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Marseille", slug: "marseille", country: "France",
        localNote: "On France's Mediterranean coast on Central European Time, Marseille's milder winter fasts run from eleven hours forty-nine minutes on Day 1 to thirteen hours ten minutes by Day 30.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, try our <a href="/mahram-checker/">Islamic mahram checker</a>, or read <a href="/dua-for-marriage/">authentic duas for marriage</a>.`,
      },
      {
        name: "Rotterdam", slug: "rotterdam", country: "Netherlands",
        localNote: "Rotterdam sits just south-west of Amsterdam on Central European Time, placing fajr and maghrib two to three minutes after Amsterdam while fasts grow by nearly an hour and fifty-one minutes across Ramadan 2027.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, try our <a href="/nikah-checklist/">interactive nikah checklist</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Milan", slug: "milan", country: "Italy",
        localNote: "Milan stays on Central European Time throughout Ramadan 2027 before Italy's late-March clock change, with fasts expanding from eleven hours forty-five minutes on Day 1 to thirteen hours twelve minutes by Day 30.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-europe/">European Muslim marriage app guide</a>, try our <a href="/nikah-question-generator/">halal marriage question generator</a>, or read <a href="/glossary/">our Islamic marriage glossary</a>.`,
      },
    ],
  },
  {
    region: "Middle East, Asia and Africa",
    note: "Times use the standard regional calculation method for each country. Saudi Arabia's Umm al-Qura calendar places 1 Ramadan on Monday 8 February 2027, while South and Southeast Asian authorities confirm the start after local moon sighting on 29 Sha'ban.",
    cities: [
      {
        name: "Makkah", slug: "makkah", country: "Saudi Arabia",
        localNote: "Makkah follows the Umm al-Qura calendar of Saudi Arabia (Arabia Standard Time, UTC+3). Winter evenings are mild and fasts stay close to twelve and a half to thirteen hours across the month.",
        communityHtml: `Plan ahead with our <a href="/blog/eid-al-adha-2027/">Hajj and Eid al-Adha 2027 guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or see <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Riyadh", slug: "riyadh", country: "Saudi Arabia",
        localNote: "Because Riyadh sits east of Makkah within Arabia Standard Time, both fajr and maghrib occur roughly twenty-five to thirty minutes earlier than in Makkah each day.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-middle-east/">Middle East &amp; GCC marriage app guide</a>, try our <a href="/zakat-calculator/">Zakat calculator</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Dubai", slug: "dubai", country: "UAE",
        localNote: "Dubai observes Gulf Standard Time (UTC+4), with comfortable winter fasting weather in February and steady daylight hours that shift by less than forty minutes across the whole month.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-middle-east/">Middle East Muslim marriage app guide</a>, check <a href="/eid-al-fitr-2027/dubai/">Eid al-Fitr 2027 in Dubai</a>, or use our <a href="/zakat-calculator/">Zakat calculator</a>.`,
      },
      {
        name: "Karachi", slug: "karachi", country: "Pakistan",
        localNote: "Pakistan's Central Ruet-e-Hilal Committee announces the official start of Ramadan after local moon sighting, which can place Day 1 one day after Saudi Arabia. Times follow the University of Islamic Sciences, Karachi method.",
        communityHtml: `Read our full <a href="/blog/ramadan-2027/">Ramadan 2027 guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or see <a href="/glossary/rishta/">how rishta works in Islam</a>.`,
      },
      {
        name: "Lahore", slug: "lahore", country: "Pakistan",
        localNote: "Lahore lies north-east of Karachi in Pakistan Standard Time, so suhoor ends and iftar begins roughly twenty-five to thirty-five minutes earlier on the clock than in Karachi.",
        communityHtml: `Read our full <a href="/blog/ramadan-2027/">Ramadan 2027 guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or see <a href="/glossary/rishta/">how rishta works in Islam</a>.`,
      },
      {
        name: "Jakarta", slug: "jakarta", country: "Indonesia",
        localNote: "Close to the equator, Jakarta's suhoor and iftar times barely move all month, changing by only a few minutes between Day 1 and Day 29. Times follow Indonesia's Ministry of Religious Affairs (Kemenag).",
        communityHtml: `Read our full <a href="/blog/ramadan-2027/">Ramadan 2027 guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or see <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Kuala Lumpur", slug: "kuala-lumpur", country: "Malaysia",
        localNote: "Kuala Lumpur sits near the equator on Malaysia Time (UTC+8), keeping fasting length almost flat at roughly thirteen hours and twenty minutes every day. Times follow JAKIM.",
        communityHtml: `Read our full <a href="/blog/ramadan-2027/">Ramadan 2027 guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or see <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Jeddah", slug: "jeddah", country: "Saudi Arabia",
        localNote: "Jeddah sits on the Red Sea coast just west of Makkah on Arabia Standard Time (UTC+3) and follows Saudi Arabia's Umm al-Qura calendar, with iftar a couple of minutes after Makkah.",
        communityHtml: `Plan ahead with our <a href="/blog/eid-al-adha-2027/">Hajj and Eid al-Adha 2027 guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or try our <a href="/mahr-calculator/">mahr calculator</a>.`,
      },
      {
        name: "Doha", slug: "doha", country: "Qatar",
        localNote: "Doha follows Qatar's official prayer calculation method on Arabia Standard Time (UTC+3). Mild February weather makes winter fasting comfortable, with maghrib around 5:23 PM on Day 1.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-middle-east/">Middle East &amp; GCC marriage app guide</a>, read our <a href="/muslim-marriage-app-with-wali/">guide to a marriage app that leads to her walī</a>, or take our <a href="/nikah-readiness-quiz/">nikah readiness quiz</a>.`,
      },
      {
        name: "Singapore", slug: "singapore", country: "Singapore",
        localNote: "Just north of the equator on Singapore Time (UTC+8), Singapore's suhoor and iftar times follow MUIS (Majlis Ugama Islam Singapura) and stay remarkably consistent near thirteen hours and twenty-five minutes all month.",
        communityHtml: `Read our full <a href="/blog/ramadan-2027/">Ramadan 2027 guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or read <a href="/dua-for-marriage/">authentic duas for marriage</a>.`,
      },
      {
        name: "Cairo", slug: "cairo", country: "Egypt",
        localNote: "Cairo follows the Egyptian General Authority of Survey calculation method on Eastern European Time (UTC+2), with crisp winter evenings and fasts lengthening gradually from about twelve and a half to just over thirteen hours.",
        communityHtml: `Read our full <a href="/blog/ramadan-2027/">Ramadan 2027 guide</a>, explore our <a href="/muslim-population-world/">world Muslim population hub</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Abu Dhabi", slug: "abu-dhabi", country: "UAE",
        localNote: "Abu Dhabi observes Gulf Standard Time (UTC+4) with comfortable February winter temperatures, sitting roughly three to five minutes after Dubai each morning and evening across Ramadan 2027.",
        communityHtml: `Read our <a href="/muslim-marriage-app-professionals/">Muslim professionals guide</a>, try our <a href="/mahr-calculator/">mahr calculator (AED)</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Kuwait City", slug: "kuwait-city", country: "Kuwait",
        localNote: "Kuwait City follows Kuwait's official calculation method on Arabia Standard Time (UTC+3), with pleasant winter weather and fasts lengthening modestly from twelve hours twenty minutes to just over thirteen hours.",
        communityHtml: `Read our <a href="/muslim-marriage-app-for-practising-muslims/">app for practising Muslims</a>, try our <a href="/nikah-checklist/">interactive nikah checklist</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Madinah", slug: "madinah", country: "Saudi Arabia",
        localNote: "Al-Madinah al-Munawwarah follows Saudi Arabia's Umm al-Qura calendar on Arabia Standard Time (UTC+3), with mild winter fasts ranging from twelve hours thirty-one minutes on Day 1 to thirteen hours nine minutes by Day 30.",
        communityHtml: `Plan ahead with our <a href="/blog/eid-al-adha-2027/">Hajj and Eid al-Adha 2027 guide</a>, read <a href="/dua-for-marriage/">authentic duas for marriage</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Amman", slug: "amman", country: "Jordan",
        localNote: "Amman follows Jordan's Ministry of Awqaf method on permanent UTC+3 time, placing Day 1 suhoor near 6:02 AM and iftar around 6:21 PM with fasts lengthening by fifty-two minutes across the month.",
        communityHtml: `Explore our <a href="/muslim-population-world/">world Muslim population hub</a>, try our <a href="/nikah-nama-conditions-builder/">nikah nama conditions builder</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Muscat", slug: "muscat", country: "Oman",
        localNote: "Muscat observes Gulf Standard Time (UTC+4) along Oman's eastern coast, so fajr and maghrib arrive roughly ten to fourteen minutes earlier on the clock than in Dubai each day.",
        communityHtml: `Read our <a href="/muslim-marriage-app-with-wali/">guide to a marriage app that leads to her walī</a>, try our <a href="/mahram-checker/">Islamic mahram checker</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Manama", slug: "manama", country: "Bahrain",
        localNote: "Manama observes Arabia Standard Time (UTC+3), with comfortable winter evenings and fasts staying steady between twelve hours thirty-two minutes on Day 1 and thirteen hours thirteen minutes by Eid.",
        communityHtml: `Read our <a href="/muslim-marriage-app-professionals/">Muslim professionals guide</a>, try our <a href="/mahr-calculator/">mahr calculator</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Dhaka", slug: "dhaka", country: "Bangladesh",
        localNote: "Bangladesh's National Moon Sighting Committee confirms Ramadan start after local sighting on 29 Sha'ban. Fasts in Dhaka stay steady near twelve and a half to thirteen hours on Bangladesh Standard Time.",
        communityHtml: `Explore our <a href="/muslim-population-world/">world Muslim population hub</a>, see <a href="/glossary/rukhsati/">nikah vs rukhsati explained</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Islamabad", slug: "islamabad", country: "Pakistan",
        localNote: "Pakistan's Central Ruet-e-Hilal Committee announces the official Ramadan start after local sighting. Islamabad's fasts run from twelve hours ten minutes on Day 1 to thirteen hours six minutes by Day 30.",
        communityHtml: `See <a href="/glossary/rishta/">how rishta works in Islam</a>, <a href="/glossary/rukhsati/">rukhsati vs nikah</a>, or try our <a href="/nikah-checklist/">interactive nikah checklist</a>.`,
      },
      {
        name: "Lagos", slug: "lagos", country: "Nigeria",
        localNote: "Close to the equator on West Africa Time (UTC+1), Lagos sees remarkably consistent fasts of roughly thirteen hours and four to eleven minutes every single day across Ramadan 2027. Follow the Nigerian Supreme Council for Islamic Affairs for confirmed moon sighting.",
        communityHtml: `Explore our <a href="/muslim-population-world/">world Muslim population hub</a>, try our <a href="/mahram-checker/">Islamic mahram checker</a>, or browse our <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
    ],
  },
  {
    region: "Australia, New Zealand and South Africa",
    note: "Because February and March fall in late summer in the Southern Hemisphere, fasts start longer and get shorter every day through Ramadan 2027. Follow your local moon sighting council for the confirmed start date.",
    cities: [
      {
        name: "Sydney", slug: "sydney", country: "Australia",
        localNote: "Ramadan 2027 begins during late Australian summer in Sydney on Daylight Saving Time (AEDT), with fasts starting near fifteen hours and easing by over an hour before Eid al-Fitr.",
        communityHtml: `Explore our census data on <a href="/blog/muslim-population-australia/">Muslims in Australia</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or read <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Melbourne", slug: "melbourne", country: "Australia",
        localNote: "At Melbourne's southern latitude, Day 1 of Ramadan 2027 is the longest fast of all cities we track (fifteen hours twenty-five minutes), shrinking steadily by more than an hour and fifteen minutes across the month.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-australia/">Australia Muslim marriage app guide</a>, <a href="/blog/muslim-population-australia/">Muslims in Australia</a>, or <a href="/glossary/">Islamic marriage glossary</a>.`,
      },
      {
        name: "Adelaide", slug: "adelaide", country: "Australia",
        localNote: "Adelaide stays on Australian Central Daylight Time (ACDT, UTC+10:30) through late-summer Ramadan 2027, starting near fifteen hours nine minutes on Day 1 and shortening by over an hour by Day 30.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-australia/">Australia Muslim marriage app guide</a>, <a href="/blog/muslim-population-australia/">Muslims in Australia</a>, or <a href="/nikah-checklist/">interactive nikah checklist</a>.`,
      },
      {
        name: "Perth", slug: "perth", country: "Australia",
        localNote: "Perth does not observe daylight saving time, staying on Australian Western Standard Time (AWST) throughout late-summer Ramadan 2027, with fasts starting near fifteen hours and shortening by about an hour.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-australia/">Australia Muslim marriage app guide</a>, <a href="/blog/muslim-population-australia/">Muslims in Australia</a>, or <a href="/mahr-calculator/">free mahr calculator</a>.`,
      },
      {
        name: "Brisbane", slug: "brisbane", country: "Australia",
        localNote: "Queensland stays on Australian Eastern Standard Time (AEST) year-round, placing Brisbane's suhoor and iftar an hour earlier on the clock than Sydney while fasts shorten steadily through late summer.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-australia/">Australia Muslim marriage app guide</a>, <a href="/blog/muslim-population-australia/">Muslims in Australia</a>, or <a href="/nikah-readiness-quiz/">nikah readiness quiz</a>.`,
      },
      {
        name: "Auckland", slug: "auckland", country: "New Zealand",
        localNote: "Sitting in late Southern Hemisphere summer on New Zealand Daylight Time (NZDT), Auckland starts Ramadan 2027 at fifteen hours twenty minutes (sunset at 8:26 PM) and shortens by about an hour and sixteen minutes by Eid. Follow FIANZ for New Zealand's official moon sighting announcement.",
        communityHtml: `Explore our <a href="/muslim-marriage-app-australia/">Australia &amp; Oceania marriage guide</a>, try our <a href="/nikah-question-generator/">marriage question generator</a>, or read <a href="/dua-for-marriage/">authentic duas for marriage</a>.`,
      },
      {
        name: "Cape Town", slug: "cape-town", country: "South Africa",
        localNote: "Cape Town's summer Ramadan starts with sunset near 7:46 PM and shortens by about an hour across February and early March on South Africa Standard Time. Check the Muslim Judicial Council for the official moon sighting announcement.",
        communityHtml: `Read our full <a href="/blog/ramadan-2027/">Ramadan 2027 guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or see <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
      {
        name: "Johannesburg", slug: "johannesburg", country: "South Africa",
        localNote: "Johannesburg sits north-east of Cape Town on South Africa Standard Time, giving earlier sunsets (around 6:56 PM on Day 1) and fasts fifteen to thirty-five minutes shorter than in Cape Town.",
        communityHtml: `Read our full <a href="/blog/ramadan-2027/">Ramadan 2027 guide</a>, browse our <a href="/glossary/">Islamic marriage glossary</a>, or see <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`,
      },
    ],
  },
];

export const ALL_CITIES = CITY_GROUPS.flatMap((g) => g.cities.map((c) => ({ ...c, region: g.region, regionNote: g.note })));

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toMin(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}
function fmtDur(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${String(m).padStart(2, "0")}m`;
}
function ramadanDates() {
  const out = [];
  const base = Date.UTC(2027, 1, 8); // Mon 8 Feb 2027
  for (let i = 0; i < 30; i++) {
    const dt = new Date(base + i * 86400000);
    const dd = String(dt.getUTCDate()).padStart(2, "0");
    const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
    const yyyy = dt.getUTCFullYear();
    const prev = new Date(base + (i - 1) * 86400000);
    out.push({
      dayNum: i + 1,
      key: `${dd}-${mm}-${yyyy}`,
      iso: `${yyyy}-${mm}-${dd}`,
      label: `${DAYS[dt.getUTCDay()]} ${dt.getUTCDate()} ${MONTHS[dt.getUTCMonth()]}`,
      prevLabel: `${DAYS[prev.getUTCDay()]} ${prev.getUTCDate()} ${MONTHS[prev.getUTCMonth()]}`,
    });
  }
  return out;
}
const RAMADAN_DAYS = ramadanDates();

const TOP_HUBS = [
  ["New York", "/ramadan-2027/new-york/"],
  ["London", "/ramadan-2027/london/"],
  ["Toronto", "/ramadan-2027/toronto/"],
  ["Dubai", "/ramadan-2027/dubai/"],
];

// ── Ramadan 2027 City Hub (/ramadan-2027/) ───────────────────────────────
function buildRamadanCitiesHub(helpers) {
  const { SITE, ORG_SCHEMA, articleSchema, breadcrumbSchema, pageHero, ctaBand } = helpers;
  const path = "/ramadan-2027/";
  const title = `Ramadan 2027 Timetables by City (${ALL_CITIES.length} Printable Calendars)`;
  const description = `Printable 30-day Ramadan 2027 suhoor and iftar timetables for ${ALL_CITIES.length} cities across the US, UK, Canada, Europe, Middle East, Asia, Australia & NZ.`;
  const ALIAS = {
    "Türkiye": "turkey",
    "UAE": "united arab emirates emirates",
    "UK": "united kingdom britain england scotland wales",
    "USA": "united states america us",
    "Saudi Arabia": "ksa",
    "New Zealand": "nz aotearoa oceania",
    "Switzerland": "swiss europe",
    "Austria": "europe",
    "Germany": "deutschland europe",
    "Italy": "italia europe",
    "Jordan": "middle east",
    "Oman": "middle east gulf",
    "Bahrain": "middle east gulf",
    "Bangladesh": "south asia",
    "Nigeria": "africa west africa",
  };
  const CITY_ALIAS = {
    "St Louis": "saint louis",
    "Milan": "milano",
    "Madinah": "medina al-madinah",
    "Makkah": "mecca",
    "Dhaka": "dacca",
  };

  const groupsHtml = CITY_GROUPS.map((g) => {
    const cards = g.cities
      .map((c) => {
        const d = TIMES[c.name];
        const [f1, , m1] = d.days["08-02-2027"];
        const [f29, , m29] = d.days["08-03-2027"];
        const dur1 = fmtDur(toMin(m1) - toMin(f1));
        const extra = (ALIAS[c.country] ? " " + ALIAS[c.country] : "") + (CITY_ALIAS[c.name] ? " " + CITY_ALIAS[c.name] : "");
        return `<a href="/ramadan-2027/${c.slug}/" data-city="${(c.name + " " + c.country + " " + g.region + extra).toLowerCase()}" class="card p-5 block hover:border-ultra transition-colors group">
          <div class="flex items-baseline justify-between gap-2">
            <h3 class="font-display text-xl font-bold text-ink group-hover:text-ultra transition-colors">${c.name}</h3>
            <span class="text-xs text-ink/60">${c.country}</span>
          </div>
          <p class="mt-2 text-xs text-ink/65 tabular-nums">Day 1: Fajr <strong class="text-ink">${f1}</strong> · Iftar <strong class="text-ultra">${m1}</strong> (${dur1})</p>
          <p class="mt-1 text-xs text-ink/60 tabular-nums">Day 29: Fajr ${f29} · Iftar ${m29}</p>
        </a>`;
      })
      .join("\n        ");
    return `<section class="mt-12 first:mt-0" data-region-group>
      <h2 class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">${g.region}</h2>
      <p class="mt-2 text-sm text-ink/65 max-w-3xl">${g.note}</p>
      <div class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        ${cards}
      </div>
    </section>`;
  }).join("\n  ");

  const body = `${pageHero({
    eyebrow: `Ramadan 2027 · ${ALL_CITIES.length} Cities`,
    h1: "Ramadan 2027 timetables by city",
    lead: "Pick your city for a printable 30-day suhoor (fajr) and iftar (maghrib) calendar, daily fast lengths and Laylatul Qadr odd nights. Expected start: Monday 8 February 2027.",
    spot: "",
  })}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-5xl">
    <div class="mb-6 flex flex-wrap gap-3 text-sm">
      <a href="/blog/ramadan-2027/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Main Ramadan 2027 guide</a>
      <a href="/ramadan-2027-countdown/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Ramadan countdown</a>
      <a href="/missed-fasts-calculator/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Missed fasts (Qada)</a>
      <a href="/suhoor-and-iftar-duas/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Suhoor &amp; iftar duas</a>
      <a href="/taraweeh-2027/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Taraweeh 2027</a>
      <a href="/laylatul-qadr-2027/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Laylatul Qadr 2027</a>
      <a href="/zakat-al-fitr-2027/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Zakat al-Fitr 2027</a>
      <a href="/zakat-calculator/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Zakat calculator</a>
      <a href="/eid-al-fitr-2027/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Eid al-Fitr 2027 (50 cities)</a>
      <a href="/eid-al-fitr-2027-sunnah-checklist/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Eid Sunnah checklist</a>
      <a href="/quran-khatam-calculator/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Qur'an Khatam tracker</a>
      <a href="/fidyah-and-kaffarah-calculator/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Fidyah &amp; Kaffarah</a>
      <a href="/ramadan-2027-last-10-nights/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Last 10 nights 2027</a>
      <a href="/ramadan-2027-fasting-rules/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Fasting rules</a>
      <a href="/eid-al-adha-2027-prayer-times/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Eid al-Adha 2027</a>
      <a href="/hijri-date-today/" class="btn-store min-h-[44px] !py-2.5 !px-4 !text-xs">Hijri date today</a>
    </div>
    <div class="mb-8">
      <label for="rc-filter" class="block text-sm font-semibold text-ink">Find your city</label>
      <input id="rc-filter" type="search" autocomplete="off" placeholder="Type London, Edinburgh, Vancouver, Zurich, Auckland…" class="mt-1.5 w-full max-w-md min-h-[46px] rounded-xl border border-line2 bg-white px-4 py-2.5 text-base text-ink" />
      <p id="rc-status" role="status" class="mt-2 text-sm text-ink/60">Showing all ${ALL_CITIES.length} cities.</p>
    </div>
    ${groupsHtml}
    <p id="rc-empty" hidden class="mt-6 text-sm text-ink/65">No matching city found. Try a nearby major hub or see our <a class="text-ultra underline" href="/blog/ramadan-2027/">main Ramadan 2027 guide</a>.</p>
  </div>
</section>

<script>
(function(){
  var q=document.getElementById("rc-filter"), st=document.getElementById("rc-status"), em=document.getElementById("rc-empty");
  if(!q) return;
  var groups=[].slice.call(document.querySelectorAll("[data-region-group]"));
  var cards=[].slice.call(document.querySelectorAll("[data-city]"));
  var norm=function(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").replace(/[.'’-]+/g," ").replace(/\\s+/g," ").trim();};
  q.addEventListener("input",function(){
    var v=norm(q.value), shown=0;
    cards.forEach(function(c){
      var ok=!v||norm(c.getAttribute("data-city")).indexOf(v)!==-1;
      c.style.display=ok?"":"none";
      if(ok) shown++;
    });
    groups.forEach(function(g){
      var any=[].some.call(g.querySelectorAll("[data-city]"),function(c){return c.style.display!=="none";});
      g.style.display=any?"":"none";
    });
    if(em) em.hidden=shown>0;
    if(st) st.textContent=v?(shown===0?"No matching cities.":(shown===1?"Showing 1 city.":"Showing "+shown+" of "+cards.length+" cities.")):"Showing all "+cards.length+" cities.";
  });
})();
</script>

<div class="mt-16"></div>
${ctaBand("ramadan_hub_footer", "Want to break next Ramadan's fast with your spouse?", "Muslim Matching has no photos and no chat. Answer five stages of real questions in writing, then the brother gets her walī's contact. Free.")}`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [ORG_SCHEMA, articleSchema(title, path, "2026-12-23", description, "2026-12-24"), breadcrumbSchema("Ramadan 2027 timetables", path)],
    body,
  };
}

// ── Individual Ramadan 2027 City Page (/ramadan-2027/<city>/) ────────────
function buildCityPage(city, helpers) {
  const { SITE, ORG_SCHEMA, articleSchema, faqSchema, pageHero, faqBlock, ctaBand } = helpers;
  const data = TIMES[city.name];
  if (!data) throw new Error(`Missing prayer times for ${city.name}`);

  const methodClean = cleanMethod(data.method);
  const tzLabel = TZ_LABEL[data.tz] || data.tz;

  const rows = RAMADAN_DAYS.map((d) => {
    const [fajr, sunrise, maghrib] = data.days[d.key];
    const durMin = toMin(maghrib) - toMin(fajr);
    return { ...d, fajr, sunrise, maghrib, durMin, dur: fmtDur(durMin) };
  });

  const day1 = rows[0];
  const day29 = rows[28];
  const shortest = rows.reduce((a, b) => (b.durMin < a.durMin ? b : a), rows[0]);
  const longest = rows.reduce((a, b) => (b.durMin > a.durMin ? b : a), rows[0]);
  const trend = day29.durMin > day1.durMin
    ? `Fasts in ${city.name} get longer through the month, rising from ${day1.dur} on Day 1 to ${day29.dur} on Day 29.`
    : day29.durMin < day1.durMin
      ? `Fasts in ${city.name} get shorter through the month, dropping from ${day1.dur} on Day 1 to ${day29.dur} on Day 29.`
      : `Fasts in ${city.name} stay close to ${day1.dur} throughout the month.`;

  const path = `/ramadan-2027/${city.slug}/`;
  const title = `Ramadan 2027 Timetable ${city.name}: Suhoor & Iftar Times`;
  const description = `Ramadan 2027 suhoor (fajr) and iftar (maghrib) times for ${city.name}, ${city.country}. Day 1 starts at ${day1.fajr} and breaks at ${day1.maghrib} (${day1.dur}). 30-day printable calendar.`;

  const regionCities = CITY_GROUPS.find((g) => g.region === city.region).cities.filter((c) => c.slug !== city.slug);
  const myIdx = ALL_CITIES.findIndex((c) => c.slug === city.slug);
  const ringNeighbours = [1, 2, 3, 4].map((step) => ALL_CITIES[(myIdx + step) % ALL_CITIES.length]);
  const seen = new Set([city.slug]);
  const siblingLinks = [];
  for (const c of [...regionCities, ...ringNeighbours]) {
    if (!seen.has(c.slug)) {
      seen.add(c.slug);
      siblingLinks.push([c.name, `/ramadan-2027/${c.slug}/`]);
    }
  }
  for (const [n, h] of TOP_HUBS) {
    const s = h.split("/")[2];
    if (!seen.has(s)) {
      seen.add(s);
      siblingLinks.push([n, h]);
    }
  }

  const faq = [
    [
      `What time is suhoor and iftar in ${city.name} on Day 1 of Ramadan 2027?`,
      `On Monday 8 February 2027 (expected Day 1), fajr (stop eating) in ${city.name} is at ${day1.fajr} and maghrib (iftar) is at ${day1.maghrib}, a fast of ${day1.dur}. Always check your local mosque timetable before you fast.`,
    ],
    [
      `How long is the fast in ${city.name} during Ramadan 2027?`,
      `The shortest fast in ${city.name} is ${shortest.dur} (on ${shortest.label}) and the longest is ${longest.dur} (on ${longest.label}). ${trend}`,
    ],
    [
      `When does Ramadan 2027 start and end in ${city.name}?`,
      `Ramadan 2027 is expected to start on Monday 8 February 2027 and end on Monday 8 March (29 days) or Tuesday 9 March (30 days), with Eid al-Fitr expected on Tuesday 9 March or Wednesday 10 March 2027. The moon sighting decides the exact dates.`,
    ],
    [
      `Which calculation method does this ${city.name} timetable use?`,
      `This timetable uses ${methodClean} via AlAdhan in local ${city.name} time (${tzLabel}). Some mosques adjust fajr or maghrib by a few minutes, so follow your own mosque when breaking or starting your fast.`,
    ],
  ];

  const compactTimes = rows.map((r) => [r.iso, r.dayNum, r.fajr, r.sunrise, r.maghrib, r.dur]);
  const tableRows = rows
    .map((r) => {
      const isOdd = r.dayNum > 20 && r.dayNum % 2 === 1;
      const note =
        r.dayNum === 1
          ? "Expected first fast"
          : isOdd
            ? `Odd night (starts ${r.prevLabel} at sunset)`
            : r.dayNum === 30
              ? "If moon is not seen Mon 8 Mar"
              : "";
      return `<tr data-iso="${r.iso}"${isOdd ? ' class="bg-[#EEF1FF]"' : ""}>
        <td class="px-2 sm:px-3 py-2 sm:py-2.5 font-semibold text-ink tabular-nums">${r.dayNum}</td>
        <td class="px-2 sm:px-3 py-2 sm:py-2.5 text-ink/80">${r.label}${note ? `<span class="block text-[11px] sm:text-xs text-ink/50">${note}</span>` : ""}</td>
        <td class="px-2 sm:px-3 py-2 sm:py-2.5 font-semibold text-ink tabular-nums whitespace-nowrap">${r.fajr}</td>
        <td class="px-2 sm:px-3 py-2 sm:py-2.5 text-ink/60 tabular-nums whitespace-nowrap hidden sm:table-cell">${r.sunrise}</td>
        <td class="px-2 sm:px-3 py-2 sm:py-2.5 font-semibold text-ultra tabular-nums whitespace-nowrap">${r.maghrib}</td>
        <td class="px-2 sm:px-3 py-2 sm:py-2.5 text-ink/65 tabular-nums whitespace-nowrap hidden min-[420px]:table-cell">${r.dur}</td>
      </tr>`;
    })
    .join("\n      ");

  const body = `<style>
@page { margin: 10mm; }
@media print {
  header.site-header, footer, .no-print, #faq, #city-live-cards, .chip, .blur-\\[140px\\] { display: none !important; }
  body { background: #fff !important; color: #000 !important; font-size: 11px !important; }
  section { padding-top: 4px !important; padding-bottom: 4px !important; margin-top: 0 !important; }
  h1 { font-size: 18px !important; margin-top: 0 !important; text-align: left !important; }
  .print-lead { font-size: 11px !important; margin-top: 4px !important; text-align: left !important; }
  .print-table { font-size: 10.5px !important; }
  .print-table td, .print-table th { padding: 2.5px 5px !important; }
  .print-table .hidden { display: table-cell !important; }
  .print-table span.block { display: inline !important; margin-left: 6px; font-size: 9.5px !important; }
}
tr.today-row { outline: 2px solid #1E3FF5; outline-offset: -2px; background: #E3E9FF !important; }
</style>
${pageHero({
  eyebrow: `Ramadan 2027 · ${city.country}`,
  h1: `Ramadan 2027 timetable for ${city.name}`,
  lead: `Expected first fast: Monday 8 February 2027. On Day 1 in ${city.name}, stop eating (fajr) at ${day1.fajr} and break your fast (maghrib) at ${day1.maghrib} (${day1.dur}).`,
  spot: "",
})}

<section class="wrap -mt-6">
  <div class="mx-auto max-w-4xl">
    <div class="grid gap-3 sm:grid-cols-3" id="city-live-cards">
      <div class="card p-5 text-center">
        <p class="text-xs font-semibold uppercase tracking-wider text-ink/50" id="c-kicker">Countdown</p>
        <p class="mt-2 font-display text-3xl font-bold text-ultra tabular-nums" id="c-main">8 Feb 2027</p>
        <p class="mt-1 text-xs text-ink/60" id="c-sub">Expected start in ${city.name}</p>
      </div>
      <div class="card p-5 text-center">
        <p class="text-xs font-semibold uppercase tracking-wider text-ink/50" id="c-suhoor-lbl">Day 1 Suhoor ends (Fajr)</p>
        <p class="mt-2 font-display text-3xl font-bold text-ink tabular-nums" id="c-suhoor">${day1.fajr}</p>
        <p class="mt-1 text-xs text-ink/60">${tzLabel}</p>
      </div>
      <div class="card p-5 text-center">
        <p class="text-xs font-semibold uppercase tracking-wider text-ink/50" id="c-iftar-lbl">Day 1 Iftar (Maghrib)</p>
        <p class="mt-2 font-display text-3xl font-bold text-ultra tabular-nums" id="c-iftar">${day1.maghrib}</p>
        <p class="mt-1 text-xs text-ink/60" id="c-dur">Fast length: ${day1.dur}</p>
      </div>
    </div>

    <div class="mt-6 flex flex-wrap items-center justify-between gap-3">
      <p class="text-xs sm:text-sm text-ink/60">Method: <strong class="text-ink">${methodClean}</strong> (AlAdhan) · ${tzLabel} · Updated ${UPDATED_HUMAN}. Follow your local mosque timetable.</p>
      <div class="flex flex-wrap gap-2 no-print">
        <button type="button" onclick="window.print()" class="btn-primary !py-2.5 !px-4 !text-xs">Print or save PDF</button>
        <a href="/ramadan-2027/" class="btn-store !min-h-0 !py-2.5 !px-4 !text-xs">All ${ALL_CITIES.length} cities</a>
      </div>
    </div>

    <div class="mt-4 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm" tabindex="0">
      <table class="w-full text-left text-xs sm:text-sm print-table">
        <caption class="sr-only">Ramadan 2027 suhoor and iftar timetable for ${city.name}</caption>
        <thead class="bg-paper border-b border-line text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-ink/60">
          <tr>
            <th class="px-2 sm:px-3 py-2.5 sm:py-3">Day</th>
            <th class="px-2 sm:px-3 py-2.5 sm:py-3">Date</th>
            <th class="px-2 sm:px-3 py-2.5 sm:py-3">Fajr</th>
            <th class="px-2 sm:px-3 py-2.5 sm:py-3 hidden sm:table-cell">Sunrise</th>
            <th class="px-2 sm:px-3 py-2.5 sm:py-3">Maghrib</th>
            <th class="px-2 sm:px-3 py-2.5 sm:py-3 hidden min-[420px]:table-cell">Fast</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-line">
      ${tableRows}
        </tbody>
      </table>
    </div>
    <p class="mt-3 text-xs text-ink/55">Highlighted rows mark the odd nights of the last ten nights (Laylatul Qadr). In Islam, each night begins at sunset the evening before.</p>
  </div>
</section>

<section class="wrap mt-14 no-print">
  <div class="prose-page mx-auto max-w-3xl">
    <h2>Ramadan 2027 in ${city.name}: fasting hours and local notes</h2>
    <p>${trend} The shortest fast is <strong>${shortest.dur}</strong> on ${shortest.label}, and the longest is <strong>${longest.dur}</strong> on ${longest.label}.</p>
    <p>${city.localNote}</p>
    <p>${city.regionNote}</p>

    <h2>Key Ramadan and Eid dates for ${city.name}</h2>
    <ul>
      <li><strong>Expected first fast:</strong> Monday 8 February 2027 (first <a href="/taraweeh-2027/">taraweeh</a> Sunday night, 7 February).</li>
      <li><strong>Last ten nights begin:</strong> Saturday 27 February 2027 at sunset (maghrib at ${rows[19].maghrib}).</li>
      <li><strong>Night of the 27th:</strong> Friday 5 March 2027 at sunset (maghrib at ${rows[25].maghrib}).</li>
      <li><strong>Eid al-Fitr 2027:</strong> expected Tuesday 9 March or Wednesday 10 March 2027. See our <a href="/blog/eid-al-fitr-2027/">Eid al-Fitr 2027 guide</a>.</li>
      <li><strong>Eid al-Adha 2027:</strong> expected Sunday 16 May or Monday 17 May 2027. See our <a href="/blog/eid-al-adha-2027/">Eid al-Adha 2027 guide</a>.</li>
      <li><strong>Today's Islamic date:</strong> check our live <a href="/hijri-date-today/">Hijri date today and Islamic calendar 2027</a>.</li>
    </ul>

    <h2>Other Ramadan 2027 city timetables</h2>
    <p>Looking for another city? Check nearby timetables or view <a href="/ramadan-2027/">all ${ALL_CITIES.length} Ramadan 2027 city calendars</a>, the main <a href="/blog/ramadan-2027/">Ramadan 2027 guide</a> and our <a href="/blog/what-time-iftar/">iftar time guide</a>:</p>
    <div class="mt-4 flex flex-wrap gap-2">
      ${siblingLinks.map(([n, h]) => `<a class="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium !no-underline text-ink hover:border-ultra hover:text-ultra transition-colors" href="${h}">${n}</a>`).join("\n      ")}
    </div>

    <h2>Muslim community and marriage resources</h2>
    <p>${city.communityHtml}</p>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: `Questions about Ramadan 2027 in ${city.name}` })}
<div class="no-print">${ctaBand(`ramadan_city_${city.slug}`, "Want to break next Ramadan's fast with your spouse?", "Muslim Matching has no photos and no chat. Answer five stages of real questions in writing, then the brother gets her walī's contact. Free.")}</div>

<script>
(function(){
  var D=${JSON.stringify(compactTimes)};
  var tz=${JSON.stringify(data.tz)};
  try {
    var parts = new Intl.DateTimeFormat("en-US",{timeZone:tz,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
    var map = {};
    parts.forEach(function(p){ map[p.type] = p.value; });
    var y = Number(map.year), mo = Number(map.month), da = Number(map.day);
    var todayStr = map.year + "-" + map.month + "-" + map.day;
    var hit = D.find(function(r){ return r[0] === todayStr; });
    var k=document.getElementById("c-kicker"), m=document.getElementById("c-main"), s=document.getElementById("c-sub");
    if (hit) {
      var tr = document.querySelector('tr[data-iso="' + todayStr + '"]');
      if (tr) tr.classList.add("today-row");
      k.textContent = "Today in ${city.name}";
      if (hit[1] === 30) {
        m.textContent = "Day 30 / Eid";
        s.textContent = "Eid al-Fitr if moon seen Mon 8 Mar; else 30th fast";
      } else {
        m.textContent = "Day " + hit[1];
        s.textContent = "Ramadan 1448 (expected calendar)";
      }
      document.getElementById("c-suhoor-lbl").textContent = "Today's Suhoor ends (Fajr)";
      document.getElementById("c-suhoor").textContent = hit[2];
      document.getElementById("c-iftar-lbl").textContent = "Today's Iftar (Maghrib)";
      document.getElementById("c-iftar").textContent = hit[4];
      document.getElementById("c-dur").textContent = "Fast length: " + hit[5];
    } else {
      var diff = Math.round((Date.UTC(2027,1,8) - Date.UTC(y,mo-1,da)) / 864e5);
      if (diff > 0) {
        m.textContent = diff + (diff === 1 ? " day" : " days");
        s.textContent = "until expected 1 Ramadan (8 Feb 2027)";
      } else if (diff < -29) {
        k.textContent = "Next Ramadan";
        m.textContent = "28 Jan 2028";
        s.textContent = "Expected start of Ramadan 2028";
        document.getElementById("c-suhoor-lbl").textContent = "2027 Day 1 Suhoor (Fajr)";
        document.getElementById("c-iftar-lbl").textContent = "2027 Day 1 Iftar (Maghrib)";
      }
    }
  } catch(e){}
})();
</script>`;

  return {
    path,
    title,
    description,
    priority: "0.6",
    schema: [
      ORG_SCHEMA,
      articleSchema(title, path, UPDATED, description),
      faqSchema(faq),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Muslim Matching", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Ramadan 2027", item: SITE + "/ramadan-2027/" },
          { "@type": "ListItem", position: 3, name: city.name, item: SITE + path },
        ],
      },
    ],
    body,
  };
}

// ── Live Hijri Date Today & Islamic Calendar 2027 ─────────────────────────
function buildHijriPage(helpers) {
  const { articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand } = helpers;
  const path = "/hijri-date-today/";
  const title = "Hijri Date Today & Islamic Calendar 2027 (1448–1449 AH)";
  const description = "See today's Hijri date live, convert any Gregorian date to the Islamic calendar, and view all 12 Islamic months plus 2027 Ramadan, Eid and Muharram dates.";

  const islamicMonths = [
    ["1", "Muharram", "Sacred month", "Islamic New Year (1 Muharram) and the Day of Ashura (10 Muharram)."],
    ["2", "Safar", "2nd month", "Second lunar month of the Hijri year."],
    ["3", "Rabi' al-Awwal", "3rd month", "The month of the Prophet's ﷺ birth and Hijrah to Madinah."],
    ["4", "Rabi' al-Thani", "4th month", "Fourth lunar month (also called Rabi' al-Akhir)."],
    ["5", "Jumada al-Ula", "5th month", "Fifth lunar month."],
    ["6", "Jumada al-Thaniyah", "6th month", "Sixth lunar month (also called Jumada al-Akhirah)."],
    ["7", "Rajab", "Sacred month", "One of the four sacred months in Islam."],
    ["8", "Sha'ban", "8th month", "Month before Ramadan; 1 Sha'ban 1448 is expected on 9 January 2027."],
    ["9", "Ramadan", "Fasting month", "The month of obligatory fasting and the Qur'an; expected 8 February 2027."],
    ["10", "Shawwal", "10th month", "Starts with Eid al-Fitr (expected 9 or 10 March 2027) and the six sunnah fasts."],
    ["11", "Dhul Qi'dah", "Sacred month", "Third sacred month; expected to begin 8 April 2027."],
    ["12", "Dhul Hijjah", "Sacred month", "Month of Hajj, Day of Arafah (15 May 2027) and Eid al-Adha (16 May 2027)."],
  ];

  // Every 2027 date verified via Umm al-Qura calendar (23 Dec 2026)
  const dates2027 = [
    ["1 Sha'ban 1448", "Saturday 9 January 2027", "Month before Ramadan"],
    ["1 Ramadan 1448", "Monday 8 February 2027", `<a href="/blog/ramadan-2027/">Ramadan 2027 timetable</a>`],
    ["1 Shawwal 1448", "Tuesday 9 March or Wednesday 10 March 2027", `<a href="/blog/eid-al-fitr-2027/">Eid al-Fitr 2027</a>`],
    ["1 Dhul Qi'dah 1448", "Thursday 8 April 2027", "Start of the sacred month"],
    ["1 Dhul Hijjah 1448", "Friday 7 May 2027", "Start of the ten days of Dhul Hijjah"],
    ["9 Dhul Hijjah 1448", "Saturday 15 May 2027", "Day of Arafah"],
    ["10 Dhul Hijjah 1448", "Sunday 16 May or Monday 17 May 2027", `<a href="/blog/eid-al-adha-2027/">Eid al-Adha 2027</a>`],
    ["1 Muharram 1449", "Sunday 6 June 2027", "Islamic New Year 1449 AH"],
    ["10 Muharram 1449", "Tuesday 15 June 2027", "Day of Ashura"],
    ["1 Ramadan 1449", "Friday 28 January 2028", "Expected start of Ramadan 2028"],
  ];

  const faq = [
    ["What is today's Hijri date?", "The live card at the top of this page shows today's Islamic date using the Umm al-Qura calendar of Saudi Arabia. Because Islamic months begin with the sighting of the new crescent moon, your local mosque may be one day ahead or behind."],
    ["When is Islamic New Year 1449 AH?", "1 Muharram 1449 AH is expected on Sunday 6 June 2027 (with the Day of Ashura on Tuesday 15 June 2027), subject to local crescent moon sighting."],
    ["When does the Islamic day begin?", "In Islam, the new day starts at sunset (maghrib), not at midnight. That is why Friday night begins at Thursday sunset, and the first taraweeh of Ramadan takes place the evening before the first day of fasting."],
    ["Why is the Islamic calendar shorter than the Gregorian calendar?", "The Hijri calendar follows twelve lunar cycles, which total 354 or 355 days. That makes it 10 to 12 days shorter than the solar year, so Ramadan and Eid move earlier every year."],
    ["What are the four sacred months in Islam?", "The four sacred months are Muharram, Rajab, Dhul Qi'dah and Dhul Hijjah. They are the 1st, 7th, 11th and 12th months of the Islamic year."],
    ["Is it good to marry in Shawwal or any Islamic month?", "Muslims may contract a nikah in any month of the year. The Prophet ﷺ married Aisha in Shawwal (Sahih Muslim 1423a), answering the old superstition against marrying between the two Eids."],
  ];

  const body = `${pageHero({
    eyebrow: "Islamic Calendar · 1448–1449 AH",
    h1: "Hijri date today and Islamic calendar 2027",
    lead: "Check today's Islamic date live, convert any Gregorian date to the Hijri calendar, and see every major Islamic date across 2027 (1448–1449 AH).",
    spot: "",
  })}

<section class="wrap -mt-6">
  <div class="mx-auto max-w-4xl grid gap-4 md:grid-cols-2">
    <div class="card p-6 sm:p-8 text-center flex flex-col justify-center">
      <p class="text-xs font-semibold uppercase tracking-wider text-ink/50">Today's Hijri Date (Umm al-Qura)</p>
      <p class="mt-3 font-display text-3xl sm:text-4xl font-bold text-ultra" id="hj-today">1448 AH · Enable JS for live date</p>
      <p class="mt-2 text-sm text-ink/60" id="hj-greg">1 Ramadan 1448 is expected on 8 February 2027</p>
      <p class="mt-3 text-xs text-ink/50">Dates follow the Umm al-Qura calendar. Local moon sighting can differ by one day, and the Islamic day begins at maghrib.</p>
    </div>
    <div class="card p-6 sm:p-8">
      <p class="text-xs font-semibold uppercase tracking-wider text-ink/50">Gregorian to Hijri converter</p>
      <label for="hj-pick" class="mt-3 block text-sm font-semibold text-ink">Pick any date (1937–2076)</label>
      <input id="hj-pick" type="date" min="1937-03-14" max="2076-11-26" class="mt-2 w-full rounded-xl border border-line2 bg-paper px-4 py-3 text-base text-ink" value="2027-02-08" />
      <div class="mt-4 rounded-xl bg-alt px-4 py-3">
        <p class="text-xs text-ink/55">Islamic date (Umm al-Qura)</p>
        <p class="mt-1 font-display text-xl font-bold text-ink" id="hj-out">Ramadan 1, 1448 AH</p>
      </div>
      <p class="mt-2 text-xs text-ink/50">Runs right in your browser. Nothing is uploaded or stored.</p>
    </div>
  </div>
</section>

<section class="wrap mt-14">
  <div class="prose-page mx-auto max-w-3xl">
    <h2>Key Islamic dates in 2027 (1448–1449 AH)</h2>
    <p>All dates below follow the Umm al-Qura calendar of Saudi Arabia (verified ${UPDATED_HUMAN}). Because lunar months are confirmed by sighting the new crescent moon, mosques that wait for a local sighting may observe a date one day later.</p>
    <div class="cmp-wrap" tabindex="0">
      <table class="cmp">
        <thead><tr><th>Islamic date</th><th>Expected Gregorian date</th><th>Guide</th></tr></thead>
        <tbody>
          ${dates2027.map(([h, g, l]) => `<tr><th>${h}</th><td>${g}</td><td>${l}</td></tr>`).join("\n          ")}
        </tbody>
      </table>
    </div>

    <h2>The 12 Islamic months in order</h2>
    <p>The Hijri year starts with Muharram and ends with Dhul Hijjah. Each month lasts 29 or 30 days depending on when the new crescent is seen.</p>
    <div class="cmp-wrap" tabindex="0">
      <table class="cmp">
        <thead><tr><th>#</th><th>Month</th><th>Status</th><th>What happens in this month</th></tr></thead>
        <tbody>
          ${islamicMonths.map(([n, m, st, d]) => `<tr><th>${n}</th><td><strong>${m}</strong></td><td>${st}</td><td>${d}</td></tr>`).join("\n          ")}
        </tbody>
      </table>
    </div>

    <h2>Ramadan 2027 timetables by city</h2>
    <p>Need exact suhoor (fajr) and iftar (maghrib) times for your city? Open our <a href="/ramadan-2027/">${ALL_CITIES.length} printable Ramadan 2027 city timetables</a>, the <a href="/blog/ramadan-2027/">main Ramadan 2027 calendar</a> or our <a href="/blog/what-time-iftar/">iftar time guide</a>:</p>
    <div class="mt-4 flex flex-wrap gap-2">
      ${ALL_CITIES.map((c) => `<a class="rounded-full border border-line bg-white px-3 py-1 text-xs font-medium !no-underline text-ink hover:border-ultra hover:text-ultra transition-colors" href="/ramadan-2027/${c.slug}/">${c.name}</a>`).join("\n      ")}
    </div>

    <h2>Planning a nikah in 2027?</h2>
    <p>Many families use the Islamic calendar to choose a wedding date, especially in <a href="/shawwal-marriage-in-islam/">Shawwal between the two Eids</a>. Check our <a href="/ramadan-2027-countdown/">Ramadan 2027 countdown</a>, <a href="/eid-al-fitr-2027/">Eid al-Fitr 2027 prayer windows</a>, <a href="/eid-al-adha-2027-prayer-times/">Eid al-Adha 2027 prayer &amp; Qurbani guide</a>, <a href="/blog/nikah-invitation-wording/">free nikah invitation wording maker</a>, <a href="/glossary/">Islamic marriage glossary</a>, or <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.</p>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about the Hijri calendar" })}
${ctaBand("hijri_footer", "Looking for a spouse before next Ramadan?", "Muslim Matching has no photos and no chat. Answer five stages of real questions in writing, then the brother gets her walī's contact. Free.")}

<script>
(function(){
  var HM=["Muharram","Safar","Rabi' al-Awwal","Rabi' al-Thani","Jumada al-Ula","Jumada al-Thaniyah","Rajab","Sha'ban","Ramadan","Shawwal","Dhul Qi'dah","Dhul Hijjah"];
  function tabularHijri(dt){
    var jd=Math.floor((Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate())/864e5)+2440587.5);
    var l=jd-1948440+10632;
    var n=Math.floor((l-1)/10631);
    l=l-10631*n+354;
    var j=(Math.floor((10985-l)/5316))*(Math.floor((50*l)/17719))+(Math.floor(l/5670))*(Math.floor((43*l)/15238));
    l=l-(Math.floor((30-j)/15))*(Math.floor((17719*j)/50))-(Math.floor(j/16))*(Math.floor((15238*j)/43))+29;
    var m=Math.floor((24*l)/709);
    var d=l-Math.floor((709*m)/24);
    var y=30*n+j-30;
    return HM[m-1]+" "+d+", "+y+" AH";
  }
  function fmtHijri(dt){
    for (var i=0;i<2;i++){
      var cal=i===0?"islamic-umalqura":"islamic-civil";
      try {
        var f=new Intl.DateTimeFormat("en-u-ca-"+cal,{day:"numeric",month:"long",year:"numeric"});
        if (f.resolvedOptions().calendar===cal) return f.format(dt);
      } catch(e){}
    }
    return tabularHijri(dt);
  }
  function fmtGreg(dt){
    return new Intl.DateTimeFormat("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(dt);
  }
  var now=new Date();
  var t=document.getElementById("hj-today"), g=document.getElementById("hj-greg");
  if (t) t.textContent=fmtHijri(now);
  if (g) g.textContent=fmtGreg(now);
  var pick=document.getElementById("hj-pick"), out=document.getElementById("hj-out");
  if (pick && out) {
    var render=function(){
      if (!pick.value) return;
      var p=pick.value.split("-").map(Number);
      if (p.length!==3 || !isFinite(p[0]) || p[0]<1937 || p[0]>2076) {
        out.textContent="Choose a date between 1937 and 2076";
        return;
      }
      var dt=new Date(0);
      dt.setFullYear(p[0],p[1]-1,p[2]);
      dt.setHours(12,0,0,0);
      out.textContent=fmtHijri(dt);
    };
    pick.addEventListener("input",render);
    pick.addEventListener("change",render);
    render();
  }
})();
</script>`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [articleSchema(title, path, UPDATED), faqSchema(faq), breadcrumbSchema("Hijri date today", path)],
    body,
  };
}

// ── Islamic Marriage Glossary Hub + 4 Missing Term Pages ───────────────────
const GLOSSARY_TERMS = [
  {
    term: "Fitna",
    arabic: "فتنة",
    slug: "fitna",
    path: "/glossary/fitna/",
    short: "A test, trial or temptation that can pull a person away from Allah.",
    category: "Before marriage",
    title: "Fitna Meaning in Islam: What It Means in Marriage & Life",
    desc: "What does fitna mean in Islam? Learn the Arabic root meaning (trial, test, temptation), how Muslims use it today, and how to guard against it when looking for a spouse.",
    h1: "What does fitna mean in Islam?",
    lead: "Fitna (فتنة) means a test, trial or temptation. In everyday Muslim life, it often refers to situations that stir up desire, doubt or conflict and pull a person away from what pleases Allah.",
    body: `<h2>The meaning of fitna</h2>
<p>In Arabic, <strong>fitna</strong> originally referred to heating gold in fire to separate what is pure from what is not. In the Qur'an and Sunnah, the word carries several related meanings depending on the context:</p>
<ul>
  <li><strong>A test or trial:</strong> hardship, wealth, family or anything Allah uses to test a believer's faith and patience (see Qur'an 21:35 and 64:15).</li>
  <li><strong>Temptation:</strong> something that attracts a person toward sin, especially between unrelated men and women.</li>
  <li><strong>Civil strife or confusion:</strong> division and turmoil within the Muslim community.</li>
</ul>
<h2>How Muslims use the word when looking for marriage</h2>
<p>When single Muslims talk about avoiding fitna, they usually mean protecting their heart, eyes and chastity while searching for a spouse. That is why Islam sets clear Islamic limits before the <a href="/blog/what-is-nikah/">nikah</a>:</p>
<ul>
  <li><strong>No private seclusion (<a href="/glossary/khalwah/">khalwah</a>):</strong> a man and a woman who are not <a href="/blog/mahram/">mahram</a> to each other do not meet alone. In Jami' at-Tirmidhi 2165 (graded sahih), the Prophet ﷺ warned that whenever a man is alone with a woman, the third is Shaytan.</li>
  <li><strong>No private chat, calls or messages:</strong> Shaykh al-Fawzan says correspondence between a man and a woman <a href="https://al-fatawa.com/fatwa/1061673">without her walī is haram</a>, because it leads to evil. Read <a href="/blog/are-muslim-allowed-to-date/">are Muslims allowed to date?</a></li>
  <li><strong>Going to her walī:</strong> a man who wants to marry goes to her <a href="/blog/what-is-a-wali/">walī</a>. Shaykh Ibn Uthaymeen says the lawful way is <a href="https://al-fatawa.com/fatwa/5395">to propose to her through her family</a>.</li>
</ul>
<h2>Practical ways to keep your marriage search free from fitna</h2>
<ol>
  <li><strong>Ask deal breakers first.</strong> Agree on deen, children, living arrangements and finances before getting emotionally attached. Use our <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.</li>
  <li><strong>Do not talk, call or chat in private.</strong> Ask your questions at the meeting, with her walī or mahram in the room.</li>
  <li><strong>Make istikhāra and involve family from the start.</strong> See <a href="/blog/istikhara/">how to pray istikhāra</a> once you have real answers in front of you.</li>
</ol>
<p>That is also why we built <a href="/muslim-marriage-app-no-photos/">Muslim Matching without photos or private chat</a>. You answer five stages of written questions, and only when both people are sure does the brother receive her walī's number.</p>`,
    faq: [
      ["Is fitna always a bad thing?", "Not always. In the Qur'an, fitna often means a test from Allah, including blessings like wealth and children (Qur'an 64:15). Whether a test harms or elevates a person depends on how they respond."],
      ["What does 'avoiding fitna' mean before marriage?", "It means staying away from situations that lead to haram attachment or sin, such as meeting alone, flirting, photo swapping or private chats with someone you are not married to."],
      ["Does Islam allow getting to know someone before nikah?", `Not through private talk, calls or chat. A man who wants to marry goes to her walī. Both sides ask about each other, and the two meet with her walī or mahram in the room and ask their questions there. See our guide on <a class="text-ultra underline" href="/halal-dating/">halal dating and what to do instead</a>.`],
    ],
    related: [
      ["/glossary/rishta/", "Rishta meaning"],
      ["/glossary/iddah/", "Iddah in Islam"],
      ["/glossary/khula/", "Khula in Islam"],
      ["/blog/meaning-of-haram/", "Meaning of haram"],
      ["/blog/what-is-a-wali/", "What is a walī?"],
    ],
  },
  {
    term: "Rishta",
    arabic: "رشتہ",
    slug: "rishta",
    path: "/glossary/rishta/",
    short: "A marriage proposal or family-led match, used widely in Urdu and South Asian Muslim families.",
    category: "Finding a spouse",
    title: "Rishta Meaning: How Muslim Marriage Proposals Work",
    desc: "What does rishta mean? Learn the meaning of rishta in Urdu and Muslim marriage culture, how family proposals work, what a marriage CV includes and common mistakes to avoid.",
    h1: "What does rishta mean?",
    lead: "Rishta (رشتہ) is an Urdu word meaning a relationship, bond or marriage proposal. Among South Asian Muslims and in the UK, US and Canada, 'looking for a rishta' means looking for a serious marriage match with family involvement.",
    body: `<h2>Where the word comes from</h2>
<p>In Urdu (from Persian), <strong>rishta</strong> means a connection or tie between two people or two families. When someone says "a rishta came for our daughter" or "we are looking for a rishta", they mean a formal marriage proposal (<a href="/glossary/khitbah/">khitbah</a>) rather than casual dating.</p>
<h2>How a typical rishta process works</h2>
<ol>
  <li><strong>Sharing a profile or marriage CV:</strong> families or individuals share key details about deen, age, education, work, family background and what they are looking for. You can make a clean one in minutes with our <a href="/blog/muslim-marriage-cv/">free Muslim marriage CV maker</a>.</li>
  <li><strong>Checking compatibility:</strong> both sides ask practical questions about prayer, lifestyle, living with in-laws, work and children.</li>
  <li><strong>Family meeting:</strong> the brother and sister meet with her <a href="/blog/what-is-a-wali/">walī</a> and family present. See <a href="/blog/first-meeting-for-marriage/">how to handle the first meeting for marriage</a>.</li>
  <li><strong>Istikhāra and decision:</strong> both sides pray <a href="/blog/istikhara/">istikhāra</a>, agree on the <a href="/blog/mahr-islam/">mahr</a> (<a href="/glossary/sadaq/">sadaq</a>) and move to the <a href="/blog/nikah-ceremony/">nikah ceremony</a> (<a href="/glossary/qabul/">ijab and qabul</a>).</li>
</ol>
<h2>Where traditional rishtas go right and where they struggle</h2>
<ul>
  <li><strong>What works well:</strong> families are involved from the start, intentions are clear, and there is less risk of <a href="/glossary/fitna/">fitna</a> or months wasted in a talking stage.</li>
  <li><strong>What often goes wrong:</strong> a one-page biodata rarely answers the real deal breakers (how you practise Islam, finances, polygyny, living with parents, raising children). Families can also focus too heavily on status or appearance instead of deen and character.</li>
</ul>
<h2>How to run a better rishta search</h2>
<p>Whether you meet through family, a masjid, <a href="/blog/matchmaking-muslim/">Muslim matchmaking</a> or an app, put the real questions early. On <a href="/muslim-matrimony/">Muslim Matching</a>, every profile skips photos and goes straight into five written stages of compatibility questions before her walī's number is shared. You can also explore <a href="/blog/single-muslim/">finding a single Muslim spouse</a> with our free <a href="/blog/questions-to-ask-before-marriage-islam/">100 marriage questions</a>.</p>`,
    faq: [
      ["Is a rishta the same as an arranged marriage?", "Not necessarily. In Islam, a woman's free consent is required for a valid nikah. A rishta simply means families help introduce two people and stay involved while the couple decides whether to marry."],
      ["What should you put on a rishta biodata or marriage CV?", `Keep it clear and honest: age, city, religious practice, education, work, family summary, languages and your main deal breakers. Our <a class="text-ultra underline" href="/blog/muslim-marriage-cv/">free Muslim marriage CV maker</a> builds one right in your browser.`],
      ["Can you look for a rishta if your family does not have many contacts?", `Yes. Many practising Muslims use mosque services, trusted matchmakers or serious marriage apps that lead to her walī. See our guides on <a class="text-ultra underline" href="/blog/how-to-find-a-muslim-husband/">how to find a Muslim husband</a> and <a class="text-ultra underline" href="/blog/how-to-find-a-muslim-wife/">how to find a Muslim wife</a>.`],
    ],
    related: [
      ["/glossary/fitna/", "Fitna meaning"],
      ["/glossary/iddah/", "Iddah in Islam"],
      ["/glossary/khula/", "Khula in Islam"],
      ["/blog/muslim-marriage-cv/", "Free Muslim marriage CV maker"],
      ["/blog/matchmaking-muslim/", "Muslim matchmaking guide"],
    ],
  },
  {
    term: "Iddah",
    arabic: "عدة",
    slug: "iddah",
    path: "/glossary/iddah/",
    short: "The Islamic waiting period a woman observes after divorce or her husband's passing before remarrying.",
    category: "Divorce and remarriage",
    title: "Iddah in Islam: Meaning, Length and Rules Explained",
    desc: "What is iddah in Islam? See the waiting period length after divorce, khula or a husband's passing (Qur'an 2:228, 2:234, 65:4), and what rules apply before remarrying.",
    h1: "What is iddah in Islam?",
    lead: "Iddah (عدة) is the waiting period a Muslim woman observes after a divorce or after her husband passes away. During iddah, she does not contract a new marriage.",
    body: `<h2>How long is the iddah period?</h2>
<p>The Qur'an sets clear lengths for iddah depending on the situation:</p>
<div class="cmp-wrap" tabindex="0">
  <table class="cmp">
    <thead><tr><th>Situation</th><th>Length of iddah</th><th>Qur'an reference</th></tr></thead>
    <tbody>
      <tr><th>Divorce (woman who menstruates)</th><td>Three menstrual cycles</td><td>Qur'an 2:228</td></tr>
      <tr><th>Divorce (woman who does not menstruate)</th><td>Three lunar months</td><td>Qur'an 65:4</td></tr>
      <tr><th>Divorce or widowhood while pregnant</th><td>Until she gives birth</td><td>Qur'an 65:4</td></tr>
      <tr><th>Widow (not pregnant)</th><td>Four lunar months and ten days</td><td>Qur'an 2:234</td></tr>
      <tr><th>Divorce before consummation</th><td>No iddah required</td><td>Qur'an 33:49</td></tr>
      <tr><th>After <a href="/glossary/khula/">khula</a></th><td>One menstrual cycle (or three cycles according to other scholars)</td><td>Consult a local scholar</td></tr>
    </tbody>
  </table>
</div>
<p>Months in iddah are counted by the lunar calendar. You can estimate your waiting period with our <a href="/iddah-calculator/">free iddah calculator</a> or check lunar dates on our <a href="/hijri-date-today/">Hijri date today and Islamic calendar</a>.</p>
<h2>Why does Islam prescribe iddah?</h2>
<ul>
  <li><strong>Clarity of lineage:</strong> it confirms whether the woman is expecting a child from the previous marriage.</li>
  <li><strong>Room for reconciliation:</strong> after a revocable divorce (first or second <a href="/glossary/talaq/">talaq</a>), the couple still has time to reconcile before the marriage ends completely. Judicial annulment (<a href="/glossary/faskh/">faskh</a>) and wife-initiated <a href="/glossary/khula/">khula</a> also carry waiting periods.</li>
  <li><strong>Respect and transition:</strong> for a widow, it honours the marriage and gives time to grieve before moving forward.</li>
</ul>
<h2>Can a woman get marriage proposals during iddah?</h2>
<p>During a revocable divorce, she is still legally married to her husband, so no other man may propose to her. During the iddah of a widow or an irrevocable separation, an explicit marriage proposal is not allowed (Qur'an 2:235), and no <a href="/blog/what-is-nikah/">nikah</a> may take place until the waiting period finishes. Once iddah ends, she is completely free to marry again with her <a href="/blog/what-is-a-wali/">walī</a> involved.</p>
<p><em>Note:</em> personal divorce and iddah cases can have specific details (such as exact dates, types of separation or maintenance rights). Always confirm your exact calculation with a qualified scholar or local Islamic council.</p>`,
    faq: [
      ["Can a woman remarry before her iddah finishes?", "No. A nikah contracted during a woman's iddah is not valid in Islam. Wait until the waiting period is completely finished before contracting a new marriage."],
      ["Does a man have an iddah period after divorce?", "No, iddah applies to the woman. However, a man must still wait before marrying his former wife's sister or a fifth wife if his former wife is still in a revocable iddah."],
      ["Is iddah counted in solar or lunar months?", "Islamic rulings use the lunar (Hijri) calendar. A lunar month is 29 or 30 days."],
    ],
    related: [
      ["/glossary/khula/", "Khula in Islam"],
      ["/glossary/muhallil/", "Nikah halala (muhallil) explained"],
      ["/glossary/fitna/", "Fitna meaning"],
      ["/glossary/rishta/", "Rishta meaning"],
      ["/blog/muslim-marriage-rules/", "Muslim marriage rules"],
      ["/blog/single-muslim/", "Single Muslim marriage guide"],
    ],
  },
  {
    term: "Khula",
    arabic: "خلع",
    slug: "khula",
    path: "/glossary/khula/",
    short: "Separation initiated by the wife in Islam, usually by returning the mahr she received.",
    category: "Divorce and remarriage",
    title: "Khula in Islam: Meaning, Process, Mahr and Iddah",
    desc: "What is khula in Islam? Learn how wife-initiated separation works (Qur'an 2:229), how it differs from talaq and faskh, what happens to the mahr and the iddah period.",
    h1: "What is khula in Islam?",
    lead: "Khula (خلع) is the Islamic way for a wife to end a marriage when she cannot continue living with her husband. In khula, she requests separation and usually returns the mahr (or part of it) that he gave her.",
    body: `<h2>How khula differs from talaq and faskh</h2>
<p>Islamic law gives clear paths when a marriage breaks down, depending on who initiates it and why:</p>
<div class="cmp-wrap" tabindex="0">
  <table class="cmp">
    <thead><tr><th>Term</th><th>Who initiates it</th><th>What happens to the mahr</th></tr></thead>
    <tbody>
      <tr><th><a href="/glossary/talaq/">Talaq</a></th><td>The husband pronounces divorce</td><td>The wife keeps her full <a href="/blog/mahr-islam/">mahr</a> (<a href="/glossary/sadaq/">sadaq</a>)</td></tr>
      <tr><th>Khula</th><td>The wife requests separation</td><td>The wife returns the mahr (or an agreed compensation)</td></tr>
      <tr><th><a href="/glossary/faskh/">Faskh</a></th><td>An Islamic judge or council annuls the marriage for harm or valid cause</td><td>Determined by the judge; the wife generally keeps her mahr if the husband is at fault</td></tr>
    </tbody>
  </table>
</div>
<h2>The basis of khula in Islam</h2>
<p>Khula is established in Qur'an 2:229 (where there is no blame if the wife offers ransom to free herself when the couple fears they cannot uphold the limits of Allah) and in the well-known case in Sahih al-Bukhari 5273, where the wife of Thabit ibn Qays came to the Prophet ﷺ and returned the garden he had given her as mahr to separate from him.</p>
<h2>What is the iddah after khula?</h2>
<p>Scholars differ on the <a href="/glossary/iddah/">iddah</a> after khula: a major opinion (based on the narrations of Thabit ibn Qays's wife) holds that it is <strong>one menstrual cycle</strong>, while other schools hold it is <strong>three menstrual cycles</strong>. Because divorce laws and civil registration also vary by country (see <a href="/blog/is-a-nikah-legally-binding-in-uk/">is a nikah legally binding in the UK?</a>), consult a trusted local scholar or Sharia council to handle both the Islamic and civil steps properly.</p>
<h2>Moving forward after separation</h2>
<p>Divorce carries no shame in Islam when a marriage truly cannot work. Once the waiting period ends, both people may look again for a spouse who shares their values. Next time, put the hard questions first: see our <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a> and <a href="/blog/muslim-marriage-contract/">how a Muslim marriage contract works</a>.</p>`,
    faq: [
      ["Does the husband have to agree to khula?", "In normal khula, the wife asks and the husband agrees to release her in return for the mahr. If a husband refuses despite genuine harm or failure to fulfil his obligations, an Islamic judge or qualified council can annul the marriage (faskh)."],
      ["Does a wife always have to return the entire mahr in khula?", "Usually she returns the mahr he gave her, though the husband may agree to take less or forgive it altogether. Scholars say he should not demand more than he gave."],
      ["Can a couple remarry after khula?", "Yes, if both wish to reconcile later, they can do so only with a new nikah contract, a new mahr and her walī's involvement."],
    ],
    related: [
      ["/glossary/iddah/", "Iddah in Islam"],
      ["/glossary/muhallil/", "Nikah halala (muhallil) explained"],
      ["/glossary/fitna/", "Fitna meaning"],
      ["/glossary/rishta/", "Rishta meaning"],
      ["/blog/mahr-islam/", "Mahr in Islam"],
      ["/blog/muslim-marriage-contract/", "Muslim marriage contract"],
    ],
  },
];

const EXISTING_GLOSSARY_LINKS = [
  ["Nikah", "نكاح", "/blog/what-is-nikah/", "The Islamic marriage contract between a man and a woman with consent, walī, witnesses and mahr."],
  ["Mahr", "مهر", "/blog/mahr-islam/", "The mandatory marriage gift the husband gives directly to the bride as part of the nikah."],
  ["Walī", "ولي", "/blog/what-is-a-wali/", "The bride's male guardian (usually her father) who protects her interests and contracts her nikah."],
  ["Walima", "وليمة", "/blog/walima/", "The wedding banquet hosted after the nikah to announce the marriage and share food."],
  ["Mahram", "محرم", "/blog/mahram/", "Close family members whom a Muslim can never marry and with whom hijab and chaperoning rules differ."],
  ["Istikhāra", "استخارة", "/blog/istikhara/", "The sunnah prayer asking Allah to guide you to what is best before a major decision like marriage."],
  ["Nikah Nama", "نکاح نامہ", "/blog/nikah-nama/", "The written Islamic marriage certificate recording the couple, mahr, witnesses and conditions."],
  ["Halal", "حلال", "/blog/halal-meaning/", "What is permissible in Islam, including the way to marriage through her walī."],
  ["Haram", "حرام", "/blog/meaning-of-haram/", "What Allah has forbidden, including private seclusion and relationships outside marriage."],
  ["Salaam", "سلام", "/blog/salaam/", "The Islamic greeting of peace ('As-salamu alaykum') and how to reply to it."],
];

function buildGlossaryHub(helpers) {
  const { SITE, ORG_SCHEMA, articleSchema, breadcrumbSchema, pageHero, ctaBand } = helpers;
  const path = "/glossary/";
  const allCards = [
    ...GLOSSARY_TERMS.map((t) => ({ term: t.term, arabic: t.arabic, href: t.path, desc: t.short })),
    ...WAVE2_GLOSSARY_TERMS.map((t) => ({ term: t.term, arabic: t.arabic, href: t.path, desc: t.short })),
    ...WAVE6_GLOSSARY_TERMS.map((t) => ({ term: t.term, arabic: t.arabic, href: t.path, desc: t.short })),
    ...WAVE9_GLOSSARY_TERMS.map((t) => ({ term: t.term, arabic: t.arabic, href: t.path, desc: t.short })),
    ...EXISTING_GLOSSARY_LINKS.map(([term, arabic, href, desc]) => ({ term, arabic, href, desc })),
  ].sort((a, b) => a.term.localeCompare(b.term));

  const title = "Islamic Marriage Glossary: Nikah, Mahr, Wali & More";
  const description = `Plain-English guide to ${allCards.length} key Islamic marriage terms: nikah, mahr, wali, nazrah, haya, sakinah, talaq, khula, qiwamah, nafaqah and iddah.`;

  const definedTermSet = {
    "@type": "DefinedTermSet",
    "@id": SITE + "/glossary/#set",
    name: "Islamic Marriage Glossary",
    description,
    url: SITE + path,
    hasDefinedTerm: allCards.map((c) => ({
      "@type": "DefinedTerm",
      name: c.term,
      description: c.desc,
      url: SITE + c.href,
    })),
  };

  const body = `${pageHero({
    eyebrow: `Glossary · ${allCards.length} Terms`,
    h1: "Islamic marriage terms, explained simply",
    lead: `${allCards.length} key words you hear during a Muslim marriage search, from nikah, mahr and wali to nazrah, haya, sakinah, talaq, khula, qiwamah, khalwah and rishta. Plain English, no jargon.`,
    spot: "",
  })}

<section class="wrap -mt-4">
  <div class="mx-auto max-w-5xl grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    ${allCards
      .map(
        (c) => `<a href="${c.href}" class="card p-6 block hover:border-ultra transition-colors group">
      <div class="flex items-baseline justify-between gap-2">
        <h2 class="font-display text-2xl font-bold text-ink group-hover:text-ultra transition-colors">${c.term.replace(/&/g, "&amp;")}</h2>
        <span class="font-serif text-lg text-ink/60" lang="ar" dir="rtl">${c.arabic}</span>
      </div>
      <p class="mt-2.5 text-sm leading-relaxed text-ink/65">${c.desc}</p>
      <p class="mt-4 text-xs font-semibold text-ultra">Read guide →</p>
    </a>`,
      )
      .join("\n    ")}
  </div>

  <div class="prose-page mx-auto max-w-3xl mt-16">
    <h2>Tools to use alongside these guides</h2>
    <ul>
      <li><a href="/nikah-checklist/">Interactive nikah checklist</a>, <a href="/nikah-question-generator/">halal marriage question generator</a> and <a href="/wali-intro-template/">walī intro template</a>.</li>
      <li><a href="/nikah-nama-conditions-builder/">Nikah nama conditions builder</a>, <a href="/nikah-speech-template/">nikah speech builder</a>, <a href="/nikah-budget-calculator/">nikah budget calculator</a>, <a href="/islamic-marriage-compatibility-quiz/">deal-breaker check</a> and <a href="/mahram-checker/">interactive Islamic mahram checker</a>.</li>
      <li><a href="/zakat-calculator/">Zakat calculator</a>, <a href="/fidyah-and-kaffarah-calculator/">Fidyah &amp; Kaffarah calculator</a>, <a href="/quran-khatam-calculator/">Qur'an Khatam tracker</a>, <a href="/missed-fasts-calculator/">missed fasts (Qada) tracker</a>, <a href="/ramadan-2027-countdown/">Ramadan 2027 countdown</a>, <a href="/ramadan-2027-last-10-nights/">Last 10 nights 2027</a>, <a href="/ramadan-2027-fasting-rules/">Ramadan fasting rules</a>, <a href="/suhoor-and-iftar-duas/">suhoor &amp; iftar duas</a>, <a href="/zakat-al-fitr-2027/">Zakat al-Fitr 2027</a>, <a href="/laylatul-qadr-2027/">Laylatul Qadr 2027</a>, <a href="/taraweeh-2027/">Taraweeh 2027</a>, <a href="/eid-al-fitr-2027/">Eid al-Fitr 2027 (50 cities)</a>, <a href="/eid-al-fitr-2027-sunnah-checklist/">Eid Sunnah checklist</a> and <a href="/eid-al-adha-2027-prayer-times/">Eid al-Adha 2027</a>.</li>
      <li><a href="/rights-of-husband-and-wife-in-islam/">Rights of husband &amp; wife</a>, <a href="/living-with-in-laws-in-islam/">living with in-laws</a>, <a href="/islamic-marriage-finances-guide/">Islamic marriage finances</a>, <a href="/islamic-premarital-checklist/">pre-nikah checklist</a>, <a href="/remarriage-for-muslim-women/">remarriage for Muslim women</a>, <a href="/walimah-rules-in-islam/">walimah rules</a>, <a href="/nikah-witnesses-rules-in-islam/">nikah witnesses</a>, <a href="/muslim-marriage-questions-for-wali/">25 questions for a walī</a>, <a href="/questions-to-ask-her-wali/">how to talk to her walī</a>, <a href="/istikhara-decision-journal/">istikhāra decision worksheet</a>, <a href="/muslim-marriage-red-flags/">9 marriage red flags</a>, <a href="/halal-engagement-rules-in-islam/">halal engagement rules</a>, <a href="/how-to-involve-parents-in-muslim-marriage/">involving parents</a>, <a href="/marrying-a-divorced-muslim/">marrying a divorced Muslim</a>, <a href="/long-distance-muslim-marriage-vetting/">long-distance vetting</a>, <a href="/muslim-marriage-biodata-examples/">biodata examples</a>, <a href="/shawwal-marriage-in-islam/">Shawwal marriage</a>, <a href="/revert-muslim-nikah-guide/">revert nikah guide</a> and legal nikah guides (<a href="/blog/is-a-nikah-legally-binding-in-uk/">UK</a>, <a href="/is-a-nikah-legally-binding-in-usa/">USA</a>, <a href="/is-a-nikah-legally-binding-in-canada/">Canada</a>, <a href="/is-a-nikah-legally-binding-in-australia/">Australia</a>, <a href="/is-a-nikah-legally-binding-in-europe/">Europe</a>).</li>
      <li><a href="/mahr-calculator/">Mahr calculator &amp; nikah nama split planner</a>, <a href="/nikah-readiness-quiz/">nikah readiness quiz</a> and <a href="/iddah-calculator/">iddah calculator</a>.</li>
      <li><a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage in Islam</a> and <a href="/blog/muslim-marriage-cv/">free Muslim marriage CV maker</a>.</li>
      <li><a href="/hijri-date-today/">Live Hijri date today and Islamic calendar 2027</a> and <a href="/ramadan-2027/">Ramadan 2027 timetables for ${ALL_CITIES.length} cities</a>.</li>
      <li><a href="/dua-for-marriage/">Authentic duas for marriage in Islam</a> and our <a href="/muslim-population-world/">world Muslim population data hub</a>.</li>
    </ul>
  </div>
</section>

<div class="mt-16"></div>
${ctaBand("glossary_footer", "Put these principles into practice", "Muslim Matching has no photos and no chat. Five stages of written questions, then her walī’s contact unlocks. Free.")}`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [ORG_SCHEMA, articleSchema(title, path, "2026-12-24", description), definedTermSet, breadcrumbSchema("Glossary", path)],
    body,
  };
}

function buildGlossaryTermPage(t, helpers) {
  const { SITE, articleSchema, faqSchema, pageHero, faqBlock, ctaBand } = helpers;
  const definedTerm = {
    "@type": "DefinedTerm",
    name: t.term,
    description: t.short,
    inDefinedTermSet: SITE + "/glossary/#set",
    url: SITE + t.path,
  };
  const crumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Muslim Matching", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "Glossary", item: SITE + "/glossary/" },
      { "@type": "ListItem", position: 3, name: t.term, item: SITE + t.path },
    ],
  };

  const body = `${pageHero({
    eyebrow: `Glossary · ${t.category}`,
    h1: `${t.h1} <span class="font-serif font-normal text-ink/45" lang="ar" dir="rtl">(${t.arabic})</span>`,
    lead: t.lead,
    spot: "",
  })}

<section class="wrap -mt-4">
  <div class="prose-page mx-auto max-w-3xl">
    <p class="!mt-0 !text-sm text-ink/50">Part of the <a href="/glossary/">Islamic marriage glossary</a>. Updated ${UPDATED_HUMAN}.</p>
    ${t.body}
    <h2>Related terms and guides</h2>
    <ul>
      ${t.related.map(([h, label]) => `<li><a href="${h}">${label}</a></li>`).join("\n      ")}
      <li><a href="/glossary/">See all 44 terms in the Islamic marriage glossary</a></li>
    </ul>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(t.faq, { heading: `Questions about ${t.term.toLowerCase()}` })}
${ctaBand(`glossary_${t.slug}_footer`, "Looking for a spouse the halal way?", "Muslim Matching has no photos and no chat. Answer five stages of real questions in writing, then the brother gets her walī's contact. Free.")}`;

  return {
    path: t.path,
    title: t.title,
    description: t.desc,
    priority: "0.7",
    schema: [articleSchema(t.h1, t.path, UPDATED), definedTerm, faqSchema(t.faq), crumb],
    body,
  };
}

export function growthPages(helpers) {
  return [
    buildHijriPage(helpers),
    buildRamadanCitiesHub(helpers),
    buildGlossaryHub(helpers),
    ...GLOSSARY_TERMS.map((t) => buildGlossaryTermPage(t, helpers)),
    ...ALL_CITIES.map((c) => buildCityPage(c, helpers)),
  ];
}
