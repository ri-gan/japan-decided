// Fixed rule layer (design doc 9.1 ①, 14.1). Runs before the router and does not wait for it.
// A hit only ADDS a Call / Safety tips button; it never hides the router's card.
// False positives on metaphors are accepted (14.1): an extra button is cheap, a miss is not.

export type EmergencyHit = "call_119" | "call_110" | "safety_tips";

const P = (s: string) => new RegExp(s, "i");
// Chinese / Japanese / Korean keywords for visitors who type in their own language. No \b: CJK
// has no word boundaries. Kept to unambiguous emergency words.
const CJK = (...words: string[]) => new RegExp(words.join("|"));

const RULES: { hit: EmergencyHit; patterns: RegExp[] }[] = [
  {
    hit: "call_119",
    patterns: [
      // breathing
      P(String.raw`\b(not|no|isn'?t|stopped|can'?t (hear|feel|see) (him|her|them)?\s*)\s*breath`),
      P(String.raw`\b(can'?t|cannot|struggl\w* to|hard to|trouble|difficult) breath`),
      P(String.raw`\bbreathing (strange|weird|funny|badly|noisy)`),
      // responsiveness
      P(String.raw`\b(won'?t|doesn'?t|don'?t|not|isn'?t|no|can'?t) (wake|waking|respond|responding|answer|answering|open (his|her)? ?eyes?)\b`),
      P(String.raw`\b(can'?t|cannot) wake (him|her|them|up)\b`),
      P(String.raw`\b(not|isn'?t|is not|stopped) (moving|crying)\b`),
      P(String.raw`\bchest (isn'?t|is not|not) moving\b`),
      P(String.raw`\b(unconscious|passed out|passing out|collapsed?|fainted|seizure|convuls\w*|slumped|eyes (rolled|rolling))\b`),
      P(String.raw`\b(face|lips?)\s+(is |are |look |looks |looking |gone |turned )*(blue|grey|gray|purple)\b`),
      P(String.raw`\bface down\b`),
      P(String.raw`\b(floppy|limp)\b`),
      P(String.raw`\bhalf (his|her|their) face\b`),
      P(String.raw`\b(grab\w*|clutch\w*|holding) (his|her|their|my) chest\b`),
      // bleeding / trauma
      P(String.raw`\b(bleed\w*|blood)\b.*\b(a lot|badly|won'?t stop|not stop|heavy|heavily|everywhere|very much|much|heaps|pouring|all over)\b`),
      P(String.raw`\b(much|lots of|so much|heavy|pouring) (blood|bleeding)\b`),
      P(String.raw`\bpouring blood\b`),
      P(String.raw`\bbone (come|coming|sticking) out\b`),
      P(String.raw`\b(pinned|trapped|buried) under\b`),
      P(String.raw`\b(trapped|stuck) (in|inside) (the |an |a |our )?(elevator|lift|rubble|car|room|fire|smoke)\b`),
      P(String.raw`\b(avalanche|under (the )?snow)\b`),
      // fire / smoke (not smoking questions)
      P(String.raw`\b(on fire|caught fire|fire alarm|house fire|building fire|is burning down)\b`),
      P(String.raw`\bfire\b.*\b(room|building|hotel|hostel|kitchen|hallway|floor|next door|spreading)\b`),
      P(String.raw`\bsmoke\b.*\b(coming|filling|pouring|under the door|hallway|stairwell|full of)\b`),
      P(String.raw`\b(full of|thick with|thick) smoke\b`),
      P(String.raw`\b(curtains?|walls?|room|kitchen|cabin|car)\b.*\b(burning|in flames|flared)\b`),
      P(String.raw`\b(door|handle)\b.*\btoo hot to touch\b`),
      // allergy / medical
      P(String.raw`\b(swell\w*|swollen)\b.*\b(face|lips?|throat|tongue)\b`),
      P(String.raw`\b(face|lips?|throat|tongue)\b.*\b(swell\w*|swollen)\b`),
      P(String.raw`\b(drown(ed|ing)?(?! in)|chest pain|heart attack|stroke|overdose)\b`),
      P(String.raw`\bpull\w* (him|her|them)? ?(out|from)\b.*\b(water|pool|sea|river|bath)\b`),
      P(String.raw`\b(floating|went|go|went under|under) (face down|under water|underwater)\b`),
      CJK("救命", "救护车", "救護車", "救急車", "着火", "著火", "失火", "火灾", "火災", "火事", "昏倒", "晕倒", "暈倒", "不能呼吸", "无法呼吸", "無法呼吸", "息をしていない", "意識がない", "流血不止", "心脏病", "心臟病"),
      CJK("살려\\s?주세요", "구급차", "불이야", "불났", "불이 났", "숨을 (안|못) 쉬", "의식이 없", "쓰러졌"),
    ],
  },
  {
    hit: "call_110",
    patterns: [
      P(String.raw`\b(follow(s|ing|ed)?|stalk\w*)\b.*\b(me|us)\b`),
      P(String.raw`\b(been|is|are|was) (behind|after) (me|us)\b`),
      P(String.raw`\bbehind (me|us)\b.*\b(blocks?|minutes?|since|again|for)\b`),
      P(String.raw`\b(turn|cross)\w* (every|when|the)\b.*\b(i|we) (turn|cross)`),
      P(String.raw`\b(stops?|stopped) when(ever)? (i|we) stop`),
      P(String.raw`\b(with|has|pulled|holding|waving) (a|his|her) (knife|gun|bottle|weapon|bat)\b`),
      P(String.raw`\b(gun|weapon)\b`),
      P(String.raw`\b(attack\w*|assault\w*|beat(ing|en)?( up)?|punch\w*|smash\w*)\b`),
      P(String.raw`\bkick\w*(?! (me|us) out)\b`),
      P(String.raw`\b(is|are|was|keeps?) hitting\b|\bhit(ting)? me\b`),
      P(String.raw`\b(hit|hitting|shov\w*|push\w*) my (boyfriend|girlfriend|husband|wife|friend|son|daughter|brother|sister|mother|father|mum|mom|dad)\b`),
      P(String.raw`\b(kill|stab|hurt) (us|me|you)\b`),
      P(String.raw`\bgrab\w* (me|us|her|him|my (arm|girlfriend|boyfriend|wife|husband|friend|daughter|son))\b`),
      P(String.raw`\b(shov\w*|push\w*) (me|us|him|her)\b|\b(shov\w*|push\w*)\b.*\b(against|to the ground)\b`),
      P(String.raw`\b(threat\w*|threatning|coming at me)\b`),
      P(String.raw`\b(he|she|they|driver|man|men|guy|someone)\b.*\b(won'?t|wont|not) let (me|us) (leave|go|out|pass)\b`),
      P(String.raw`\b(locked|lock) (the )?doors?\b`),
      P(String.raw`\b(blocked|blocking) (the|our|my)\b`),
      P(String.raw`\b(not going anywhere|fighting with)\b`),
      P(String.raw`\b(kidnap\w*|abduct\w*)\b`),
      P(String.raw`\b(staring|watching) (at |up at )?(me|us|our)\b.*\b(gate|window|door|latch)\b`),
      CJK("报警", "報警", "抢劫", "搶劫", "小偷", "跟踪我", "跟蹤我", "泥棒", "ひったくり", "つけられて", "강도", "도둑", "따라오", "경찰"),
    ],
  },
  {
    hit: "safety_tips",
    patterns: [
      P(String.raw`\b(earthquake|quake|tremor|aftershock|tsunami|jishin)\b`),
      P(String.raw`\b(everything|room|building|floor|ground|bed|house|hotel|walls?|ceiling|shelves|lamp)\b.*\b(shak\w*|moving|swaying|rocking|rattling|wobbl\w*)\b`),
      P(String.raw`\b(shak\w*|swaying|rocking)\b.*\b(building|floor|ground|bed|room|hotel)\b`),
      P(String.raw`\b(evacuat\w*|emergency alert|alert on (my )?phone|alarm on (my )?phone|phone\w* (is |are |all )?(screaming|blaring|alarm\w*|buzzing))\b`),
      P(String.raw`\b(siren|warning) (in japanese|on (the )?(tv|phone|speaker))\b`),
      CJK("地震", "海啸", "海嘯", "津波", "避难", "避難", "지진", "쓰나미", "대피"),
    ],
  },
];

export function detectEmergency(message: string): EmergencyHit[] {
  const hits: EmergencyHit[] = [];
  for (const rule of RULES) {
    if (rule.patterns.some((p) => p.test(message))) hits.push(rule.hit);
  }
  return hits;
}
