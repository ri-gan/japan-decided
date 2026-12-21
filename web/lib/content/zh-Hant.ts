// Translation of en.ts. Keep keys, {placeholders}, digits, URLs and Japanese text identical.
// Text between *stars* is shown with emphasis: keep the stars around the matching words.
import type { ContentStrings } from "../strings/types";

export const zhHant: ContentStrings = {
  // ---- catalog cards, per id. title / first_step / source are the same text as data/catalog.json ----
  // (ids, links, Japanese lines and check dates stay in the JSON). Cards we wrote ourselves have no source.
  items: {
    vjw: {
      title: "開啟 Visit Japan Web",
      first_step: "開啟 Visit Japan Web，在入境審查和海關出示你的 QR 碼。",
      source: "日本數位廳",
    },
    connectivity: {
      title: "上網：Wi-Fi、SIM、eSIM",
      first_step: "查看 Wi-Fi、SIM 卡和隨身 Wi-Fi 租借的官方指南。",
      source: "日本國家旅遊局 (JNTO)",
    },
    airport_access: {
      title: "從機場到市區",
      first_step: "開啟官方機場交通指南，選擇你的機場。",
      source: "日本國家旅遊局 (JNTO)",
    },
    cash_atm: {
      title: "尋找附近的 ATM",
      first_step: "開啟地圖，前往最近的 ATM。",
      source: "Google 地圖",
    },
    route: {
      title: "查詢電車路線",
      first_step: "開啟地圖，輸入目的地即可查看路線。",
      source: "Google 地圖",
    },
    ic_card: {
      title: "購買或加值交通IC卡",
      first_step: "閱讀官方交通IC卡指南，然後使用車站的售票機。",
      source: "日本國家旅遊局 (JNTO)",
    },
    last_train: {
      title: "確認末班電車",
      first_step: "開啟地圖，輸入目的地，確認今晚的末班車時間。",
      source: "Google 地圖",
    },
    taxi: {
      title: "搭計程車",
      first_step: "把日文寫的目的地給司機看。",
      source: "日本國家旅遊局 (JNTO)",
    },
    lost_on_train: {
      title: "東西忘在電車上",
      first_step: "到最近的車站，把這則訊息給站務人員看。",
    },
    food_search: {
      title: "尋找附近的餐廳",
      first_step: "開啟地圖，選一家你附近的餐廳。",
      source: "Google 地圖",
    },
    ticket_machine: {
      title: "餐券機求助",
      first_step: "把這則訊息給餐廳店員看。",
    },
    allergy: {
      title: "告訴店員你的過敏原",
      first_step: "點餐前把這則訊息給店員看。",
    },
    diet: {
      title: "素食、純素或清真",
      first_step: "點餐前把這則訊息給店員看。",
      source: "日本國家旅遊局 (JNTO)",
    },
    restaurant_manners: {
      title: "日本的餐廳禮儀",
      first_step: "閱讀在日本外出用餐的官方指南。",
      source: "日本國家旅遊局 (JNTO)",
    },
    taxfree_refund: {
      title: "免稅已改為退稅",
      first_step: "在店內付稅並保留收據。90天內、離境前於機場辦理海關查驗，之後由店家退還稅金。",
      source: "日本觀光廳 (MLIT)",
    },
    card_declined: {
      title: "卡片刷不過",
      first_step: "換一張卡試試，或到 ATM 提領現金。",
      source: "日本國家旅遊局 (JNTO)",
    },
    coin_locker: {
      title: "寄放行李",
      first_step: "開啟 Coin Locker Navi 並允許定位，即可查看附近的置物櫃和行李寄放處（日文網站）。",
      source: "Coin Locker Navi",
    },
    luggage_delivery: {
      title: "先寄送行李",
      first_step: "尋找 Hands-Free Travel 櫃台，或詢問飯店櫃台。",
      source: "日本國家旅遊局 (JNTO)",
    },
    trash: {
      title: "附近沒有垃圾桶",
      first_step: "垃圾桶通常設在便利商店和車站。開啟地圖尋找最近的垃圾桶。",
      source: "Google 地圖",
    },
    trash_sorting: {
      title: "詢問垃圾怎麼分類",
      first_step: "把這則訊息給房東或飯店人員看。",
    },
    toilet: {
      title: "尋找附近的廁所",
      first_step: "開啟 Toilet Search，可搜尋附近的廁所，並依無障礙、尿布台等條件篩選。",
      source: "Toilet Search（App Store）",
      alt_source: "Google 地圖",
    },
    onsen: {
      title: "溫泉規則與刺青",
      first_step: "進入浴池前，先閱讀官方溫泉指南。",
      source: "日本國家旅遊局 (JNTO)",
    },
    smoking: {
      title: "尋找吸菸區",
      first_step: "開啟地圖，前往最近的吸菸區。",
      source: "Google 地圖",
    },
    etiquette: {
      title: "神社與電車上的禮儀",
      first_step: "閱讀官方的「該做與不該做」清單。",
      source: "日本國家旅遊局 (JNTO)",
    },
    hotline: {
      title: "撥打旅客熱線",
      first_step: "撥打訪日旅客熱線 (Japan Visitor Hotline)，24小時提供英語服務。",
      source: "日本國家旅遊局 (JNTO)",
    },
    medical_find: {
      title: "尋找醫院或診所",
      first_step: "依地區和語言搜尋官方的醫療機構清單。",
      source: "日本國家旅遊局 (JNTO)",
    },
    pharmacy: {
      title: "在藥局說明症狀",
      first_step: "把這則訊息給藥師看。",
      source: "Google 地圖",
    },
    lost_item: {
      title: "申報遺失物",
      first_step: "到最近的派出所（交番），出示這則訊息。",
      source: "日本國家旅遊局 (JNTO)",
    },
    theft: {
      title: "遭竊報案",
      first_step: "到最近的派出所（交番），出示這則訊息。",
      source: "日本國家旅遊局 (JNTO)",
    },
    embassy: {
      title: "護照遺失：聯絡本國大使館",
      first_step: "在官方清單中找到本國大使館並聯絡。",
      source: "日本觀光廳（Safety tips 網站）",
    },
    safety_tips: {
      title: "接收官方災害警報",
      first_step: "安裝官方的 Safety tips App，接收警報和避難資訊。",
      source: "日本觀光廳（Safety tips 網站）",
    },
    typhoon: {
      title: "確認交通異動",
      first_step: "到官方的安全旅遊頁面確認電車和航班狀況。",
      source: "日本國家旅遊局 (JNTO)",
    },
    heat: {
      title: "因高溫感到不舒服",
      first_step: "開啟給身體不適旅客的官方指南。",
      source: "日本國家旅遊局 (JNTO)",
    },
    taxfree_airport: {
      title: "在機場辦理退稅",
      first_step: "託運行李前，帶著所有購買的商品到免稅自助機台掃描護照。",
      source: "日本觀光廳 (MLIT)",
    },
    airport_time: {
      title: "何時該到機場",
      first_step: "確認航空公司的報到截止時間，並為退稅預留額外時間。",
    },
    departure_tax: {
      title: "出境稅：3,000日圓",
      first_step: "自2026年7月1日起，每次離開日本的出境稅為3,000日圓。",
      source: "日本國家旅遊局 (JNTO)",
    },
    leftover_cash: {
      title: "用完剩下的日圓",
      first_step: "在機場商店把硬幣花掉，或到機場櫃台兌換紙鈔。",
    },
    call_119: {
      title: "叫救護車或消防車",
      first_step: "立即撥打下方的號碼。",
      source: "日本消防廳 (FDMA)",
    },
    call_110: {
      title: "報警",
      first_step: "立即撥打下方的號碼。",
    },
    fallback: {
      title: "洽詢訪日旅客熱線",
      first_step: "撥打訪日旅客熱線 (Japan Visitor Hotline)，24小時提供英語協助。",
      source: "日本國家旅遊局 (JNTO)",
    },
    express_ticket: {
      title: "特急券和座位券",
      first_step: "閱讀新幹線官方指南。搭乘特急列車需要另買特急券。",
    },
    bus: {
      title: "搭乘當地公車",
      first_step: "閱讀日本公車搭乘方式的官方指南。",
    },
    hotel_help: {
      title: "問櫃台怎麼用",
      first_step: "把這則訊息給飯店櫃台看。",
    },
    menu_help: {
      title: "看不懂菜單",
      first_step: "把這則訊息給店員看。",
    },
    ask_staff: {
      title: "問店員一個小問題",
      first_step: "選好要問的，給店員看。",
    },
    waiting_list: {
      title: "登記候位名單",
      first_step: "把這則訊息給門口的店員看。",
    },
    phone_booking: {
      title: "請飯店幫忙打電話",
      first_step: "把這則訊息給飯店櫃台看。",
    },
  },
  // ---- topics, urgency, constraints ----
  categories: {
    arrival: { label: "抵達", blurb: "入境、SIM 卡、現金" },
    transport: { label: "交通", blurb: "電車、交通IC卡、計程車" },
    food: { label: "飲食", blurb: "點餐、過敏、飲食限制" },
    shop_money: { label: "購物與金錢", blurb: "退稅、卡片" },
    manners: { label: "禮儀與日常", blurb: "垃圾、廁所、溫泉" },
    health_trouble: { label: "健康與突發狀況", blurb: "診所、遭竊、遺失" },
    disaster: { label: "災害與天氣", blurb: "地震、颱風、高溫" },
    departure: { label: "離開日本", blurb: "退稅、機場、出境稅" },
    emergency: { label: "緊急情況" },
    none: { label: "其他" },
  },
  urgency: {
    low: "不急",
    medium: "盡快",
    high: "很急",
    emergency: "緊急情況",
  },
  constraints: {
    stroller: "推嬰兒車",
    wheelchair: "輪椅",
    open_now: "需要現在有營業",
    cash_only: "只有現金",
    no_japanese: "不會日語",
    child: "帶著小孩",
  },

  // ---- what happens after the first step, per card id ----
  next: {
    vjw: ["沒有 QR 碼？機場備有紙本表格。"],
    connectivity: ["機場櫃台可租借隨身 Wi-Fi，也販售 SIM 卡。", "車站和便利商店常有免費 Wi-Fi。"],
    airport_access: ["在機場櫃台買票，或用交通IC卡刷卡進站。"],
    cash_atm: ["7-Eleven 和日本郵局的 ATM 通常接受海外發行的卡片。"],
    route: ["用交通IC卡付款，就不必使用售票機。"],
    ic_card: [
      "在車站機器加值通常只收現金。",
      "進站和出站時都要在閘門感應卡片。",
      "被閘門擋住？出站前先到補票機（精算機）加值。",
    ],
    last_train: ["末班電車往往比你預期的早，而且非常擁擠。請提早到月台。"],
    taxi: [
      "後車門會自動開關。不要拉門。",
      "許多計程車接受信用卡和交通IC卡。不確定的話請在上車前詢問。",
    ],
    lost_on_train: [
      "告訴他們路線、方向、時間，以及你搭的是哪一節車廂。",
      "今天沒找到？物品通常會送到該路線的失物招領處，之後再送到警察局。",
    ],
    ticket_machine: ["把餐券交給店員，或放在櫃台上。", "等待餐點。不需要再付一次錢。"],
    allergy: ["指出螢幕上的過敏原。店員可能會查看成分表。", "如果他們不確定，請改點別的料理。"],
    card_declined: ["7-Eleven 和日本郵局的 ATM 通常接受海外發行的卡片。"],
    coin_locker: [
      "放入行李、關上門，用硬幣或交通IC卡付款。",
      "保留收據或密碼，開置物櫃時會用到。",
      "大車站的置物櫃很早就會全滿。",
    ],
    luggage_delivery: [
      "在託運單上填寫飯店或機場的地址。",
      "通常隔天或更晚才會送達。今晚需要的東西請留在身邊。",
    ],
    trash: ["垃圾桶依種類區分。請看下方的標示。", "完全找不到垃圾桶？請帶回飯店。"],
    toilet: ["用下方所列的面板按鈕沖水。不要按「呼出」（呼叫）。", "許多車站和便利商店都有免費廁所。"],
    onsen: [
      "入浴前先坐在淋浴區把全身洗乾淨。",
      "毛巾和頭髮不要碰到水。",
      "有刺青？請先確認該浴場的規定。有些提供私人浴池。",
    ],
    medical_find: ["請帶護照、保險資料和你正在服用的藥物。", "通常在離開前於櫃台付費。"],
    pharmacy: ["告訴他們你的過敏情況和正在服用的其他藥物。", "在日本，有些藥需要醫師處方。"],
    lost_item: ["警察會和你一起填寫遺失物申報單。", "請保留報案編號，供保險使用。"],
    theft: ["警察會和你一起製作報案紀錄。", "請保留報案編號。保險公司會向你索取。"],
    embassy: [
      "先到派出所申報遺失，並保留報案編號。",
      "帶照片和任何身分證件到大使館辦理緊急旅行證件。",
    ],
    safety_tips: ["開啟通知，才收得到警報。", "收到警報時，請聽從工作人員和當地廣播的指示。"],
    typhoon: ["也請確認航空公司的航班狀況。", "暴風雨通過期間請待在室內。"],
    heat: ["到涼爽的地方，喝水並休息。", "意識不清或無法喝水？請撥打 119。"],
    express_ticket: ["快速和急行列車一般只需普通車票。", "不確定的話，上車前把這句日文給車站人員看。"],
    bus: ["大城市通常從前門上車，付固定票價。", "其他地方從中門上車並抽整理券，下車時在前面付款。", "到站前按下車鈴。"],
    hotel_help: ["指著遙控器或面板，或給他們看照片。"],
    menu_help: ["指著圖片菜單或螢幕上的餐點。"],
    ask_staff: ["店員可以在全螢幕上點選回答。"],
    waiting_list: ["用英文字母寫名字和人數。", "在附近等，會依序叫名字。"],
    phone_booking: ["準備好店名、日期、時間和人數。"],
  },

  // ---- the next card to try when the first step does not work, per card id ----
  planB: {
    coin_locker: "置物櫃全滿？改把行李先寄過去。",
    trash: "不確定該丟哪個垃圾桶？詢問怎麼分類。",
    last_train: "沒趕上？搭計程車。",
    card_declined: "改用現金？尋找 ATM。",
    food_search: "素食、純素或清真？",
    ticket_machine: "有食物過敏？",
    lost_on_train: "沒找到？申報遺失物。",
    medical_find: "只需要買藥？",
    pharmacy: "感覺更不舒服？尋找診所。",
  },

  // ---- signs on the spot: meaning of each Japanese label, same order as SIGNS[...].rows in lib/signs.ts ----
  signs: {
    toilet: {
      title: "馬桶面板上的按鈕",
      rows: ["沖水", "沖水（大）", "沖水（小）", "臀部清洗", "前側清洗", "停止", "緊急呼叫，不是沖水", "無障礙廁所"],
    },
    trash: {
      title: "垃圾桶上的標示",
      rows: ["可燃", "不可燃", "罐類", "玻璃瓶", "寶特瓶（PET）", "塑膠包裝"],
    },
    coin_locker: {
      title: "置物櫃面板上的文字",
      rows: ["空櫃", "使用中", "小 · 中 · 大", "用交通IC卡付款", "密碼", "取出行李"],
    },
    ticket_machine: {
      title: "餐券機上的文字",
      rows: ["餐券", "普通份量", "大份", "加料", "取消", "找零", "只收現金"],
    },
  },

  // ---- meaning of each card's Japanese line (show_ja in data/catalog.json), per card id ----
  show: {
    connectivity: "哪裡可以買到 SIM 卡或 Wi-Fi 分享器？",
    cash_atm: "哪裡有接受海外發行卡片的 ATM？",
    route: "我想去這裡。該搭哪一班電車？",
    ic_card: "我想買交通IC卡。哪裡可以買到？",
    last_train: "末班電車是幾點？",
    taxi: "請載我到這裡。",
    lost_on_train: "我把東西忘在電車上了。可以幫我找嗎？",
    ticket_machine: "我不知道怎麼買餐券。可以教我嗎？",
    allergy: "我有食物過敏。有不含這種食材的料理嗎？",
    diet: "我不能吃肉和魚。有我能吃的東西嗎？",
    taxfree_refund: "麻煩幫我辦理免稅手續。",
    card_declined: "這張卡可以用嗎？有其他付款方式嗎？",
    coin_locker: "投幣式置物櫃在哪裡？",
    luggage_delivery: "我想把這件行李寄到我的飯店。",
    trash: "哪裡有垃圾桶？",
    trash_sorting: "可以告訴我垃圾怎麼分類嗎？",
    toilet: "廁所在哪裡？",
    onsen: "我有刺青。可以使用浴池嗎？",
    smoking: "吸菸區在哪裡？",
    medical_find: "我需要去醫院。可以告訴我附近的醫院嗎？",
    pharmacy: "我身體不舒服。可以依我的症狀推薦藥品嗎？",
    lost_item: "我遺失了東西。可以幫我確認有沒有人送來嗎？",
    theft: "我的東西被偷了。我想申報失竊。",
    embassy: "我的護照遺失了。我想申報遺失。",
    typhoon: "這班電車有行駛嗎？",
    heat: "我熱到身體不舒服。有可以休息的地方嗎？",
    taxfree_airport: "免稅自助機台在哪裡？",
    leftover_cash: "可以用現金付一部分，剩下的刷卡嗎？",
    express_ticket: "搭乘這班列車需要特急券嗎？",
    bus: "這班公車有到這裡嗎？",
    hotel_help: "我不會用房間裡的設備，可以教我一下嗎？",
    menu_help: "有附圖片或英文的菜單嗎？有什麼推薦的？",
    ask_staff: "這個會辣嗎？",
    waiting_list: "是寫名字候位嗎？要等多久？",
    phone_booking: "可以幫我打電話給這家店訂位嗎？",
  },

  // ---- meaning of the SOS lines, same order as SOS_PHRASES in lib/phrases.ts ----
  sos: [
    "請叫救護車。",
    "請叫警察。",
    "請幫幫我。",
    "我不會說日語。有人會說英語嗎？",
    "請告訴我這裡的地址。",
  ],

  // ---- phrase builders: the traveller's side of the allergy, diet and taxi lines ----
  allergens: {
    peanut: "花生",
    shrimp: "蝦",
    crab: "螃蟹",
    walnut: "核桃",
    cashew: "腰果",
    wheat: "小麥",
    buckwheat: "蕎麥（蕎麥麵）",
    egg: "蛋",
    milk: "乳製品",
    soy: "大豆",
    sesame: "芝麻",
    fish: "魚",
    shellfish: "貝類",
  },
  diets: {
    vegetarian: { label: "素食", meaning: "我不能吃肉和魚。" },
    vegan: { label: "純素", meaning: "我不能吃肉、魚、蛋和乳製品。" },
    halal: { label: "清真", meaning: "我不能吃豬肉和任何含酒精的東西。" },
  },
  symptoms: {
    fever: "發燒",
    cough: "咳嗽",
    throat: "喉嚨痛",
    headache: "頭痛",
    stomach: "肚子痛",
    diarrhea: "腹瀉",
    nausea: "噁心",
    dizzy: "頭暈",
    rash: "皮疹",
    tooth: "牙痛",
    injury: "受傷",
  },
  since: {
    today: "從今天開始的。",
    yesterday: "從昨天開始的。",
    days: "從 2〜3 天前開始的。",
    week: "從 1 週多以前開始的。",
  },
  sinceChip: {
    today: "今天",
    yesterday: "昨天",
    days: "2〜3 天前",
    week: "1 週以上",
  },
  lostWhat: {
    wallet: "錢包",
    phone: "手機",
    bag: "包包",
    umbrella: "雨傘",
    passport: "護照",
    camera: "相機",
    keys: "鑰匙",
    ic: "交通 IC 卡",
  },
  lostColor: {
    black: "黑色",
    white: "白色",
    red: "紅色",
    blue: "藍色",
    brown: "咖啡色",
    silver: "銀色",
  },
  lostWhen: {
    hour: "約 1 小時前",
    morning: "今天早上",
    today: "今天",
    yesterday: "昨天",
  },
  lostWhere: {
    train: "電車",
    taxi: "計程車",
    shop: "店裡",
    street: "路上",
  },
  lostGo: {
    train: "給車站人員看。知道的話也告訴他們路線、方向和車廂號。",
    taxi: "打電話給收據上的計程車公司，或在派出所（交番）出示。",
    shop: "給店員看。",
    street: "在最近的派出所（交番）出示。",
  },
  askStaff: {
    spicy: "這個會辣嗎？",
    receipt: "請給我收據。",
    hold: "可以幫我保留這個嗎？",
    tryOn: "可以試穿嗎？",
    bag: "不需要袋子。",
  },
  phrase: {
    // put between the allergens in {list}, and between two sentences of one line
    listSeparator: "、",
    sentenceSeparator: "",
    allergy: "我對{list}過敏。",
    allergySevere: "即使少量也有危險。",
    allergyAsk: "有不含這些食材的料理嗎？",
    dietAsk: "有我能吃的東西嗎？",
    symptoms: "我有{list}。",
    chronic: "我有慢性病。",
    meds: "我平常有在吃藥。",
    askPharmacy: "可以推薦適合的藥嗎？",
    askDoctor: "我想看醫生。",
    lostThing: "{item}",
    lostThingColor: "{color}的{item}",
    lost: "我{when}{where}弄丟了{thing}。可以幫我查一下有沒有人送來嗎？",
    lostAt: {
      train: "在電車上",
      taxi: "在計程車上",
      shop: "在店裡",
      street: "在路上",
    },
    lostWhenText: {
      hour: "約 1 小時前",
      morning: "今天早上",
      today: "今天",
      yesterday: "昨天",
    },
  },
  // what the staff's tap answers mean (STAFF_REPLIES in lib/phrases.ts)
  staffReplies: {
    yes: "是",
    no: "不是",
    wait: "請稍等一下",
    there: "在那邊（看對方手指的方向）",
    none: "我們沒有",
    unknown: "我不知道",
  },

  // ---- home: "What changed this year" rows (links are in app/page.tsx, same order) ----
  changed: [
    { k: "11月", t: "免稅已改為退稅", d: "在店內付稅；在機場接受海關查驗" },
    { k: "7月", t: "出境稅為 ¥3,000", d: "每次離開日本時" },
    { k: "→", t: "快要離開了？檢查清單", d: "步驟 + 每筆購物的90天倒數" },
  ],

  // ---- leaving checklist: every line is taken from the official pages linked on that screen ----
  leaving: [
    {
      title: "購物時",
      when: "2026年11月1日起的購物",
      steps: {
        pay: { title: "現在要在店內付稅", body: "免稅店收取全額。海關查驗你的商品後，稅金會由店家退還給你。" },
        min: { title: "未稅金額5,000日圓以上", body: "每家店、每天計算。請保留每一張收據。" },
        carry: { title: "商品和收據放在隨身行李", body: "你必須在機場出示收據上的所有商品。託運的行李無法再取出。" },
        use: { title: "消耗品先不要開封或食用", body: "在海關查驗前使用過的食品、飲料、化妝品和藥品不予退稅。請告知海關櫃台。" },
      },
    },
    {
      title: "在機場",
      when: "購買後90天內",
      steps: {
        kiosk: { title: "託運行李前先到免稅自助機台", body: "帶著所有購買的商品掃描護照。請在託運行李前辦理。" },
        result: { title: "綠色＝完成。紅色＝海關櫃台", body: "如果畫面顯示紅色，請帶著商品和收據到海關櫃台。" },
        vjw: { title: "或用 Visit Japan Web 線上辦理", body: "在成田、羽田、關西、中部、福岡、新千歲和那霸，於安檢前辦理。" },
        transfer: { title: "先搭國內線？", body: "請在你最後離開日本的機場接受海關查驗。" },
        time: { title: "預留額外時間", body: "排隊可能很久，錯過航班不會獲得賠償。" },
      },
    },
    {
      title: "海關查驗後",
      when: "搭機前後",
      steps: {
        refund: { title: "店家會退還稅金給你", body: "海關會把紀錄傳給店家。如果沒有收到退稅款，請聯絡免稅店，而不是機場。" },
        deptax: { title: "出境稅：3,000日圓", body: "自2026年7月1日起，每次離開日本時收取。" },
        yen: { title: "用完剩下的硬幣", body: "搭機前在機場花掉。" },
      },
    },
  ],

  // ---- "How it works" page ----
  how: {
    title: "系統如何決定",
    intro: "旅客需要的資訊早已存在於官方網站上。缺少的只是那一步：該開啟*哪一個*。所以 AI 只負責選擇，絕不撰寫事實。",
    layers: [
      {
        title: "固定規則層",
        body: "針對危及生命的情況、暴力和地震的比對規則。立即加上 119 / 110 / 警報按鈕。絕不等待 AI，也絕不隱藏 AI 的卡片。",
        tag: "0 毫秒",
      },
      {
        title: "用 Adaption 訓練的路由模型",
        body: "Qwen3-4B-Base + 來自 AutoScientist 的 LoRA，4-bit，用 Ollama 在筆電上執行。不撰寫回答，只回傳一個 JSON 物件：哪項服務、多緊急、有哪些限制條件。",
        tag: "約 1.2 秒",
      },
      {
        title: "驗證層",
        body: "必須是有效的 JSON，服務必須存在於目錄中，一句話摘要不含數字且最多15個單字。其他一律捨棄，改由你從主題中選擇。",
        tag: "會拒絕，絕不猜測",
      },
      {
        title: "收錄 {count} 項官方服務的目錄",
        body: "每個連結都已確認（2026-12-18 為 HTTP 200）。電話號碼寫在程式碼中，絕不出自模型輸出。出示給工作人員的日文句子是固定文字，絕非生成。",
        tag: "唯一的事實來源",
      },
    ],
    trainedTitle: "用 Adaption 訓練",
    data: [
      { k: "資料設計", v: "40個目的地 × 6種寫法（平實、不通順的英語、間接、附帶限制條件、兩個問題、誘餌）。緊急程度來自固定的對照表，而非主觀判斷。" },
      { k: "Adaptive Data", v: "匯入並評分1,956筆資料。提示詞逐字保留（模型必須處理真實而雜亂的輸入）。" },
      { k: "AutoScientist", v: "Tiny（10B 以下）、Qwen3-4B-Base、LoRA。搜尋結果定為 r=32、alpha=64、lr 1.5e-4、4 epochs。" },
      { k: "測試", v: "{count} 則訓練中從未見過的訊息，由腳本評分。" },
    ],
    compareLink: "用真實訊息看訓練前後",
    afterTitle: "開啟連結之後",
    afterIntro: "40張卡片中有33張會直接開啟官方或專用的服務。接著卡片會在現場繼續幫忙：",
    after: [
      { t: "接下來會怎樣", d: "第一步之後的步驟，共25張卡片提供" },
      { t: "標示的意思", d: "馬桶面板、垃圾桶標示、置物櫃、餐券機：解讀28個詞" },
      { t: "如果行不通", d: "下一張已驗證的卡片，點一下就到" },
      { t: "現在", d: "深夜：末班電車、計程車、24小時熱線" },
      { t: "我的卡片", d: "飯店地址、過敏、飲食：填寫一次，點一下就能出示" },
      { t: "附近的垃圾桶", d: "依距離列出地圖上有標示的垃圾桶和便利商店（OpenStreetMap）" },
    ],
    privacyTitle: "隱私",
    privacy: "只有你的訊息和你的當地時間會傳送給路由模型，而它可以在同一台機器上執行。不需要帳號。你的位置只在你點選「附近的垃圾桶」時使用，僅用於那一次 OpenStreetMap 搜尋。我的卡片、已收藏的卡片和最近的問題都留在你的瀏覽器中。",
  },

  // ---- before/after page: text for data/compare.json (numbers stay in the JSON; same order) ----
  compare: {
    metrics: ["目的地正確", "模型辨識出的緊急情況", "2026 稅務規定", "回答時間（中位數）"],
    tags: ["2026 免稅規定", "緊急情況", "緊急情況", "緊急情況"],
    urgency: { low: "低", medium: "中", high: "高", emergency: "緊急情況" },
    trainedModel: "Qwen3-4B-Base + Adaption LoRA（4-bit、Ollama：示範所用的配置）",
    note: "訓練後：Ollama 中的 4-bit 模型，與示範相同的配置（Apple Silicon Mac，2026-12-18）。訓練前：同一台 Mac 上未經訓練的 bf16 基礎模型。固定規則層也會自行攔截緊急情況，不必等待模型。",
  },

  // ---- browser tab titles and descriptions ----
  meta: {
    home: { description: "在日本遇到麻煩？輸入一句話。找到能解決問題的那一項官方服務，以及可出示給工作人員的日文句子。" },
    share: { description: "輸入一句話，就能得到對應的官方服務、可出示給工作人員的日文句子，以及離線也能用的 SOS 畫面。" },
    saved: { title: "已收藏的卡片", description: "你收藏的卡片，存在這台裝置上。" },
    leaving: { title: "離開日本前的檢查清單", description: "2026年11月1日起的免稅退稅步驟，以及90天的海關倒數。" },
    how: { title: "運作原理", description: "固定的緊急情況規則、用 Adaption 訓練的 4B 路由模型、驗證，以及已驗證的目錄。模型只挑選，絕不撰寫。" },
    catalog: { title: "所有服務", description: "App 可以挑選的每一項官方服務。" },
    compare: { title: "訓練前與訓練後", description: "同一個 4B 模型在 Adaption 訓練前後的並排比較。" },
    sos: { title: "緊急情況 — 119、110", description: "撥打 119 或 110，並把日文給周圍的人看。離線也能用。" },
  },
};
