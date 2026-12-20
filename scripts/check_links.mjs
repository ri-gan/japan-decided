// Checks every link in the catalog still opens (HTTP 2xx/3xx). Run: node scripts/check_links.mjs
// Used daily by .github/workflows/links.yml so "verified links only" stays true after the demo.
import { readFileSync } from "node:fs";

const catalog = JSON.parse(readFileSync(new URL("../web/data/catalog.json", import.meta.url), "utf8"));
const links = [];
for (const c of catalog) {
  if (c.url) links.push([c.id, c.url]);
  if (c.alt_url) links.push([`${c.id} (alt)`, c.alt_url]);
}
const unique = [...new Map(links.map(([id, u]) => [u, id])).entries()];

async function check(url) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const r = await fetch(url, { redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (link check)" }, signal: AbortSignal.timeout(20000) });
      return r.status;
    } catch (e) {
      if (attempt) return String(e.cause?.code ?? e.name);
    }
  }
}

let bad = 0;
for (const [url, id] of unique) {
  const s = await check(url);
  const ok = typeof s === "number" && s < 400;
  if (!ok) bad++;
  console.log(`${ok ? "OK  " : "FAIL"} ${s}  ${id}  ${url}`);
}
console.log(`\n${unique.length - bad}/${unique.length} links open.`);
process.exit(bad ? 1 : 0);
