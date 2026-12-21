# ルーターの学習し直し（v2）手順書

2026-12-21 作成。困り事一覧の確認（`data/eval/pain_points_2026-12-21.txt`）で、アプリが答えられない、または関係のないカードに案内してしまう困り事が 10 件見つかった。v2 では、そのうち 7 件にカードを足し、残り 3 件は窓口（fallback）に回すよう学習し直す。

前回（v1、2026-12-18）の流れをそのまま使う。前回は自分で 2,000 行を作り、Gemini 4 Neon で検算し、Adaption の AutoScientist で LoRA を学習した。そのあと手元で結合し、GGUF に変換して Ollama に入れた。

## 先に決めておくこと

**v1 は消さない。** v2 は別の名前（`japan-decided-v2`）で Ollama に入れる。評価で v1 を上回ったときだけ、`web/.env.local` の `ROUTER_MODEL` を切り替える。下回ったら v1 のまま。

**ブランチ:** `nakano/retrain-v2` を `nakano/japanese-ui` から切る。

**所要時間の見込み:** 手元の作業は合計 3〜4 時間。これに Adaption の学習時間が加わる（前回の学習ジョブの所要時間は、Adaption の画面の履歴で確かめる）。12/21 18:00 の提出には間に合わない。提出のあとに始める。

## 0. 足すカードと、窓口に回す困り事

| 困り事 | v2 の扱い | id（案） | カードの種類 | 中身 |
|---|---|---|---|---|
| 特急券、急行と各駅停車の違い | カードを足す | `express_ticket` | 案内 | JNTO の鉄道の乗り方ガイド。特急券が別に要ることと、種別の見方 |
| バスの払い方、降車ボタン | カードを足す | `bus` | 見せる | JNTO のバスのガイド。運転手に見せる「この住所に行きますか？」 |
| ホテルのエアコン・洗濯機・給湯器 | カードを足す | `hotel_help` | 見せる | フロントに見せる「〇〇の使い方を教えていただけますか？」（家電を選ぶ） |
| 手書きメニュー、日本語だけの QR 注文 | カードを足す | `menu_help` | 見せる | 店員に見せる「おすすめは何ですか？写真のメニューはありますか？」 |
| 辛さ・領収書・取り置きの聞き方 | カードを足す | `ask_staff` | 見せる | よく使う一言（辛いですか／領収書をください／取り置きできますか）を選んで見せる |
| 記帳制、整理券 | カードを足す | `waiting_list` | 見せる | 店員に見せる「名前を書いて待つのですか？何分くらいですか？」 |
| 電話予約、キャンセル規定、店への電話 | カードを足す | `phone_booking` | 見せる | ホテルのフロントに見せる「このお店に予約の電話をお願いできますか？」 |
| モバイルバッテリーのレンタル | 窓口に回す | `fallback` | | 特定の会社のサービスに案内することになる。公式サービスを一つ選ぶ方針に合わない |
| 服・靴のサイズ換算 | 窓口に回す | `fallback` | | 公式の換算表がない |
| 売り切れ、臨時休業、雨の日の代わり | 窓口に回す | `fallback` | | その場の状況によるので、窓口に聞くのが確実 |

この表で決まらない点（id 名、カードの文言、出典の URL）は、手順 1 に入る前に中野さんが決める。URL は公式のページだけを使う。

## 1. カードを足す（アプリとデータの両方）

学習データより先に、カードの定義を決める。モデルが返す `item_id` は、アプリの一覧にないと検証で落とされる（`web/lib/router.ts` の検証層）。

1. `data/spec/catalog_ids.json` に 7 つの id を、分類（transport、food など）の下に足す。
2. `data/spec/urgency_table.json` に、各 id の緊急度の基準を足す。どれも基本は low か medium。
3. `web/data/catalog.json` に 7 枚を足す。`title`、`first_step`、`show_ja`、`url`、`source`、`checked_at` を書く。
4. `web/lib/content/en.ts` の `items`、`next`、`show` に英語の文言を足す。
5. 4 言語（ja、zh-Hans、zh-Hant、ko）に訳す。前回と同じく、Fable に言語ごとに 1 本ずつ任せる。
6. `node scripts/i18n_check.ts` の結果が 4 言語とも 0 件になるまで直す。

確認: `npx tsc --noEmit` とビルドが通る。新しいカードを `/card/<id>` で開けて、5 言語で表示が崩れない。

## 2. 学習データを作る

前回の作り方（`data/spec/generation_spec.md`）をそのまま使う。**先にラベル（item_id と書き方の型）を決めてから、それに合う文を書かせる**方式。

| 作るもの | 行数 |
|---|---|
| 新しいカード 7 枚 | 各 50 行、計 350 行（前回の 1 カードあたりの平均は約 49 行） |
| 窓口に回す 3 件 | 計 60 行（`item_id: fallback`） |
| 取り違えやすい組の見分け用 | 計 80 行 |
| 評価用（学習には使わない） | 新しいカードごとに 5 行と、窓口行き 6 行、計 41 行 |

「取り違えやすい組の見分け用」は、v1 で実際に取り違えた組を、正しいラベルで書いた行。
- 特急券 → 荷物配送
- バス → 券売機
- 記帳制 → 薬局
- 辛さ → 食事制限
- 取り置き → コインロッカー
- 加えて、`express_ticket` と `route`、`bus` と `ic_card`、`waiting_list` と `ticket_machine`、`menu_help` と `restaurant_manners` の境目

