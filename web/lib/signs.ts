// What the traveller will actually see on the spot, decoded. Fixed text written by us, not generated.
// Only common, stable labels (toilet panels, bin labels, locker and ticket machines), no prices or numbers.

export type Sign = { ja: string; en: string; warn?: boolean };

export const SIGNS: Record<string, { title: string; rows: Sign[] }> = {
  toilet: {
    title: "Buttons on the toilet panel",
    rows: [
      { ja: "流す / 洗浄", en: "Flush" },
      { ja: "大", en: "Full flush" },
      { ja: "小", en: "Half flush" },
      { ja: "おしり", en: "Rear wash" },
      { ja: "ビデ", en: "Front wash" },
      { ja: "止", en: "Stop" },
      { ja: "呼出 / 非常", en: "Emergency call, not flush", warn: true },
      { ja: "多目的 / だれでもトイレ", en: "Accessible toilet" },
    ],
  },
  trash: {
    title: "Labels on the bins",
    rows: [
      { ja: "燃えるごみ / 可燃", en: "Burnable" },
      { ja: "燃えないごみ / 不燃", en: "Non-burnable" },
      { ja: "缶", en: "Cans" },
      { ja: "びん", en: "Glass bottles" },
      { ja: "ペットボトル", en: "Plastic (PET) bottles" },
      { ja: "プラ", en: "Plastic packaging" },
    ],
  },
  coin_locker: {
    title: "On the locker panel",
    rows: [
      { ja: "空 / 空き", en: "Free" },
      { ja: "使用中", en: "In use" },
      { ja: "小 · 中 · 大", en: "Small · Medium · Large" },
      { ja: "交通系IC", en: "Pay with your IC card" },
      { ja: "暗証番号", en: "PIN code" },
      { ja: "取り出し", en: "Take out your bag" },
    ],
  },
  ticket_machine: {
    title: "On the ticket machine",
    rows: [
      { ja: "食券", en: "Meal ticket" },
      { ja: "並", en: "Regular size" },
      { ja: "大盛", en: "Large size" },
      { ja: "トッピング / 追加", en: "Extra topping" },
      { ja: "取消", en: "Cancel" },
      { ja: "おつり", en: "Change" },
      { ja: "現金のみ", en: "Cash only", warn: true },
    ],
  },
};

SIGNS.trash_sorting = SIGNS.trash;

// The next thing to try when the first step does not work. Links to another verified card.
export const PLAN_B: Record<string, { text: string; to: string }> = {
  coin_locker: { text: "All lockers full? Send your bag ahead instead.", to: "luggage_delivery" },
  trash: { text: "Not sure which bin? Ask how to sort it.", to: "trash_sorting" },
  last_train: { text: "Missed it? Get a taxi.", to: "taxi" },
  card_declined: { text: "Need cash instead? Find an ATM.", to: "cash_atm" },
  food_search: { text: "Vegetarian, vegan or halal?", to: "diet" },
  ticket_machine: { text: "Have a food allergy?", to: "allergy" },
  lost_on_train: { text: "Not found? Report the lost item.", to: "lost_item" },
  medical_find: { text: "Just need medicine?", to: "pharmacy" },
  pharmacy: { text: "Feeling worse? Find a clinic.", to: "medical_find" },
};
