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

## 評価をやり直すとき（Python 3）
```bash
python3 scripts/eval_openai.py ollama_q4km --base http://127.0.0.1:11434/v1 --model japan-decided --system off
```
結果は `data/results/ollama_q4km.txt`。2026-12-18 に Mac（Apple Silicon）で測った値: 行き先 93%、緊急 10/10、税ルール 30/30、応答の中央値 1.22 秒。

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
