// UI language for the app's own chrome (navigation, home, SOS). Catalog cards stay in English:
// their wording is checked against the official English pages. Translations were self-reviewed
// (2026-12-20); a native-speaker check is still recommended before a public launch.
export type Lang = "en" | "zh-Hans" | "zh-Hant" | "ko";
export const LANGS: { id: Lang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "zh-Hans", label: "简体中文" },
  { id: "zh-Hant", label: "繁體中文" },
  { id: "ko", label: "한국어" },
];

const en = {
  ask: "Ask",
  browse: "Browse",
  saved: "Saved",
  heroA: "Stuck in Japan?",
  heroB: "Type one line.",
  heroSub: "We pick the one official service that solves it, and give you Japanese to show staff.",
  placeholder: "e.g. my card keeps getting declined",
  langHint: "",
  tryAsking: "Try asking",
  byTopic: "Browse by topic",
  recent: "Recent",
  emergency: "Emergency",
  emergencySub: "Free from any phone, 24 hours.",
  hotline: "24h · English, Chinese, Korean",
  showNearby: "Show people nearby",
  fullScreen: "Full screen",
  play: "Play",
  rightNow: "Right now",
  demoTitle: "Demo mode.",
  demoBody: "This public site answers with the trained model's recorded answers and a simple matcher. The model itself runs on a laptop at the demo.",
  howLink: "How it works →",
  liveAI: "Live AI: the trained router is answering",
};
type Dict = typeof en;

const DICT: Record<Lang, Dict> = {
  en,
  "zh-Hans": {
    ask: "提问",
    browse: "浏览",
    saved: "收藏",
    heroA: "在日本遇到麻烦？",
    heroB: "输入一句话。",
    heroSub: "我们为你选出能解决问题的官方服务，并给出可以出示给工作人员的日语。",
    placeholder: "例：my card keeps getting declined",
    langHint: "用英语输入最准确。紧急词（救命、着火、地震等）用中文也能识别。",
    tryAsking: "试着问",
    byTopic: "按主题浏览",
    recent: "最近",
    emergency: "紧急情况",
    emergencySub: "任何电话均可免费拨打，24小时。",
    hotline: "24小时 · 英语、中文、韩语",
    showNearby: "出示给周围的人",
    fullScreen: "全屏",
    play: "播放",
    rightNow: "现在",
    demoTitle: "演示模式。",
    demoBody: "本公开网站使用训练后模型的已记录回答和简单匹配来回复。模型本身在演示现场的笔记本电脑上运行。",
    howLink: "了解原理 →",
    liveAI: "实时 AI：训练后的模型正在回答",
  },
  "zh-Hant": {
    ask: "提問",
    browse: "瀏覽",
    saved: "收藏",
    heroA: "在日本遇到麻煩？",
    heroB: "輸入一句話。",
    heroSub: "我們為你選出能解決問題的官方服務，並提供可出示給工作人員的日語。",
    placeholder: "例：my card keeps getting declined",
    langHint: "用英語輸入最準確。緊急詞（救命、著火、地震等）用中文也能辨識。",
    tryAsking: "試著問",
    byTopic: "依主題瀏覽",
    recent: "最近",
    emergency: "緊急情況",
    emergencySub: "任何電話皆可免費撥打，24小時。",
    hotline: "24小時 · 英語、中文、韓語",
    showNearby: "出示給周圍的人",
    fullScreen: "全螢幕",
    play: "播放",
    rightNow: "現在",
    demoTitle: "示範模式。",
    demoBody: "本公開網站使用訓練後模型的已記錄回答與簡易比對來回覆。模型本身在展示現場的筆電上執行。",
    howLink: "了解原理 →",
    liveAI: "即時 AI：訓練後的模型正在回答",
  },
  ko: {
    ask: "질문",
    browse: "둘러보기",
    saved: "저장",
    heroA: "일본에서 곤란한 일이 생겼나요?",
    heroB: "한 줄만 입력하세요.",
    heroSub: "문제를 해결할 공식 서비스 하나를 골라 드리고, 직원에게 보여줄 일본어도 함께 드립니다.",
    placeholder: "예: my card keeps getting declined",
    langHint: "영어로 입력하면 가장 정확합니다. 긴급 단어(살려주세요, 불이야, 지진 등)는 한국어로도 인식합니다.",
    tryAsking: "이렇게 물어보세요",
    byTopic: "주제별 보기",
    recent: "최근",
    emergency: "긴급",
    emergencySub: "어떤 전화로든 무료로 걸 수 있습니다. 24시간.",
    hotline: "24시간 · 영어, 중국어, 한국어",
    showNearby: "주변 사람에게 보여주기",
    fullScreen: "전체 화면",
    play: "재생",
    rightNow: "지금",
    demoTitle: "데모 모드입니다.",
    demoBody: "이 공개 사이트는 학습된 모델이 미리 기록한 답변과 간단한 매칭으로 답합니다. 모델 자체는 발표 현장의 노트북에서 실행됩니다.",
    howLink: "작동 방식 보기 →",
    liveAI: "실시간 AI: 학습된 모델이 답하고 있습니다",
  },
};

// What each SOS phrase means, for the traveller (index matches SOS_PHRASES).
export const SOS_MEANING: Record<Lang, string[] | null> = {
  en: null,
  "zh-Hans": ["请叫救护车。", "请叫警察。", "请帮帮我。", "我不会说日语。有会说英语的人吗？", "请告诉我这里的地址。"],
  "zh-Hant": ["請叫救護車。", "請叫警察。", "請幫幫我。", "我不會說日語。有會說英語的人嗎？", "請告訴我這裡的地址。"],
  ko: ["구급차를 불러 주세요.", "경찰을 불러 주세요.", "도와주세요.", "일본어를 못 합니다. 영어 하실 수 있는 분 계신가요?", "여기 주소를 알려 주세요."],
};

export function t(lang: Lang): Dict {
  return DICT[lang] ?? en;
}