手順:
1. `scripts/make_slots.py` をまねて、新しいカード用の枠（slot）を作る。書き出し先は `data/expand/slots_10.json`。書き方の型（短い、崩れた英語、長い説明など）は前回と同じ割合にする。
2. Fable のサブエージェントに、枠を 100 行ずつ書かせる。書き出し先は `data/expand/rows_10.jsonl` 以降。
3. `python3 scripts/check_all.py` を実行する。形式、say の数字禁止、重複、件数の偏りを見る。
4. `python3 scripts/gemini_blind.py` で Neon にラベルを伏せて付けさせ、こちらのラベルと比べる。前回と同じく、食い違った行だけを人が見て直す。
5. 評価用の 41 行は `data/eval/rows_v2.jsonl` に分けて置く。v1 の評価（151 行）とは混ぜない。混ぜると前回の数字と比べられなくなる。

## 3. 学習用の CSV を作る

前回の `data/adaption/train_full.csv`（1,956 行）は、作ったスクリプトが残っていない。今回は `scripts/build_train_csv.py` を作って残す。

- 読むもの: `data/seed/rows_*.jsonl`、`data/expand/rows_*.jsonl`
- 除くもの: `data/adaption/dropped.json` の行
- 書き出す列: `prompt` と `completion` の 2 列
- 書き出し先: `data/adaption/train_full_v2.csv`
- 確認: v1 の 1,956 行が全部入っていて、増えた行数が手順 2 の数と合う

## 4. Adaption で学習する

前回の設定は `data/adaption/autoscientist_recipe.md` にある。v2 も同じにする。

1. Adaption に `train_full_v2.csv` を上げ、Adaptive Data に通す。
2. 学習に使う列は Original prompt / Original completion にする（Enhanced は使わない。v1 と同じ）。
3. AutoScientist（Tiny、Qwen3 4B Base、LoRA）で学習を始める。v1 の最終設定（r=32、alpha=64、dropout 0.05、lr 0.00015、warmup 0.1、4 エポック）を開始値に入れられるなら入れる。
4. 終わったら、学習ジョブの id と最終設定を `autoscientist_recipe.md` に「v2」の節として書き足す。
5. LoRA の重みをダウンロードし、`models/adaption_lora_v2/` に置く。

## 5. 手元で結合し、Ollama に入れる

前回と同じ手順。v1 のファイルは上書きしない。

```bash
.venv-mlx/bin/python scripts/merge_lora.py models/adaption_lora_v2 models/japan_decided_v2_merged
```

1. `models/japan_decided_v2_merged/chat_template.jinja` を、v1 で直したもの（`ollama/chat_template.jinja`）に差し替える。答えの前に必ず空の考える段を付ける版。これを忘れると、4 ビット版が文字化けした答えを返す。v1 で実際に起きた。
2. llama.cpp の `convert_hf_to_gguf.py` で `models/japan_decided_v2_f16.gguf` を作る。
3. `ollama/Modelfile.build` の写しの `FROM` を v2 のファイルに変え、`ollama create japan-decided-v2 -f <写し> --quantize q4_K_M` で 4 ビットにして入れる。

確認: `ollama run japan-decided-v2` に「do i need an extra ticket for the limited express」を送り、`express_ticket` が返る。

## 6. 評価して、v1 と比べる

```bash
python3 scripts/eval_openai.py ollama_v2 --base http://127.0.0.1:11434/v1 --model japan-decided-v2 --system off
node scripts/emergency_check.ts
```

v2 を採用する条件。一つでも満たさなければ v1 のままにする。
- **v1 の評価 151 行:** 行き先の正解率が v1（93%）以上。緊急 10/10、税 30/30 を保つ。低い緊急度を emergency と答えた誤りが 0 件のまま。
- **v2 の評価 41 行:** 新しいカードの正解率が 80% 以上。
- **困り事一覧の 53 文**（`data/eval/pain_points_2026-12-21.txt` の文をもう一度通す）: 関係のないカードに案内した件数が v1 の 7 件より少ない。
- **速さ:** 中央値が 2.5 秒の制限に収まる（v1 は 1.22 秒）。
- **壊れた答え:** 53 文中 4 文（8%）より減っている。

## 7. 配る

採用すると決めたら:
1. `web/.env.local` の `ROUTER_MODEL` を `japan-decided-v2` にする。
2. `scripts/demo_day_check.mjs` が 5/5 通ることを確かめる。
3. 4 ビット版を Releases に `v2.0` として上げる。v1 と同じく 2 つに割り、SHA256 を `scripts/get_model.sh` と `scripts/get_model.ps1` に書く。
4. `RUN.md` と `docs/SERVICE.md` のモデルの説明と数字を v2 のものにする。

## 決まっていないこと

- 表の 7 枚のカードの文言と出典の URL（手順 1 の前に中野さんが決める）
- Adaption で前回の最終設定を開始値として入れられるか（画面で確かめる）
- 学習データの言語を英語のままにするか。今の評価はすべて英語。日本語・中国語・韓国語の入力も、入力例の 30 文では 29 文が正しく振り分けられたが、それ以上は測っていない
