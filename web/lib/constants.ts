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

// Topic ids, in display order. Labels and blurbs: lib/content/<lang>.ts (categories).
export const CATEGORY_IDS = ["arrival", "transport", "food", "shop_money", "manners", "health_trouble", "disaster", "departure"] as const;

// Home "Try asking" rows. The sentences are in lib/strings/<lang>.ts (examples), in this order.
// cat only colours the row; the router decides the real answer.
export const EXAMPLE_CATS = ["shop_money", "food", "manners", "disaster", "emergency"] as const;
