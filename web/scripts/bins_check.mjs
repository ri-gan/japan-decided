// Checks the "Bins near me" search with a fixed location and a mocked Overpass reply (no network needed).
// BASE=http://localhost:3000 node scripts/bins_check.mjs
import { createRequire } from "module"; const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, geolocation: { latitude: 35.6909, longitude: 139.7003 }, permissions: ["geolocation"] });
let body = "";
await ctx.route("https://overpass-api.de/**", async (route) => { body = route.request().postData() || ""; await route.fulfill({ contentType: "application/json", body: JSON.stringify({ elements: [
  { id: 1, type: "node", lat: 35.6912, lon: 139.7006, tags: { amenity: "waste_basket" } },
  { id: 2, type: "node", lat: 35.6921, lon: 139.6999, tags: { amenity: "recycling", recycling_type: "container" } },
  { id: 3, type: "node", lat: 35.6903, lon: 139.7012, tags: { shop: "convenience", name: "セブン-イレブン", "name:en": "7-Eleven" } },
  { id: 4, type: "way", center: { lat: 35.6895, lon: 139.6990 }, tags: { shop: "convenience", brand: "ローソン", "brand:en": "Lawson", name: "ローソン 西新宿店" } },
]})}); });
const p = await ctx.newPage(); const errs=[]; p.on("pageerror", e=>errs.push(e.message)); p.on("console", m => m.type()==="error" && errs.push(m.text()));
await p.goto((process.env.BASE || "http://localhost:3000") + "/card/trash");
await p.getByRole("button", { name: "Find" }).click();
await p.getByText("Trash bin").first().waitFor({ timeout: 8000 });
const sec = p.locator("section", { hasText: "Bins near me" });
await sec.scrollIntoViewIfNeeded(); await sec.screenshot({ path: "shots/bins.png" });
console.log("rows:", await sec.locator("li").allInnerTexts());
console.log("query ok:", decodeURIComponent(body).includes("waste_basket"));
// failure path
await ctx.unroute("https://overpass-api.de/**"); await ctx.route("https://overpass-api.de/**", r => r.abort());
await p.getByRole("button", { name: "Search again" }).click(); await p.getByText("Couldn't reach").waitFor({ timeout: 8000 }); console.log("error path ok");
console.log("errors", errs.filter(e=>!e.includes("overpass") && !e.includes("Failed to load"))); await b.close();
