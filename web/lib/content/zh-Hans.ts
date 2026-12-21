// Translation of en.ts. Keep keys, {placeholders}, digits, URLs and Japanese text identical.
// Text between *stars* is shown with emphasis: keep the stars around the matching words.
import type { ContentStrings } from "../strings/types";

export const zhHans: ContentStrings = {
  // ---- catalog cards, per id. title / first_step / source are the same text as data/catalog.json ----
  // (ids, links, Japanese lines and check dates stay in the JSON). Cards we wrote ourselves have no source.
  items: {
    vjw: {
      title: "打开 Visit Japan Web",
      first_step: "打开 Visit Japan Web，在入境审查和海关出示你的二维码。",
      source: "日本数字厅",
    },
    connectivity: {
      title: "上网：Wi-Fi、SIM、eSIM",
      first_step: "查看关于 Wi-Fi、SIM 卡和随身 Wi-Fi 租借的官方指南。",
      source: "日本国家旅游局 (JNTO)",
    },
    airport_access: {
      title: "从机场去市区",
      first_step: "打开官方的机场交通指南，选择你所在的机场。",
      source: "日本国家旅游局 (JNTO)",
    },
    cash_atm: {
      title: "查找附近的 ATM",
      first_step: "打开地图，前往最近的 ATM。",
      source: "Google 地图",
    },
    route: {
      title: "查电车路线",
      first_step: "打开地图，输入目的地查看路线。",
      source: "Google 地图",
    },
    ic_card: {
      title: "购买或充值交通IC卡",
      first_step: "先看官方的交通IC卡指南，再使用车站的售票机。",
      source: "日本国家旅游局 (JNTO)",
    },
    last_train: {
      title: "查末班车",
      first_step: "打开地图，输入目的地，查看今晚最后一班的发车时间。",
      source: "Google 地图",
    },
    taxi: {
      title: "打出租车",
      first_step: "把用日语写的目的地出示给司机。",
      source: "日本国家旅游局 (JNTO)",
    },
    lost_on_train: {
      title: "东西落在电车上了",
      first_step: "到最近的车站，把这段话出示给工作人员。",
    },
    food_search: {
      title: "查找附近的餐厅",
      first_step: "打开地图，选一家你附近的餐厅。",
      source: "Google 地图",
    },
    ticket_machine: {
      title: "餐券机求助",
      first_step: "把这段话出示给餐厅店员。",
    },
    allergy: {
      title: "告诉店员你的过敏情况",
      first_step: "点餐前把这段话出示给店员。",
    },
    diet: {
      title: "素食、纯素或清真",
      first_step: "点餐前把这段话出示给店员。",
      source: "日本国家旅游局 (JNTO)",
    },
    restaurant_manners: {
      title: "日本的餐厅礼仪",
      first_step: "阅读在日本外出就餐的官方指南。",
      source: "日本国家旅游局 (JNTO)",
    },
    taxfree_refund: {
      title: "免税现已改为退税",
      first_step: "在店里含税付款并保留收据。90天内，离境前在机场办理海关确认；之后由店铺退还税款。",
      source: "日本观光厅（国土交通省）",
    },
    card_declined: {
      title: "银行卡刷不了",
      first_step: "换一张卡试试，或在 ATM 取现金。",
      source: "日本国家旅游局 (JNTO)",
    },
    coin_locker: {
      title: "寄存行李",
      first_step: "打开 Coin Locker Navi 并允许定位。它会列出你附近的寄存柜和行李寄存处（网站为日语）。",
      source: "Coin Locker Navi",
    },
    luggage_delivery: {
      title: "提前寄送行李",
      first_step: "找 Hands-Free Travel 柜台，或询问酒店前台。",
      source: "日本国家旅游局 (JNTO)",
    },
    trash: {
      title: "附近没有垃圾桶",
      first_step: "垃圾桶通常在便利店和车站。打开地图查找最近的垃圾桶。",
      source: "Google 地图",
    },
    trash_sorting: {
      title: "询问垃圾怎么分类",
      first_step: "把这段话出示给房东或酒店工作人员。",
    },
    toilet: {
      title: "查找附近的厕所",
      first_step: "打开 Toilet Search。它能找到你附近的厕所，并可按无障碍、婴儿护理台等条件筛选。",
      source: "Toilet Search（App Store）",
      alt_source: "Google 地图",
    },
    onsen: {
      title: "温泉规定与纹身",
      first_step: "进浴池前先阅读官方的温泉指南。",
      source: "日本国家旅游局 (JNTO)",
    },
    smoking: {
      title: "查找吸烟区",
      first_step: "打开地图，前往最近的吸烟区。",
      source: "Google 地图",
    },
    etiquette: {
      title: "神社和电车上的礼仪",
      first_step: "阅读官方注意事项清单。",
      source: "日本国家旅游局 (JNTO)",
    },
    hotline: {
      title: "拨打访日游客热线",
      first_step: "拨打访日游客热线，24小时提供英语服务。",
      source: "日本国家旅游局 (JNTO)",
    },
    medical_find: {
      title: "查找医院或诊所",
      first_step: "在官方医疗机构名录中按地区和语言搜索。",
      source: "日本国家旅游局 (JNTO)",
    },
    pharmacy: {
      title: "在药店说明症状",
      first_step: "把这段话出示给药剂师。",
      source: "Google 地图",
    },
    lost_item: {
      title: "申报遗失物品",
      first_step: "到最近的派出所（交番）出示这段话。",
      source: "日本国家旅游局 (JNTO)",
    },
    theft: {
      title: "被盗报案",
      first_step: "到最近的派出所（交番）出示这段话。",
      source: "日本国家旅游局 (JNTO)",
    },
    embassy: {
      title: "护照丢失：联系大使馆",
      first_step: "在官方名录中找到本国大使馆并联系。",
      source: "日本观光厅（Safety tips 网站）",
    },
    safety_tips: {
      title: "接收官方灾害警报",
      first_step: "安装官方的 Safety tips 应用，接收警报和避难信息。",
      source: "日本观光厅（Safety tips 网站）",
    },
    typhoon: {
      title: "查看交通受阻情况",
      first_step: "在官方安全旅行页面查看电车运行情况和航班动态。",
      source: "日本国家旅游局 (JNTO)",
    },
    heat: {
      title: "中暑不舒服",
      first_step: "打开面向身体不适游客的官方指南。",
      source: "日本国家旅游局 (JNTO)",
    },
    taxfree_airport: {
      title: "在机场办理退税",
      first_step: "托运行李前，带着所有购买的商品，在免税自助机上扫描护照。",
      source: "日本观光厅（国土交通省）",
    },
    airport_time: {
      title: "该几点到机场",
      first_step: "确认航空公司的值机截止时间，并为退税多留出时间。",
    },
    departure_tax: {
      title: "出境税：3,000日元",
      first_step: "自2026年7月1日起，每次离开日本的出境税为3,000日元。",
      source: "日本国家旅游局 (JNTO)",
    },
    leftover_cash: {
      title: "花掉剩下的日元",
      first_step: "在机场商店把硬币花掉，或在机场柜台兑换纸币。",
    },
    call_119: {
      title: "叫救护车或报火警",
      first_step: "立刻拨打下面的号码。",
      source: "日本总务省消防厅 (FDMA)",
    },
    call_110: {
      title: "报警",
      first_step: "立刻拨打下面的号码。",
    },
    fallback: {
      title: "咨询访日游客热线",
      first_step: "拨打访日游客热线，24小时可用英语求助。",
      source: "日本国家旅游局 (JNTO)",
    },
    express_ticket: {
      title: "特急券和座位券",
      first_step: "阅读新干线官方指南。乘坐特急列车需要另买特急券。",
    },
    bus: {
      title: "乘坐当地公交车",
      first_step: "阅读日本公交车乘车方法的官方指南。",
    },
    hotel_help: {
      title: "问前台怎么用",
      first_step: "把这条信息给酒店前台看。",
    },
    menu_help: {
      title: "看不懂菜单",
      first_step: "把这条信息给店员看。",
    },
    ask_staff: {
      title: "问店员一个小问题",
      first_step: "选好要问的，给店员看。",
    },
    waiting_list: {
      title: "登记排队名单",
      first_step: "把这条信息给门口的店员看。",
    },
    phone_booking: {
      title: "请酒店帮忙打电话",
      first_step: "把这条信息给酒店前台看。",
    },
  },
  // ---- topics, urgency, constraints ----
  categories: {
    arrival: { label: "入境", blurb: "入境手续、SIM 卡、现金" },
    transport: { label: "出行", blurb: "电车、交通IC卡、出租车" },
    food: { label: "餐饮", blurb: "点餐、过敏、饮食" },
    shop_money: { label: "购物与支付", blurb: "退税、银行卡" },
    manners: { label: "礼仪与日常", blurb: "垃圾、厕所、温泉" },
    health_trouble: { label: "健康与意外", blurb: "诊所、被盗、遗失" },
    disaster: { label: "灾害与天气", blurb: "地震、台风、高温" },
    departure: { label: "离开日本", blurb: "退税、机场、出境税" },
    emergency: { label: "紧急情况" },
    none: { label: "其他" },
  },
  urgency: {
    low: "不急",
    medium: "尽快",
    high: "紧急",
    emergency: "紧急情况",
  },
  constraints: {
    stroller: "带婴儿车",
    wheelchair: "轮椅",
    open_now: "需要现在营业",
    cash_only: "只有现金",
    no_japanese: "不会日语",
    child: "带着孩子",
  },

  // ---- what happens after the first step, per card id ----
  next: {
    vjw: ["没有二维码？机场备有纸质表格。"],
    connectivity: ["机场柜台可租随身 Wi-Fi，也出售 SIM 卡。", "车站和便利店大多有免费 Wi-Fi。"],
    airport_access: ["在机场柜台买票，或刷交通IC卡进站。"],
    cash_atm: ["7-Eleven 和日本邮政的 ATM 通常支持海外发行的银行卡。"],
    route: ["用交通IC卡付款，就不必使用售票机。"],
    ic_card: [
      "在车站机器上充值通常只收现金。",
      "进站和出站时都要在闸机上刷卡。",
      "被闸机拦住？出站前在补票机（精算機）上充值。",
    ],
    last_train: ["末班车往往比你想的早，而且非常拥挤。请提早到站台。"],
    taxi: [
      "后车门会自动开关。不要自己拉。",
      "很多出租车可以刷银行卡和交通IC卡。不确定就在上车前问一下。",
    ],
    lost_on_train: [
      "告诉他们线路、方向、时间以及你坐的是哪节车厢。",
      "今天没找到？物品通常会先送到该线路的失物招领处，之后再交给警察。",
    ],
    ticket_machine: ["把餐券交给店员，或放在柜台上。", "等餐即可。不用再付钱。"],
    allergy: ["在屏幕上指出过敏原。店员可能会查看配料表。", "如果他们不确定，就换一道菜。"],
    card_declined: ["7-Eleven 和日本邮政的 ATM 通常支持海外发行的银行卡。"],
    coin_locker: [
      "把包放进去，关上门，用硬币或交通IC卡付款。",
      "保管好收据或密码。打开寄存柜时需要用到。",
      "大车站的寄存柜一早就会满。",
    ],
    luggage_delivery: [
      "在单据上填写你的酒店或机场地址。",
      "通常第二天或更晚才送到。今晚要用的东西请留在身边。",
    ],
    trash: ["垃圾桶按种类分开。请对照下面的标签。", "完全找不到垃圾桶？把垃圾带回酒店。"],
    toilet: ["用下方所示的面板按钮冲水。不要按 呼出（呼叫）。", "很多车站和便利店有免费厕所。"],
    onsen: [
      "泡澡前先在淋浴位把全身洗干净。",
      "毛巾和头发不要碰到水。",
      "有纹身？先确认该浴场的规定。有些提供私人浴池。",
    ],
    medical_find: ["带上护照、保险资料和你正在服用的药。", "通常在离开前到柜台付费。"],
    pharmacy: ["告诉他们你的过敏情况和正在服用的其他药物。", "在日本，有些药需要医生处方。"],
    lost_item: ["警察会和你一起填写遗失物报告。", "保管好报告编号，保险理赔时要用。"],
    theft: ["警察会和你一起做报案记录。", "保管好报告编号。保险公司会要求提供。"],
    embassy: [
      "先到派出所报失，并保管好报告编号。",
      "带上照片和手头的身份证件到大使馆办理紧急旅行证件。",
    ],
    safety_tips: ["打开通知，以便收到警报。", "收到警报时，请听从工作人员和当地广播的指示。"],
    typhoon: ["也请查看航空公司的航班状态。", "风暴过境期间请待在室内。"],
    heat: ["转移到凉爽的地方，喝水并休息。", "意识不清或无法喝水？请拨打119。"],
    express_ticket: ["快速和急行列车一般只需普通车票。", "不确定的话，上车前把这句日语给车站工作人员看。"],
    bus: ["大城市一般从前门上车，按统一票价付款。", "其他地方从中门上车并取整理券，下车时在前面付款。", "到站前按下车铃。"],
    hotel_help: ["指着遥控器或面板，或给他们看照片。"],
    menu_help: ["指着图片菜单或屏幕上的菜。"],
    ask_staff: ["店员可以在全屏上点选回答。"],
    waiting_list: ["用字母写名字和人数。", "在附近等，会按顺序叫名字。"],
    phone_booking: ["准备好店名、日期、时间和人数。"],
  },

  // ---- the next card to try when the first step does not work, per card id ----
  planB: {
    coin_locker: "寄存柜全满了？改为提前寄送行李。",
    trash: "不确定该扔哪个桶？问问怎么分类。",
    last_train: "没赶上？打出租车。",
    card_declined: "需要改用现金？查找 ATM。",
    food_search: "素食、纯素或清真？",
    ticket_machine: "对食物过敏？",
    lost_on_train: "没找到？申报遗失物品。",
    medical_find: "只需要买药？",
    pharmacy: "感觉更不舒服了？查找诊所。",
  },

  // ---- signs on the spot: meaning of each Japanese label, same order as SIGNS[...].rows in lib/signs.ts ----
  signs: {
    toilet: {
      title: "马桶面板上的按钮",
      rows: ["冲水", "大冲", "小冲", "臀部清洗", "前部清洗", "停止", "紧急呼叫，不是冲水", "无障碍厕所"],
    },
    trash: {
      title: "垃圾桶上的标签",
      rows: ["可燃垃圾", "不可燃垃圾", "金属罐", "玻璃瓶", "塑料瓶（PET）", "塑料包装"],
    },
    coin_locker: {
      title: "寄存柜面板上",
      rows: ["空", "使用中", "小 · 中 · 大", "用交通IC卡支付", "密码", "取出行李"],
    },
    ticket_machine: {
      title: "餐券机上",
      rows: ["餐券", "普通份", "大份", "加料", "取消", "找零", "仅收现金"],
    },
  },

  // ---- meaning of each card's Japanese line (show_ja in data/catalog.json), per card id ----
  show: {
    connectivity: "哪里可以买到 SIM 卡或 Wi-Fi 路由器？",
    cash_atm: "哪里有可以用海外发行的银行卡的 ATM？",
    route: "我想去这里。该坐哪趟电车？",
    ic_card: "我想买交通IC卡。在哪里可以买到？",
    last_train: "末班车是几点？",
    taxi: "请送我到这里。",
    lost_on_train: "我把东西落在电车上了。能帮我找一下吗？",
    ticket_machine: "我不知道怎么买餐券。能教我一下吗？",
    allergy: "我有食物过敏。有不含这种食材的菜吗？",
    diet: "我不能吃肉和鱼。有我能吃的东西吗？",
    taxfree_refund: "请帮我办理免税手续。",
    card_declined: "这张卡能用吗？有其他付款方式吗？",
    coin_locker: "投币寄存柜在哪里？",
    luggage_delivery: "我想把这件行李寄到酒店。",
    trash: "垃圾桶在哪里？",
    trash_sorting: "能告诉我垃圾怎么分类吗？",
    toilet: "厕所在哪里？",
    onsen: "我有纹身。可以泡澡吗？",
    smoking: "吸烟区在哪里？",
    medical_find: "我需要去医院。能告诉我附近有哪家医院吗？",
    pharmacy: "我身体不舒服。能根据我的症状推荐些药吗？",
    lost_item: "我丢了东西。能帮我查一下有没有人送来吗？",
    theft: "我的东西被偷了。我想报案。",
    embassy: "我的护照丢了。我想提交遗失报告。",
    typhoon: "这趟电车在运行吗？",
    heat: "我热得不舒服。有可以休息的地方吗？",
    taxfree_airport: "办理免税手续的自助机在哪里？",
    leftover_cash: "可以用现金付一部分，剩下的刷卡吗？",
    express_ticket: "乘坐这趟列车需要特急券吗？",
    bus: "这辆公交车去这里吗？",
    hotel_help: "我不会用房间里的设备，可以教我一下吗？",
    menu_help: "有带图片或英文的菜单吗？有什么推荐的？",
    ask_staff: "这个辣吗？",
    waiting_list: "是写名字排队吗？要等多久？",
    phone_booking: "可以帮我打电话给这家店预约吗？",
  },

  // ---- meaning of the SOS lines, same order as SOS_PHRASES in lib/phrases.ts ----
  sos: [
    "请叫救护车。",
    "请报警。",
    "请帮帮我。",
    "我不会说日语。有会说英语的人吗？",
    "请告诉我这里的地址。",
  ],

  // ---- phrase builders: the traveller's side of the allergy, diet and taxi lines ----
  allergens: {
    peanut: "花生",
    shrimp: "虾",
    crab: "螃蟹",
    walnut: "核桃",
    cashew: "腰果",
    wheat: "小麦",
    buckwheat: "荞麦（荞麦面）",
    egg: "蛋类",
    milk: "乳制品",
    soy: "大豆",
    sesame: "芝麻",
    fish: "鱼",
    shellfish: "贝类",
  },
  diets: {
    vegetarian: { label: "素食", meaning: "我不能吃肉和鱼。" },
    vegan: { label: "纯素", meaning: "我不能吃肉、鱼、蛋和乳制品。" },
    halal: { label: "清真", meaning: "我不能吃猪肉和任何含酒精的东西。" },
  },
  symptoms: {
    fever: "发烧",
    cough: "咳嗽",
    throat: "喉咙痛",
    headache: "头痛",
    stomach: "肚子痛",
    diarrhea: "腹泻",
    nausea: "恶心",
    dizzy: "头晕",
    rash: "皮疹",
    tooth: "牙痛",
    injury: "受伤",
  },
  since: {
    today: "从今天开始的。",
    yesterday: "从昨天开始的。",
    days: "从 2〜3 天前开始的。",
    week: "从 1 周多以前开始的。",
  },
  sinceChip: {
    today: "今天",
    yesterday: "昨天",
    days: "2〜3 天前",
    week: "1 周以上",
  },
  lostWhat: {
    wallet: "钱包",
    phone: "手机",
    bag: "包",
    umbrella: "雨伞",
    passport: "护照",
    camera: "相机",
    keys: "钥匙",
    ic: "交通 IC 卡",
  },
  lostColor: {
    black: "黑色",
    white: "白色",
    red: "红色",
    blue: "蓝色",
    brown: "棕色",
    silver: "银色",
  },
  lostWhen: {
    hour: "约 1 小时前",
    morning: "今天早上",
    today: "今天",
    yesterday: "昨天",
  },
  lostWhere: {
    train: "电车",
    taxi: "出租车",
    shop: "店里",
    street: "路上",
  },
  lostGo: {
    train: "给车站工作人员看。知道的话也告诉他们线路、方向和车厢号。",
    taxi: "打电话给收据上的出租车公司，或在派出所（交番）出示。",
    shop: "给店员看。",
    street: "在最近的派出所（交番）出示。",
  },
  askStaff: {
    spicy: "这个辣吗？",
    receipt: "请给我收据。",
    hold: "可以帮我把这个留着吗？",
    tryOn: "可以试穿吗？",
    bag: "不需要袋子。",
  },
  phrase: {
    // put between the allergens in {list}, and between two sentences of one line
    listSeparator: "、",
    sentenceSeparator: "",
    allergy: "我对{list}过敏。",
    allergySevere: "哪怕少量也有危险。",
    allergyAsk: "有不含这些食材的菜吗？",
    dietAsk: "有我能吃的东西吗？",
    symptoms: "我有{list}。",
    chronic: "我有慢性病。",
    meds: "我平时在吃药。",
    askPharmacy: "能推荐适合的药吗？",
    askDoctor: "我想看医生。",
    lostThing: "{item}",
    lostThingColor: "{color}的{item}",
    lost: "我{when}{where}丢了{thing}。能帮我查一下有没有人交来吗？",
    lostAt: {
      train: "在电车上",
      taxi: "在出租车上",
      shop: "在店里",
      street: "在路上",
    },
    lostWhenText: {
      hour: "约 1 小时前",
      morning: "今天早上",
      today: "今天",
      yesterday: "昨天",
    },
  },
  // what the staff's tap answers mean (STAFF_REPLIES in lib/phrases.ts)
  staffReplies: {
    yes: "是",
    no: "不是",
    wait: "请稍等",
    there: "在那边（顺着对方手指的方向）",
    none: "我们没有",
    unknown: "我不知道",
  },

  // ---- home: "What changed this year" rows (links are in app/page.tsx, same order) ----
  changed: [
    { k: "11月", t: "免税现已改为退税", d: "在店里含税付款；在机场办理海关确认" },
    { k: "7月", t: "出境税为3,000日元", d: "每次离开日本时" },
    { k: "→", t: "快要离开了？查看清单", d: "步骤 + 每笔购物的90天倒计时" },
  ],

  // ---- leaving checklist: every line is taken from the official pages linked on that screen ----
  leaving: [
    {
      title: "购物时",
      when: "2026年11月1日起的购物",
      steps: {
        pay: { title: "现在要在店里付税", body: "免税店按全价收款。海关确认你的商品之后，税款再由店铺退还给你。" },
        min: { title: "不含税5,000日元以上", body: "按每家店、每天计算。保留每一张收据。" },
        carry: { title: "商品和收据放在随身行李里", body: "在机场必须出示收据上的全部商品。托运的行李无法再取出。" },
        use: { title: "消耗品先不要拆封或食用", body: "食品、饮料、化妆品和药品如在海关确认前已使用，不予退税。请告知海关柜台。" },
      },
    },
    {
      title: "在机场",
      when: "购买后90天内",
      steps: {
        kiosk: { title: "托运行李前先去免税自助机", body: "带着所有购买的商品扫描护照。请在托运行李之前去办理。" },
        result: { title: "绿色 = 完成。红色 = 去海关柜台", body: "如果屏幕显示红色，请带着商品和收据前往海关柜台。" },
        vjw: { title: "或用 Visit Japan Web 在线办理", body: "适用于成田、羽田、关西、中部、福冈、新千岁和那霸机场，须在安检之前。" },
        transfer: { title: "先乘坐国内航班？", body: "请在你最终离开日本的那个机场办理海关确认。" },
        time: { title: "多留出时间", body: "排队可能很长，误机不予赔偿。" },
      },
    },
    {
      title: "海关确认后",
      when: "登机前后",
      steps: {
        refund: { title: "退款由店铺发放", body: "海关会把记录传给店铺。如果没有收到退款，请联系免税店，而不是机场。" },
        deptax: { title: "出境税：3,000日元", body: "自2026年7月1日起，每次离开日本时收取。" },
        yen: { title: "花掉剩下的硬币", body: "登机前在机场花掉。" },
      },
    },
  ],

  // ---- "How it works" page ----
  how: {
    title: "它如何做决定",
    intro: "游客需要的信息在官方网站上早已存在。缺的只是那一步：该打开*哪一个*。所以 AI 只负责选择。它从不撰写事实内容。",
    layers: [
      {
        title: "固定规则层",
        body: "针对危及生命的情况、暴力和地震的匹配模式。立即加上 119 / 110 / 警报按钮。从不等待 AI，也从不隐藏 AI 选出的卡片。",
        tag: "0 毫秒",
      },
      {
        title: "用 Adaption 训练的路由模型",
        body: "Qwen3-4B-Base + AutoScientist 产出的 LoRA，4-bit，用 Ollama 在笔记本电脑上运行。它不写答案。它只返回一个 JSON 对象：哪项服务、多紧急、有哪些限制条件。",
        tag: "约 1.2 秒",
      },
      {
        title: "校验层",
        body: "必须是有效的 JSON，服务必须存在于目录中，一句话摘要不得含数字且最多15个词。不符合的一律丢弃，改由你从主题中选择。",
        tag: "直接拒绝，从不猜测",
      },
      {
        title: "包含{count}项官方服务的目录",
        body: "每个链接都已核对（2026-12-18 返回 HTTP 200）。电话号码写在代码里，绝不出自模型输出。出示给工作人员的日语是固定文本，绝不由模型生成。",
        tag: "事实的唯一来源",
      },
    ],
    trainedTitle: "用 Adaption 训练",
    data: [
      { k: "数据设计", v: "40个路由目标 × 6种写法（直白、蹩脚英语、委婉、带限制条件、两个问题、干扰项）。紧急程度来自固定表格，而非主观判断。" },
      { k: "Adaptive Data", v: "导入1,956行并完成评分。提示语一字不改（模型必须能处理真实、杂乱的输入）。" },
      { k: "AutoScientist", v: "Tiny（10B 以下）、Qwen3-4B-Base、LoRA。搜索最终定为 r=32、alpha=64、lr 1.5e-4、4 个 epoch。" },
      { k: "测试", v: "{count}条训练中从未见过的消息，由脚本评分。" },
    ],
    compareLink: "用真实消息查看训练前后的对比",
    afterTitle: "打开链接之后",
    afterIntro: "40张卡片中有33张可直接打开官方或专门的服务。之后卡片会继续在现场帮你：",
    after: [
      { t: "接下来会怎样", d: "第一步之后的步骤，覆盖25张卡片" },
      { t: "标识的意思", d: "马桶面板、垃圾桶标签、寄存柜、餐券机：解读28个词" },
      { t: "如果行不通", d: "下一张核对过的卡片，一键可达" },
      { t: "现在", d: "深夜：末班车、出租车、24小时热线" },
      { t: "我的卡片", d: "酒店地址、过敏、饮食：填写一次，一键出示" },
      { t: "附近的垃圾桶", d: "按距离列出地图上标注的垃圾桶和便利店（OpenStreetMap）" },
    ],
    privacyTitle: "隐私",
    privacy: "只有你的消息和本地时间会发送给路由模型，而路由模型可以在同一台机器上运行。无需账号。只有在你点“附近的垃圾桶”时才会使用你的位置，且仅用于那一次 OpenStreetMap 搜索。我的卡片、已收藏的卡片和最近的提问都保存在你的浏览器里。",
  },

  // ---- before/after page: text for data/compare.json (numbers stay in the JSON; same order) ----
  compare: {
    metrics: ["选对路由目标", "模型识别出的紧急情况", "2026年税务规则", "回答时间（中位数）"],
    tags: ["2026年免税规则", "紧急情况", "紧急情况", "紧急情况"],
    urgency: { low: "低", medium: "中", high: "高", emergency: "紧急情况" },
    trainedModel: "Qwen3-4B-Base + Adaption LoRA（4-bit，Ollama：演示中使用的配置）",
    note: "训练后：Ollama 中的 4-bit 模型，与演示相同的配置（Apple Silicon Mac，2026-12-18）。训练前：同一台 Mac 上以 bf16 运行的未经训练的基础模型。固定规则层本身也能识别紧急情况，无需等待模型。",
  },

  // ---- browser tab titles and descriptions ----
  meta: {
    home: { description: "在日本遇到麻烦？输入一句话，即可获取能解决问题的那项官方服务，以及可出示给工作人员的日语。" },
    share: { description: "输入一句话，即可获取那一项官方服务、可出示给工作人员的日语，以及离线也能用的 SOS 页面。" },
    saved: { title: "已收藏的卡片", description: "你收藏的卡片，保存在这台设备上。" },
    leaving: { title: "离开日本前清单", description: "2026年11月1日起的免税退税步骤，以及90天的海关确认倒计时。" },
    how: { title: "工作原理", description: "固定的紧急规则、用 Adaption 训练的 4B 路由模型、校验，以及经过核对的目录。模型只选择，从不编写。" },
    catalog: { title: "全部服务", description: "本应用可从中挑选的每一项官方服务。" },
    compare: { title: "训练前后对比", description: "同一个 4B 模型在 Adaption 训练前后的并排对比。" },
    sos: { title: "紧急情况 — 119、110", description: "拨打119或110，并向周围的人出示日语。离线也能用。" },
  },
};
