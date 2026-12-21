// Records a ~60 s phone-size walkthrough for the submission video (raw footage, no audio).
// Server: DEMO_MODE=on npx next start -p 3123   then: node scripts/record_demo.mjs [baseUrl] [outDir]
import { createRequire } from "node:module";
const { chromium, devices } = createRequire(import.meta.url)("playwright");

const BASE = process.argv[2] ?? "http://localhost:3123";
const OUT = process.argv[3] ?? "demo-video";
// Without the flag the recording draws a 1x page into the top-left quarter of the 2x frame.
const browser = await chromium.launch({ args: ["--force-device-scale-factor=2"] });
const ctx = await browser.newContext({ ...devices["iPhone 14"], deviceScaleFactor: 2, geolocation: { latitude: 35.6909, longitude: 139.7003 }, permissions: ["geolocation"], recordVideo: { dir: OUT, size: { width: 390 * 2, height: 664 * 2 } } });
// Fixed Overpass reply so the "Bins near me" scene looks the same every take (the live app queries OSM).
await ctx.route("https://overpass-api.de/**", (r) => r.fulfill({ contentType: "application/json", body: JSON.stringify({ elements: [
  { id: 1, type: "node", lat: 35.6912, lon: 139.7006, tags: { amenity: "waste_basket" } },
  { id: 2, type: "node", lat: 35.6921, lon: 139.6999, tags: { amenity: "recycling", recycling_type: "container" } },
  { id: 3, type: "node", lat: 35.6903, lon: 139.7012, tags: { shop: "convenience", name: "セブン-イレブン", "name:en": "7-Eleven" } },
  { id: 4, type: "way", center: { lat: 35.6895, lon: 139.699 }, tags: { shop: "convenience", brand: "ローソン", "brand:en": "Lawson" } },
] }) }));
const page = await ctx.newPage();
const pause = (ms) => page.waitForTimeout(ms);
const scroll = (y) => page.evaluate((y) => window.scrollBy({ top: y, behavior: "smooth" }), y);

// 1. Problem → one line
await page.goto(BASE + "/");
await pause(2500);
await page.getByRole("textbox").click();
await page.keyboard.type("Don Quijote charged me full tax, I'm a tourist??", { delay: 45 });
await pause(600);
await page.keyboard.press("Enter");
await pause(3500);
await scroll(380);
await pause(3000);
await scroll(380);
await pause(2500);

// 2. Emergency: rule layer, no waiting
await page.goto(BASE + "/");
await pause(800);
await page.getByRole("textbox").click();
await page.keyboard.type("my friend collapsed and isn't breathing", { delay: 40 });
await page.keyboard.press("Enter");
await pause(3500);

// 2b. Not a translator: route to the right service, then help after the link
await page.goto(BASE + "/");
await pause(800);
await page.getByRole("textbox").click();
await page.keyboard.type("where can i throw away this trash", { delay: 40 });
await page.keyboard.press("Enter");
await pause(3000);
await page.goto(BASE + "/card/trash");
await pause(1500);
await page.getByRole("button", { name: "Find" }).click();
await page.getByText("Trash bin").first().waitFor({ timeout: 8000 });
await page.locator("section", { hasText: "Bins near me" }).scrollIntoViewIfNeeded();
await pause(3000);
await page.getByText(/燃えるごみ|Burnable/).first().scrollIntoViewIfNeeded();
await pause(2500);
await page.goto(BASE + "/card/coin_locker");
await pause(2000);
await scroll(450);
await pause(2500);
await page.getByText(/If that doesn't work/).first().scrollIntoViewIfNeeded();
await pause(2000);

// 3. Japanese you can show: allergy builder + staff answers
await page.goto(BASE + "/card/allergy");
await pause(1200);
await scroll(330);
await pause(800);
for (const a of ["shrimp", "peanuts"]) {
  await page.getByRole("button", { name: a }).click();
  await pause(700);
}
await page.getByLabel(/Severe/).check();
await pause(1500);
await page.getByRole("button", { name: /Show full screen/ }).click();
await pause(2500);
await page.getByRole("button", { name: "ありません" }).click();
await pause(3000);
await page.getByRole("button", { name: "Close" }).click();

// 4. 2026 rules: leaving checklist with the 90-day tracker
await page.goto(BASE + "/leaving");
await pause(2000);
await page.getByLabel("Shop name").fill("Don Quijote Shibuya");
await page.getByLabel("Purchase date").fill("2026-12-01");
await page.getByRole("button", { name: "Add" }).click();
await pause(2000);
await scroll(420);
await pause(800);
await page.getByRole("checkbox", { name: /carry-on/ }).click();
await pause(2000);

// 5. SOS in your language, works offline
await page.goto(BASE + "/");
await page.getByLabel("Language").selectOption("ko");
await pause(1800);
await page.goto(BASE + "/sos");
await pause(3500);
await page.evaluate(() => localStorage.clear());

await ctx.close();
await browser.close();
console.log("saved to", OUT);
