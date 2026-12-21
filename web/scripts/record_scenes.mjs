// Records one phone-size clip per scene of the narrated video. Each clip starts when its page is ready.
// Server: DEMO_MODE=on npx next start -p 3123   then: node scripts/record_scenes.mjs [baseUrl] [outDir]
// Durations come from the narration (docs/video/build/timing.json); scripts/make_video.py assembles the result.
import { createRequire } from "node:module";
import fs from "node:fs";
const { chromium, devices } = createRequire(import.meta.url)("playwright");
const BASE = process.argv[2] ?? "http://localhost:3123";
const OUT = process.argv[3] ?? "../docs/video/build";
const SIZE = { width: 390 * 2, height: 664 * 2 };
const BINS = { elements: [
  { id: 1, type: "node", lat: 35.6912, lon: 139.7006, tags: { amenity: "waste_basket" } },
  { id: 2, type: "node", lat: 35.6921, lon: 139.6999, tags: { amenity: "recycling", recycling_type: "container" } },
  { id: 3, type: "node", lat: 35.6903, lon: 139.7012, tags: { shop: "convenience", "name:en": "7-Eleven" } },
  { id: 4, type: "way", center: { lat: 35.6895, lon: 139.699 }, tags: { shop: "convenience", "brand:en": "Lawson" } },
] };
const scroll = (page, y) => page.evaluate((y) => window.scrollBy({ top: y, behavior: "smooth" }), y);

const scenes = {
  s1: async (page, ready) => {
    await page.goto(BASE + "/"); await ready(400);
    await page.getByRole("textbox").click();
    await page.keyboard.type("Don Quijote charged me full tax, I'm a tourist??", { delay: 45 });
    await page.keyboard.press("Enter");
    await page.waitForTimeout(3500); await scroll(page, 380); await page.waitForTimeout(3000); await scroll(page, 380);
  },
  s2: async (page, ready) => {
    await page.goto(BASE + "/"); await ready(200);
    await page.getByRole("textbox").click();
    await page.keyboard.type("my friend collapsed and isn't breathing", { delay: 30 });
    await page.keyboard.press("Enter");
  },
  s3: async (page, ready) => {
    await page.goto(BASE + "/card/trash"); await ready(1200);
    await page.getByRole("button", { name: "Find" }).click();
    await page.getByText("Trash bin").first().waitFor({ timeout: 8000 });
    await page.locator("section", { hasText: "Bins near me" }).evaluate((e) => e.scrollIntoView({ behavior: "smooth", block: "start" }));
    await page.waitForTimeout(3200);
    await page.getByText(/燃える/).first().evaluate((e) => e.scrollIntoView({ behavior: "smooth", block: "center" }));
  },
  s4: async (page, ready) => {
    await page.goto(BASE + "/card/coin_locker"); await ready(1500);
    await scroll(page, 420); await page.waitForTimeout(2200);
    await page.getByText(/If that doesn't work/).first().evaluate((e) => e.scrollIntoView({ behavior: "smooth", block: "center" }));
  },
  s5: async (page, ready) => {
    await page.goto(BASE + "/card/allergy"); await page.evaluate(() => window.scrollBy(0, 330)); await ready(500);
    for (const a of ["shrimp", "peanuts"]) { await page.getByRole("button", { name: a }).click(); await page.waitForTimeout(500); }
    await page.getByRole("button", { name: /Show full screen/ }).click(); await page.waitForTimeout(2300);
    await page.getByRole("button", { name: "ありません" }).click();
  },
  s6: async (page, ready) => {
    await page.goto(BASE + "/leaving"); await ready(600);
    await page.getByLabel("Shop name").fill("Don Quijote Shibuya");
    await page.getByLabel("Purchase date").fill("2026-12-01");
    await page.getByRole("button", { name: "Add" }).click(); await page.waitForTimeout(1500); await scroll(page, 420);
  },
  s7: async (page, ready) => {
    await page.goto(BASE + "/"); await page.evaluate(() => localStorage.setItem("jd", "")); await page.getByLabel("Language").selectOption("ko");
    await page.goto(BASE + "/sos"); await ready(0);
  },
  s8: async (page, ready) => {
    await page.goto(BASE + "/compare"); await ready(1500);
    await scroll(page, 500); await page.waitForTimeout(3500); await scroll(page, 500);
  },
};

const timing = JSON.parse(fs.readFileSync(OUT + "/timing.json", "utf8"));
// Without the flag the recording draws a 1x page into the top-left quarter of the 2x frame.
const browser = await chromium.launch({ args: ["--force-device-scale-factor=2"] });
const offsets = {};
for (const [name, run] of Object.entries(scenes)) {
  const ctx = await browser.newContext({ ...devices["iPhone 14"], deviceScaleFactor: 2, geolocation: { latitude: 35.6909, longitude: 139.7003 }, permissions: ["geolocation"], recordVideo: { dir: OUT + "/raw-" + name, size: SIZE } });
  await ctx.route("https://overpass-api.de/**", (r) => r.fulfill({ contentType: "application/json", body: JSON.stringify(BINS) }));
  const t0 = Date.now();
  const page = await ctx.newPage();
  let mark = 0;
  await run(page, async (settle) => { await page.waitForTimeout(settle); mark = (Date.now() - t0) / 1000; });
  const need = timing[name.slice(1)].dur + 1.2;
  const left = need - ((Date.now() - t0) / 1000 - mark);
  if (left > 0) await page.waitForTimeout(left * 1000);
  await ctx.close();
  offsets[name] = mark;
  console.log(name, "start", mark.toFixed(2), "need", need.toFixed(1));
}
fs.writeFileSync(OUT + "/offsets.json", JSON.stringify(offsets));
await browser.close();
