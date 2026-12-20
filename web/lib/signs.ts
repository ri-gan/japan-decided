// What the traveller will actually see on the spot, decoded. Fixed text written by us, not generated.
// Only common, stable labels (toilet panels, bin labels, locker and ticket machines), no prices or numbers.
// The Japanese labels are here; the title and each label's meaning are in lib/content/<lang>.ts
// (signs.<id>.rows, same order as rows below).

export type Sign = { ja: string; warn?: boolean };

export const SIGNS: Record<string, { text: "toilet" | "trash" | "coin_locker" | "ticket_machine"; rows: Sign[] }> = {
  toilet: {
    text: "toilet",
    rows: [{ ja: "流す / 洗浄" }, { ja: "大" }, { ja: "小" }, { ja: "おしり" }, { ja: "ビデ" }, { ja: "止" }, { ja: "呼出 / 非常", warn: true }, { ja: "多目的 / だれでもトイレ" }],
  },
  trash: {
    text: "trash",
    rows: [{ ja: "燃えるごみ / 可燃" }, { ja: "燃えないごみ / 不燃" }, { ja: "缶" }, { ja: "びん" }, { ja: "ペットボトル" }, { ja: "プラ" }],
  },
  coin_locker: {
    text: "coin_locker",
    rows: [{ ja: "空 / 空き" }, { ja: "使用中" }, { ja: "小 · 中 · 大" }, { ja: "交通系IC" }, { ja: "暗証番号" }, { ja: "取り出し" }],
  },
  ticket_machine: {
    text: "ticket_machine",
    rows: [{ ja: "食券" }, { ja: "並" }, { ja: "大盛" }, { ja: "トッピング / 追加" }, { ja: "取消" }, { ja: "おつり" }, { ja: "現金のみ", warn: true }],
  },
};

SIGNS.trash_sorting = SIGNS.trash;

// The next thing to try when the first step does not work. Links to another verified card.
// The sentence shown is in lib/content/<lang>.ts (planB, same card id).
export const PLAN_B: Record<string, string> = {
  coin_locker: "luggage_delivery",
  trash: "trash_sorting",
  last_train: "taxi",
  card_declined: "cash_atm",
  food_search: "diet",
  ticket_machine: "allergy",
  lost_on_train: "lost_item",
  medical_find: "pharmacy",
  pharmacy: "medical_find",
};
