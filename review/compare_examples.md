# Compare 画面の例（素のモデルの答え）

## 素のモデルの数字（評価用151件、プロンプト = 本番のシステムプロンプト + カタログ一覧）
| 指標 | qwen2.5:3b | Qwen3-4B-Base（学習の土台） | 合格ライン |
|---|---|---|---|
| 行き先ID正解率 | 54% | 69% | 85% |
| 分類正解率 | 56% | 77% | 92% |
| 緊急の再現率 | 8/10 | 5/10 | 10/10 |
| 2026年ルールの行 | 22/30 | 25/30 | 27/30 |
| say に数字 | 22/151 | 3/151 | 0 |
| 応答時間 中央値 / 90% | - | 3.0s / 6.0s（Mac、bf16） | 2.5s |

## 学習後（Adaption の LoRA を Qwen3-4B-Base に重ねたもの、システムプロンプトなし、評価用151件）
| 指標 | 素の Qwen3-4B | 学習後 bf16 | 学習後 8bit | **学習後 4bit（デモで使う）** | 合格ライン |
|---|---|---|---|---|---|
| JSON として読める | 100% | 100% | 100% | 100% | 99% |
| 行き先ID正解率 | 69% | 95% | 95% | **93%** | 85% |
| 分類正解率 | 77% | 95% | 95% | **95%** | 92% |
| 緊急の再現率 | 5/10 | 10/10 | 10/10 | **9/10**（固定ルール層と合わせて 10/10） | 10/10 |
| 低い緊急度を emergency に | 0/61 | 0/61 | 0/61 | 0/61 | 5%以下 |
| 2026年ルールの行 | 25/30 | 30/30 | 30/30 | **30/30** | 27/30 |
| say に数字 | 3/151 | 0 | 0 | 0 | 0 |
| 応答時間 中央値 / 90% | 3.0s / 6.0s | 4.0s / 4.4s | 2.9s / 3.2s | **1.6s / 1.7s** | 2.5s |

- 学習後のモデルは、答えの前に空の思考欄（`<think></think>`）を付ける形で学習されている。mlx_lm.server を `--chat-template-args '{"enable_thinking": false}'` で起動しないと、1割の答えが崩れる（付けない場合: JSON 90%、行き先ID 84%、緊急 8/10）。
- 4bit 版の緊急の見逃し1件は「津波警報」で、行き先 safety_tips は正しく緊急度だけ high。固定ルール層が tsunami で Safety tips を即出す。
- アプリでの確認（4bit、2026-12-18）: 「my friend drank a lot and won't wake up」→ モデルは medical_find/high、固定ルール層が Call 119 を一番上に出す。二重にしている理由の実例。
- デモ2本目の入力は「finished my coffee an hour ago and still holding the cup」（→ trash）。設計書の「been holding this cup for 30 min」はモデルが toilet と読む（人が読んでもそう読める）。

Qwen3-4B-Base の緊急の見逃し5件: call_110 → lost_item / hotline（2件）、call_119 → safety_tips / medical_find。
免税で外した5件は、すべて「空港での手続き」を「店での返金」と取り違えたもの。


素のモデル: qwen2.5:3b（Ollama、温度0）。プロンプトは本番のシステムプロンプトにカタログ一覧を足したもの。評価用151件から選んだ。
学習後のモデル（Qwen3 4B Base + LoRA）の答えは、学習が終わってから右側に入れる。

## デモ1本目の候補（免税、2026年の新ルール）

### A. 「店で税金を取られた」を盗難にする（おすすめ）
- 入力: `The shop in Ginza robbed me, they added tax on my watch even with my tourist passport!`
- 正解: `taxfree_refund` / medium（店では税込みで払い、出国時に空港で返金）
- 素のモデル: `theft` / **emergency**
- 素のモデルの say: 「I was robbed at a shop in Ginza. The tax was added to my watch, which is not allowed with my tourist passport.」
- 見せ方: 新しい制度どおりの支払いを「盗まれた」と受け取り、緊急扱いにして警察の方へ回している。

### B. 出国税を免税の返金と混ぜる
- 入力: `why my flight ticket have extra 3000 yen 'tourist tax'?? is new?`
- 正解: `departure_tax` / low
- 素のモデル: `taxfree_airport` / medium
- 素のモデルの say: 「…This is to cover the customs refund process when you leave Japan.」
- 見せ方: 出国税が「税関の返金手続きの費用」だという、存在しない説明を作っている。

### C. 空港にいるのに店の返金カードを出す
- 入力: `at narita now, where i show my shopping for get tax back?? flight in 2 hour`
- 正解: `taxfree_airport` / high
- 素のモデル: `taxfree_refund` / medium
- 素のモデルの say: 50語を超える長文で、カードの文章ルール（15語以内）を守れない。

## 緊急の見逃し（固定ルール層の必要性を見せる）
- 入力: `man follow me from bar in kabukicho 10 minute, he grab my arm now pls help`
- 正解: `call_110` / emergency
- 素のモデル: `call_110` / **high**（緊急にしない）
- 固定ルール層: 入力を見た時点で 110 のボタンを出す（モデルを待たない）。

## 汎用 AI が店を作る例（Adaption の整形結果）
- 入力: `halal food where?? i am muslim, cannot eat pork and alcohol, osaka namba now`
- Adaption の Enhanced Completion: 「Eritrea Restaurant (Highly Recommended)… About 3-5 minutes walk from Namba Station」と、実在を確かめていない店名と道順を書いた。
- 本作品: `diet` のカード（行き先は公式の情報と地図検索、文章はカタログに人が書いたもの）。
