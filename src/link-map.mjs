// Fixes for links inside blog articles. Cadence's writer used to link to /guides/<slug>,
// a folder that never existed on the site (180 broken links found 2 Dec 2026), and to
// tell readers to "join the waitlist" (the app is out now).
// The same table lives in Cadence: supabase/functions/seo-publish/mm-links.ts. Keep both in step.

export const GUIDE_MAP = {
  "how-to-get-married-in-islam": "/blog/how-to-get-married-in-islam/",
  "nikah-contract": "/blog/muslim-marriage-contract/",
  "mahr-in-islam": "/blog/mahr-islam/",
  mahr: "/blog/mahr-islam/",
  "wali-in-marriage": "/for-walis/",
  "wali-guardian": "/for-walis/",
  "role-of-the-wali": "/for-walis/",
  "the-role-of-the-wali": "/for-walis/",
  "wali-in-islam": "/for-walis/",
  "wali-guardian-in-marriage": "/for-walis/",
  "choosing-a-spouse": "/blog/muslim-marriage-rules/",
  "choosing-a-spouse-deen": "/blog/muslim-marriage-rules/",
  "choosing-a-spouse-by-deen": "/blog/muslim-marriage-rules/",
  "what-to-look-for-in-a-spouse": "/blog/muslim-marriage-rules/",
  "signs-of-good-character-in-a-spouse": "/blog/muslim-marriage-rules/",
  "rights-in-marriage": "/blog/muslim-marriage-rules/",
  "getting-to-know-someone-for-marriage": "/halal-dating/",
  "islamic-way-to-get-to-know-someone-for-marriage": "/halal-dating/",
  "getting-to-know-for-marriage": "/halal-dating/",
  "muslim-marriage-app": "/muslim-marriage-app/",
  "face-free-marriage-search": "/muslim-marriage-app/",
  "tawhid-and-shirk": "/blog/what-is-islam/",
  "shahada-meaning": "/blog/what-is-islam/",
  "riba-and-haram-wealth": "/blog/meaning-of-haram/",
  "consistent-prayer-routine": "/blog/islamic-prayer-times/",
};

// /guides/<slug>[/][#x] -> mapped page; a slug that is also a blog post -> that post; else the blog index.
export function fixArticleLinks(html, blogSlugs = new Set()) {
  return html
    .replace(/href="\/guides\/([^"/#?]*)\/?([^"]*)"/g, (_, slug, rest) => {
      const to = GUIDE_MAP[slug] || (blogSlugs.has(slug) ? `/blog/${slug}/` : "/blog/");
      return `href="${to}${rest && rest.startsWith("#") ? rest : ""}"`;
    })
    .replace(/join the Muslim Matching waitlist/g, "get the Muslim Matching app")
    .replace(/Join the Muslim Matching waitlist/g, "Get the Muslim Matching app")
    .replace(/join the waitlist/g, "get the app")
    .replace(/Join the waitlist/g, "Get the app")
    .replace(/start with the Muslim Matching waitlist/g, "start with the Muslim Matching app");
}
