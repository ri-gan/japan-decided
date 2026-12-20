// Topic colours, modelled on station wayfinding: one muted colour per line (topic), used only
// for small marks (icon chip, a 3px rule, the overline). Surfaces stay paper and ink, so the
// screen reads calm and the colours stay meaningful. Vermilion (shu) is reserved for emergencies.
// Every ink colour is at least 4.5:1 on white and on the paper background.
export type Hue = {
  tint: string; // soft surface behind the icon
  ink: string; // overline / icon colour
  chip: string; // icon chip: tint + ink
  ring: string;
  cta: string; // primary button (ink for every topic: links look the same everywhere)
  bar: string; // the 3px topic rule
  dot: string;
};

const mk = (ink: string, tint: string, bar: string, ring: string): Hue => ({
  tint,
  ink,
  chip: `${tint} ${ink}`,
  ring,
  cta: "bg-ink",
  bar,
  dot: bar,
});

export const HUE: Record<string, Hue> = {
  //            ink                    tint                 bar / dot          ring
  arrival: mk("text-[#22578f]", "bg-[#e8eff7]", "bg-[#2f6aa8]", "ring-[#c9d8ea]"), // 空 sky
  transport: mk("text-[#2c6a45]", "bg-[#e6f1ea]", "bg-[#35804f]", "ring-[#c5ddcd]"), // 若竹 bamboo
  food: mk("text-[#a4481a]", "bg-[#f8ebe2]", "bg-[#c4602a]", "ring-[#ecd1c0]"), // 柿 persimmon
  shop_money: mk("text-[#5a4a96]", "bg-[#eeebf6]", "bg-[#6b5bab]", "ring-[#d7d1ea]"), // 藤 wisteria
  manners: mk("text-[#8a3561]", "bg-[#f5e8ef]", "bg-[#a04473]", "ring-[#e6cbd9]"), // 梅 plum
  health_trouble: mk("text-[#0d6b73]", "bg-[#e3f1f2]", "bg-[#13838c]", "ring-[#c0dfe1]"), // 青緑 teal
  disaster: mk("text-[#8a5a08]", "bg-[#f8f0dc]", "bg-[#c08a1c]", "ring-[#ead9ae]"), // 山吹 amber
  departure: mk("text-[#3d4b63]", "bg-[#eaedf2]", "bg-[#55657f]", "ring-[#cfd5df]"), // 鼠 slate
  emergency: { tint: "bg-shu-soft", ink: "text-shu", chip: "bg-shu text-white", ring: "ring-shu/30", cta: "bg-shu", bar: "bg-shu", dot: "bg-shu" },
  none: { tint: "bg-stone-100", ink: "text-stone-600", chip: "bg-stone-100 text-stone-600", ring: "ring-stone-200", cta: "bg-ai", bar: "bg-stone-400", dot: "bg-stone-400" },
};

export const hue = (category: string) => HUE[category] ?? HUE.none;
