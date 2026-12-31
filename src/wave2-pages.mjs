// Wave 2 SEO growth engines for muslim-matching.com (24 Dec 2026):
// 1. World Muslim Population Hub (/muslim-population-world/) - linkable data hub tying all 14 place pages
// 2. Dua for Marriage (/dua-for-marriage/) - verified Qur'an verses from ayah-bank-v1.json + Sunnah guidance
// 3. 10 new Islamic Marriage Glossary pages (expanding /glossary/ from 14 -> 24 terms):
//    talaq, khalwah, faskh, qabul, qiwamah, nafaqah, mawaddah, khitbah, kafaah, sadaq
//
// Rules strictly followed:
// - GL-007: Qur'an Arabic (Tanzil.net Uthmani) and English (ClearQuran, Talal Itani) copied verbatim
//   from Scroll the Qur'an ayah-bank-v1.json, with credit. No verses typed from memory.
// - GL-007 §4: Traditional Islamic roles preserved; zero Western therapy/50-50 wording.
// - L-05: Plain, concrete English, full sentences, no em-dashes, no prices.

const UPDATED = "2026-12-24";
const UPDATED_HUMAN = "24 December 2026";

// Verbatim Qur'an texts copied from PKM/1-Projects/Scroll the Quran/Production/raw/ayah-bank-v1.json
const VERIFIED_AYAT = {
  "25:74": {
    ref: "Qur'an 25:74 (Surah Al-Furqan)",
    url: "https://quran.com/25/74",
    arabic: "وَٱلَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَٰجِنَا وَذُرِّيَّٰتِنَا قُرَّةَ أَعْيُنٍ وَٱجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    translit: "Walladhina yaquluna: <strong>Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj'alna lil-muttaqina imama.</strong>",
    english: "And those who say, “Our Lord, grant us delight in our spouses and our children, and make us a good example for the righteous.”",
  },
  "2:201": {
    ref: "Qur'an 2:201 (Surah Al-Baqarah)",
    url: "https://quran.com/2/201",
    arabic: "وَمِنْهُم مَّن يَقُولُ رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةً وَفِى ٱلْـَٔاخِرَةِ حَسَنَةً وَقِنَا عَذَابَ ٱلنَّارِ",
    translit: "Wa minhum man yaqulu: <strong>Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar.</strong>",
    english: "And among them is he who says, “Our Lord, give us goodness in this world, and goodness in the Hereafter, and protect us from the torment of the Fire.”",
  },
  "24:32": {
    ref: "Qur'an 24:32 (Surah An-Nur)",
    url: "https://quran.com/24/32",
    arabic: "وَأَنكِحُوا۟ ٱلْأَيَٰمَىٰ مِنكُمْ وَٱلصَّٰلِحِينَ مِنْ عِبَادِكُمْ وَإِمَآئِكُمْ ۚ إِن يَكُونُوا۟ فُقَرَآءَ يُغْنِهِمُ ٱللَّهُ مِن فَضْلِهِۦ ۗ وَٱللَّهُ وَٰسِعٌ عَلِيمٌۭ",
    translit: "Wa ankihul-ayama minkum was-salihina min 'ibadikum wa ima'ikum; in yakunu fuqara'a yughnihimullahu min fadlihi, wallahu wasi'un 'alim.",
    english: "And wed the singles among you, and those who are fit among your servants and maids. If they are poor, Allah will enrich them from His bounty. Allah is All-Encompassing, All-Knowing.",
  },
  "30:21": {
    ref: "Qur'an 30:21 (Surah Ar-Rum)",
    url: "https://quran.com/30/21",
    arabic: "وَمِنْ ءَايَٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًۭا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةًۭ وَرَحْمَةً ۚ إِنَّ فِى ذَٰلِكَ لَءَايَٰتٍۢ لِّقَوْمٍۢ يَتَفَكَّرُونَ",
    translit: "Wa min ayatihi an khalaqa lakum min anfusikum azwajan litaskunu ilayha wa ja'ala baynakum mawaddatan wa rahmah; inna fi dhalika la-ayatin liqawmin yatafakkarun.",
    english: "And of His signs is that He created for you mates from among yourselves, so that you may find tranquility in them; and He planted love and compassion between you. In this are signs for people who reflect.",
  },
  "2:186": {
    ref: "Qur'an 2:186 (Surah Al-Baqarah)",
    url: "https://quran.com/2/186",
    arabic: "وَإِذَا سَأَلَكَ عِبَادِى عَنِّى فَإِنِّى قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ ٱلدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا۟ لِى وَلْيُؤْمِنُوا۟ بِى لَعَلَّهُمْ يَرْشُدُونَ",
    translit: "Wa idha sa'alaka 'ibadi 'anni fa inni qarib, ujibu da'watad-da'i idha da'an; falyastajibu li walyu'minu bi la'allahum yarshudun.",
    english: "And when My servants ask you about Me, I am near; I answer the call of the caller when he calls on Me. So let them answer Me, and have faith in Me, that they may be rightly guided.",
  },
};

function ayahCard(key) {
  const a = VERIFIED_AYAT[key];
  return `<div class="my-6 rounded-2xl border border-line bg-alt p-5 sm:p-6" style="border-left:3px solid #E84A78">
  <p class="!mt-0 font-serif text-right !text-2xl sm:!text-[1.7rem] !leading-[2.1] !text-ink" lang="ar" dir="rtl">${a.arabic}</p>
  <p class="!mt-3 !text-sm !leading-relaxed !text-ink/65"><em>${a.translit}</em></p>
  <p class="!mt-3 !text-base !leading-relaxed !text-ink">${a.english}</p>
  <p class="!mt-2 !text-xs !text-ink/65"><a href="${a.url}" rel="noopener">${a.ref}</a> · Translation: <a href="https://clearquran.com" rel="noopener">ClearQuran.com</a> (Talal Itani) · Arabic: <a href="https://tanzil.net" rel="noopener">Tanzil.net</a></p>
</div>`;
}

