// Styles for the 5 hand-written legal pages (privacy, terms, eula, child-safety, support).
// They used to load the Tailwind compiler from cdn.tailwindcss.com on every visit.
// `npm run build` now writes assets/legal.css from the classes these pages use.
// After editing a legal page, run `npm run build` so new classes get their styles.
module.exports = {
  content: ["./privacy.html", "./terms.html", "./eula.html", "./child-safety.html", "./support.html"],
  theme: { extend: {} },
  plugins: [],
};
