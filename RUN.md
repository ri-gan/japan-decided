# デモの起動（Windows / Mac / Linux）

ルーター（学習後のモデル）は Ollama で動かす。アプリは Next.js。コマンドはどれも、このフォルダ（RUN.md がある場所）で打つ。Windows は PowerShell、Mac はターミナルでよい。

## 用意するもの
- Ollama（https://ollama.com/download）
- Node.js 20 以上（https://nodejs.org）
- 空きディスク 5GB（ダウンロードと結合の間だけ。終わると 2.5GB）

## 1. モデルを落として Ollama に取り込む（最初の1回だけ）
モデル（2.5GB）は GitHub の Releases（v1.0）に 2 つに割って置いてある。次のスクリプトが、ダウンロード・結合・SHA-256 の確認・`ollama create` まで済ませる。

Windows（PowerShell）:
```powershell
powershell -ExecutionPolicy Bypass -File scripts/get_model.ps1
```
Mac / Linux:
```bash
bash scripts/get_model.sh
```
リポジトリが非公開のあいだは、GitHub CLI（`gh`）でサインインしている人だけが落とせる。スクリプトは `gh` があればそれを使う。

最後に `ollama list` に `japan-decided` が出れば済み。Ollama はアプリを起動していれば、裏で動いている。

## 2. アプリ
初回だけ、設定ファイルを作って依存を入れる。

Windows（PowerShell）:
```powershell
Copy-Item web/.env.local.example web/.env.local
npm --prefix web install
```
Mac / Linux:
```bash
cp web/.env.local.example web/.env.local
npm --prefix web install
```
起動:
```bash
npm --prefix web run dev -- -p 3123
```
ブラウザで http://localhost:3123 を開く。

GPU のない PC で、どの入力にも分類のチップしか出ないときは、モデルの答えが 2.5 秒に間に合っていない。`web/.env.local` に `ROUTER_TIMEOUT_MS=8000` を足して、アプリを起動し直す。

## 画面
| URL | 中身 |
|---|---|
| `/` | 一行入力（音声入力あり）、例文、8つのトピック、保存したカード、最近の質問、言語切替 |
| `/leaving` | 出国前チェックリストと、免税品の「税関確認まで残り何日」 |
| `/saved` | 保存したカード |
| `/sos` | 119 / 110 / 訪日客ホットライン、周りの人に見せる日本語（全画面・読み上げ） |
| `/catalog` | 40件の行き先を検索 |
| `/card/<id>` | カード1枚（共有用の URL） |
| `/how` | 仕組みと数字（審査員向け） |
| `/compare` | 学習前と後の比較、その場でライブ実行 |

## モデルなしで動かすとき（デモモード）
`web/.env.local` に `ROUTER_BASE_URL` がない、または `DEMO_MODE=on` のとき、アプリはモデルを呼ばずに動く。答えは次の順で出る。カードの下の帯に、どれで答えたかが出る。
1. 評価用151件と同じ文なら、学習後モデルの記録済みの答え（Recorded model answer）
2. それ以外は、学習データ1,956件の近傍検索（Demo matcher · not AI）

固定ルール層（119/110/防災）は、どのモードでも同じに動く。モデルが答えたが検証で落ちたとき、2.5 秒に間に合わなかったときは、これまでどおりトピックから選ぶ画面になる（近傍検索ではごまかさない）。

近傍検索は、上位候補の得点が 0.5 未満、または2位との差が 1.2 倍未満のとき答えを出さず、候補を並べる（評価151件で回答136件・正解130件）。

学習データを変えたら `python3 scripts/make_demo_index.py` で `web/data/demo_index.json` を作り直す。

## 評価をやり直すとき（Python 3）
```bash
python3 scripts/eval_openai.py ollama_q4km --base http://127.0.0.1:11434/v1 --model japan-decided --system off
```
結果は `data/results/ollama_q4km.txt`。2026-12-18 に Mac（Apple Silicon）で測った値: 行き先 93%、緊急 10/10、税ルール 30/30、応答の中央値 1.22 秒。

## 画面の通しテストとデモ動画
```bash
cd web && npm run build && DEMO_MODE=on npx next start -p 3123
# 別のターミナルで
node scripts/smoke.mjs http://localhost:3123 shots      # 10項目（オフラインの SOS を含む）
node scripts/record_demo.mjs http://localhost:3123 video # 約45秒の画面録画（webm）
ffmpeg -i video/*.webm -vf "crop=390:664:0:0,scale=780:1328:flags=lanczos" -c:v libx264 -pix_fmt yuv420p demo.mp4
```

## 固定ルール層の確認
```bash
node scripts/emergency_check.ts
```

## モデルのファイルを作り直すとき（Mac、作者向け）
1. `scripts/merge_lora.py` で LoRA を統合する（`models/japan_decided_merged`）。
2. llama.cpp の `convert_hf_to_gguf.py` で `models/japan_decided_f16.gguf` にする。統合したフォルダの `chat_template.jinja` は、答えの前に必ず空の `<think></think>` を付けるように書き換えてある。学習がその形だったためで、これを外すと答えが崩れる。
3. `ollama create japan-decided --quantize q4_K_M -f ollama/Modelfile.build` で 4bit にする。
4. Ollama の中の 4bit のファイルを `models/japan_decided_q4_k_m.gguf` に写し、`split -b 1200m` で 2 つに割って Releases に添付する。SHA-256 は `scripts/get_model.*` の値も直す。

## Mac だけの別の動かし方（MLX）
```bash
.venv-mlx/bin/mlx_lm.server --model models/japan_decided_q4 --host 127.0.0.1 --port 8080 --chat-template-args '{"enable_thinking": false}'
```
`web/.env.local` を `ROUTER_BASE_URL=http://127.0.0.1:8080/v1`、`ROUTER_MODEL=models/japan_decided_q4` にする。

## 発表当日のチェック（本物の AI で見せる）
公開版（https://japan-decided-app.vercel.app）はデモモードで動く。壇上で学習済みモデルが答えるところを見せるときは、発表用の PC で動かす。

1. Ollama を起動し、`ollama list` に `japan-decided` があることを確認
2. `web/.env.local` に `ROUTER_BASE_URL=http://127.0.0.1:11434/v1` と `ROUTER_MODEL=japan-decided` があることを確認（`DEMO_MODE` の行はコメントのまま）
3. `npm --prefix web run build && npm --prefix web start -- -p 3123`
4. 別のターミナルで `node scripts/demo_day_check.mjs` を実行。1行目が `OK engine: live`、台本で打つ5行がすべて `OK` なら準備完了
5. ホーム画面の入力欄の下に緑の「Live AI」が出ていることを確認（デモモードのときは「Demo mode」の説明が出る）

遅い PC では `web/.env.local` に `ROUTER_TIMEOUT_MS=8000` を足す。Wi-Fi が落ちてもモデルは手元で動くので、そのまま発表できる。