// ── 1. World Muslim Population Hub (/muslim-population-world/) ────────────
function buildWorldPopulationHub(helpers) {
  const { articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand } = helpers;
  const path = "/muslim-population-world/";
  const title = "How Many Muslims Are in the World? Population by Country";
  const description = "About 2.0 billion Muslims live worldwide (26% of all people, Pew Research). See top countries, Western census counts and 15 local population guides.";

  // All global figures checked against Pew Research Center (2010–2020 Global Religious Landscape, June 2025);
  // Western figures match our live official census / Pew country pages exactly.
  const countries = [
    ["Indonesia", "Asia-Pacific", "~239 million", "11.8% of world's Muslims", "Pew Research Center (2020)", "", "indonesia asia pacific southeast asia"],
    ["Pakistan", "Asia-Pacific", "~227 million", "11.2% of world's Muslims", "Pew Research Center (2020)", "", "pakistan asia pacific south asia"],
    ["India", "Asia-Pacific", "~213 million", "10.5% of world's Muslims (15.2% of India)", "Pew Research Center (2020)", "", "india asia pacific south asia"],
    ["Bangladesh", "Asia-Pacific", "~151 million", "7.5% of world's Muslims", "Pew Research Center (2020)", "", "bangladesh asia pacific south asia"],
    ["Nigeria", "Sub-Saharan Africa", "~120 million", "~6.0% of world's Muslims", "Pew Research Center (2020)", "", "nigeria sub-saharan africa west africa"],
    ["Egypt", "Middle East &amp; North Africa", "~104 million", "~5.1% of world's Muslims", "Pew Research Center (2020)", "", "egypt middle east north africa mena arab"],
    ["Iran", "Middle East &amp; North Africa", "~88 million", "~4.3% of world's Muslims", "Pew Research Center (2020)", "", "iran middle east north africa mena"],
    ["Türkiye", "Middle East &amp; North Africa", "~84 million", "~4.1% of world's Muslims", "Pew Research Center (2020)", "", "turkiye turkey middle east north africa mena europe"],
    ["United States", "North America", "~5.5 million", "1.6% of US population", "Pew Research Center (2026)", "/blog/muslim-population-usa/", "united states usa us america north america"],
    ["United Kingdom", "Europe", "3,998,875", "6.0% of UK population", "ONS / Scotland / NISRA Census (2021–2022)", "/blog/muslim-population-uk/", "united kingdom uk britain england scotland wales europe"],
    ["Canada", "North America", "1,775,715", "4.9% of Canada population", "Statistics Canada Census (2021)", "/blog/muslim-population-canada/", "canada north america"],
    ["Australia", "Asia-Pacific", "813,392", "3.2% of Australia population", "ABS Census (2021)", "/blog/muslim-population-australia/", "australia asia pacific oceania"],
  ];

  const deepGuides = [
    ["United States (all 50 states)", "/blog/muslim-population-usa/", "~5.5M (Pew 2026)"],
    ["United Kingdom (331 areas)", "/blog/muslim-population-uk/", "3,998,875 (6.0%)"],
    ["Single Muslims in the UK", "/blog/single-muslims-uk/", "76 cities by age"],
    ["Canada (provinces &amp; cities)", "/blog/muslim-population-canada/", "1,775,715 (4.9%)"],
    ["Australia (states &amp; suburbs)", "/blog/muslim-population-australia/", "813,392 (3.2%)"],
    ["London", "/blog/muslim-population-london/", "UK 2021 Census"],
    ["Bradford", "/blog/muslim-population-bradford/", "UK 2021 Census"],
    ["New York", "/blog/muslim-population-new-york/", "US Religion Census"],
    ["California", "/blog/muslim-population-california/", "US Religion Census"],
    ["Texas", "/blog/muslim-population-texas/", "US Religion Census"],
    ["Michigan", "/blog/muslim-population-michigan/", "US Religion Census"],
    ["Illinois", "/blog/muslim-population-illinois/", "US Religion Census"],
    ["New Jersey", "/blog/muslim-population-new-jersey/", "US Religion Census"],
    ["Florida", "/blog/muslim-population-florida/", "US Religion Census"],
    ["Minnesota", "/blog/muslim-population-minnesota/", "US Religion Census"],
  ];

  const faq = [
    ["How many Muslims are in the world right now?", "Pew Research Center estimates about 2.0 billion Muslims worldwide as of its 2020 global baseline (published in 2025), making up roughly 26% of the world's population. Islam is the world's second-largest and fastest-growing major religion."],
    ["Which country has the largest Muslim population?", "Indonesia has the largest Muslim population at roughly 239 million, followed closely by Pakistan (~227 million), India (~213 million), Bangladesh (~151 million) and Nigeria (~120 million), according to Pew Research Center."],
    ["Do most Muslims live in the Middle East?", "No. Roughly 60% of the world's Muslims live in the Asia-Pacific region, not the Middle East. Indonesia, Pakistan, India and Bangladesh alone account for around 40% of all Muslims worldwide."],
    ["How many Muslims live in the US, UK, Canada and Australia?", `Official censuses and Pew Research show about 5.5 million in the <a class="text-ultra underline" href="/blog/muslim-population-usa/">United States</a>, 3,998,875 in the <a class="text-ultra underline" href="/blog/muslim-population-uk/">United Kingdom</a>, 1,775,715 in <a class="text-ultra underline" href="/blog/muslim-population-canada/">Canada</a> and 813,392 in <a class="text-ultra underline" href="/blog/muslim-population-australia/">Australia</a>.`],
    ["Why is the Muslim population growing faster than other groups?", "Pew Research Center points to two main factors: a younger median age worldwide (about six in ten Muslims are under 30) and a higher average fertility rate compared with other major religious groups."],
  ];

  const body = `${pageHero({
    eyebrow: "Global Data Hub",
    h1: "How many Muslims are in the world?",
    lead: "About 2.0 billion Muslims live worldwide, roughly 26% of everyone on earth (Pew Research Center). Around 60% live in Asia-Pacific, and Islam grew by 347 million people between 2010 and 2020.",
    spot: "",
  })}

<section class="wrap -mt-6">
  <div class="mx-auto max-w-4xl grid gap-3 sm:grid-cols-4">
    <div class="card p-5 text-center"><p class="font-display text-3xl font-bold text-ultra tabular-nums">2.0B</p><p class="mt-1 text-xs text-ink/60">Muslims worldwide (Pew)</p></div>
    <div class="card p-5 text-center"><p class="font-display text-3xl font-bold text-ink tabular-nums">26%</p><p class="mt-1 text-xs text-ink/60">Share of world population</p></div>
    <div class="card p-5 text-center"><p class="font-display text-3xl font-bold text-ultra tabular-nums">+21%</p><p class="mt-1 text-xs text-ink/60">Growth from 2010 to 2020</p></div>
    <div class="card p-5 text-center"><p class="font-display text-3xl font-bold text-ink tabular-nums">~60%</p><p class="mt-1 text-xs text-ink/60">Live in Asia-Pacific</p></div>
  </div>
</section>

<section class="wrap mt-14">
  <div class="prose-page mx-auto max-w-4xl">
    <h2>Muslim population by country (top global &amp; Western hubs)</h2>
    <p>Global figures come from Pew Research Center's 2010–2020 Global Religious Landscape study (published 2025). UK, Canada and Australia counts come directly from national censuses; US national estimates come from Pew Research Center (2026). Updated ${UPDATED_HUMAN}.</p>
    <div class="mt-4">
      <label for="mp-filter" class="block text-sm font-semibold text-ink">Filter countries or regions</label>
      <input id="mp-filter" type="search" autocomplete="off" placeholder="Type Indonesia, UK, USA, Turkey, Asia…" class="mt-1.5 w-full max-w-md min-h-[46px] rounded-xl border border-line2 bg-white px-4 py-2.5 text-base text-ink" />
      <p id="mp-status" role="status" class="!mt-2 !text-sm !text-ink/60">Showing all 12 countries.</p>
    </div>
    <p class="!mt-3 !mb-1 !text-xs !text-ink/60 md:hidden">Swipe sideways to see all columns →</p>
    <div class="cmp-wrap" tabindex="0">
      <table class="cmp cmp-data" id="mp-table">
        <thead><tr><th>Country</th><th>Region</th><th>Muslims</th><th>Share / context</th><th>Source</th></tr></thead>
        <tbody>
          ${countries
            .map(
              ([c, reg, pop, share, src, href, search]) =>
                `<tr data-search="${search}"><th>${href ? `<a href="${href}">${c}</a>` : c}</th><td>${reg}</td><td class="tabular-nums font-semibold text-ink">${pop}</td><td>${share}</td><td class="text-xs text-ink/65">${src}</td></tr>`,
            )
            .join("\n          ")}
          <tr id="mp-empty" hidden><td colspan="5" class="text-sm text-ink/65">No matching country or region. Try Indonesia, UK, USA, Turkey or Asia.</td></tr>
        </tbody>
      </table>
    </div>

    <!-- world-sources:start -->
    <p>Sources: the rows marked “Pew Research Center (2020)” are estimates from <a href="https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2070/">Religious Composition by Country</a> by Pew Research Center, and are rounded. The rows with a link on the country name lead to our page for that country, which links its own sources.</p>
    <p>All countries we hold, by continent: <a href="/blog/muslim-population-europe/">Europe</a>, <a href="/blog/muslim-population-africa/">Africa</a>, <a href="/blog/muslim-population-asia/">Asia</a>.</p>
    <p><strong>Europe, pages by country:</strong> <a href="/blog/muslim-population-bosnia-and-herzegovina/">Bosnia and Herzegovina</a>, <a href="/blog/muslim-population-bulgaria/">Bulgaria</a>, <a href="/blog/muslim-population-serbia/">Serbia</a>, <a href="/blog/muslim-population-montenegro/">Montenegro</a>, <a href="/blog/muslim-population-romania/">Romania</a>, <a href="/blog/muslim-population-croatia/">Croatia</a>, <a href="/blog/muslim-population-portugal/">Portugal</a>, <a href="/blog/muslim-population-poland/">Poland</a>, <a href="/blog/muslim-population-austria/">Austria</a>, <a href="/blog/muslim-population-germany/">Germany</a>, <a href="/blog/muslim-population-netherlands/">Netherlands</a>, <a href="/blog/muslim-population-norway/">Norway</a>, <a href="/blog/muslim-population-finland/">Finland</a>, <a href="/blog/muslim-population-ireland/">Ireland</a>.</p>
    <p><strong>Africa, pages by country:</strong> <a href="/blog/muslim-population-kenya/">Kenya</a>, <a href="/blog/muslim-population-ghana/">Ghana</a>, <a href="/blog/muslim-population-burkina-faso/">Burkina Faso</a>, <a href="/blog/muslim-population-south-africa/">South Africa</a>.</p>
    <p><strong>Asia, pages by country:</strong> <a href="/blog/muslim-population-indonesia/">Indonesia</a>, <a href="/blog/muslim-population-pakistan/">Pakistan</a>, <a href="/blog/muslim-population-india/">India</a>, <a href="/blog/muslim-population-bangladesh/">Bangladesh</a>, <a href="/blog/muslim-population-sri-lanka/">Sri Lanka</a>.</p>
    <p><strong>Oceania, pages by country:</strong> <a href="/blog/muslim-population-new-zealand/">New Zealand</a>.</p>
    <!-- world-sources:end -->

    <h2>Three facts most people get wrong</h2>
    <ul>
      <li><strong>Most Muslims are not Arab and do not live in the Middle East.</strong> Roughly six in ten Muslims live in Asia-Pacific. Indonesia, Pakistan, India and Bangladesh alone hold about 830 million Muslims.</li>
      <li><strong>India has one of the world's largest Muslim populations as a minority.</strong> Roughly 213 million Muslims live in India (15.2% of the country), almost matching Pakistan.</li>
      <li><strong>Western Muslim communities are young and fast-growing.</strong> In the UK, Muslims grew to nearly 4.0 million (6.0% of the country) by the 2021–2022 census, and Canada's Muslim share more than doubled between 2001 and 2021.</li>
    </ul>

    <h2>Local population guides (15 detailed breakdowns)</h2>
    <p>Looking for Muslim numbers in your country, state or city? Every guide below cites official census or mosque-survey data with searchable local tables:</p>
    <div class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      ${deepGuides
        .map(
          ([label, href, sub]) =>
            `<a href="${href}" class="card p-4 block !no-underline hover:border-ultra transition-colors"><span class="block font-semibold text-ink">${label}</span><span class="block mt-1 text-xs text-ink/55">${sub}</span></a>`,
        )
        .join("\n      ")}
    </div>

    <!-- world-cities:start -->
    <h2>Cities</h2>
    <p>City pages with the official number, the year it is from and the full table by religion. Each page says what area and which people the number covers.</p>
    <p><strong>India, 2011 census:</strong> <a href="/blog/muslim-population-mumbai/">Mumbai</a>, <a href="/blog/muslim-population-delhi/">Delhi</a>, <a href="/blog/muslim-population-hyderabad/">Hyderabad</a>, <a href="/blog/muslim-population-kolkata/">Kolkata</a>, <a href="/blog/muslim-population-bengaluru/">Bengaluru</a>, <a href="/blog/muslim-population-chennai/">Chennai</a>, <a href="/blog/muslim-population-lucknow/">Lucknow</a>, <a href="/blog/muslim-population-ahmedabad/">Ahmedabad</a>, <a href="/blog/muslim-population-pune/">Pune</a>, <a href="/blog/muslim-population-bhopal/">Bhopal</a>, <a href="/blog/muslim-population-srinagar/">Srinagar</a>, <a href="/blog/muslim-population-kozhikode/">Kozhikode</a>, <a href="/blog/muslim-population-aligarh/">Aligarh</a>, <a href="/blog/muslim-population-surat/">Surat</a>, <a href="/blog/muslim-population-kanpur/">Kanpur</a>, <a href="/blog/muslim-population-nagpur/">Nagpur</a>, <a href="/blog/muslim-population-aurangabad/">Aurangabad</a>, <a href="/blog/muslim-population-malegaon/">Malegaon</a>, <a href="/blog/muslim-population-bhiwandi/">Bhiwandi</a>, <a href="/blog/muslim-population-moradabad/">Moradabad</a>, <a href="/blog/muslim-population-meerut/">Meerut</a>, <a href="/blog/muslim-population-varanasi/">Varanasi</a>, <a href="/blog/muslim-population-indore/">Indore</a>, <a href="/blog/muslim-population-thane/">Thane</a>, <a href="/blog/muslim-population-navi-mumbai/">Navi Mumbai</a>, <a href="/blog/muslim-population-agra/">Agra</a>, <a href="/blog/muslim-population-vadodara/">Vadodara</a>, <a href="/blog/muslim-population-mysuru/">Mysuru</a>, <a href="/blog/muslim-population-kochi/">Kochi</a>, <a href="/blog/muslim-population-thiruvananthapuram/">Thiruvananthapuram</a>, <a href="/blog/muslim-population-coimbatore/">Coimbatore</a>, <a href="/blog/muslim-population-jammu/">Jammu</a>, <a href="/blog/muslim-population-howrah/">Howrah</a>.</p>
    <p><strong>Pakistan, 2023 census, by district:</strong> <a href="/blog/muslim-population-karachi/">Karachi</a>, <a href="/blog/muslim-population-lahore/">Lahore</a>, <a href="/blog/muslim-population-faisalabad/">Faisalabad</a>, <a href="/blog/muslim-population-rawalpindi/">Rawalpindi</a>, <a href="/blog/muslim-population-gujranwala/">Gujranwala</a>, <a href="/blog/muslim-population-multan/">Multan</a>, <a href="/blog/muslim-population-sialkot/">Sialkot</a>, <a href="/blog/muslim-population-peshawar/">Peshawar</a>, <a href="/blog/muslim-population-quetta/">Quetta</a>, <a href="/blog/muslim-population-islamabad/">Islamabad</a>, <a href="/blog/muslim-population-hyderabad-pakistan/">Hyderabad (Pakistan)</a>.</p>
    <p><strong>Bangladesh, 2022 census, by district:</strong> <a href="/blog/muslim-population-dhaka/">Dhaka</a>, <a href="/blog/muslim-population-chattogram/">Chattogram</a>, <a href="/blog/muslim-population-khulna/">Khulna</a>, <a href="/blog/muslim-population-rajshahi/">Rajshahi</a>, <a href="/blog/muslim-population-sylhet/">Sylhet</a>.</p>
    <p><strong>Singapore, 2020 census, aged 15 and over:</strong> <a href="/blog/muslim-population-singapore/">Singapore</a>.</p>
    <p><strong>Indonesia, 2024 registry count:</strong> <a href="/blog/muslim-population-jakarta/">Jakarta</a>.</p>
    <p><strong>Switzerland, 2022 survey, aged 15 and over, estimates:</strong> <a href="/blog/muslim-population-zurich/">Zurich</a>, <a href="/blog/muslim-population-geneva/">Geneva</a>, <a href="/blog/muslim-population-basel/">Basel</a>, <a href="/blog/muslim-population-lausanne/">Lausanne</a>, <a href="/blog/muslim-population-bern/">Bern</a>, <a href="/blog/muslim-population-winterthur/">Winterthur</a>.</p>
    <p><strong>Austria, 2021 survey, estimate:</strong> <a href="/blog/muslim-population-vienna/">Vienna</a>.</p>
    <p><strong>Kenya, 2019 census, by county:</strong> <a href="/blog/muslim-population-nairobi/">Nairobi</a>, <a href="/blog/muslim-population-mombasa/">Mombasa</a>.</p>
    <p><strong>Portugal, 2021 census, aged 15 and over:</strong> <a href="/blog/muslim-population-lisbon/">Lisbon</a>.</p>
    <p><strong>Bosnia and Herzegovina, 2013 census:</strong> <a href="/blog/muslim-population-sarajevo/">Sarajevo</a>, <a href="/blog/muslim-population-tuzla/">Tuzla</a>, <a href="/blog/muslim-population-zenica/">Zenica</a>, <a href="/blog/muslim-population-mostar/">Mostar</a>.</p>
    <p><strong>Bulgaria, 2021 census, by district:</strong> <a href="/blog/muslim-population-sofia/">Sofia</a>, <a href="/blog/muslim-population-plovdiv/">Plovdiv</a>.</p>
    <p><strong>Montenegro, 2023 census:</strong> <a href="/blog/muslim-population-podgorica/">Podgorica</a>.</p>
    <p><strong>Serbia, 2022 census:</strong> <a href="/blog/muslim-population-belgrade/">Belgrade</a>, <a href="/blog/muslim-population-novi-pazar/">Novi Pazar</a>.</p>
    <p><strong>Croatia, 2021 census:</strong> <a href="/blog/muslim-population-zagreb/">Zagreb</a>.</p>
    <p><strong>Romania, 2021 census:</strong> <a href="/blog/muslim-population-bucharest/">Bucharest</a>, <a href="/blog/muslim-population-constanta/">Constanta</a>.</p>
    <p><strong>Sri Lanka, 2024 census, by district:</strong> <a href="/blog/muslim-population-colombo/">Colombo</a>.</p>
    <!-- world-cities:end -->

    <h2>Using this data to plan your marriage search</h2>
    <p>Knowing where Muslim communities live helps when you are realistic about location, travel and <a href="/glossary/kafaah/">compatibility</a>. Explore our country app guides for the <a href="/muslim-marriage-app-uk/">UK</a>, <a href="/muslim-marriage-app-usa/">USA</a>, <a href="/muslim-marriage-app-canada/">Canada</a> and <a href="/muslim-marriage-app-australia/">Australia</a>, or pair our local data with our <a href="/blog/ramadan-2027/">Ramadan 2027 calendar</a>, <a href="/hijri-date-today/">Hijri date today</a>, <a href="/dua-for-marriage/">authentic duas for marriage</a> and our <a href="/glossary/">Islamic marriage glossary</a>.</p>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about the world Muslim population" })}
${ctaBand("world_pop_footer", "Looking for a practising spouse anywhere in the world?", "Muslim Matching works in many languages with no photos and no chat. Answer five stages of real questions, then the brother gets her walī's contact. Free.")}

<script>
(function(){
  var q=document.getElementById("mp-filter"), tb=document.querySelector("#mp-table tbody"), st=document.getElementById("mp-status"), em=document.getElementById("mp-empty");
  if(!q||!tb) return;
  var norm=function(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();};
  var rows=[].slice.call(tb.querySelectorAll("tr[data-search]"));
  q.addEventListener("input",function(){
    var v=norm(q.value), shown=0;
    rows.forEach(function(r){
      var ok=!v||norm(r.getAttribute("data-search")).indexOf(v)!==-1;
      r.style.display=ok?"":"none";
      if(ok) shown++;
    });
    if(em) em.hidden=shown>0;
    if(st) st.textContent=v?(shown===0?"No matching countries.":(shown===1?"Showing 1 matching country.":"Showing "+shown+" of "+rows.length+" countries.")):"Showing all "+rows.length+" countries.";
  });
})();
</script>`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [articleSchema(title, path, UPDATED), faqSchema(faq), breadcrumbSchema("World Muslim population", path)],
    body,
  };
}

