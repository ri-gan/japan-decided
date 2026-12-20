// English meaning of each card's Japanese line, so the traveller knows what they are showing.
// Translations of the fixed catalog text (data/catalog.json, show_ja).
export const SHOW_EN: Record<string, string> = {
  connectivity: "Where can I buy a SIM card or a Wi-Fi router?",
  cash_atm: "Where is an ATM that accepts foreign cards?",
  route: "I want to go here. Which train should I take?",
  ic_card: "I'd like to buy an IC card. Where can I get one?",
  last_train: "What time is the last train?",
  taxi: "Please take me here.",
  lost_on_train: "I left something on the train. Could you look for it?",
  ticket_machine: "I don't know how to buy a meal ticket. Could you show me?",
  allergy: "I have a food allergy. Do you have dishes without this ingredient?",
  diet: "I can't eat meat or fish. Is there anything I can eat?",
  taxfree_refund: "I'd like the tax-free procedure, please.",
  card_declined: "Can I use this card? Is there another way to pay?",
  coin_locker: "Where are the coin lockers?",
  luggage_delivery: "I'd like to send this luggage to my hotel.",
  trash: "Where is a trash bin?",
  trash_sorting: "Could you tell me how to sort the trash?",
  toilet: "Where is the toilet?",
  onsen: "I have a tattoo. May I use the bath?",
  smoking: "Where is the smoking area?",
  medical_find: "I need a hospital. Could you tell me a nearby one?",
  pharmacy: "I feel unwell. Could you recommend medicine for my symptoms?",
  lost_item: "I lost something. Could you check whether it was handed in?",
  theft: "I was robbed. I'd like to file a theft report.",
  embassy: "I lost my passport. I'd like to file a loss report.",
  typhoon: "Is this train running?",
  heat: "I feel sick from the heat. Is there somewhere I can rest?",
  taxfree_airport: "Where can I do the tax-free procedure?",
  leftover_cash: "Can I pay in cash and put the rest on a card?",
};

// Lines to show people around you in an emergency (SOS screen).
export const SOS_PHRASES: { ja: string; en: string }[] = [
  { ja: "救急車を呼んでください。", en: "Please call an ambulance." },
  { ja: "警察を呼んでください。", en: "Please call the police." },
  { ja: "助けてください。", en: "Please help me." },
  { ja: "日本語が話せません。英語を話せる人はいますか？", en: "I can't speak Japanese. Does anyone speak English?" },
  { ja: "ここの住所を教えてください。", en: "Please tell me the address of this place." },
];
