"""Assembles the narrated submission video (1920x1080) from docs/video/build.
Inputs: s0..s9.mp3 (narration), timing.json, raw-s1..s8 clips + offsets.json (web/scripts/record_scenes.mjs).
Run: python3 scripts/make_video.py   → docs/video/komatta.mp4 (+ komatta.srt)"""
import json, subprocess, glob, os, html
from pathlib import Path
B = Path(__file__).resolve().parent.parent / "docs/video/build"
OUT = B.parent / "komatta.mp4"
NODE_PW = Path(__file__).resolve().parent.parent / "web"

CAPS = {  # "|" marks where a line may break (the panel uses keep-all, so Japanese words stay whole)
 0: ["日本で困ったら、|一行打つだけ。", "Komatta です。"],
 1: ["免税なのに、|税金を払った。", "そんな一行から、|いま開くべき|公式サービスを|一つに決めます。", "2026年11月から、|免税は、|あとで返金される|仕組みに|変わりました。"],
 2: ["命に関わるときは、|AIを待たずに、|119番を出します。"],
 3: ["これは|翻訳アプリでは|ありません。", "ゴミ箱を探しているなら、|近くのゴミ箱を|地図から探し、|分別の表示も|読めるようにします。"],
 4: ["コインロッカーは、|専用の|検索サービスへ。", "満杯なら、|手荷物配送という|次の手も出します。"],
 5: ["お店では、|見せる日本語。", "店員さんは|ボタンで答え、|旅行者には|英語で伝わります。"],
 6: ["出国の前には、|チェックリストと、|税関確認の|90日の期限を|数えます。"],
 7: ["母語で、|電波がなくても|使えます。"],
 8: ["答えを選ぶのは、|Adaption で学習した|小さなモデル。", "正解率は|69% から 93% に|上がり、|ノートパソコンで|動きます。"],
 9: ["日本で困ったら、|Komatta。"],
}
KICK = {1: "2026年の制度", 2: "緊急時", 3: "ゴミ箱", 4: "コインロッカー", 5: "見せる日本語", 6: "出国の前に", 7: "SOS・オフライン", 8: "TECH × Adaption"}
LEAD, TAIL = 0.35, 0.75
T = json.load(open(B / "timing.json"))
OFF = json.load(open(B / "offsets.json"))
CSS = """body{margin:0;width:1920px;height:1080px;background:radial-gradient(circle at 95% 5%,#e6defc 0,transparent 35%),radial-gradient(circle at 0 100%,#fde3d6 0,transparent 30%),#f5f2ec;font-family:'Helvetica Neue',Arial,sans-serif;color:#1c1917;position:relative;overflow:hidden}
.logo{display:flex;align-items:center;gap:16px;font-weight:700}.mark{border-radius:22%;background:#23398f;display:flex;align-items:center;justify-content:center}.dot{border-radius:50%;background:#d1352b}"""
def logo(px):
    return f'<div class="logo" style="font-size:{px}px"><div class="mark" style="width:{px*1.5}px;height:{px*1.5}px"><div class="dot" style="width:{px*.66}px;height:{px*.66}px"></div></div>Komatta <span style="font-size:{px*.62}px;color:#23398f">困った</span></div>'
def panel(i, cap):
    if i in (0, 9):
        sub = '<div style="margin-top:34px;font-size:34px;color:#57534e">japan-decided-app.vercel.app</div>' if i == 9 else '<div style="margin-top:34px;font-size:30px;color:#57534e">Stuck in Japan? Just type one line.</div>'
        return f'<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">{logo(84)}<div style="margin-top:60px;font-size:72px;font-weight:800;letter-spacing:-1px">日本で困ったら、一行打つだけ。</div>{sub}</div>'
    return f'''<div style="position:absolute;left:120px;top:90px">{logo(36)}</div>
<div style="position:absolute;left:120px;top:300px;width:900px"><div style="font-size:30px;font-weight:700;color:#c2362c;letter-spacing:2px">{html.escape(KICK[i])}</div>
<div style="margin-top:26px;font-size:58px;line-height:1.45;font-weight:700;word-break:keep-all;overflow-wrap:anywhere">{html.escape(cap).replace("|", "<wbr>")}</div></div>
<div style="position:absolute;left:1150px;top:30px;width:625px;height:1020px;border-radius:44px;background:#fff;box-shadow:0 30px 70px rgba(30,20,10,.18)"></div>'''
# render panels
jobs = []
for i, caps in CAPS.items():
    for k, c in enumerate(caps):
        jobs.append((f"p{i}_{k}.png", f"<html><head><meta charset=utf-8><style>{CSS}</style></head><body>{panel(i, c)}</body></html>"))
