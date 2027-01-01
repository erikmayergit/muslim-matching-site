/** Tailwind for the static marketing pages (built by src/build.mjs).
 *  Look v4 (29 Dec 2026): the garden look of the store pictures Erik approved on 21 Dec
 *  ("I like the look one garden very beautiful"): blue to rose, garden strip, yellow key words,
 *  the app's own font (Plus Jakarta Sans) and colours, cream ground like the app's pages. */
module.exports = {
  content: ["./src/**/*.mjs", "./blog/**/*.html", "./privacy.html", "./terms.html", "./eula.html", "./child-safety.html", "./support.html"],
  theme: {
    extend: {
      colors: {
        ink: "#1A1A2E",
        muted: "#5A5A6E",
        paper: "#FBF8F1",
        alt: "#F4EFE3",
        sunk: "#F8F4EA",
        line: "#EAE3D3",
        line2: "#D9D0BC",
        field: "#F4EFE3",
        sun: "#FFDB6E",
        leaf: "#86BA36",
        pine: "#0F7A66",
        ultra: "#1E3FF5",
        "ultra-hover": "#3552FF",
        rose: "#E84A78",
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "-apple-system", "sans-serif"],
        serif: ["Amiri", "Georgia", "serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "Menlo", "monospace"],
      },
    },
  },
};
