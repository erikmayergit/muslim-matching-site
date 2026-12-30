// Draws assets/og.jpg, the picture that WhatsApp, iMessage, X and others show next to a link to the site (1200 x 630).
// It is a photo of the home page's own hero (same colours, headline, couple, phone), laid out for that frame, so it
// matches the look of the site. Run it again when the hero's headline, look or phone picture changes:
//   npm i --no-save playwright-core && node src/make-og.mjs
// Needs Google Chrome (Playwright channel "chrome"). The picture says nothing about store status, so it never goes stale.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = process.argv[2] ?? join(root, "assets/og.jpg");
const PORT = 8132;
const W = 1200;
const H = 630;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2" };

// The site is plain files in the repo root: serve them on this Mac only.
const server = createServer(async (req, res) => {
  try {
    let p = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (p.endsWith("/")) p += "index.html";
    const data = await readFile(join(root, p));
    res.writeHead(200, { "content-type": TYPES[extname(p)] ?? "application/octet-stream" }).end(data);
  } catch {
    res.writeHead(404).end();
  }
}).listen(PORT, "127.0.0.1");

// The hero fills the frame. Words on the left (brand, headline, its second line), the couple and the whole phone on the right.
const css = `
html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; }
.site-header { display: none !important; }
.hero { position: fixed; left: 0; top: 0; z-index: 2147483647; width: ${W}px; height: ${H}px; margin: 0; --gh: 150px; }
.hero > .wrap { display: block; max-width: none; padding: 0; height: ${H}px; }
.hero-copy { position: absolute; left: 64px; top: 0; width: 660px; height: 540px; padding: 0; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; text-align: left; }
.hero-copy > :not(h1):not(.og-brand) { display: none; }
.og-brand { display: flex; align-items: center; gap: 16px; margin: 0 0 34px; color: #fff; font-weight: 800; font-size: 31px; line-height: 1; letter-spacing: -0.03em; }
.og-brand span.t { display: flex; width: 62px; height: 62px; align-items: center; justify-content: center; border-radius: 17px; background: #fff; box-shadow: 0 8px 20px rgba(10, 10, 42, 0.28); }
.og-brand img { width: 44px; height: 44px; }
.hero-copy h1 { font-size: 74px; line-height: 1; margin: 0; }
.hero-copy h1 > span { margin-top: 26px; font-size: 37px; line-height: 1.14; max-width: 600px; }
.hero-art { position: absolute; right: 46px; top: 0; width: 400px; height: ${H}px; min-height: 0; max-width: none; margin: 0; opacity: 1 !important; transform: none !important; }
/* The sun ends at the grass line, so it does not run into the stepping stones. */
.hero-sun { width: 310px; height: 310px; left: -22px; bottom: 44px; clip-path: inset(0 0 62px 0); }
.hero-couple { height: 376px; left: 0; bottom: 34px; }
.hero-phone { width: 212px; top: 78px; right: 0; }
`;

try {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, bypassCSP: true, locale: "en-US" });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: css });
  await page.evaluate(() => {
    const copy = document.querySelector(".hero-copy");
    const brand = document.createElement("div");
    brand.className = "og-brand font-display";
    const tile = document.createElement("span");
    tile.className = "t";
    const logo = document.createElement("img");
    logo.src = "/assets/logo.png";
    logo.alt = "";
    tile.append(logo);
    const name = document.createElement("span");
    name.textContent = document.querySelector('meta[property="og:site_name"]').content;
    brand.append(tile, name);
    copy.prepend(brand);
  });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.querySelectorAll(".hero img")].map((i) => i.decode().catch(() => {})));
  });
  await page.waitForTimeout(400);
  // JPEG keeps the file small; chat apps load a small file more surely.
  await page.screenshot({ path: out, type: "jpeg", quality: 93, clip: { x: 0, y: 0, width: W, height: H } });
  await browser.close();
  console.log(`rendered ${out}`);
} finally {
  server.close();
}
