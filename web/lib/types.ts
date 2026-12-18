export type CardKind = "use" | "show" | "call";

export type CatalogItem = {
  id: string;
  category: string;
  card: CardKind;
  title: string;
  first_step: string;
  show_ja: string | null;
  url: string | null;
  source: string;
  checked_at: string;
  sponsored: boolean;
};

export type Urgency = "low" | "medium" | "high" | "emergency";

export type RouterOutput = {
  category: string;
  item_id: string;
  urgency: Urgency;
  constraints: string[];
  say: string;
};

export type RouteResponse = {
  emergency: ("call_119" | "call_110" | "safety_tips")[];
  result: RouterOutput | null;
  // why result is null: timeout, invalid JSON, unknown item_id, router not configured
  error: string | null;
  ms: number;
};
