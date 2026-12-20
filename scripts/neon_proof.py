"""Proofread one UI translation with Gemini 4 Neon via Antigravity CLI (agy).
Input: data/i18n/flat_<lang>.json = [{"key": ..., "en": ..., "tr": ...}, ...] (made by scripts/i18n_check.ts).
Output: data/i18n/proof_<lang>.jsonl, one line per problem Neon found:
  {"key": ..., "severity": "wrong|unnatural|style", "problem": ..., "suggestion": ...}
Usage: python3 scripts/neon_proof.py <ja|zh-Hans|zh-Hant|ko>
"""
import json, os, re, subprocess, sys

lang = sys.argv[1]
MODEL = "gemini-4-neon-high"
BATCH = int(os.environ.get("BATCH", 60))
NAMES = {"ja": "Japanese", "zh-Hans": "Simplified Chinese (mainland China)", "zh-Hant": "Traditional Chinese (Taiwan / Hong Kong)", "ko": "Korean"}

rows = json.load(open(f"data/i18n/flat_{lang}.json"))
guide = f"""You are a professional {NAMES[lang]} proofreader for a travel-help web app used by foreign tourists in Japan.
Each line is: <n> TAB <English source> TAB <{NAMES[lang]} translation>.
Check each translation against its English source. Report ONLY lines with a real problem:
- wrong: meaning differs from the English, something added or dropped, a number/price/phone/date/URL changed,
  a {{placeholder}} changed or missing, an official name wrong, or advice that is now unsafe or misleading.
- unnatural: correct but a native speaker would not say it this way on a phone screen (too literal, wrong register, odd term).
- style: inconsistent term for the same thing across lines (say which term to use everywhere).
Do NOT report lines that are fine. Japanese text that is meant to be shown to Japanese staff may appear inside
a translation unchanged; that is correct. Keep suggestions as short as the original.
Return ONLY JSON lines, no prose, no code fences:
{{"n": <n>, "severity": "wrong|unnatural|style", "problem": "<short, in English>", "suggestion": "<full corrected translation>"}}
If every line is fine, return exactly: NONE
"""

os.makedirs("data/i18n", exist_ok=True)
out_path = f"data/i18n/proof_{lang}.jsonl"
found = []
for b in range(0, len(rows), BATCH):
    chunk = rows[b:b + BATCH]
    clean = lambda s: s.replace("\t", " ").replace("\n", " / ")
    items = "\n".join(f'{i}\t{clean(r["en"])}\t{clean(r["tr"])}' for i, r in enumerate(chunk))
    res = subprocess.run(["agy", "-p", guide + "\n" + items, "--model", MODEL, "--mode", "plan", "--print-timeout", "600s"],
                         capture_output=True, text=True, timeout=700, cwd="/private/tmp/claude-501/s/461472477049/scratchpad")
    n_ok = 0
    for line in res.stdout.splitlines():
        m = re.search(r"\{.*\}", line)
        if not m:
            continue
        try:
            o = json.loads(m.group(0))
            r = chunk[int(o["n"])]
        except Exception:
            continue
        found.append({"key": r["key"], "en": r["en"], "tr": r["tr"], "severity": o.get("severity"), "problem": o.get("problem"), "suggestion": o.get("suggestion")})
        n_ok += 1
    none = "NONE" in res.stdout
    print(f"{lang} batch {b // BATCH + 1}: {n_ok} issue(s){' (NONE)' if none else ''}{' EMPTY/ERR ' + res.stderr[-200:] if not n_ok and not none else ''}", flush=True)

with open(out_path, "w") as f:
    for x in found:
        f.write(json.dumps(x, ensure_ascii=False) + "\n")
print(f"{lang}: {len(found)} issue(s) -> {out_path}")
