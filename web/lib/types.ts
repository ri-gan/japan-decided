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
  // optional second way in, e.g. Google Maps when the main link is an iPhone app
  alt_url?: string | null;
  alt_source?: string | null;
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

// model: the Adaption-trained router answered live.
// replay: model not reachable; this is its recorded answer to the same eval message.
// matcher: model not reachable; nearest training messages (not AI). See lib/matcher.ts.
export type Engine = "model" | "replay" | "matcher";

export type RouteResponse = {
  emergency: ("call_119" | "call_110" | "safety_tips")[];
  result: RouterOutput | null;
  // why the live model gave no result: timeout, invalid JSON, unknown item_id, router not configured
  error: string | null;
  engine: Engine | null;
  // other likely destinations, best first (for "Not this")
  alternatives: string[];
  ms: number;
};
