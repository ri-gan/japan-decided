// Records a ~60 s phone-size walkthrough for the submission video (raw footage, no audio).
// Server: DEMO_MODE=on npx next start -p 3123   then: node scripts/record_demo.mjs [baseUrl] [outDir]
import { createRequire } from "node:module";
const { chromium, devices } = createRequire(import.meta.url)("playwright");

const BASE = process.argv[2] ?? "http://localhost:3123";
const OUT = process.argv[3] ?? "demo-video";
const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices["iPhone 14"], deviceScaleFactor: 2, recordVideo: { dir: OUT, size: { width: 390 * 2, height: 664 * 2 } } });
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