json.dump(jobs, open(B / "panels.json", "w"), ensure_ascii=False)
js = f"""const {{chromium}}=require('playwright');const fs=require('fs');(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1920,height:1080}}}});
for(const [f,h] of JSON.parse(fs.readFileSync('{B}/panels.json','utf8'))){{await p.setContent(h);await p.screenshot({{path:'{B}/'+f}});}}await b.close();}})();"""
subprocess.run(["node", "-e", js], cwd=NODE_PW, check=True)

def run(*a): subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *a], check=True)
segs, srt, clock = [], [], 0.0
def ts(t): return f"{int(t//3600):02}:{int(t%3600//60):02}:{int(t%60):02},{int(t*1000%1000):03}"
for i in range(10):
    dur = T[str(i)]["dur"]; L = LEAD + dur + (1.6 if i == 9 else TAIL)
    ends = T[str(i)].get("ends") or [dur]
    caps = CAPS[i]
    starts = [0.0] + [LEAD + e + 0.05 for e in ends[: len(caps) - 1]]
    # caption track as concat of stills
    lst = B / f"c{i}.txt"
    with open(lst, "w") as f:
        for k, c in enumerate(caps):
            d = (starts[k + 1] if k + 1 < len(caps) else L) - starts[k]
            f.write(f"file 'p{i}_{k}.png'\nduration {d:.3f}\n")
            srt.append((clock + max(starts[k], LEAD), clock + (LEAD + ends[k] if k < len(ends) else L), c.replace("|", "")))
        f.write(f"file 'p{i}_{len(caps)-1}.png'\n")
    seg = B / f"seg{i}.mp4"
    audio = ["-i", str(B / f"s{i}.mp3")]
    af = f"[1:a]adelay={int(LEAD*1000)}|{int(LEAD*1000)},apad,atrim=0:{L:.3f},aresample=48000[a]"
    if i in (0, 9):
        run("-f", "concat", "-safe", "0", "-i", str(lst), *audio, "-filter_complex",
            f"[0:v]fps=30,format=yuv420p,trim=0:{L:.3f}[v];{af}", "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-crf", "20", "-c:a", "aac", "-b:a", "160k", str(seg))
    else:
        clip = glob.glob(str(B / f"raw-s{i}" / "*.webm"))[0]
        off = OFF[f"s{i}"]
        run("-f", "concat", "-safe", "0", "-i", str(lst), *audio, "-i", clip, "-filter_complex",
            f"[0:v]fps=30,format=yuv420p[bg];[2:v]trim=start={off:.3f},setpts=PTS-STARTPTS,fps=30,scale=585:996,tpad=stop_mode=clone:stop_duration=5,trim=0:{L:.3f}[ph];"
            f"[bg][ph]overlay=1170:42:shortest=0,trim=0:{L:.3f}[v];{af}",
            "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-crf", "20", "-c:a", "aac", "-b:a", "160k", str(seg))
    segs.append(seg); clock += L
with open(B / "segs.txt", "w") as f:
    for s in segs: f.write(f"file '{s.name}'\n")
run("-f", "concat", "-safe", "0", "-i", str(B / "segs.txt"), "-c", "copy", "-movflags", "+faststart", str(OUT))
with open(OUT.with_suffix(".srt"), "w") as f:
    for n, (a, b, c) in enumerate(srt, 1): f.write(f"{n}\n{ts(a)} --> {ts(b)}\n{c}\n\n")
print(OUT, round(clock, 1), "s")
