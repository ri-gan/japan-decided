// Phone numbers live in code, never in model output or catalog text (design doc 9.2).
export const PHONE = {
  ambulance_fire: "119",
  police: "110",
  // JNTO Japan Visitor Hotline, 24h (design doc 8.3)
  jnto_hotline: "050-3816-2787",
} as const;

// Router must answer within this time; otherwise the UI shows category chips (design doc 7.4).
// 2.5 s by default (design doc). A PC without a GPU may need more: set ROUTER_TIMEOUT_MS in web/.env.local.
export const ROUTER_TIMEOUT_MS = Number(process.env.ROUTER_TIMEOUT_MS) || 2500;

export const CATEGORIES: { id: string; label: string; blurb: string }[] = [
  { id: "arrival", label: "Arrival", blurb: "Entry, SIM, cash" },
  { id: "transport", label: "Getting around", blurb: "Trains, IC card, taxi" },
  { id: "food", label: "Food", blurb: "Order, allergy, diet" },
  { id: "shop_money", label: "Shopping & money", blurb: "Tax refund, cards" },
  { id: "manners", label: "Manners & daily life", blurb: "Trash, toilet, onsen" },
  { id: "health_trouble", label: "Health & trouble", blurb: "Clinic, theft, lost" },
  { id: "disaster", label: "Disaster & weather", blurb: "Quake, typhoon, heat" },
  { id: "departure", label: "Leaving Japan", blurb: "Refund, airport, tax" },
];

export const CATEGORY_LABEL: Record<string, string> = {
  ...Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label])),
  emergency: "Emergency",
  none: "Anything else",
};

export const URGENCY_LABEL = {
  low: "No rush",
  medium: "Soon",
  high: "Urgent",
  emergency: "Emergency",
} as const;

export const CONSTRAINT_LABEL: Record<string, string> = {
  stroller: "With stroller",
  wheelchair: "Wheelchair",
  open_now: "Needs it open now",
  cash_only: "Cash only",
  no_japanese: "No Japanese",
  child: "With a child",
};

// Home "Try asking" list. cat only colours the row; the router decides the real answer.
export const EXAMPLES: { q: string; cat: string }[] = [
  { q: "Don Quijote charged me tax. Scam?", cat: "shop_money" },
  { q: "how do i order here, there's a machine", cat: "food" },
  { q: "finished my coffee an hour ago and still holding the cup", cat: "manners" },
  { q: "everything is shaking", cat: "disaster" },
  { q: "man follow me from bar, he grab my arm", cat: "emergency" },
];
