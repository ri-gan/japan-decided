# 紹介動画（30〜90秒）の台本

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
