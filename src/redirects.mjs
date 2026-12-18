// Blog posts that were merged into one stronger post (15 Dec 2026, Erik: one post per topic).
// old slug -> kept slug. The build writes a small forwarding page at the old address
// (GitHub Pages cannot send a 301), and keeps the old posts out of the blog index,
// the "Keep reading" boxes and the sitemap.
export const REDIRECTS = {
  "nikah-ceremony-step-by-step": "nikah-ceremony",
  "what-is-a-nikah-ceremony": "nikah-ceremony",
  "muslim-wedding-ceremony-nikah": "nikah-ceremony",
  "dowry-meaning": "mahr-islam",
  nikah: "what-is-nikah",
  "nikah-in-islam": "what-is-nikah",
  "what-is-nikah-in-islam": "what-is-nikah",
  "muslim-marriage-contract-nikah-nama": "nikah-nama",
  "nikah-paper": "nikah-certificate",
  "how-to-do-nikah-online": "online-nikah",
  "marriage-muslim": "how-to-get-married-in-islam",
  "muslim-nikah": "how-to-get-married-in-islam",
  "nikah-requirements-in-quran": "nikah-rules-in-islam",
  "sunnah-nikah": "sunnah-of-nikah",
  "nikah-e-muta": "temporary-nikah-in-islam",
  "5-pillars-in-islam": "5-pillars-of-islam",
  "definition-haram": "meaning-of-haram",
  "haram-define": "meaning-of-haram",
  "religion-of-islam": "what-is-islam",
  "islam-religion": "what-is-islam",
  // 18 Dec 2026: the 2026 page is over, the 2027 page replaces it.
  "ramadan-time-2026": "ramadan-2027",
};

const SITE = "https://muslim-matching.com";

export function redirectPage(to) {
  const path = `/blog/${to}/`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>This guide has moved | Muslim Matching</title>
<link rel="canonical" href="${SITE}${path}" />
<meta http-equiv="refresh" content="0; url=${path}" />
<script>location.replace("${path}" + location.search + location.hash);</script>
</head>
<body>
<p>This guide has moved. <a href="${path}">Read it here</a>.</p>
</body>
</html>
`;
}

// Links to an old post go straight to the kept one.
export function fixMergedLinks(html) {
  return html.replace(/href="((?:https:\/\/muslim-matching\.com)?\/blog\/)([a-z0-9-]+)(\/?)(["#?])/g, (w, base, slug, _s, end) =>
    Object.hasOwn(REDIRECTS, slug) ? `href="${base}${REDIRECTS[slug]}/${end}` : w);
}