// ── 2. Dua for Marriage in Islam (/dua-for-marriage/) ─────────────────────
function buildDuaForMarriagePage(helpers) {
  const { articleSchema, faqSchema, breadcrumbSchema, pageHero, faqBlock, ctaBand } = helpers;
  const path = "/dua-for-marriage/";
  const title = "Dua for Marriage in Islam: Authentic Qur'an Duas & Best Times";
  const description = "Authentic Qur'an duas to ask Allah for a righteous husband or wife, with Arabic, full transliteration, meaning and the best prophetic times to make dua.";

  const faq = [
    ["Is there one specific fixed dua to get married fast in Islam?", "No. There is no single special formula reported from the Prophet ﷺ that guarantees marriage after a fixed number of repetitions. Instead, use the authentic Qur'anic duas (like Qur'an 25:74 and 28:24) and ask Allah sincerely in your own words."],
    ["Can I make dua for marriage in English or my own language?", "Yes. You may call upon Allah in any language with whatever halal request is in your heart. Qur'anic and prophetic duas in Arabic are the most comprehensive, and you can follow them with personal dua in your own language."],
    ["Should I ask Allah for a specific person by name in dua?", `You may ask Allah to unite you with a specific person if they are good for your deen and worldly life, while leaving the outcome to Allah's knowledge. Pair your dua with <a class="text-ultra underline" href="/blog/istikhara/">istikhāra prayer</a> rather than insisting on someone who may not be good for you.`],
    ["What is the difference between a dua for marriage and a nikah dua?", `Duas for marriage are supplications single Muslims make while seeking a righteous spouse. For the prophetic blessings said at the ceremony and to newlyweds, see our <a class="text-ultra underline" href="/blog/nikah-dua/">nikah dua guide</a>.`],
  ];

  const body = `${pageHero({
    eyebrow: "Marriage Duas · Verified Sources",
    h1: "Dua for marriage in Islam",
    lead: "Authentic supplications from the Qur'an and Sunnah for anyone asking Allah for a righteous husband or wife, paired with practical halal steps to find one.",
    spot: "",
  })}

<section class="wrap -mt-4">
  <div class="prose-page mx-auto max-w-3xl">
    <p class="!mt-0"><strong>TL;DR:</strong> Islam does not teach a magic chant to force marriage. Instead, Allah gave us comprehensive duas in the Qur'an (especially <strong>Qur'an 25:74</strong>, <strong>Qur'an 2:201</strong> and Prophet Musa's dua in <strong>Qur'an 28:24</strong>) and promised to answer those who call on Him sincerely while taking halal means. Updated ${UPDATED_HUMAN}.</p>

    <h2>1. The Qur'anic dua for a righteous spouse and family</h2>
    <p>Allah praises the servants of the Most Merciful who ask Him for spouses and children who bring coolness to the eyes and strength in faith:</p>
    ${ayahCard("25:74")}
    <p>Scholars highlight this verse for both married and unmarried Muslims. If you are not married yet, you are asking Allah to bless you with a spouse whose character and deen bring <a href="/glossary/mawaddah/">mawaddah and rahmah</a> (affection and mercy) to your home.</p>

    <h2>2. The comprehensive dua for good in this world and the next</h2>
    <p>This was one of the most frequent duas of the Prophet ﷺ (reported in <a href="https://sunnah.com/bukhari:6389">Sahih al-Bukhari 6389</a>). Early scholars noted that "goodness in this world" includes a righteous spouse and a peaceful home:</p>
    ${ayahCard("2:201")}

    <h2>3. Prophet Musa's dua when he had nothing</h2>
    <p>When Prophet Musa arrived in Madyan alone, tired and without shelter or family, he helped two sisters water their flock, stepped into the shade and called on Allah in <a href="https://quran.com/28/24">Qur'an 28:24</a> (<em>Rabbi inni lima anzalta ilayya min khayrin faqir</em>, asking his Lord for whatever good He sends down). Soon after, Allah provided him both work and a righteous wife. Many single Muslims recite this short dua sincerely when feeling stuck or waiting for relief.</p>

    <h2>4. Prophet Zakariyya's dua not to be left alone</h2>
    <p>In <a href="https://quran.com/21/89">Qur'an 21:89</a>, Prophet Zakariyya called out to Allah asking not to be left alone, knowing that Allah is the best of inheritors. While his context was asking for righteous offspring, scholars note that its spirit fits anyone praying for righteous family companionship.</p>

    <h2>5. Allah's promise of provision and nearness</h2>
    <p>Many brothers delay marriage out of fear of money, and many sisters worry their dua is taking too long. Remember two clear promises in the Qur'an:</p>
    ${ayahCard("24:32")}
    ${ayahCard("2:186")}

    <h2>Best times to make dua for marriage</h2>
    <ul>
      <li><strong>The last third of the night (tahajjud):</strong> the Prophet ﷺ told us that Allah descends to the lowest heaven in the last third of every night and asks who is calling upon Him so He may answer (<a href="https://sunnah.com/bukhari:1145">Sahih al-Bukhari 1145</a>).</li>
      <li><strong>During sujood (prostration):</strong> a servant is closest to his Lord while prostrating, so increase your dua there (<a href="https://sunnah.com/muslim:482">Sahih Muslim 482</a>).</li>
      <li><strong>Between the adhan and the iqamah:</strong> dua made between the call to prayer and the start of prayer is not rejected (<a href="https://sunnah.com/abudawud:521">Sunan Abi Dawud 521</a>).</li>
      <li><strong>While fasting and at iftar:</strong> especially during <a href="/blog/ramadan-2027/">Ramadan 2027</a> and on <a href="/blog/eid-al-adha-2027/">the Day of Arafah</a>.</li>
      <li><strong>The last hour of Friday before maghrib:</strong> an hour in which Allah answers a Muslim's sincere supplication (<a href="https://sunnah.com/bukhari:935">Sahih al-Bukhari 935</a>), especially the last hour after Asr before sunset (<a href="https://sunnah.com/abudawud:1048">Sunan Abi Dawud 1048</a>).</li>
    </ul>

    <h2>Pair your dua with halal action</h2>
    <p>Making dua goes hand in hand with taking practical halal steps. While you ask Allah for a spouse:</p>
    <ol>
      <li><strong>Keep your search clean from <a href="/glossary/fitna/">fitna</a> and <a href="/glossary/khalwah/">khalwah</a>.</strong> Even during <a href="/glossary/khitbah/">khitbah</a> (engagement), do not ask Allah for barakah while disobeying Him in private chats.</li>
      <li><strong>Prepare your real deal breakers.</strong> Read our <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>, take our <a href="/nikah-readiness-quiz/">nikah readiness quiz</a> and build a clear profile with our <a href="/blog/muslim-marriage-cv/">free marriage CV maker</a>.</li>
      <li><strong>Involve family and pray <a href="/blog/istikhara/">istikhāra</a></strong> once you have a real match in front of you. See <a href="/blog/how-to-find-a-muslim-husband/">how to find a Muslim husband</a>, <a href="/blog/how-to-find-a-muslim-wife/">how to find a Muslim wife</a>, and our <a href="/blog/nikah-dua/">guide to nikah ceremony duas</a>.</li>
    </ol>
  </div>
</section>

<div class="mt-16"></div>
${faqBlock(faq, { heading: "Questions about making dua for marriage" })}
${ctaBand("dua_marriage_footer", "Ready to pair your dua with a halal search?", "Muslim Matching has no photos and no chat. Answer five stages of real questions in writing, then the brother gets her walī's contact. Free.")}`;

  return {
    path,
    title,
    description,
    priority: "0.8",
    schema: [articleSchema(title, path, UPDATED), faqSchema(faq), breadcrumbSchema("Dua for marriage", path)],
    body,
  };
}

