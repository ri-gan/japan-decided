// Translation of en.ts. Keep keys, {placeholders}, digits, URLs and Japanese text identical.
// Text between *stars* is shown with emphasis: keep the stars around the matching words.
import type { ContentStrings } from "../strings/types";

export const ja: ContentStrings = {
  // ---- catalog cards, per id. title / first_step / source are the same text as data/catalog.json ----
  // (ids, links, Japanese lines and check dates stay in the JSON). Cards we wrote ourselves have no source.
  items: {
    vjw: {
      title: "Visit Japan Web を開く",
      first_step: "Visit Japan Web を開き、入国審査と税関で QR コードを見せます。",
      source: "デジタル庁",
    },
    connectivity: {
      title: "ネットにつなぐ：Wi-Fi、SIM、eSIM",
      first_step: "Wi-Fi、SIM カード、ポケット Wi-Fi レンタルの公式ガイドを確認します。",
      source: "日本政府観光局 (JNTO)",
    },
    airport_access: {
      title: "空港から市内へ行く",
      first_step: "公式の空港アクセスガイドを開き、利用する空港を選びます。",
      source: "日本政府観光局 (JNTO)",
    },
    cash_atm: {
      title: "近くの ATM を探す",
      first_step: "地図を開き、最寄りの ATM へ行きます。",
      source: "Google マップ",
    },
    route: {
      title: "電車での行き方を調べる",
      first_step: "地図を開き、目的地を入力して経路を確認します。",
      source: "Google マップ",
    },
    ic_card: {
      title: "交通系ICカードを買う・チャージする",
      first_step: "公式の交通系ICカードガイドを読み、駅の券売機を使います。",
      source: "日本政府観光局 (JNTO)",
    },
    last_train: {
      title: "終電を確認する",
      first_step: "地図を開き、目的地を入力して、今夜の最終出発時刻を確認します。",
      source: "Google マップ",
    },
    taxi: {
      title: "タクシーに乗る",
      first_step: "日本語で書いた目的地を運転手に見せます。",
      source: "日本政府観光局 (JNTO)",
    },
    lost_on_train: {
      title: "電車に忘れ物をした",
      first_step: "最寄りの駅で、このメッセージを駅員に見せます。",
    },
    food_search: {
      title: "近くの飲食店を探す",
      first_step: "地図を開き、近くの飲食店を選びます。",
      source: "Google マップ",
    },
    ticket_machine: {
      title: "食券機の使い方を聞く",
      first_step: "このメッセージを店のスタッフに見せます。",
    },
    allergy: {
      title: "アレルギーをスタッフに伝える",
      first_step: "注文の前に、このメッセージをスタッフに見せます。",
    },
    diet: {
      title: "ベジタリアン、ヴィーガン、ハラール",
      first_step: "注文の前に、このメッセージをスタッフに見せます。",
      source: "日本政府観光局 (JNTO)",
    },
    restaurant_manners: {
      title: "日本の飲食店でのマナー",
      first_step: "日本での外食についての公式ガイドを読みます。",
      source: "日本政府観光局 (JNTO)",
    },
    taxfree_refund: {
      title: "免税は返金方式になりました",
      first_step: "店で消費税を払い、レシートを保管します。90日以内に、出国前に空港で税関の確認を受けます。その後、店が消費税を返金します。",
      source: "観光庁（国土交通省）",
    },
    card_declined: {
      title: "カードが使えない",
      first_step: "別のカードを試すか、ATM で現金を引き出します。",
      source: "日本政府観光局 (JNTO)",
    },
    coin_locker: {
      title: "荷物を預ける",
      first_step: "コインロッカーなびを開き、位置情報を許可します。近くのロッカーと荷物預かり所が一覧で出ます（サイトは日本語）。",
      source: "コインロッカーなび",
    },
    luggage_delivery: {
      title: "荷物を先に送る",
      first_step: "手ぶら観光カウンターを探すか、ホテルのフロントに聞きます。",
      source: "日本政府観光局 (JNTO)",
    },
    trash: {
      title: "近くにごみ箱がない",
      first_step: "ごみ箱はたいていコンビニと駅にあります。地図を開いて最寄りの場所を探します。",
      source: "Google マップ",
    },
    trash_sorting: {
      title: "ごみの分け方を聞く",
      first_step: "このメッセージを宿泊先のホストかホテルのスタッフに見せます。",
    },
    toilet: {
      title: "近くのトイレを探す",
      first_step: "Toilet Search を開きます。近くのトイレを探せます。バリアフリーやおむつ替えなどで絞り込めます。",
      source: "Toilet Search（App Store）",
      alt_source: "Google マップ",
    },
    onsen: {
      title: "温泉のルールとタトゥー",
      first_step: "浴場に入る前に、公式の温泉ガイドを読みます。",
      source: "日本政府観光局 (JNTO)",
    },
    smoking: {
      title: "喫煙所を探す",
      first_step: "地図を開き、最寄りの喫煙所へ行きます。",
      source: "Google マップ",
    },
    etiquette: {
      title: "神社と電車でのマナー",
      first_step: "してよいこと、してはいけないことの公式一覧を読みます。",
      source: "日本政府観光局 (JNTO)",
    },
    hotline: {
      title: "訪日客向けホットラインに相談する",
      first_step: "Japan Visitor Hotline に電話します。24時間、英語で対応しています。",
      source: "日本政府観光局 (JNTO)",
    },
    medical_find: {
      title: "病院・診療所を探す",
      first_step: "公式の医療機関一覧を、地域と言語で検索します。",
      source: "日本政府観光局 (JNTO)",
    },
    pharmacy: {
      title: "薬局で症状を説明する",
      first_step: "このメッセージを薬剤師に見せます。",
      source: "Google マップ",
    },
    lost_item: {
      title: "落とし物を届け出る",
      first_step: "最寄りの交番へ行き、このメッセージを見せます。",
      source: "日本政府観光局 (JNTO)",
    },
    theft: {
      title: "盗難を届け出る",
      first_step: "最寄りの交番へ行き、このメッセージを見せます。",
      source: "日本政府観光局 (JNTO)",
    },
    embassy: {
      title: "パスポート紛失：大使館に連絡する",
      first_step: "公式の一覧で自国の大使館を探し、連絡します。",
      source: "観光庁（Safety tips サイト）",
    },
    safety_tips: {
      title: "公式の災害警報を受け取る",
      first_step: "公式アプリ Safety tips をインストールします。警報と避難情報が届きます。",
      source: "観光庁（Safety tips サイト）",
    },
    typhoon: {
      title: "交通の乱れを確認する",
      first_step: "公式の旅行安全情報ページで、電車と航空便の運行状況を確認します。",
      source: "日本政府観光局 (JNTO)",
    },
    heat: {
      title: "暑さで体調が悪い",
      first_step: "体調が悪い訪日客向けの公式ガイドを開きます。",
      source: "日本政府観光局 (JNTO)",
    },
    taxfree_airport: {
      title: "空港での免税の返金手続き",
      first_step: "手荷物を預ける前に、買ったものをすべて手元に用意し、免税手続きの端末でパスポートをスキャンします。",
      source: "観光庁（国土交通省）",
    },
    airport_time: {
      title: "空港に着く時刻の目安",
      first_step: "航空会社のチェックイン締め切り時刻を確認し、免税の返金手続きの時間に余裕を持たせます。",
    },
    departure_tax: {
      title: "出国税：3,000円",
      first_step: "2026年7月1日から、出国税は日本を出国するたびに3,000円かかります。",
      source: "日本政府観光局 (JNTO)",
    },
    leftover_cash: {
      title: "残った円を使い切る",
      first_step: "硬貨は空港の店で使い、紙幣は空港のカウンターで両替します。",
    },
    call_119: {
      title: "救急車・消防を呼ぶ",
      first_step: "今すぐ下の番号に電話してください。",
      source: "総務省消防庁",
    },
    call_110: {
      title: "警察を呼ぶ",
      first_step: "今すぐ下の番号に電話してください。",
    },
    fallback: {
      title: "Japan Visitor Hotline に相談する",
      first_step: "Japan Visitor Hotline に電話します。24時間、英語で相談できます。",
      source: "日本政府観光局 (JNTO)",
    },
    express_ticket: {
      title: "特急券と座席の券",
      first_step: "新幹線の公式ガイドを読みます。特急に乗るには特急券が別に要ります。",
    },
    bus: {
      title: "路線バスに乗る",
      first_step: "日本のバスの乗り方の公式ガイドを読みます。",
    },
    hotel_help: {
      title: "フロントに使い方を聞く",
      first_step: "このメッセージをホテルのフロントに見せます。",
    },
    menu_help: {
      title: "メニューが読めない",
      first_step: "このメッセージを店員に見せます。",
    },
    ask_staff: {
      title: "店員にちょっと聞く",
      first_step: "聞きたいことを選んで、店員に見せます。",
    },
    waiting_list: {
      title: "順番待ちの名簿に書く",
      first_step: "このメッセージを入口の店員に見せます。",
    },
    phone_booking: {
      title: "ホテルに電話を頼む",
      first_step: "このメッセージをホテルのフロントに見せます。",
    },
  },
  // ---- topics, urgency, constraints ----
  categories: {
    arrival: { label: "到着", blurb: "入国、SIM、現金" },
    transport: { label: "移動", blurb: "電車、交通系ICカード、タクシー" },
    food: { label: "食事", blurb: "注文、アレルギー、食事制限" },
    shop_money: { label: "買い物とお金", blurb: "免税の返金、カード" },
    manners: { label: "マナーと日常", blurb: "ごみ、トイレ、温泉" },
    health_trouble: { label: "健康とトラブル", blurb: "診療所、盗難、紛失" },
    disaster: { label: "災害と天気", blurb: "地震、台風、暑さ" },
    departure: { label: "出国", blurb: "返金、空港、税金" },
    emergency: { label: "緊急" },
    none: { label: "その他" },
  },
  urgency: {
    low: "急がない",
    medium: "早めに",
    high: "急ぎ",
    emergency: "緊急",
  },
  constraints: {
    stroller: "ベビーカーあり",
    wheelchair: "車いす",
    open_now: "今開いている所が必要",
    cash_only: "現金のみ",
    no_japanese: "日本語が話せない",
    child: "子ども連れ",
  },

  // ---- what happens after the first step, per card id ----
  next: {
    vjw: ["QR コードがない場合は、空港に紙の書類があります。"],
    connectivity: ["空港のカウンターでポケット Wi-Fi を借りられ、SIM カードも買えます。", "無料 Wi-Fi は多くの駅とコンビニにあります。"],
    airport_access: ["空港のカウンターで切符を買うか、交通系ICカードをタッチして入ります。"],
    cash_atm: ["7-Eleven と郵便局の ATM では、たいてい海外のカードを使えます。"],
    route: ["交通系ICカードで払えば、券売機を使わずに済みます。"],
    ic_card: [
      "駅の券売機でのチャージは、たいてい現金のみです。",
      "入るときと出るときに、カードを改札にタッチします。",
      "改札を通れなかったら、出口の手前にある精算機でチャージします。",
    ],
    last_train: ["終電は思ったより早いことが多く、とても混みます。早めにホームへ向かってください。"],
    taxi: [
      "後ろのドアは自動で開閉します。引かないでください。",
      "多くのタクシーでカードと交通系ICカードを使えます。分からなければ乗る前に聞いてください。",
    ],
    lost_on_train: [
      "路線、方向、時刻、乗っていた車両を伝えます。",
      "今日見つからない場合、忘れ物はたいていその路線の忘れ物取扱所に送られ、その後警察に送られます。",
    ],
    ticket_machine: ["食券をスタッフに渡すか、カウンターに置きます。", "料理を待ちます。もう一度払う必要はありません。"],
    allergy: ["画面のアレルゲンを指さします。スタッフが原材料表を確認することがあります。", "スタッフがはっきり分からない場合は、別の料理を選んでください。"],
    card_declined: ["7-Eleven と郵便局の ATM では、たいてい海外のカードを使えます。"],
    coin_locker: [
      "荷物を入れて扉を閉め、硬貨か交通系ICカードで払います。",
      "レシートか暗証番号を保管します。ロッカーを開けるときに必要です。",
      "大きな駅のロッカーは、早い時間に埋まります。",
    ],
    luggage_delivery: [
      "伝票にホテルか空港の住所を書きます。",
      "届くのはたいてい翌日以降です。今夜必要なものは手元に残してください。",
    ],
    trash: ["ごみ箱は種類ごとに分かれています。下の表示を確認してください。", "ごみ箱がまったくない場合は、ホテルに持ち帰ってください。"],
    toilet: ["下のパネルのボタンで流します。「呼出」は押さないでください。", "多くの駅とコンビニに無料のトイレがあります。"],
    onsen: [
      "湯船に入る前に、洗い場で全身を洗います。",
      "タオルと髪を湯につけないでください。",
      "タトゥーがある場合は、先にその浴場のルールを確認してください。貸切風呂がある所もあります。",
    ],
    medical_find: ["パスポート、保険の情報、服用中の薬を持って行きます。", "たいてい、帰る前に窓口で支払います。"],
    pharmacy: ["アレルギーと、服用中のほかの薬を伝えます。", "日本では医師の処方箋が必要な薬もあります。"],
    lost_item: ["警察官が一緒に遺失届を記入します。", "保険のために受理番号を控えておきます。"],
    theft: ["警察官が一緒に届出を作成します。", "受理番号を控えておきます。保険会社から求められます。"],
    embassy: [
      "先に交番で紛失を届け出て、受理番号を控えておきます。",
      "写真と、手元にある身分証明書を大使館に持って行き、緊急の渡航文書を申請します。",
    ],
    safety_tips: ["警報が届くように通知をオンにします。", "警報が届いたら、係員と現地の放送の指示に従ってください。"],
    typhoon: ["航空会社の運航状況も確認します。", "嵐が過ぎるまで屋内にいてください。"],
    heat: ["涼しい場所に移り、水を飲んで休みます。", "意識がはっきりしない、または水を飲めない場合は 119 に電話してください。"],
    express_ticket: ["快速や急行は、ふつうは乗車券だけで乗れます。", "迷ったら、乗る前に駅員にこの日本語を見せます。"],
    bus: ["大都市では、前から乗って決まった運賃を払うことが多いです。", "それ以外では中ほどのドアから乗って整理券を取り、降りるときに前で払います。", "降りる停留所の前で降車ボタンを押します。"],
    hotel_help: ["リモコンやパネルを指さすか、写真を見せます。"],
    menu_help: ["写真のメニューや画面の料理を指さします。"],
    ask_staff: ["店員は全画面の返事をタップして答えられます。"],
    waiting_list: ["名前をアルファベットで、人数と一緒に書きます。", "近くで待ちます。名前は順番に呼ばれます。"],
    phone_booking: ["店の名前、日付、時刻、人数を用意しておきます。"],
  },

  // ---- the next card to try when the first step does not work, per card id ----
  planB: {
    coin_locker: "ロッカーが全部埋まっていたら、代わりに荷物を先に送ります。",
    trash: "どのごみ箱か分からないときは、分け方を聞きます。",
    last_train: "乗り遅れたら、タクシーに乗ります。",
    card_declined: "代わりに現金が必要なら、ATM を探します。",
    food_search: "ベジタリアン、ヴィーガン、ハラールですか。",
    ticket_machine: "食物アレルギーがありますか。",
    lost_on_train: "見つからないときは、落とし物を届け出ます。",
    medical_find: "薬だけ必要ですか。",
    pharmacy: "悪化したら、診療所を探します。",
  },

  // ---- signs on the spot: meaning of each Japanese label, same order as SIGNS[...].rows in lib/signs.ts ----
  signs: {
    toilet: {
      title: "トイレのパネルのボタン",
      rows: ["水を流す", "多めに流す", "少なめに流す", "おしりを洗う", "前を洗う", "止める", "非常呼び出し。水は流れません", "バリアフリートイレ"],
    },
    trash: {
      title: "ごみ箱の表示",
      rows: ["可燃ごみ", "不燃ごみ", "缶", "ガラスびん", "ペットボトル", "プラスチック包装"],
    },
    coin_locker: {
      title: "ロッカーのパネルの表示",
      rows: ["空き", "使用中", "小・中・大", "交通系ICカードで払う", "暗証番号", "荷物を取り出す"],
    },
    ticket_machine: {
      title: "食券機の表示",
      rows: ["食券", "普通サイズ", "大盛り", "追加トッピング", "取り消し", "おつり", "現金のみ"],
    },
  },

  // ---- meaning of each card's Japanese line (show_ja in data/catalog.json), per card id ----
  show: {
    connectivity: "SIM カードか Wi-Fi ルーターはどこで買えますか。",
    cash_atm: "海外のカードを使える ATM はどこですか。",
    route: "ここに行きたいです。どの電車に乗ればいいですか。",
    ic_card: "交通系ICカードを買いたいです。どこで買えますか。",
    last_train: "終電は何時ですか。",
    taxi: "ここまでお願いします。",
    lost_on_train: "電車に忘れ物をしました。探していただけますか。",
    ticket_machine: "食券の買い方が分かりません。教えていただけますか。",
    allergy: "食物アレルギーがあります。この食材が入っていない料理はありますか。",
    diet: "肉と魚は食べられません。食べられるものはありますか。",
    taxfree_refund: "免税の手続きをお願いします。",
    card_declined: "このカードは使えますか。ほかの支払い方法はありますか。",
    coin_locker: "コインロッカーはどこですか。",
    luggage_delivery: "この荷物をホテルに送りたいです。",
    trash: "ごみ箱はどこですか。",
    trash_sorting: "ごみの分け方を教えていただけますか。",
    toilet: "トイレはどこですか。",
    onsen: "タトゥーがあります。お風呂に入ってもいいですか。",
    smoking: "喫煙所はどこですか。",
    medical_find: "病院に行きたいです。近くの病院を教えていただけますか。",
    pharmacy: "体調が悪いです。症状に合う薬をすすめていただけますか。",
    lost_item: "落とし物をしました。届いているか確認していただけますか。",
    theft: "盗難に遭いました。盗難届を出したいです。",
    embassy: "パスポートをなくしました。紛失届を出したいです。",
    typhoon: "この電車は動いていますか。",
    heat: "暑さで気分が悪いです。休める場所はありますか。",
    taxfree_airport: "免税手続きの端末はどこですか。",
    leftover_cash: "現金で払って、残りをカードで払えますか。",
    express_ticket: "この電車に乗るには、特急券が必要ですか？",
    bus: "このバスはここに行きますか？",
    hotel_help: "部屋の設備の使い方がわかりません。教えていただけますか？",
    menu_help: "写真付きか英語のメニューはありますか？おすすめは何ですか？",
    ask_staff: "これは辛いですか？",
    waiting_list: "名前を書いて待つのですか？どのくらい待ちますか？",
    phone_booking: "このお店に予約の電話をしていただけますか？",
  },

  // ---- meaning of the SOS lines, same order as SOS_PHRASES in lib/phrases.ts ----
  sos: [
    "救急車を呼んでください。",
    "警察を呼んでください。",
    "助けてください。",
    "日本語が話せません。英語を話せる人はいますか。",
    "ここの住所を教えてください。",
  ],

  // ---- phrase builders: the traveller's side of the allergy, diet and taxi lines ----
  allergens: {
    peanut: "ピーナッツ",
    shrimp: "えび",
    crab: "かに",
    walnut: "くるみ",
    cashew: "カシューナッツ",
    wheat: "小麦",
    buckwheat: "そば",
    egg: "卵",
    milk: "乳製品",
    soy: "大豆",
    sesame: "ごま",
    fish: "魚",
    shellfish: "貝類",
  },
  diets: {
    vegetarian: { label: "ベジタリアン", meaning: "肉と魚は食べられません。" },
    vegan: { label: "ヴィーガン", meaning: "肉、魚、卵、乳製品は食べられません。" },
    halal: { label: "ハラール", meaning: "豚肉と、アルコールを含むものは食べられません。" },
  },
  symptoms: {
    fever: "熱",
    cough: "咳",
    throat: "喉の痛み",
    headache: "頭痛",
    stomach: "腹痛",
    diarrhea: "下痢",
    nausea: "吐き気",
    dizzy: "めまい",
    rash: "発疹",
    tooth: "歯の痛み",
    injury: "けが",
  },
  since: {
    today: "今日からです。",
    yesterday: "昨日からです。",
    days: "2〜3日前からです。",
    week: "1週間以上前からです。",
  },
  sinceChip: {
    today: "今日",
    yesterday: "昨日",
    days: "2〜3日前",
    week: "1週間以上前",
  },
  lostWhat: {
    wallet: "財布",
    phone: "スマートフォン",
    bag: "かばん",
    umbrella: "傘",
    passport: "パスポート",
    camera: "カメラ",
    keys: "鍵",
    ic: "IC カード",
  },
  lostColor: {
    black: "黒",
    white: "白",
    red: "赤",
    blue: "青",
    brown: "茶色",
    silver: "銀色",
  },
  lostWhen: {
    hour: "1時間ほど前",
    morning: "今朝",
    today: "今日",
    yesterday: "昨日",
  },
  lostWhere: {
    train: "電車",
    taxi: "タクシー",
    shop: "お店",
    street: "道",
  },
  lostGo: {
    train: "駅員に見せます。分かれば路線・方向・号車も伝えます。",
    taxi: "領収書にあるタクシー会社に電話するか、交番で見せます。",
    shop: "お店の人に見せます。",
    street: "近くの交番で見せます。",
  },
  askStaff: {
    spicy: "これは辛いですか？",
    receipt: "領収書をください。",
    hold: "これを取り置きしていただけますか？",
    tryOn: "試着してもいいですか？",
    bag: "袋はいりません。",
  },
  phrase: {
    // put between the allergens in {list}, and between two sentences of one line
    listSeparator: "、",
    sentenceSeparator: "",
    allergy: "{list}のアレルギーがあります。",
    allergySevere: "少量でも危険です。",
    allergyAsk: "入っていない料理はありますか。",
    dietAsk: "食べられるものはありますか。",
    symptoms: "{list}があります。",
    chronic: "持病があります。",
    meds: "いつも飲んでいる薬があります。",
    askPharmacy: "合う薬を教えていただけますか？",
    askDoctor: "診察を受けたいです。",
    lostThing: "{item}",
    lostThingColor: "{color}の{item}",
    lost: "{when}{where}{thing}をなくしました。届いていないか調べていただけますか？",
    lostAt: {
      train: "電車で",
      taxi: "タクシーで",
      shop: "お店で",
      street: "道で",
    },
    lostWhenText: {
      hour: "1時間ほど前に",
      morning: "今朝",
      today: "今日",
      yesterday: "昨日",
    },
  },
  // what the staff's tap answers mean (STAFF_REPLIES in lib/phrases.ts)
  staffReplies: {
    yes: "はい",
    no: "いいえ",
    wait: "少しお待ちください",
    there: "あちらです（手の方向へ）",
    none: "ありません",
    unknown: "分かりません",
  },

  // ---- home: "What changed this year" rows (links are in app/page.tsx, same order) ----
  changed: [
    { k: "11月", t: "免税は返金方式になりました", d: "店で消費税を払い、空港で税関の確認" },
    { k: "7月", t: "出国税は3,000円", d: "日本を出国するたび" },
    { k: "→", t: "もうすぐ出国？チェックリスト", d: "手順と、購入ごとの90日カウントダウン" },
  ],

  // ---- leaving checklist: every line is taken from the official pages linked on that screen ----
  leaving: [
    {
      title: "買い物のとき",
      when: "2026年11月1日以降の購入",
      steps: {
        pay: { title: "今は店で消費税を払います", body: "免税店では全額を支払います。消費税は、税関が品物を確認した後に、店から返金されます。" },
        min: { title: "税抜き5,000円以上", body: "店ごと、一日ごと。レシートはすべて保管してください。" },
        carry: { title: "品物とレシートは機内持ち込みの荷物に入れる", body: "空港で、レシートにある品物をすべて見せる必要があります。預けた荷物は取り出せません。" },
        use: { title: "消耗品はまだ開けたり食べたりしない", body: "税関の確認の前に使った食品、飲料、化粧品、医薬品は返金されません。税関カウンターに申し出てください。" },
      },
    },
    {
      title: "空港で",
      when: "購入から90日以内",
      steps: {
        kiosk: { title: "手荷物を預ける前に免税手続きの端末へ", body: "買ったものをすべて手元に用意し、パスポートをスキャンします。荷物を預ける前に行ってください。" },
        result: { title: "緑＝完了。赤＝税関カウンターへ", body: "画面が赤の場合は、品物とレシートを税関カウンターに持って行きます。" },
        vjw: { title: "Visit Japan Web でオンラインでも可能", body: "成田、羽田、関西、中部、福岡、新千歳、那覇の各空港で、保安検査の前に。" },
        transfer: { title: "先に国内線に乗る場合", body: "最後に日本を出国する空港で、税関の確認を受けます。" },
        time: { title: "時間に余裕を持つ", body: "列が長くなることがあります。乗り遅れても補償はありません。" },
      },
    },
    {
      title: "税関の後",
      when: "搭乗の前と後",
      steps: {
        refund: { title: "店から返金されます", body: "税関が記録を店に渡します。返金が届かない場合は、空港ではなく免税店に連絡してください。" },
        deptax: { title: "出国税：3,000円", body: "2026年7月1日から、日本を出国するたびにかかります。" },
        yen: { title: "残った硬貨を使い切る", body: "搭乗前に空港で使います。" },
      },
    },
  ],

  // ---- "How it works" page ----
  how: {
    title: "選び方の仕組み",
    intro: "旅行者に必要な情報は、すでに公式サイトにあります。足りないのは、*どれ*を開くかを決める一手です。そのため AI は選ぶだけです。事実を自分で書くことは一切ありません。",
    layers: [
      {
        title: "固定のルール層",
        body: "命に関わる状況、暴力、地震のパターンです。119 / 110 / 警報のボタンをすぐに追加します。AI を待つことはなく、そのカードを隠すこともありません。",
        tag: "0 ミリ秒",
      },
      {
        title: "Adaption で学習した振り分けモデル",
        body: "Qwen3-4B-Base と AutoScientist の LoRA、4ビット。ノート PC の Ollama で動きます。答えの文は書きません。返すのは JSON オブジェクト一つで、どのサービスか、どのくらい緊急か、どんな制約があるかです。",
        tag: "約1.2秒",
      },
      {
        title: "検証層",
        body: "有効な JSON であること、サービスがカタログにあること、一行の要約に数字がなく15語以内であることが条件です。それ以外は破棄し、代わりに分野から選んでもらいます。",
        tag: "却下する。推測しない",
      },
      {
        title: "公式サービス {count} 件のカタログ",
        body: "リンクはすべて確認済みです（2026-12-18 に HTTP 200）。電話番号はコードに置き、モデルの出力には入れません。スタッフに見せる日本語は固定の文で、生成しません。",
        tag: "事実の唯一の出どころ",
      },
    ],
    trainedTitle: "Adaption で学習",
    data: [
      { k: "データ設計", v: "40の振り分け先 × 6種類の書き方（平易、崩れた英語、遠回し、制約つき、二つの問題、ひっかけ）。緊急度は固定の表で決め、主観では決めません。" },
      { k: "Adaptive Data", v: "1,956行を取り込み、採点しました。プロンプトは一語も変えていません（モデルは実際の乱れた入力を扱う必要があります）。" },
      { k: "AutoScientist", v: "Tiny（10B 未満）、Qwen3-4B-Base、LoRA。探索の結果は r=32、alpha=64、lr 1.5e-4、4エポックでした。" },
      { k: "テスト", v: "学習で一度も見ていないメッセージ {count} 件を、スクリプトで採点しました。" },
    ],
    compareLink: "実際のメッセージで学習前と学習後を見る",
    afterTitle: "リンクの後",
    afterIntro: "40枚のうち33枚のカードは、公式または専用のサービスを直接開きます。その後もカードがその場で役に立ちます。",
    after: [
      { t: "その後に起きること", d: "最初の手順の続きを、25枚のカードに" },
      { t: "表示の意味", d: "トイレのパネル、ごみ箱の表示、ロッカー、食券機：28語を解説" },
      { t: "うまくいかないとき", d: "次の確認済みカードを、タップ一回で" },
      { t: "いま", d: "深夜：終電、タクシー、24時間のホットライン" },
      { t: "マイカード", d: "ホテルの住所、アレルギー、食事制限：一度入力し、タップ一回で見せる" },
      { t: "近くのごみ箱", d: "地図に登録されたごみ箱とコンビニを距離順に（OpenStreetMap）" },
    ],
    privacyTitle: "プライバシー",
    privacy: "振り分けモデルに送るのは、メッセージと現地時刻だけです。振り分けモデルは同じ端末で動かせます。アカウントは不要です。位置情報は「近くのごみ箱」をタップしたときだけ、その一回の OpenStreetMap 検索に使います。マイカード、保存したカード、最近の質問はブラウザの中にとどまります。",
  },

  // ---- before/after page: text for data/compare.json (numbers stay in the JSON; same order) ----
  compare: {
    metrics: ["正しい振り分け先", "モデルが捉えた緊急事態", "2026年の税のルール", "回答時間（中央値）"],
    tags: ["2026年の免税ルール", "緊急", "緊急", "緊急"],
    urgency: { low: "低", medium: "中", high: "高", emergency: "緊急" },
    trainedModel: "Qwen3-4B-Base + Adaption LoRA（4ビット、Ollama：デモで使った構成）",
    note: "学習後：Ollama の4ビットモデルで、デモと同じ構成です（Apple Silicon Mac、2026-12-18）。学習前：未学習のベースモデルを、同じ Mac で bf16 で動かしました。固定のルール層は、モデルを待たずに単独でも緊急事態を捉えます。",
  },

  // ---- browser tab titles and descriptions ----
  meta: {
    home: { description: "日本で困ったら、一行入力。解決できる公式サービスを一つと、スタッフに見せる日本語を表示します。" },
    share: { description: "一行入力。公式サービスを一つ、スタッフに見せる日本語、オフラインで使える SOS 画面を表示します。" },
    saved: { title: "保存したカード", description: "この端末に保存したカード。" },
    leaving: { title: "出国チェックリスト", description: "2026年11月1日以降の免税の返金手順と、税関の確認までの90日カウントダウン。" },
    how: { title: "仕組み", description: "固定の緊急ルール、Adaption で学習した 4B の振り分けモデル、検証、確認済みのカタログ。モデルは選ぶだけで、書きません。" },
    catalog: { title: "すべてのサービス", description: "このアプリが選べる公式サービスの一覧。" },
    compare: { title: "学習前と学習後", description: "同じ 4B モデルの Adaption 学習前と学習後を並べて表示。" },
    sos: { title: "緊急：119、110", description: "119 または 110 に電話し、周りの人に日本語を見せます。オフラインで使えます。" },
  },
};
