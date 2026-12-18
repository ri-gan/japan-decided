# デモの起動（Mac）

ターミナルを2つ使う。どちらも、このフォルダ（RUN.md がある場所）で実行する。

## 1. ルーター（学習後のモデル、4bit）
```bash
.venv-mlx/bin/mlx_lm.server --model models/japan_decided_q4 --host 127.0.0.1 --port 8080 --chat-template-args '{"enable_thinking": false}'
```
`--chat-template-args` を外すと、答えの1割が崩れる。

## 2. アプリ
```bash
npm --prefix web run dev -- -p 3123
```
ブラウザで http://localhost:3123 を開く。ルーターの接続先は `web/.env.local`。

## 評価をやり直すとき
```bash
python3 scripts/eval_openai.py trained_q4 --base http://127.0.0.1:8080/v1 --model models/japan_decided_q4 --system off
```
結果は `data/results/trained_q4.txt`。

## 固定ルール層の確認
```bash
node scripts/emergency_check.ts
```
