// Translation of en.ts. Keep keys, {placeholders}, digits, URLs and Japanese text identical.
// Text between *stars* is shown with emphasis: keep the stars around the matching words.
import type { ContentStrings } from "../strings/types";

export const ko: ContentStrings = {
  // ---- catalog cards, per id. title / first_step / source are the same text as data/catalog.json ----
  // (ids, links, Japanese lines and check dates stay in the JSON). Cards we wrote ourselves have no source.
  items: {
    vjw: {
      title: "Visit Japan Web 열기",
      first_step: "Visit Japan Web을 열고 입국 심사와 세관에서 QR 코드를 보여주세요.",
      source: "일본 디지털청",
    },
    connectivity: {
      title: "인터넷 연결: Wi-Fi, SIM, eSIM",
      first_step: "Wi-Fi, SIM 카드, 포켓 Wi-Fi 대여에 관한 공식 안내를 확인하세요.",
      source: "일본정부관광국(JNTO)",
    },
    airport_access: {
      title: "공항에서 시내로 가기",
      first_step: "공식 공항 교통 안내를 열고 이용하는 공항을 고르세요.",
      source: "일본정부관광국(JNTO)",
    },
    cash_atm: {
      title: "주변 ATM 찾기",
      first_step: "지도를 열고 가장 가까운 ATM으로 가세요.",
      source: "Google 지도",
    },
    route: {
      title: "열차 경로 찾기",
      first_step: "지도를 열고 목적지를 입력해 경로를 확인하세요.",
      source: "Google 지도",
    },
    ic_card: {
      title: "교통 IC카드 구입·충전",
      first_step: "공식 교통 IC카드 안내를 읽은 다음 역의 승차권 발매기를 이용하세요.",
      source: "일본정부관광국(JNTO)",
    },
    last_train: {
      title: "막차 확인하기",
      first_step: "지도를 열고 목적지를 입력해 오늘 밤 마지막 출발 시각을 확인하세요.",
      source: "Google 지도",
    },
    taxi: {
      title: "택시 타기",
      first_step: "일본어로 적힌 목적지를 기사님께 보여주세요.",
      source: "일본정부관광국(JNTO)",
    },
    lost_on_train: {
      title: "열차에 물건을 두고 내렸을 때",
      first_step: "가장 가까운 역의 역무원에게 이 메시지를 보여주세요.",
    },
    food_search: {
      title: "주변 식당 찾기",
      first_step: "지도를 열고 가까운 식당을 고르세요.",
      source: "Google 지도",
    },
    ticket_machine: {
      title: "식권 발매기 도움 받기",
      first_step: "식당 직원에게 이 메시지를 보여주세요.",
    },
    allergy: {
      title: "직원에게 알레르기 알리기",
      first_step: "주문하기 전에 직원에게 이 메시지를 보여주세요.",
    },
    diet: {
      title: "채식, 비건 또는 할랄",
      first_step: "주문하기 전에 직원에게 이 메시지를 보여주세요.",
      source: "일본정부관광국(JNTO)",
    },
    restaurant_manners: {
      title: "일본의 식당 예절",
      first_step: "일본 외식에 관한 공식 안내를 읽어 보세요.",
      source: "일본정부관광국(JNTO)",
    },
    taxfree_refund: {
      title: "면세가 환급 방식으로 바뀌었습니다",
      first_step: "매장에서 세금을 내고 영수증을 보관하세요. 90일 안에 출국 전 공항에서 세관 확인을 받으세요. 그러면 매장에서 세금을 환급해 줍니다.",
      source: "일본 관광청(MLIT)",
    },
    card_declined: {
      title: "카드가 안 될 때",
      first_step: "다른 카드를 써 보거나 ATM에서 현금을 인출하세요.",
      source: "일본정부관광국(JNTO)",
    },
    coin_locker: {
      title: "짐 보관하기",
      first_step: "Coin Locker Navi를 열고 위치 사용을 허용하세요. 주변의 코인로커와 짐 보관소를 보여줍니다(사이트는 일본어).",
      source: "Coin Locker Navi",
    },
    luggage_delivery: {
      title: "짐 미리 보내기",
      first_step: "Hands-Free Travel 카운터를 찾거나 호텔 프런트에 문의하세요.",
      source: "일본정부관광국(JNTO)",
    },
    trash: {
      title: "주변에 쓰레기통이 없을 때",
      first_step: "쓰레기통은 대개 편의점과 역에 있습니다. 지도를 열어 가장 가까운 곳을 찾으세요.",
      source: "Google 지도",
    },
    trash_sorting: {
      title: "쓰레기 분리배출 방법 물어보기",
      first_step: "숙소 호스트나 호텔 직원에게 이 메시지를 보여주세요.",
    },
    toilet: {
      title: "주변 화장실 찾기",
      first_step: "Toilet Search를 여세요. 주변 화장실을 찾아 주며, 장애인용, 기저귀 교환대 등으로 필터링할 수 있습니다.",
      source: "Toilet Search(App Store)",
      alt_source: "Google 지도",
    },
    onsen: {
      title: "온천 규칙과 문신",
      first_step: "탕에 들어가기 전에 공식 온천 안내를 읽어 보세요.",
      source: "일본정부관광국(JNTO)",
    },
    smoking: {
      title: "흡연 구역 찾기",
      first_step: "지도를 열고 가장 가까운 흡연 구역으로 가세요.",
      source: "Google 지도",
    },
    etiquette: {
      title: "신사와 열차에서의 예절",
      first_step: "해도 되는 일과 안 되는 일을 정리한 공식 목록을 읽어 보세요.",
      source: "일본정부관광국(JNTO)",
    },
    hotline: {
      title: "방문객 핫라인에 전화하기",
      first_step: "Japan Visitor Hotline에 전화하세요. 24시간 영어로 이용할 수 있습니다.",
      source: "일본정부관광국(JNTO)",
    },
    medical_find: {
      title: "병원이나 의원 찾기",
      first_step: "공식 의료기관 목록에서 지역과 언어로 검색하세요.",
      source: "일본정부관광국(JNTO)",
    },
    pharmacy: {
      title: "약국에서 증상 설명하기",
      first_step: "약사에게 이 메시지를 보여주세요.",
      source: "Google 지도",
    },
    lost_item: {
      title: "분실물 신고하기",
      first_step: "가장 가까운 파출소(koban)에 가서 이 메시지를 보여주세요.",
      source: "일본정부관광국(JNTO)",
    },
    theft: {
      title: "도난 신고하기",
      first_step: "가장 가까운 파출소(koban)에 가서 이 메시지를 보여주세요.",
      source: "일본정부관광국(JNTO)",
    },
    embassy: {
      title: "여권 분실: 대사관에 연락하기",
      first_step: "공식 목록에서 자국 대사관을 찾아 연락하세요.",
      source: "일본 관광청(Safety tips 사이트)",
    },
    safety_tips: {
      title: "공식 재난 경보 받기",
      first_step: "경보와 대피 정보를 받으려면 공식 Safety tips 앱을 설치하세요.",
      source: "일본 관광청(Safety tips 사이트)",
    },
    typhoon: {
      title: "교통편 운행 차질 확인하기",
      first_step: "공식 안전 여행 페이지에서 열차와 항공편 운행 상황을 확인하세요.",
      source: "일본정부관광국(JNTO)",
    },
    heat: {
      title: "더위로 몸이 안 좋을 때",
      first_step: "몸이 아픈 방문객을 위한 공식 안내를 여세요.",
      source: "일본정부관광국(JNTO)",
    },
    taxfree_airport: {
      title: "공항에서 세금 환급받기",
      first_step: "수하물을 부치기 전에 구매한 물품을 모두 지참하고 면세 키오스크에서 여권을 스캔하세요.",
      source: "일본 관광청(MLIT)",
    },
    airport_time: {
      title: "공항에 도착해야 할 시간",
      first_step: "항공사의 체크인 마감 시간을 확인하고, 세금 환급에 걸리는 시간을 더 잡으세요.",
    },
    departure_tax: {
      title: "출국세: 3,000엔",
      first_step: "2026년 7월 1일부터 출국세는 일본을 떠날 때마다 3,000엔입니다.",
      source: "일본정부관광국(JNTO)",
    },
    leftover_cash: {
      title: "남은 엔화 다 쓰기",
      first_step: "동전은 공항 매장에서 쓰고, 지폐는 공항 환전소에서 환전하세요.",
    },
    call_119: {
      title: "구급차 또는 소방차 부르기",
      first_step: "지금 아래 번호로 전화하세요.",
      source: "일본 소방청(FDMA)",
    },
    call_110: {
      title: "경찰에 전화하기",
      first_step: "지금 아래 번호로 전화하세요.",
    },
    fallback: {
      title: "Japan Visitor Hotline에 문의하기",
      first_step: "Japan Visitor Hotline에 전화하면 24시간 영어로 도움을 받을 수 있습니다.",
      source: "일본정부관광국(JNTO)",
    },
    express_ticket: {
      title: "특급권과 좌석권",
      first_step: "신칸센 공식 안내를 읽어요. 특급 열차는 특급권이 따로 필요해요.",
    },
    bus: {
      title: "시내버스 타기",
      first_step: "일본 버스 이용 방법 공식 안내를 읽어요.",
    },
    hotel_help: {
      title: "프런트에 사용법 묻기",
      first_step: "이 메시지를 호텔 프런트에 보여 주세요.",
    },
    menu_help: {
      title: "메뉴를 못 읽겠어요",
      first_step: "이 메시지를 직원에게 보여 주세요.",
    },
    ask_staff: {
      title: "직원에게 간단히 묻기",
      first_step: "묻고 싶은 것을 골라 직원에게 보여 주세요.",
    },
    waiting_list: {
      title: "대기 명단에 이름 쓰기",
      first_step: "이 메시지를 입구 직원에게 보여 주세요.",
    },
    phone_booking: {
      title: "호텔에 전화 부탁하기",
      first_step: "이 메시지를 호텔 프런트에 보여 주세요.",
    },
  },
  // ---- topics, urgency, constraints ----
  categories: {
    arrival: { label: "입국", blurb: "입국 절차, SIM, 현금" },
    transport: { label: "이동", blurb: "열차, 교통 IC카드, 택시" },
    food: { label: "음식", blurb: "주문, 알레르기, 식이 제한" },
    shop_money: { label: "쇼핑과 돈", blurb: "세금 환급, 카드" },
    manners: { label: "예절과 일상", blurb: "쓰레기, 화장실, 온천" },
    health_trouble: { label: "건강과 사고", blurb: "병원, 도난, 분실" },
    disaster: { label: "재난과 날씨", blurb: "지진, 태풍, 더위" },
    departure: { label: "일본 출국", blurb: "환급, 공항, 세금" },
    emergency: { label: "긴급" },
    none: { label: "그 밖의 일" },
  },
  urgency: {
    low: "급하지 않음",
    medium: "곧 필요",
    high: "급함",
    emergency: "긴급",
  },
  constraints: {
    stroller: "유모차 동반",
    wheelchair: "휠체어",
    open_now: "지금 영업 중이어야 함",
    cash_only: "현금만",
    no_japanese: "일본어 불가",
    child: "아이 동반",
  },

  // ---- what happens after the first step, per card id ----
  next: {
    vjw: ["QR 코드가 없나요? 공항에 종이 양식이 있습니다."],
    connectivity: ["공항 카운터에서 포켓 Wi-Fi를 빌려주고 SIM 카드를 팝니다.", "역과 편의점에 무료 Wi-Fi가 있는 곳이 많습니다."],
    airport_access: ["공항 카운터에서 승차권을 사거나 교통 IC카드를 찍고 타세요."],
    cash_atm: ["7-Eleven과 일본 우체국(Japan Post) ATM에서는 대개 해외 카드를 사용할 수 있습니다."],
    route: ["교통 IC카드로 결제하면 승차권 발매기를 이용하지 않아도 됩니다."],
    ic_card: [
      "역 기계에서 충전할 때는 대개 현금만 됩니다.",
      "들어갈 때와 나올 때 개찰구에 카드를 대세요.",
      "개찰구에서 막혔나요? 출구 앞의 정산기(精算機)에서 충전하세요.",
    ],
    last_train: ["막차는 생각보다 이른 경우가 많고 매우 붐빕니다. 승강장에 일찍 도착하세요."],
    taxi: [
      "뒷문은 자동으로 열리고 닫힙니다. 당기지 마세요.",
      "많은 택시가 카드와 교통 IC카드를 받습니다. 확실하지 않으면 타기 전에 물어보세요.",
    ],
    lost_on_train: [
      "노선, 방향, 시간, 타고 있던 칸을 알려 주세요.",
      "오늘 못 찾았나요? 물건은 대개 해당 노선의 유실물 센터로 보내진 뒤 경찰로 넘어갑니다.",
    ],
    ticket_machine: ["식권을 직원에게 건네거나 카운터에 올려 두세요.", "음식을 기다리세요. 다시 계산하지 않습니다."],
    allergy: ["화면에서 알레르기 유발 식품을 가리키세요. 직원이 원재료 목록을 확인할 수도 있습니다.", "직원이 확실히 모르면 다른 요리를 고르세요."],
    card_declined: ["7-Eleven과 일본 우체국(Japan Post) ATM에서는 대개 해외 카드를 사용할 수 있습니다."],
    coin_locker: [
      "가방을 넣고 문을 닫은 뒤 동전이나 교통 IC카드로 결제하세요.",
      "영수증이나 비밀번호를 보관하세요. 로커를 열 때 필요합니다.",
      "큰 역의 로커는 이른 시간에 다 찹니다.",
    ],
    luggage_delivery: [
      "운송장에 호텔 또는 공항 주소를 적으세요.",
      "대개 다음 날 이후에 도착합니다. 오늘 밤 필요한 것은 가지고 계세요.",
    ],
    trash: ["쓰레기통은 종류별로 나뉘어 있습니다. 아래 표시를 확인하세요.", "쓰레기통이 전혀 없나요? 호텔로 가져가세요."],
    toilet: ["아래 패널 버튼으로 물을 내리세요. 呼出(호출)은 누르지 마세요.", "많은 역과 편의점에 무료 화장실이 있습니다."],
    onsen: [
      "탕에 들어가기 전에 샤워 자리에서 온몸을 씻으세요.",
      "수건과 머리카락이 물에 닿지 않게 하세요.",
      "문신이 있나요? 먼저 그곳의 규칙을 확인하세요. 전세탕이 있는 곳도 있습니다.",
    ],
    medical_find: ["여권, 보험 정보, 복용 중인 약을 가져가세요.", "대개 나가기 전에 창구에서 계산합니다."],
    pharmacy: ["알레르기와 복용 중인 다른 약을 알려 주세요.", "일본에서는 의사의 처방전이 필요한 약도 있습니다."],
    lost_item: ["경찰관이 함께 분실 신고서를 작성합니다.", "보험 처리를 위해 접수 번호를 보관하세요."],
    theft: ["경찰관이 함께 신고서를 작성합니다.", "접수 번호를 보관하세요. 보험사에서 요구합니다."],
    embassy: [
      "먼저 파출소에 분실 신고를 하고 접수 번호를 보관하세요.",
      "긴급 여행 증명서를 받으려면 사진과 가지고 있는 신분증을 대사관에 가져가세요.",
    ],
    safety_tips: ["경보를 받을 수 있도록 알림을 켜세요.", "경보가 오면 직원의 안내와 현지 방송에 따르세요."],
    typhoon: ["항공사의 운항 상황도 확인하세요.", "폭풍이 지나가는 동안 실내에 머무르세요."],
    heat: ["시원한 곳으로 이동해 물을 마시고 쉬세요.", "의식이 흐리거나 물을 마실 수 없나요? 119에 전화하세요."],
    express_ticket: ["쾌속과 급행은 보통 일반 승차권만 있으면 돼요.", "헷갈리면 타기 전에 역무원에게 이 일본어를 보여 주세요."],
    bus: ["대도시에서는 보통 앞문으로 타고 정해진 요금을 내요.", "그 밖의 지역에서는 가운데 문으로 타서 정리권을 뽑고, 내릴 때 앞에서 내요.", "내릴 정류장 전에 하차 버튼을 눌러요."],
    hotel_help: ["리모컨이나 패널을 가리키거나 사진을 보여 주세요."],
    menu_help: ["사진 메뉴나 화면의 요리를 가리키세요."],
    ask_staff: ["직원은 전체 화면에서 대답을 눌러 답할 수 있어요."],
    waiting_list: ["이름을 알파벳으로, 인원수와 함께 쓰세요.", "근처에서 기다리세요. 순서대로 이름을 불러요."],
    phone_booking: ["가게 이름, 날짜, 시간, 인원수를 준비해 두세요."],
  },

  // ---- the next card to try when the first step does not work, per card id ----
  planB: {
    coin_locker: "로커가 다 찼나요? 대신 짐을 미리 보내세요.",
    trash: "어느 쓰레기통인지 모르겠나요? 분리배출 방법을 물어보세요.",
    last_train: "놓쳤나요? 택시를 타세요.",
    card_declined: "대신 현금이 필요한가요? ATM을 찾으세요.",
    food_search: "채식, 비건 또는 할랄인가요?",
    ticket_machine: "식품 알레르기가 있나요?",
    lost_on_train: "못 찾았나요? 분실 신고를 하세요.",
    medical_find: "약만 필요한가요?",
    pharmacy: "몸이 더 안 좋아졌나요? 병원을 찾으세요.",
  },

  // ---- signs on the spot: meaning of each Japanese label, same order as SIGNS[...].rows in lib/signs.ts ----
  signs: {
    toilet: {
      title: "화장실 패널의 버튼",
      rows: ["물 내림", "물 내림(대)", "물 내림(소)", "엉덩이 세정", "비데(앞쪽 세정)", "정지", "비상 호출, 물 내림 아님", "장애인용 화장실"],
    },
    trash: {
      title: "쓰레기통의 표시",
      rows: ["타는 쓰레기", "타지 않는 쓰레기", "캔", "유리병", "페트병(PET)", "플라스틱 포장재"],
    },
    coin_locker: {
      title: "로커 패널의 표시",
      rows: ["비어 있음", "사용 중", "소 · 중 · 대", "교통 IC카드로 결제", "비밀번호", "가방 꺼내기"],
    },
    ticket_machine: {
      title: "식권 발매기 표시",
      rows: ["식권", "보통", "곱빼기", "토핑 추가", "취소", "거스름돈", "현금 전용"],
    },
  },

  // ---- meaning of each card's Japanese line (show_ja in data/catalog.json), per card id ----
  show: {
    connectivity: "SIM 카드나 Wi-Fi 라우터는 어디에서 살 수 있나요?",
    cash_atm: "해외 카드를 쓸 수 있는 ATM은 어디에 있나요?",
    route: "여기에 가고 싶습니다. 어느 열차를 타야 하나요?",
    ic_card: "교통 IC카드를 사고 싶습니다. 어디에서 살 수 있나요?",
    last_train: "막차는 몇 시인가요?",
    taxi: "여기로 가 주세요.",
    lost_on_train: "열차에 물건을 두고 내렸습니다. 찾아봐 주시겠어요?",
    ticket_machine: "식권 사는 방법을 모르겠습니다. 알려 주시겠어요?",
    allergy: "식품 알레르기가 있습니다. 이 재료가 들어가지 않은 요리가 있나요?",
    diet: "고기와 생선을 먹지 못합니다. 제가 먹을 수 있는 것이 있나요?",
    taxfree_refund: "면세 수속을 부탁드립니다.",
    card_declined: "이 카드를 쓸 수 있나요? 다른 결제 방법이 있나요?",
    coin_locker: "코인로커는 어디에 있나요?",
    luggage_delivery: "이 짐을 호텔로 보내고 싶습니다.",
    trash: "쓰레기통은 어디에 있나요?",
    trash_sorting: "쓰레기 분리배출 방법을 알려 주시겠어요?",
    toilet: "화장실은 어디에 있나요?",
    onsen: "문신이 있습니다. 탕에 들어가도 되나요?",
    smoking: "흡연 구역은 어디에 있나요?",
    medical_find: "병원에 가야 합니다. 가까운 곳을 알려 주시겠어요?",
    pharmacy: "몸이 좋지 않습니다. 증상에 맞는 약을 추천해 주시겠어요?",
    lost_item: "물건을 잃어버렸습니다. 습득물로 들어왔는지 확인해 주시겠어요?",
    theft: "도난을 당했습니다. 도난 신고를 하고 싶습니다.",
    embassy: "여권을 잃어버렸습니다. 분실 신고를 하고 싶습니다.",
    typhoon: "이 열차는 운행하고 있나요?",
    heat: "더위 때문에 몸이 안 좋습니다. 쉴 수 있는 곳이 있나요?",
    taxfree_airport: "면세 수속 키오스크는 어디에 있나요?",
    leftover_cash: "현금으로 내고 나머지는 카드로 결제할 수 있나요?",
    express_ticket: "이 열차를 타려면 특급권이 필요한가요?",
    bus: "이 버스 여기 가나요?",
    hotel_help: "방에 있는 설비 사용법을 모르겠어요. 알려 주실 수 있나요?",
    menu_help: "사진이 있거나 영어로 된 메뉴가 있나요? 추천 메뉴는 뭔가요?",
    ask_staff: "이거 매운가요?",
    waiting_list: "이름을 쓰고 기다리면 되나요? 얼마나 기다려야 하나요?",
    phone_booking: "이 가게에 예약 전화를 해 주실 수 있나요?",
  },

  // ---- meaning of the SOS lines, same order as SOS_PHRASES in lib/phrases.ts ----
  sos: [
    "구급차를 불러 주세요.",
    "경찰을 불러 주세요.",
    "도와주세요.",
    "일본어를 못 합니다. 영어 하실 수 있는 분 계신가요?",
    "여기 주소를 알려 주세요.",
  ],

  // ---- phrase builders: the traveller's side of the allergy, diet and taxi lines ----
  allergens: {
    peanut: "땅콩",
    shrimp: "새우",
    crab: "게",
    walnut: "호두",
    cashew: "캐슈너트",
    wheat: "밀",
    buckwheat: "메밀(소바)",
    egg: "달걀",
    milk: "유제품",
    soy: "대두",
    sesame: "참깨",
    fish: "생선",
    shellfish: "조개류",
  },
  diets: {
    vegetarian: { label: "채식", meaning: "고기와 생선을 먹지 못합니다." },
    vegan: { label: "비건", meaning: "고기, 생선, 달걀, 유제품을 먹지 못합니다." },
    halal: { label: "할랄", meaning: "돼지고기와 알코올이 들어간 것은 먹지 못합니다." },
  },
  symptoms: {
    fever: "열",
    cough: "기침",
    throat: "목 통증",
    headache: "두통",
    stomach: "복통",
    diarrhea: "설사",
    nausea: "메스꺼움",
    dizzy: "어지럼증",
    rash: "발진",
    tooth: "치통",
    injury: "부상",
  },
  since: {
    today: "오늘부터예요.",
    yesterday: "어제부터예요.",
    days: "2~3일 전부터예요.",
    week: "1주일 넘게 전부터예요.",
  },
  sinceChip: {
    today: "오늘",
    yesterday: "어제",
    days: "2~3일 전",
    week: "1주일 이상",
  },
  lostWhat: {
    wallet: "지갑",
    phone: "스마트폰",
    bag: "가방",
    umbrella: "우산",
    passport: "여권",
    camera: "카메라",
    keys: "열쇠",
    ic: "교통 IC 카드",
  },
  lostColor: {
    black: "검은색",
    white: "흰색",
    red: "빨간색",
    blue: "파란색",
    brown: "갈색",
    silver: "은색",
  },
  lostWhen: {
    hour: "약 1시간 전",
    morning: "오늘 아침",
    today: "오늘",
    yesterday: "어제",
  },
  lostWhere: {
    train: "전철",
    taxi: "택시",
    shop: "가게",
    street: "길",
  },
  lostGo: {
    train: "역무원에게 보여 주세요. 알면 노선, 방향, 몇 호차인지도 말하세요.",
    taxi: "영수증에 있는 택시 회사에 전화하거나 파출소(고반)에서 보여 주세요.",
    shop: "가게 직원에게 보여 주세요.",
    street: "가까운 파출소(고반)에서 보여 주세요.",
  },
  askStaff: {
    spicy: "이거 매운가요?",
    receipt: "영수증 주세요.",
    hold: "이거 따로 맡아 주실 수 있나요?",
    tryOn: "입어 봐도 되나요?",
    bag: "봉투는 필요 없어요.",
  },
  phrase: {
    // put between the allergens in {list}, and between two sentences of one line
    listSeparator: ", ",
    sentenceSeparator: " ",
    allergy: "{list} 알레르기가 있습니다.",
    allergySevere: "소량이라도 위험합니다.",
    allergyAsk: "이것이 들어가지 않은 요리가 있나요?",
    dietAsk: "제가 먹을 수 있는 것이 있나요?",
    symptoms: "{list} 증상이 있어요.",
    chronic: "지병이 있어요.",
    meds: "평소 먹는 약이 있어요.",
    askPharmacy: "맞는 약을 추천해 주실 수 있나요?",
    askDoctor: "진찰을 받고 싶어요.",
    lostThing: "{item}",
    lostThingColor: "{color} {item}",
    lost: "{when} {where} {thing}을(를) 잃어버렸어요. 들어온 게 있는지 확인해 주실 수 있나요?",
    lostAt: {
      train: "전철에서",
      taxi: "택시에서",
      shop: "가게에서",
      street: "길에서",
    },
    lostWhenText: {
      hour: "약 1시간 전에",
      morning: "오늘 아침",
      today: "오늘",
      yesterday: "어제",
    },
  },
  // what the staff's tap answers mean (STAFF_REPLIES in lib/phrases.ts)
  staffReplies: {
    yes: "네",
    no: "아니요",
    wait: "잠시만 기다려 주세요",
    there: "저쪽에 있습니다(손이 가리키는 쪽으로 가세요)",
    none: "없습니다",
    unknown: "모르겠습니다",
  },

  // ---- home: "What changed this year" rows (links are in app/page.tsx, same order) ----
  changed: [
    { k: "11월", t: "면세가 환급 방식으로 바뀌었습니다", d: "매장에서 세금 납부, 공항에서 세관 확인" },
    { k: "7월", t: "출국세 ¥3,000", d: "일본을 떠날 때마다" },
    { k: "→", t: "곧 출국하나요? 체크리스트", d: "절차 + 구매별 90일 카운트다운" },
  ],

  // ---- leaving checklist: every line is taken from the official pages linked on that screen ----
  leaving: [
    {
      title: "쇼핑할 때",
      when: "2026년 11월 1일 이후 구매분",
      steps: {
        pay: { title: "이제 매장에서 세금을 냅니다", body: "면세점은 전액을 받습니다. 세금은 세관이 물품을 확인한 뒤 나중에 매장에서 환급해 줍니다." },
        min: { title: "세금 제외 5,000엔 이상", body: "매장별, 하루 기준입니다. 영수증을 모두 보관하세요." },
        carry: { title: "물품과 영수증은 기내 수하물에 넣으세요", body: "공항에서 영수증에 적힌 물품을 모두 보여줘야 합니다. 위탁 수하물은 다시 꺼낼 수 없습니다." },
        use: { title: "소모품은 아직 개봉하거나 먹지 마세요", body: "세관 확인 전에 사용한 식품, 음료, 화장품, 의약품은 환급되지 않습니다. 세관 카운터에 알리세요." },
      },
    },
    {
      title: "공항에서",
      when: "구매 후 90일 이내",
      steps: {
        kiosk: { title: "수하물 부치기 전 면세 키오스크", body: "구매한 물품을 모두 지참하고 여권을 스캔하세요. 수하물을 부치기 전에 가세요." },
        result: { title: "초록 = 완료. 빨강 = 세관 카운터", body: "화면이 빨간색이면 물품과 영수증을 세관 카운터로 가져가세요." },
        vjw: { title: "또는 Visit Japan Web으로 온라인 처리", body: "나리타, 하네다, 간사이, 주부, 후쿠오카, 신치토세, 나하 공항에서 보안 검색 전에 할 수 있습니다." },
        transfer: { title: "먼저 국내선을 타나요?", body: "세관 확인은 일본을 최종적으로 떠나는 공항에서 받으세요." },
        time: { title: "시간을 넉넉히 잡으세요", body: "줄이 길 수 있으며, 비행기를 놓쳐도 보상받지 못합니다." },
      },
    },
    {
      title: "세관 확인 후",
      when: "비행 전과 후",
      steps: {
        refund: { title: "환급금은 매장에서 보냅니다", body: "세관이 기록을 매장에 전달합니다. 환급금이 오지 않으면 공항이 아니라 면세점에 문의하세요." },
        deptax: { title: "출국세: 3,000엔", body: "2026년 7월 1일부터 일본을 떠날 때마다 부과됩니다." },
        yen: { title: "남은 동전 다 쓰기", body: "비행기를 타기 전에 공항에서 쓰세요." },
      },
    },
  ],

  // ---- "How it works" page ----
  how: {
    title: "결정하는 방식",
    intro: "관광객에게 필요한 정보는 이미 공식 사이트에 있습니다. 빠져 있는 것은 단 하나, *어느* 것을 열지입니다. 그래서 AI는 고르기만 합니다. 사실을 작성하는 일은 없습니다.",
    layers: [
      {
        title: "고정 규칙 계층",
        body: "생명이 위험한 상황, 폭력, 지진에 대한 패턴입니다. 119 / 110 / 경보 버튼을 즉시 추가합니다. AI를 기다리지 않고, AI가 고른 카드를 가리지도 않습니다.",
        tag: "0 ms",
      },
      {
        title: "Adaption으로 학습한 라우터",
        body: "AutoScientist로 만든 Qwen3-4B-Base + LoRA, 4-bit, Ollama로 노트북에서 실행됩니다. 답을 쓰지 않습니다. 어느 서비스인지, 얼마나 급한지, 어떤 제약이 있는지를 담은 JSON 객체 하나를 반환합니다.",
        tag: "약 1.2초",
      },
      {
        title: "검증 계층",
        body: "유효한 JSON이어야 하고, 서비스가 카탈로그에 있어야 하며, 한 줄 요약에는 숫자가 없고 15단어 이하여야 합니다. 그 밖의 것은 버려지고, 대신 주제에서 직접 고르게 됩니다.",
        tag: "거부할 뿐, 추측하지 않음",
      },
      {
        title: "공식 서비스 {count}개의 카탈로그",
        body: "모든 링크를 확인했습니다(2026-12-18에 HTTP 200). 전화번호는 코드에 있으며 모델 출력에는 절대 없습니다. 직원에게 보여줄 일본어 문장은 고정된 텍스트이며 생성하지 않습니다.",
        tag: "사실의 유일한 출처",
      },
    ],
    trainedTitle: "Adaption으로 학습",
    data: [
      { k: "데이터 설계", v: "목적지 40개 × 문체 6가지(평이한 문장, 서툰 영어, 돌려 말하기, 제약 조건 포함, 문제 두 개, 함정 문장). 긴급도는 주관이 아니라 고정된 표에서 나옵니다." },
      { k: "Adaptive Data", v: "1,956행을 가져와 채점했습니다. 프롬프트는 글자 그대로 유지했습니다(모델은 실제의 정돈되지 않은 입력을 처리해야 합니다)." },
      { k: "AutoScientist", v: "Tiny(10B 미만), Qwen3-4B-Base, LoRA. 탐색 결과 r=32, alpha=64, lr 1.5e-4, 4 에포크로 정해졌습니다." },
      { k: "테스트", v: "학습에서 한 번도 보지 않은 메시지 {count}개, 스크립트로 채점." },
    ],
    compareLink: "실제 메시지로 학습 전 / 후 보기",
    afterTitle: "링크를 연 다음",
    afterIntro: "카드 40장 중 33장은 공식 서비스나 전용 서비스를 바로 엽니다. 그다음에도 카드는 현장에서 계속 도와줍니다:",
    after: [
      { t: "다음에 일어나는 일", d: "첫 단계 다음의 절차, 카드 25장에 수록" },
      { t: "표지판의 뜻", d: "화장실 패널, 쓰레기통 표시, 로커, 식권 발매기: 단어 28개 풀이" },
      { t: "그래도 안 되면", d: "검증된 다음 카드를 한 번의 탭으로" },
      { t: "지금", d: "늦은 밤: 막차, 택시, 24시간 핫라인" },
      { t: "내 카드", d: "호텔 주소, 알레르기, 식이 제한: 한 번 입력하고 한 번의 탭으로 보여주기" },
      { t: "주변 쓰레기통", d: "지도에 등록된 쓰레기통과 편의점을 거리순으로(OpenStreetMap)" },
    ],
    privacyTitle: "개인정보",
    privacy: "라우터로 전송되는 것은 메시지와 현지 시각뿐이며, 라우터는 같은 기기에서 실행할 수 있습니다. 계정이 필요 없습니다. 위치는 \"주변 쓰레기통\"을 눌렀을 때만, 그 한 번의 OpenStreetMap 검색에 사용됩니다. 내 카드, 저장한 카드, 최근 질문은 브라우저에 남습니다.",
  },

  // ---- before/after page: text for data/compare.json (numbers stay in the JSON; same order) ----
  compare: {
    metrics: ["맞는 목적지", "모델이 잡아낸 긴급 상황", "2026년 세금 규정", "응답 시간(중앙값)"],
    tags: ["2026년 면세 규정", "긴급", "긴급", "긴급"],
    urgency: { low: "낮음", medium: "보통", high: "높음", emergency: "긴급" },
    trainedModel: "Qwen3-4B-Base + Adaption LoRA(4-bit, Ollama: 데모에서 쓰는 구성)",
    note: "학습 후: Ollama의 4-bit 모델, 데모와 같은 구성(Apple Silicon Mac, 2026-12-18). 학습 전: 같은 Mac에서 bf16으로 실행한 학습 전 기본 모델. 고정 규칙 계층도 모델을 기다리지 않고 자체적으로 긴급 상황을 잡아냅니다.",
  },

  // ---- browser tab titles and descriptions ----
  meta: {
    home: { description: "일본에서 곤란한 일이 생겼나요? 한 줄만 입력하세요. 문제를 해결할 공식 서비스 하나와 직원에게 보여줄 일본어를 제공합니다." },
    share: { description: "한 줄만 입력하세요. 공식 서비스 하나, 직원에게 보여줄 일본어, 오프라인에서도 작동하는 SOS 화면을 제공합니다." },
    saved: { title: "저장한 카드", description: "이 기기에 저장한 카드입니다." },
    leaving: { title: "일본 출국 체크리스트", description: "2026년 11월 1일 이후의 면세 환급 절차와 90일 세관 확인 카운트다운." },
    how: { title: "작동 방식", description: "고정된 긴급 규칙, Adaption으로 학습한 4B 라우터, 검증, 확인된 카탈로그. 모델은 고르기만 하고 글은 작성하지 않습니다." },
    catalog: { title: "전체 서비스", description: "앱이 고를 수 있는 모든 공식 서비스." },
    compare: { title: "학습 전과 후 비교", description: "같은 4B 모델의 Adaption 학습 전과 후를 나란히 비교합니다." },
    sos: { title: "긴급 — 119, 110", description: "119 또는 110에 전화하고 주변 사람에게 일본어를 보여주세요. 오프라인에서도 작동합니다." },
  },
};
