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

export const CATEGORIES: { id: string; label: string }[] = [
  { id: "arrival", label: "Arrival" },
  { id: "transport", label: "Getting around" },
  { id: "food", label: "Food" },
  { id: "shop_money", label: "Shopping & money" },
  { id: "manners", label: "Manners & daily life" },
  { id: "health_trouble", label: "Health & trouble" },
  { id: "disaster", label: "Disaster & weather" },
  { id: "departure", label: "Leaving Japan" },
];

export const EXAMPLES = [
  "Don Quijote charged me tax. Scam?",
  "finished my coffee an hour ago and still holding the cup",
  "how do i order here, there's a machine",
  "everything is shaking",
];