// ── 3. 10 New Islamic Marriage Glossary Pages ─────────────────────────────
export const WAVE2_GLOSSARY_TERMS = [
  {
    term: "Talaq",
    arabic: "طلاق",
    slug: "talaq",
    path: "/glossary/talaq/",
    short: "Islamic divorce pronounced by the husband, governed by clear rules for waiting periods, reconciliation and keeping the mahr.",
    category: "Divorce and remarriage",
    title: "Talaq in Islam: Meaning, Types, Rules & Iddah Explained",
    desc: "What is talaq in Islam? Learn the meaning of talaq, revocable vs irrevocable divorce (Qur'an 2:229, 65:1), mahr rights and how it differs from khula and faskh.",
    h1: "What is talaq in Islam?",
    lead: "Talaq (طلاق) is the Islamic divorce pronounced by the husband when a marriage cannot continue. Islam structures talaq in stages so couples do not break a home in a moment of anger.",
    body: `<h2>How talaq works in stages</h2>
<p>In <a href="https://quran.com/2/229">Qur'an 2:229</a> and <a href="https://quran.com/65/1">Qur'an 65:1</a>, Allah limits revocable divorce to two times, each followed by a waiting period (<a href="/glossary/iddah/">iddah</a>) inside the marital home:</p>
<div class="cmp-wrap" tabindex="0">
  <table class="cmp">
    <thead><tr><th>Stage</th><th>Type</th><th>Can they reconcile?</th></tr></thead>
    <tbody>
      <tr><th>First talaq</th><td>Revocable (talaq raj'i)</td><td>Yes, during iddah without a new nikah; after iddah only with a new nikah and mahr</td></tr>
      <tr><th>Second talaq</th><td>Revocable (talaq raj'i)</td><td>Same as first: may reconcile during iddah, or remarry later with a new contract</td></tr>
      <tr><th>Third talaq</th><td>Irrevocable (baynunah kubra)</td><td>Cannot remarry each other unless she genuinely marries another man and that marriage later ends naturally</td></tr>
    </tbody>
  </table>
</div>
<h2>The Sunnah way vs forbidden timing</h2>
<p>In the Sunnah, a husband pronounces a single talaq during a period of purity in which they have not been intimate, and then lets the <a href="/glossary/iddah/">iddah</a> run its course. Pronouncing talaq during menstruation or throwing three divorces in one sitting goes against the Sunnah, and scholars differ on how three pronouncements at once are counted. Always consult a qualified local scholar or Islamic council for a real case.</p>
<h2>What happens to mahr and maintenance?</h2>
<p>After talaq, the wife keeps her full <a href="/blog/mahr-islam/">mahr</a> (including any deferred portion agreed in the <a href="/blog/nikah-nama/">nikah nama</a>), and the husband continues providing her <a href="/glossary/nafaqah/">nafaqah</a> (housing and maintenance) during a revocable iddah. Compare this with wife-initiated <a href="/glossary/khula/">khula</a> and court-issued <a href="/glossary/faskh/">faskh</a>.</p>`,
    faq: [
      ["What is the difference between talaq, khula and faskh?", `In talaq, the husband initiates divorce and the wife keeps her mahr. In <a class="text-ultra underline" href="/glossary/khula/">khula</a>, the wife requests separation and usually returns the mahr. In <a class="text-ultra underline" href="/glossary/faskh/">faskh</a>, an Islamic judge or council annuls the marriage for valid harm or cause.`],
      ["Does a husband have to give talaq in front of witnesses?", "While scholars differ on whether witnesses are a strict condition for validity or a recommended Sunnah, recording the divorce clearly and consulting a local Islamic council protects both spouses' rights, especially alongside civil divorce laws."],
      ["Should a couple talk about views on divorce before marriage?", `Yes. Ask how each person handles conflict and views divorce before the nikah, at the meeting with her walī or mahram in the room. It prevents surprises later. See our <a class="text-ultra underline" href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.`],
    ],
    related: [
      ["/glossary/iddah/", "Iddah in Islam"],
      ["/glossary/khula/", "Khula in Islam"],
      ["/glossary/faskh/", "Faskh in Islam"],
      ["/glossary/muhallil/", "Nikah halala (muhallil) explained"],
      ["/glossary/nafaqah/", "Nafaqah in Islam"],
      ["/blog/mahr-islam/", "Mahr in Islam"],
    ],
  },
  {
    term: "Khalwah",
    arabic: "خلوة",
    slug: "khalwah",
    path: "/glossary/khalwah/",
    short: "Being alone in private seclusion with an unrelated member of the opposite sex, forbidden before nikah.",
    category: "Before marriage",
    title: "Khalwah in Islam: Meaning, Rules & Online Chat Explained",
    desc: "What is khalwah in Islam? Learn the rule on private seclusion (Tirmidhi 2165), how it applies to marriage meetings and online chat, and the halal way to vet.",
    h1: "What is khalwah in Islam?",
    lead: "Khalwah (خلوة) means private seclusion between a man and a woman who are not married and not mahram to each other. Islam forbids khalwah before nikah to protect both people's hearts, honour and faith.",
    body: `<h2>The prophetic warning against seclusion</h2>
<p>In an authentic hadith recorded in <a href="https://sunnah.com/tirmidhi:2165">Jami' at-Tirmidhi 2165</a> (graded sahih), the Prophet ﷺ said: <em>“Behold! A man is not alone with a woman but the third of them is Ash-Shaitan.”</em></p>
<p>That is why when two Muslims are considering marriage, they meet in a clear, visible setting with her <a href="/blog/what-is-a-wali/">walī</a> or another <a href="/blog/mahram/">mahram</a> present. See our guide on <a href="/blog/first-meeting-for-marriage/">how to run the first meeting for marriage</a>.</p>
<h2>Does khalwah apply to private online chat?</h2>
<p>Khalwah means a man and a woman who are not mahram being alone together. Private chat is a door of its own. Shaykh al-Fawzan says correspondence between a man and a woman <a href="https://al-fatawa.com/fatwa/1061673">without her walī is haram</a>, because it leads to evil. He was also asked about getting to know women in online chat with the intention to marry. He said <a href="https://al-fatawa.com/fatwa/1083536">it is not allowed</a>. Private messages, voice notes and video calls bring the same <a href="/glossary/fitna/">fitna</a>. More in <a href="/is-texting-haram-before-marriage/">is texting haram before marriage?</a></p>
<h2>How to vet a spouse without falling into khalwah</h2>
<ul>
  <li><strong>No private talk, calls or chat:</strong> he goes to her walī. Both sides ask about each other through people who know them. The two ask their questions about deen, family, finances and children at the meeting, with her walī or mahram in the room.</li>
  <li><strong>Don't swap photos or phone numbers:</strong> the contact goes through her walī. Shaykh Ibn Uthaymeen says <a href="https://al-fatawa.com/fatwa/67657">a photo of her is not allowed and does not do what the look does</a>.</li>
  <li><strong>Use a process built without private chat:</strong> on <a href="/muslim-marriage-app-no-photos/">Muslim Matching</a>, there are no photos, no chat and no calls; both people answer five stages of written questions, then the brother gets her walī's number.</li>
</ul>`,
    faq: [
      ["Can a couple meet in a public cafe without a mahram?", `No. The Permanent Committee of scholars says a man who has proposed <a class="text-ultra underline" href="https://al-fatawa.com/fatwa/108033">may not be alone with her, shake her hand, or go out with her</a>, because she is a stranger to him. A coffee for two is going out with her, so it is not allowed.`],
      ["Is talking to a prospect during khitbah allowed?", `Not in private. An engagement does not change the rule: the Permanent Committee of scholars says <a class="text-ultra underline" href="https://al-fatawa.com/fatwa/108033">she is a stranger to him until the contract</a>. It also says <a class="text-ultra underline" href="https://al-fatawa.com/fatwa/108035">he may speak to her at the viewing</a>, without being alone with her. What has to be arranged, he arranges with her walī. See our guide on <a class="text-ultra underline" href="/glossary/khitbah/">khitbah (Islamic engagement)</a> and <a class="text-ultra underline" href="/halal-dating/">what to do instead of halal dating</a>.`],
      ["Why does Muslim Matching have no private chat?", "Because private chat is where months go by and attachment builds before deal breakers are even checked. Five stages of written questions get you to a clear yes or no before her walī’s contact unlocks."],
    ],
    related: [
      ["/glossary/fitna/", "Fitna meaning"],
      ["/glossary/haya/", "Haya (modesty) in Islam"],
      ["/glossary/nazrah/", "Nazrah (halal viewing)"],
      ["/mahram-checker/", "Interactive Islamic mahram checker"],
      ["/glossary/khitbah/", "Khitbah in Islam"],
      ["/blog/mahram/", "Who is a mahram?"],
      ["/blog/what-is-a-wali/", "What is a walī?"],
      ["/muslim-marriage-app-no-photos/", "Marriage app without photos or chat"],
    ],
  },
  {
    term: "Faskh",
    arabic: "فسخ",
    slug: "faskh",
    path: "/glossary/faskh/",
    short: "Annulment or dissolution of an Islamic marriage by a qualified Islamic judge or council due to valid harm or defect.",
    category: "Divorce and remarriage",
    title: "Faskh in Islam: Meaning, Grounds & Difference From Khula",
    desc: "What is faskh in Islam? Learn when an Islamic judge or council annuls a marriage, valid grounds, what happens to the mahr, and how it differs from khula.",
    h1: "What is faskh in Islam?",
    lead: "Faskh (فسخ) is the judicial annulment of a nikah by a qualified Islamic judge (qadi) or recognised Sharia council when a valid cause makes continuing the marriage harmful or impossible.",
    body: `<h2>When is faskh used?</h2>
<p>Unlike <a href="/glossary/talaq/">talaq</a> (pronounced by the husband) or normal <a href="/glossary/khula/">khula</a> (agreed between husband and wife), faskh does not require the husband's consent. Scholars recognise faskh in serious situations such as:</p>
<ul>
  <li><strong>Serious harm or abuse:</strong> physical, severe emotional or financial harm that makes safe married life impossible.</li>
  <li><strong>Failure to provide <a href="/glossary/nafaqah/">nafaqah</a>:</strong> a husband who refuses or fails to financially support his wife despite being able, or who disappears without trace.</li>
  <li><strong>Abandonment or major concealed defect:</strong> prolonged desertion or a serious condition hidden before the <a href="/blog/what-is-nikah/">nikah</a>.</li>
  <li><strong>An invalid contract:</strong> discovering a pillar of the nikah (such as consent or the <a href="/blog/what-is-a-wali/">walī</a>) was missing from the start.</li>
</ul>
<h2>Faskh vs khula: what happens to the mahr?</h2>
<p>In <a href="/glossary/khula/">khula</a>, the wife usually returns her <a href="/blog/mahr-islam/">mahr</a> to secure separation when there is no proven fault on the husband's part. In faskh granted because of the husband's harm or failure to fulfil his duties, the wife generally keeps her mahr. Because every case involves evidence and both Islamic and civil law, take real cases to a trustworthy local scholar or recognised Islamic council.</p>`,
    faq: [
      ["Does a wife need her husband's permission for faskh?", "No. That is precisely why faskh exists in Islamic law: if a husband causes harm or abandons his duties and refuses to grant talaq or khula, an Islamic judge or qualified council can dissolve the marriage."],
      ["Does faskh require an iddah waiting period?", `Yes, if the marriage was consummated, the wife observes an <a class="text-ultra underline" href="/glossary/iddah/">iddah</a> waiting period before remarrying. Ask the scholar handling the case to confirm the exact length for your situation.`],
      ["How do you avoid hidden issues before marriage?", `Vet thoroughly before nikah: ask direct deal-breaker questions in writing, check references through family and her walī, and read our <a class="text-ultra underline" href="/blog/muslim-marriage-contract/">Muslim marriage contract guide</a>.`],
    ],
    related: [
      ["/glossary/talaq/", "Talaq in Islam"],
      ["/glossary/khula/", "Khula in Islam"],
      ["/glossary/iddah/", "Iddah in Islam"],
      ["/glossary/muhallil/", "Nikah halala (muhallil) explained"],
      ["/glossary/nafaqah/", "Nafaqah in Islam"],
      ["/blog/muslim-marriage-contract/", "Muslim marriage contract"],
    ],
  },
  {
    term: "Ijab & Qabul",
    arabic: "إيجاب وقبول",
    slug: "qabul",
    path: "/glossary/qabul/",
    short: "The formal offer (ijab) and acceptance (qabul) spoken during the nikah ceremony that bind the marriage contract.",
    category: "The nikah contract",
    title: "Ijab and Qabul in Nikah: Offer & Acceptance Explained",
    desc: "What are ijab and qabul in a nikah? Learn how offer and acceptance work in an Islamic marriage ceremony, who speaks them, and what makes a nikah valid.",
    h1: "What are ijab and qabul in a nikah?",
    lead: "Ijab (إيجاب, offer) and qabul (قبول, acceptance) are the spoken agreement at the heart of the Islamic marriage contract. Without clear offer and acceptance in one sitting, a nikah does not take place.",
    body: `<h2>Who says the ijab and qabul?</h2>
<p>In the majority scholarly view, the bride's <a href="/blog/what-is-a-wali/">walī</a> (usually her father, with her clear consent beforehand) makes the <strong>ijab</strong> (offer), saying in substance: <em>“I give my daughter [name] to you in marriage according to the Book of Allah and the Sunnah of His Messenger, upon the agreed mahr.”</em></p>
<p>The groom then responds immediately in the same gathering with the <strong>qabul</strong> (acceptance): <em>“I accept her in marriage upon the agreed mahr.”</em></p>
<h2>The other pillars that must be present</h2>
<p>Ijab and qabul only form a valid <a href="/blog/what-is-nikah/">nikah</a> when the remaining conditions are also fulfilled:</p>
<ul>
  <li><strong>Free consent of both spouses:</strong> neither the bride nor the groom may be forced.</li>
  <li><strong>The bride's walī:</strong> her guardian represents her in the contract (<a href="https://sunnah.com/abudawud:2085">Sunan Abi Dawud 2085</a>).</li>
  <li><strong>Two trustworthy Muslim witnesses:</strong> they hear the offer and acceptance directly.</li>
  <li><strong>Agreed <a href="/blog/mahr-islam/">mahr</a> (<a href="/glossary/sadaq/">sadaq</a>):</strong> the marital gift owed to the bride.</li>
</ul>
<p>For the full ceremony order, read our step-by-step <a href="/blog/nikah-ceremony/">nikah ceremony guide</a> and <a href="/blog/how-to-recite-nikah/">how to recite the nikah</a>.</p>`,
    faq: [
      ["Do you have to say 'Qubool hai' three times?", "Saying acceptance once clearly is sufficient in Islamic law. Repeating it three times is a common cultural custom in South Asia, not a religious requirement."],
      ["Can ijab and qabul be spoken in English?", "Yes. The words do not have to be in Arabic; they may be spoken in any language that the walī, the groom and the witnesses clearly understand."],
      ["Is a nikah valid if done over the phone or video call?", `Scholars have detailed conditions for proxy (wakalah) and remote contracts. Read our guide on <a class="text-ultra underline" href="/blog/online-nikah/">online nikah rules in Islam</a> and check with your local imam.`],
    ],
    related: [
      ["/glossary/sadaq/", "Sadaq (mahr) in Islam"],
      ["/glossary/khitbah/", "Khitbah in Islam"],
      ["/glossary/rukhsati/", "Rukhsati vs nikah"],
      ["/glossary/shighar/", "Nikah al-shighar"],
      ["/glossary/misyar/", "Nikah misyar"],
      ["/glossary/nikah-mutah/", "Nikah mut'ah"],
      ["/blog/nikah-ceremony/", "Nikah ceremony step by step"],
      ["/blog/how-to-recite-nikah/", "How to recite nikah"],
      ["/blog/nikah-nama/", "Nikah nama certificate"],
    ],
  },
  {
    term: "Qiwamah",
    arabic: "قوامة",
    slug: "qiwamah",
    path: "/glossary/qiwamah/",
    short: "The husband's Islamic duty of leadership, protection and full financial provision for his wife and household.",
    category: "Rights in marriage",
    title: "Qiwamah in Islam: The Husband's Duty of Leadership & Care",
    desc: "What is qiwamah in Islam? Learn its meaning in Qur'an 4:34: the husband's duty to protect, provide financially (nafaqah) and lead a Muslim home with mercy.",
    h1: "What is qiwamah in Islam?",
    lead: "Qiwamah (قوامة) is the responsibility Allah placed on the husband in Qur'an 4:34 to lead, protect and financially provide for his wife and family. In Islam, leadership is a duty of care and sacrifice, never tyranny.",
    body: `<h2>What qiwamah requires of the husband</h2>
<p>In <a href="https://quran.com/4/34">Qur'an 4:34</a>, Allah appoints men as maintainers and protectors (<em>qawwamun</em>) over women because of what He has given them and because they spend from their wealth. Practically, qiwamah means:</p>
<ul>
  <li><strong>Full financial provision (<a href="/glossary/nafaqah/">nafaqah</a>):</strong> the husband is responsible for housing, food, clothing and household expenses, even if his wife has her own wealth or income.</li>
  <li><strong>Protection and standing firm:</strong> guarding his wife's safety, dignity and well-being, and carrying the hard decisions for the family.</li>
  <li><strong>Leading with mercy and consultation:</strong> the Prophet ﷺ consulted his wives, helped with his own things, and taught that the best of men are those who are best to their wives (<a href="https://sunnah.com/tirmidhi:1162">Jami' at-Tirmidhi 1162</a>).</li>
</ul>
<h2>How qiwamah pairs with the wife's role</h2>
<p>Islam honours clear, complementary roles rather than making husband and wife compete for the same job. While the husband carries provision and protection, the wife is the heart of the home, caring for the household, raising the children and supporting her husband in goodness. Together they build <a href="/glossary/mawaddah/">mawaddah and rahmah</a> (affection and mercy).</p>
<h2>Why to discuss qiwamah before nikah</h2>
<p>Many modern marriages break down because a couple never agreed on who provides, whether the wife wants to stay home or work, and how major decisions are made. Ask these questions early, before getting attached (on Muslim Matching, they come up in the first two written stages). See our <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a>.</p>`,
    faq: [
      ["Does qiwamah mean a husband can mistreat or control his wife harshly?", "Never. In Islam, qiwamah is an amanah (trust) that the husband will be questioned about before Allah. Harshness, injustice and withholding rights violate the Sunnah of the Prophet ﷺ."],
      ["If a wife earns money, does she have to split household bills?", `No. In Islamic law, a wife's money belongs solely to her, and full financial provision (<a class="text-ultra underline" href="/glossary/nafaqah/">nafaqah</a>) remains the husband's duty unless she chooses to contribute willingly.`],
      ["How can a sister check if a brother has real qiwamah before marriage?", `Ask direct questions about his income, work stability, spending habits, how he treats his mother and sisters, and how he plans to run a home. Have your <a class="text-ultra underline" href="/blog/what-is-a-wali/">walī</a> speak with him and verify his character.`],
    ],
    related: [
      ["/glossary/nafaqah/", "Nafaqah in Islam"],
      ["/glossary/mawaddah/", "Mawaddah and rahmah"],
      ["/glossary/sakinah/", "Sakinah (tranquility) in marriage"],
      ["/glossary/rahmah/", "Rahmah (mercy) in marriage"],
      ["/glossary/kafaah/", "Kafa'ah (compatibility)"],
      ["/blog/muslim-marriage-rules/", "Muslim marriage rules"],
      ["/blog/questions-to-ask-before-marriage-islam/", "100 marriage questions"],
    ],
  },
  {
    term: "Nafaqah",
    arabic: "نفقة",
    slug: "nafaqah",
    path: "/glossary/nafaqah/",
    short: "The mandatory financial maintenance (housing, food, clothing and basic care) a husband owes his wife and children.",
    category: "Rights in marriage",
    title: "Nafaqah in Islam: Wife's Right to Financial Maintenance",
    desc: "What is nafaqah in Islam? Learn what financial support a husband owes his wife (housing, food, clothing), Qur'an 65:7 rules, and rights during iddah.",
    h1: "What is nafaqah in Islam?",
    lead: "Nafaqah (نفقة) is the obligatory financial support a Muslim husband owes his wife and children. It covers housing, food, clothing and essential living needs according to his means.",
    body: `<h2>What nafaqah includes</h2>
<p>Alongside <a href="/glossary/qiwamah/">qiwamah</a> (leadership and protection), Allah made nafaqah a clear right of the wife from the moment the marriage begins:</p>
<ul>
  <li><strong>Safe, suitable housing:</strong> a private living space appropriate to the husband's financial level.</li>
  <li><strong>Food, drink and daily essentials:</strong> reasonable daily groceries and household bills without stinginess.</li>
  <li><strong>Clothing and necessary care:</strong> clothes suited to the climate and reasonable personal and medical needs.</li>
</ul>
<h2>How much nafaqah is required?</h2>
<p>In <a href="https://quran.com/65/7">Qur'an 65:7</a>, Allah sets a realistic, fair measure: the man of means spends according to his means, and the man of limited income spends from what Allah has given him. Allah does not burden a soul beyond what He has given it. That is why couples should be honest about budget and lifestyle expectations before signing the <a href="/blog/muslim-marriage-contract/">nikah contract</a>.</p>
<h2>Nafaqah after divorce</h2>
<p>During a revocable <a href="/glossary/talaq/">talaq</a>, the wife remains entitled to housing and maintenance throughout her <a href="/glossary/iddah/">iddah</a>. If she is pregnant during any divorce, he must provide for her until she gives birth (<a href="https://quran.com/65/6">Qur'an 65:6</a>), and he remains responsible for supporting his children afterwards.</p>`,
    faq: [
      ["Must a husband still pay nafaqah if his wife has a job or savings?", "Yes. In Islamic law, a wife's income and inheritance are completely hers. She is not obliged to pay rent or groceries, though she may gift or contribute if she freely chooses to."],
      ["What if a husband refuses to provide nafaqah?", `Withholding maintenance without excuse is a serious sin. If a husband refuses despite being able to pay, scholars permit the wife to seek mediation or judicial dissolution (<a class="text-ultra underline" href="/glossary/faskh/">faskh</a>).`],
      ["Should we discuss living with in-laws and money before nikah?", `Always. Separate housing and household finances are top deal breakers. Use our <a class="text-ultra underline" href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a> before involving families.`],
    ],
    related: [
      ["/glossary/qiwamah/", "Qiwamah in Islam"],
      ["/glossary/sadaq/", "Sadaq (mahr) in Islam"],
      ["/glossary/talaq/", "Talaq in Islam"],
      ["/glossary/misyar/", "Nikah misyar"],
      ["/glossary/nikah-mutah/", "Nikah mut'ah"],
      ["/glossary/faskh/", "Faskh in Islam"],
      ["/blog/mahr-islam/", "Mahr in Islam"],
    ],
  },
  {
    term: "Mawaddah",
    arabic: "مودة",
    slug: "mawaddah",
    path: "/glossary/mawaddah/",
    short: "Warm, active affection placed by Allah between husband and wife inside marriage, paired with mercy (rahmah).",
    category: "Marriage in Islam",
    title: "Mawaddah Meaning in Islam: Affection & Mercy in Marriage",
    desc: "What does mawaddah mean in Islam? Learn the meaning of mawaddah and rahmah in Qur'an 30:21, why Allah places them inside marriage, and how couples protect them.",
    h1: "What does mawaddah mean in Islam?",
    lead: "Mawaddah (مودة) is warm, active affection between spouses, paired in the Qur'an with rahmah (mercy) and sakinah (tranquillity). Allah describes it as a gift He places between a husband and wife after nikah.",
    body: `<h2>Mawaddah and rahmah in Qur'an 30:21</h2>
<p>The central verse of Muslim marriage names all three foundations of a peaceful home: tranquillity (<em>sakinah</em>), affection (<em>mawaddah</em>) and mercy (<em>rahmah</em>):</p>
${ayahCard("30:21")}
<h2>Why Islam pairs affection with mercy</h2>
<p>Scholars explain that <strong>mawaddah</strong> is active love, care and closeness, especially strong in youth and good times, while <strong>rahmah</strong> (mercy) is tenderness, patience and forgiveness that carries a marriage through sickness, stress, children and old age. A marriage built only on a temporary spark fades; a marriage built on deen, mawaddah and rahmah grows deeper every year.</p>
<p>Read more in our full guide to <a href="/blog/love-verses-in-the-quran/">love verses in the Qur'an</a>, and ask Allah for a righteous home with our <a href="/dua-for-marriage/">authentic duas for marriage</a>.</p>`,
    faq: [
      ["Do you need to feel romantic love before getting married in Islam?", "No. In Islam, you look for deen, good character, shared life goals and basic acceptance at the chaperoned meeting. Allah promises to place mawaddah and rahmah between the spouses inside the nikah."],
      ["What is the difference between hubb and mawaddah?", "Hubb is love in the heart. Mawaddah is love that shows up in actions: kindness, loyalty, protecting each other's honour and wishing good for your spouse."],
      ["How do you choose a spouse you can build mawaddah with?", `Start with deen and character (Sahih al-Bukhari 5090), check your deal breakers honestly in writing, and pray <a class="text-ultra underline" href="/blog/istikhara/">istikhāra</a> before deciding.`],
    ],
    related: [
      ["/glossary/qiwamah/", "Qiwamah in Islam"],
      ["/glossary/sakinah/", "Sakinah (tranquility) in marriage"],
      ["/glossary/rahmah/", "Rahmah (mercy) in marriage"],
      ["/glossary/kafaah/", "Kafa'ah (compatibility)"],
      ["/dua-for-marriage/", "Dua for marriage in Islam"],
      ["/blog/love-verses-in-the-quran/", "Love verses in the Qur'an"],
      ["/blog/sunnah-of-nikah/", "Sunnah of nikah"],
    ],
  },
  {
    term: "Khitbah",
    arabic: "خطبة",
    slug: "khitbah",
    path: "/glossary/khitbah/",
    short: "A formal marriage proposal and engagement period in Islam before the nikah contract is signed.",
    category: "Before marriage",
    title: "Khitbah in Islam: Proposal & Engagement Rules Explained",
    desc: "What is khitbah in Islam? Learn what happens during an Islamic engagement, what is halal and haram before nikah, and why keeping khitbah short helps.",
    h1: "What is khitbah in Islam?",
    lead: "Khitbah (خطبة) is a formal proposal of marriage and the engagement period before the nikah contract is performed. Until the nikah is signed, the two people are still non-mahram to each other.",
    body: `<h2>What is allowed during khitbah?</h2>
<ul>
  <li><strong>Seeing each other modestly:</strong> the Prophet ﷺ told a man who proposed to look at the woman, because it is more likely to bring lasting harmony between them (<a href="https://sunnah.com/tirmidhi:1087">Jami' at-Tirmidhi 1087</a>).</li>
  <li><strong>Asking marriage questions at the meeting, with her walī or mahram present:</strong> the Permanent Committee of scholars says <a href="https://al-fatawa.com/fatwa/108035">he may speak to her at the viewing</a>, without being alone with her. <a href="/blog/mahr-islam/">Mahr</a>, housing and <a href="/blog/nikah-ceremony/">nikah timing</a> are agreed with her walī.</li>
  <li><strong>No one else may propose on top of an accepted khitbah:</strong> the Prophet ﷺ forbade a man from proposing to a woman who has already accepted another brother's proposal unless that brother withdraws or gives permission (<a href="https://sunnah.com/bukhari:5142">Sahih al-Bukhari 5142</a>).</li>
</ul>
<h2>What is NOT allowed during khitbah</h2>
<p>A khitbah is a promise to marry, <strong>not</strong> a marriage contract. Until <a href="/glossary/qabul/">ijab and qabul</a> take place in a valid nikah, the couple may not be alone together (<a href="/glossary/khalwah/">khalwah</a>), touch, travel alone, or talk, call or chat in private. The Permanent Committee of scholars says <a href="https://al-fatawa.com/fatwa/108033">she is a stranger to him until the contract</a>. Shaykh Ibn Uthaymeen says <a href="https://al-fatawa.com/fatwa/67665">he does not talk to her on the phone</a> after the proposal either, and that he asks her family what he wants to know. Our advice: keep the engagement short once both sides agree.</p>
<h2>Breaking off a khitbah</h2>
<p>Either side may end a khitbah if they realise the match is not right, because no marriage contract exists yet and no <a href="/glossary/talaq/">talaq</a> or <a href="/glossary/iddah/">iddah</a> is needed. Any advance mahr paid must be returned.</p>`,
    faq: [
      ["Is khitbah the same as nikah?", "No. Khitbah is only a marriage proposal and engagement. The couple are still non-mahram until the nikah contract is performed with the walī, witnesses and mahr."],
      ["How long should a khitbah last in Islam?", "There is no fixed number of weeks, but keeping it brief (weeks or a few months rather than years) reduces temptation and fitna while both families prepare the nikah."],
      ["How should I prepare before asking for a sister's hand?", `Be clear on your deal breakers, work stability and timeline first. Read <a class="text-ultra underline" href="/blog/first-meeting-for-marriage/">first meeting for marriage</a> and <a class="text-ultra underline" href="/glossary/rishta/">how rishta works</a>.`],
    ],
    related: [
      ["/glossary/khalwah/", "Khalwah in Islam"],
      ["/glossary/nazrah/", "Nazrah (halal viewing)"],
      ["/glossary/istisharah/", "Istisharah (seeking counsel)"],
      ["/glossary/haya/", "Haya (modesty) in Islam"],
      ["/glossary/qabul/", "Ijab and qabul"],
      ["/glossary/rishta/", "Rishta meaning"],
      ["/glossary/fitna/", "Fitna meaning"],
      ["/blog/first-meeting-for-marriage/", "First meeting for marriage"],
    ],
  },
  {
    term: "Kafa'ah",
    arabic: "كفاءة",
    slug: "kafaah",
    path: "/glossary/kafaah/",
    short: "Suitability and compatibility between prospective spouses in Islam, led first by deen and good character.",
    category: "Finding a spouse",
    title: "Kafa'ah in Islamic Marriage: Compatibility Explained",
    desc: "What is kafa'ah in Islam? Learn how Islamic marriage compatibility works, why deen and character come first (Bukhari 5090), and how families weigh fit.",
    h1: "What is kafa'ah in Islam?",
    lead: "Kafa'ah (كفاءة) means suitability and compatibility between a man and a woman considering marriage. Above everything else, Islam places deen (religious commitment) and good character at the centre of kafa'ah.",
    body: `<h2>Deen and character come first</h2>
<p>The Prophet ﷺ directed men to choose the woman of religion (<a href="https://sunnah.com/bukhari:5090">Sahih al-Bukhari 5090</a>), and scholars across all Islamic legal schools agree that religious commitment and upright character are the first pillar of kafa'ah.</p>
<h2>What else scholars discuss under kafa'ah</h2>
<p>Some legal schools also note practical factors that help a husband and wife live smoothly without constant friction: ability to provide <a href="/glossary/nafaqah/">nafaqah</a>, shared life expectations, education or cultural understanding. These are practical considerations that a sister and her <a href="/blog/what-is-a-wali/">walī</a> may weigh or waive; they are never an excuse for racism or pride in lineage.</p>
<h2>How to test real compatibility before marriage</h2>
<p>Real compatibility is rarely visible in a photo or a one-page biodata. Check alignment across the five areas that decide a home: deal breakers, Islamic worldview, marriage roles (<a href="/glossary/qiwamah/">qiwamah</a>), daily lifestyle and next steps with family. Use our <a href="/blog/questions-to-ask-before-marriage-islam/">100 questions to ask before marriage</a> or vet step by step on <a href="/how-it-works/">Muslim Matching</a>.</p>`,
    faq: [
      ["Does kafa'ah forbid marrying someone from a different ethnicity or culture?", "No. Islam explicitly rejects racial superiority. A righteous Muslim of any ethnicity can marry another righteous Muslim; families simply check whether both people can bridge language and cultural habits happily."],
      ["Can a woman waive practical kafa'ah factors if she wants to marry a righteous man?", "Yes. If the man is upright in his deen and character and she and her walī are pleased with him, practical differences in background or wealth do not prevent a valid nikah."],
      ["How do we check compatibility before involving both extended families?", `Answer structured written questions on deal breakers first, then pray <a class="text-ultra underline" href="/blog/istikhara/">istikhāra</a>. When both say yes, the brother goes to her <a class="text-ultra underline" href="/blog/what-is-a-wali/">walī</a>.`],
    ],
    related: [
      ["/glossary/qiwamah/", "Qiwamah in Islam"],
      ["/glossary/mawaddah/", "Mawaddah and rahmah"],
      ["/glossary/istisharah/", "Istisharah (seeking counsel)"],
      ["/glossary/rukhsati/", "Rukhsati vs nikah"],
      ["/glossary/rishta/", "Rishta meaning"],
      ["/muslim-population-world/", "World Muslim population"],
      ["/blog/muslim-marriage-rules/", "Muslim marriage rules"],
    ],
  },
  {
    term: "Sadaq",
    arabic: "صداق",
    slug: "sadaq",
    path: "/glossary/sadaq/",
    short: "The Qur'anic word for mahr: the mandatory marital gift the husband gives directly to his bride.",
    category: "The nikah contract",
    title: "Sadaq Meaning in Islam: How It Relates to Mahr",
    desc: "What does sadaq mean in Islam? Learn the Qur'anic word for mahr (Qur'an 4:4), how it differs from sadaqah (charity), and how couples agree on a fair gift.",
    h1: "What does sadaq mean in Islam?",
    lead: "Sadaq (صداق) is the Qur'anic word for mahr: the mandatory gift a husband gives to his wife as part of the nikah contract. It comes from the Arabic root for truthfulness (sidq), showing his sincere commitment.",
    body: `<h2>Sadaq vs mahr vs sadaqah</h2>
<ul>
  <li><strong>Sadaq and <a href="/blog/mahr-islam/">mahr</a> mean the same thing:</strong> the bride's mandatory marital gift commanded in <a href="https://quran.com/4/4">Qur'an 4:4</a>. It belongs 100% to the wife, not to her father or family.</li>
  <li><strong>Sadaq is NOT sadaqah:</strong> <em>sadaqah</em> is voluntary charity given to those in need; <em>sadaq</em> is the bride's lawful right in marriage.</li>
</ul>
<h2>Prompt and deferred sadaq</h2>
<p>Couples can agree to pay the entire sadaq at the <a href="/blog/nikah-ceremony/">nikah ceremony</a> (prompt), or pay part at nikah and record the rest as deferred in the <a href="/blog/nikah-nama/">nikah nama</a>. Plan your exact split with our free <a href="/mahr-calculator/">mahr calculator</a>, and read our full guide to <a href="/blog/mahr-islam/">mahr in Islam</a> for examples and rules.</p>`,
    faq: [
      ["Is there a fixed minimum or maximum for sadaq?", "Islam sets no fixed global amount. It must have real value and be freely agreed by the bride, while the Sunnah encourages ease and moderation rather than debt."],
      ["Does a wife return her sadaq if the husband divorces her?", `No. After a consummated marriage, a wife keeps her full sadaq if the husband pronounces <a class="text-ultra underline" href="/glossary/talaq/">talaq</a>. She only returns it in <a class="text-ultra underline" href="/glossary/khula/">khula</a> if she initiates separation.`],
      ["When should we agree on the sadaq?", `Agree clearly before the <a class="text-ultra underline" href="/glossary/qabul/">ijab and qabul</a> of the nikah ceremony, and write the exact amount and timing in the <a class="text-ultra underline" href="/blog/nikah-nama/">nikah nama</a>.`],
    ],
    related: [
      ["/glossary/qabul/", "Ijab and qabul"],
      ["/glossary/shighar/", "Nikah al-shighar"],
      ["/glossary/misyar/", "Nikah misyar"],
      ["/glossary/nikah-mutah/", "Nikah mut'ah"],
      ["/glossary/nafaqah/", "Nafaqah in Islam"],
      ["/glossary/talaq/", "Talaq in Islam"],
      ["/blog/mahr-islam/", "Mahr in Islam"],
      ["/blog/nikah-nama/", "Nikah nama certificate"],
    ],
  },
];

function buildWave2GlossaryTerm(t, helpers) {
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
    h1: `${t.h1} <span class="font-serif font-normal text-ink/60" lang="ar" dir="rtl">(${t.arabic})</span>`,
    lead: t.lead,
    spot: "",
  })}

<section class="wrap -mt-4">
  <div class="prose-page mx-auto max-w-3xl">
    <p class="!mt-0 !text-sm !text-ink/60">Part of the <a href="/glossary/">Islamic marriage glossary</a>. Updated ${UPDATED_HUMAN}.</p>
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

export function wave2Pages(helpers) {
  return [
    buildWorldPopulationHub(helpers),
    buildDuaForMarriagePage(helpers),
    ...WAVE2_GLOSSARY_TERMS.map((t) => buildWave2GlossaryTerm(t, helpers)),
  ];
}
