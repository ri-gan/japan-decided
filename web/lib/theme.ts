// One hue per topic, so a card, its tile and its list row read as the same family at a glance.
// Vermilion (shu) stays reserved for emergencies. CTA shades keep white text at >= 4.5:1.
export type Hue = {
  tint: string; // soft background
  ink: string; // text / icon on tint
  chip: string; // solid icon chip
  ring: string;
  cta: string; // primary button
  band: string; // card header gradient
  dot: string;
};

const H = (h: Hue) => h;

export const HUE: Record<string, Hue> = {
  arrival: H({ tint: "bg-sky-50", ink: "text-sky-700", chip: "bg-sky-500 text-white", ring: "ring-sky-200", cta: "bg-sky-700", band: "from-sky-100 to-sky-50", dot: "bg-sky-500" }),
  transport: H({ tint: "bg-emerald-50", ink: "text-emerald-700", chip: "bg-emerald-500 text-white", ring: "ring-emerald-200", cta: "bg-emerald-700", band: "from-emerald-100 to-emerald-50", dot: "bg-emerald-500" }),
  food: H({ tint: "bg-orange-50", ink: "text-orange-700", chip: "bg-orange-500 text-white", ring: "ring-orange-200", cta: "bg-orange-700", band: "from-orange-100 to-orange-50", dot: "bg-orange-500" }),
  shop_money: H({ tint: "bg-violet-50", ink: "text-violet-700", chip: "bg-violet-500 text-white", ring: "ring-violet-200", cta: "bg-violet-600", band: "from-violet-100 to-violet-50", dot: "bg-violet-500" }),
  manners: H({ tint: "bg-fuchsia-50", ink: "text-fuchsia-700", chip: "bg-fuchsia-500 text-white", ring: "ring-fuchsia-200", cta: "bg-fuchsia-700", band: "from-fuchsia-100 to-fuchsia-50", dot: "bg-fuchsia-500" }),
  health_trouble: H({ tint: "bg-rose-50", ink: "text-rose-700", chip: "bg-rose-500 text-white", ring: "ring-rose-200", cta: "bg-rose-600", band: "from-rose-100 to-rose-50", dot: "bg-rose-500" }),
  disaster: H({ tint: "bg-amber-50", ink: "text-amber-800", chip: "bg-amber-500 text-white", ring: "ring-amber-200", cta: "bg-amber-700", band: "from-amber-100 to-amber-50", dot: "bg-amber-500" }),
  departure: H({ tint: "bg-indigo-50", ink: "text-indigo-700", chip: "bg-indigo-500 text-white", ring: "ring-indigo-200", cta: "bg-indigo-600", band: "from-indigo-100 to-indigo-50", dot: "bg-indigo-500" }),
  emergency: H({ tint: "bg-shu-soft", ink: "text-shu", chip: "bg-shu text-white", ring: "ring-shu/30", cta: "bg-shu", band: "from-red-100 to-shu-soft", dot: "bg-shu" }),
  none: H({ tint: "bg-stone-100", ink: "text-stone-700", chip: "bg-stone-600 text-white", ring: "ring-stone-200", cta: "bg-ai", band: "from-stone-100 to-stone-50", dot: "bg-stone-500" }),
};

export const hue = (category: string) => HUE[category] ?? HUE.none;
