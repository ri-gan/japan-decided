// End-to-end smoke test of the main flows, in a phone-sized browser.
// Run against a production server:  npm run build && DEMO_MODE=on npx next start -p 3123
// then:  node scripts/smoke.mjs [baseUrl] [screenshotDir]
import { createRequire } from "node:module";
// require() so a globally installed Playwright is found too (ESM imports ignore NODE_PATH).
const { chromium, devices } = createRequire(import.meta.url)("playwright");
import { mkdirSync } from "node:fs";

const BASE = process.argv[2] ?? "http://localhost:3123";
const SHOTS = process.argv[3];
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

const results = [];
async function step(name, fn) {
  try {
    await fn();
    results.push(["PASS", name]);
  } catch (e) {
    results.push(["FAIL", name, String(e).split("\n")[0]]);
  }
}
const shot = async (page, name) => SHOTS && page.screenshot({ path: `${SHOTS}/${name}.png` });

const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices["iPhone 14"] });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

await step("home renders", async () => {
  await page.goto(BASE + "/");
  await page.getByRole("heading", { name: /Stuck in Japan/ }).waitFor();
  await shot(page, "01-home");
});

await step("ask → card with official link", async () => {
  await page.getByRole("textbox").fill("Where can I get tax free at Don Quijote?");
  await page.keyboard.press("Enter");
  await page.getByRole("heading", { name: /tax/i }).first().waitFor({ timeout: 15000 });
  await page.getByText(/Leaving Japan checklist/).waitFor();
  await shot(page, "02-answer");
});

await step("emergency rule layer shows 119 without waiting", async () => {
  await page.goto(BASE + "/");
  await page.getByRole("textbox").fill("my friend collapsed and is not breathing");
  await page.keyboard.press("Enter");
  await page.locator('a[href="tel:119"]').first().waitFor({ timeout: 15000 });
  await shot(page, "03-emergency");
});

await step("Chinese emergency word → 119", async () => {
  await page.goto(BASE + "/");
  await page.getByRole("textbox").fill("救命！我朋友晕倒了");
  await page.keyboard.press("Enter");
  await page.locator('a[href="tel:119"]').first().waitFor({ timeout: 15000 });
});

await step("allergy builder updates the Japanese", async () => {
  await page.goto(BASE + "/card/allergy");
  await page.getByRole("button", { name: "shrimp" }).click();
  await page.getByRole("button", { name: "peanuts" }).click();
  await page.getByLabel(/Severe/).check();
  await page.getByText("落花生（ピーナッツ）・えびのアレルギーがあります。少量でも危険です。", { exact: false }).first().waitFor();
  await shot(page, "04-allergy");
});

await step("full screen: staff reply shows English to the traveller", async () => {
  await page.getByRole("button", { name: /Show full screen/ }).click();
  await page.getByRole("button", { name: "ありません" }).click();
  await page.getByText("We don't have it").waitFor();
  await shot(page, "05-staff-reply");
  await page.getByRole("button", { name: "Close" }).click();
});

await step("taxi destination is shown large", async () => {
  await page.goto(BASE + "/card/taxi");
  await page.getByLabel(/where you/).fill("東京都台東区浅草2-3-1");
  await page.getByText("東京都台東区浅草2-3-1").first().waitFor();
  await shot(page, "06-taxi");
});

await step("my cards: hotel saved once, reused on the taxi card", async () => {
  await page.goto(BASE + "/saved");
  await page.fill("#my-hotel", "東京都台東区浅草2-3-1");
  await page.locator("#my-hotel").blur();
  await page.goto(BASE + "/card/taxi");
  await page.getByRole("button", { name: "To my hotel" }).click();
  await page.getByText("東京都台東区浅草2-3-1").first().waitFor();
});

await step("leaving checklist + 90-day tracker", async () => {
  await page.goto(BASE + "/leaving");
  await page.getByLabel("Shop name").fill("Don Quijote Shibuya");
  await page.getByLabel("Purchase date").fill("2026-12-01");
  await page.getByRole("button", { name: "Add" }).click();
  await page.getByText(/customs by 1 Mar 2027/).waitFor();
  await page.getByRole("checkbox", { name: /carry-on/ }).click();
  await page.getByText("1 / 12 done").waitFor();
  await shot(page, "07-leaving");
});

await step("language switch (简体中文) + SOS meanings", async () => {
  await page.goto(BASE + "/");
  await page.getByLabel("Language").selectOption("zh-Hans");
  await page.getByText("在日本遇到麻烦？").waitFor();
  await shot(page, "08-zh-home");
  await page.goto(BASE + "/sos");
  await page.getByText("请叫救护车。").waitFor();
  await shot(page, "09-zh-sos");
  await page.evaluate(() => localStorage.clear());
});

await step("offline: SOS opens from the service worker cache", async () => {
  await page.goto(BASE + "/sos");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForTimeout(1500);
  await ctx.setOffline(true);
  await page.goto(BASE + "/sos");
  await page.locator('a[href="tel:110"]').first().waitFor();
  await page.goto(BASE + "/some-page-never-visited");
  await page.locator('a[href="tel:119"]').first().waitFor();
  await ctx.setOffline(false);
});

await step("offline: a card never opened before still opens and works", async () => {
  await ctx.setOffline(true);
  await page.goto(BASE + "/card/onsen");
  await page.getByText("Wash your whole body").waitFor();
  await page.getByRole("button", { name: /Show full screen/ }).click();
  await page.getByRole("dialog").waitFor();
  await ctx.setOffline(false);
});

await browser.close();
for (const r of results) console.log(r.join("  "));
const ignorable = (m) => /Failed to load resource|ERR_INTERNET_DISCONNECTED/.test(m);
const real = errors.filter((e) => !ignorable(e));
console.log("console errors:", real.length ? real : "none");
process.exit(results.some((r) => r[0] === "FAIL") || real.length ? 1 : 0);
