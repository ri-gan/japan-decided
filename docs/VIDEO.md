# 紹介動画

**完成版：`docs/video/komatta.mp4`（動画はリポジトリに入れない。ナレーション音声と台本・タイミングは build/ に入れてある）**（78秒、1920×1080、日本語ナレーション＋日本語字幕を焼き込み済み）。字幕ファイル `docs/video/komatta.srt` も YouTube にそのまま上げられる。

作り直す手順（アプリを `DEMO_MODE=on npx next start -p 3123` で起動してから）：
1. `cd web && node scripts/record_scenes.mjs` … 場面ごとの画面録画（docs/video/build/raw-*）
2. `python3 scripts/make_video.py` … 字幕パネル・ナレーション（build/s0〜s9.mp3）・録画を合成
ナレーションの声は ElevenLabs（Tomoya）。台本は `scripts/make_video.py` の CAPS。

| 場面 | 字幕（＝ナレーション） |
|---|---|
| タイトル | 日本で困ったら、一行打つだけ。Komatta です。 |
| 免税 | 免税なのに、税金を払った。そんな一行から、いま開くべき公式サービスを一つに決めます。2026年11月から、免税は、あとで返金される仕組みに変わりました。 |
| 緊急 | 命に関わるときは、AIを待たずに、119番を出します。 |
| ゴミ箱 | これは翻訳アプリではありません。ゴミ箱を探しているなら、近くのゴミ箱を地図から探し、分別の表示も読めるようにします。 |
| ロッカー | コインロッカーは、専用の検索サービスへ。満杯なら、手荷物配送という次の手も出します。 |
| 見せる日本語 | お店では、見せる日本語。店員さんはボタンで答え、旅行者には英語で伝わります。 |
| 出国 | 出国の前には、チェックリストと、税関確認の90日の期限を数えます。 |
| SOS | 母語で、電波がなくても使えます。 |
| TECH | 答えを選ぶのは、Adaption で学習した小さなモデル。正解率は 69% から 93% に上がり、ノートパソコンで動きます。 |
| 終わり | 日本で困ったら、Komatta。 |

注意：「69%→93%」は学習前（bf16）と学習後（Ollama 4bit）で量子化が違う。ナレーションは「上がった」までに留めている。

---

## 旧版（音声なしの素材、参考）
素材：`docs/video/demo-raw.mp4`（`node web/scripts/record_demo.mjs` の画面録画、約66秒、音声なし。12/20 にゴミ箱・コインロッカーの場面を追加して撮り直し）。実機の画面録画に差し替えるとさらに鮮明。
YouTube にはナレーションか字幕を足して 60 秒前後にする。

| 秒 | 画面 | 字幕（英語） | ナレーション（日本語案） |
|---|---|---|---|
| 0–5 | タイトル：Japan, decided. | 2026: Japan's rules changed. | 2026年、日本の旅行ルールが変わりました。 |
| 5–15 | ホームで一行入力 → 免税カード | One line in. One official answer out. | 困ったことを一行打つだけ。公式の答えを一つだけ選びます。 |
| 15–22 | 免税カード → 出国チェックリストへのリンク | Tax-free is now a refund (Nov 2026). | 免税は今年11月から「あとで返金」に。 |
| 22–28 | 「collapsed, not breathing」→ 119 が即表示 | Emergencies skip the AI. | 緊急時は AI を待たずに 119 を出します。 |
| 28–38 | 「where can I throw away this trash」→ ゴミ箱カード → Bins near me → 分別表示 → コインロッカーの Plan B | Not a translator. The right service, then the next step. | 翻訳ではなく、正しいサービスへ。その先の手順まで。 |
| 38–48 | アレルギー選択 → 全画面 → 店員が「ありません」をタップ | Japanese you can show. Staff tap to answer. | 見せる日本語。店員さんはタップで答え、あなたには英語で見えます。 |
| 40–50 | 出国チェックリスト、残り日数 | 90 days to claim. We count for you. | 税関確認の期限、購入から90日を数えます。 |
| 50–55 | 韓国語の SOS 画面 | Your language. Works offline. | 母語で、電波がなくても。 |
| 55–65 | /compare の 69%→93% | Adaption-trained 4B model: 69% → 93%. Runs on a laptop. | Adaption で学習した小さなモデルが、ノートPCで動きます。 |
| 65–70 | ロゴ | Japan, decided. | 日本の困りごとは、一行で決まる。 |

注意：「69%→93%」は学習前（bf16）と学習後（Ollama 4bit）で量子化が違う。字幕では「学習後のモデルで93%」と言い切れる範囲に留める。
