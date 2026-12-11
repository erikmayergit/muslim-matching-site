/** Tailwind for the static marketing pages (built by src/build.mjs).
 *  Look v3 (3 Dec 2026, Erik: "lets make it more like that"): copied from the 9dcreatornetwork.com
 *  landing page (light mode), which itself follows reelazy.com. Warm paper ground, white cards with a
 *  hairline, Inter / Inter Tight, one accent colour. The accent is Muslim Matching's own ultramarine. */
module.exports = {
  content: ["./src/**/*.mjs", "./blog/**/*.html"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0D10",
        muted: "#5F6168",
        paper: "#FAF8F3",
        alt: "#F3F0E8",
        sunk: "#F7F5F0",
        line: "#E6E2D8",
        line2: "#D8D3C7",
        field: "#F3F0E8",
        ultra: "#1E3FF5",
        "ultra-hover": "#3552FF",
        rose: "#E84A78",
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "sans-serif"],
        display: ["'Inter Tight'", "Inter", "-apple-system", "sans-serif"],
        serif: ["Amiri", "Georgia", "serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "Menlo", "monospace"],
      },
    },
  },
};
