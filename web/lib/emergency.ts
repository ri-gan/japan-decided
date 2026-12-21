// Fixed rule layer (design doc 9.1 ①, 14.1). Runs before the router and does not wait for it.
// A hit only ADDS a Call / Safety tips button; it never hides the router's card.
// False positives on metaphors are accepted (14.1): an extra button is cheap, a miss is not.

export type EmergencyHit = "call_119" | "call_110" | "safety_tips";

const P = (s: string) => new RegExp(s, "i");
// Chinese / Japanese / Korean words and phrasings for visitors who type in their own language.
// No \b: CJK has no word boundaries. Each entry is a regex fragment. Words with an everyday
// meaning (打我电话 "call me", 電車が揺れる "the train sways") are only matched in the phrasings
// that describe the emergency. Tested with data/eval/emergency_multilang.jsonl.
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
      CJK("救命", "救护车", "救護車", "救急車", "着火", "著火", "失火", "火灾", "火災(?!報知)", "火事", "昏倒", "晕倒", "暈倒", "不能呼吸", "无法呼吸", "無法呼吸", "息をしていない", "意識がない", "流血不止", "心脏病", "心臟病"),
      CJK("살려\\s?주세요", "구급차", "불이야", "불났", "불이 났", "숨을 (안|못) 쉬", "의식이 없", "쓰러졌"),
      // Japanese
      CJK("救急", "息が(でき|吸え|苦し)", "息(を)?して(い)?ない", "呼吸が(でき|苦し|おかし|止ま|弱)", "意識(が)?(ない|無い|もうろう|を失)", "気を失", "倒れ(た|て)", "目を覚まさない", "(起こしても|呼んでも)(起きない|反応)", "反応(が)?(ない|しない)", "痙攣", "けいれん", "ひきつけ", "血が(止まらない|止まらん|すごい|いっぱい|大量)", "(大量|たくさん)(の)?(血|出血)", "出血(が)?(ひどい|止まらない|多い)", "胸が(痛|苦し|締め)", "心臓発作", "脳卒中", "(喉|のど|顔|唇|舌)が(腫れ|はれ)", "アナフィラキシー", "溺れ", "煙が(出|充満|入って|すごい)", "燃えて", "閉じ込められ", "下敷き", "動かない(人|です|んだ|！|!|$)", "顔色が(紫|青)"),
      // Chinese (simplified and traditional)
      CJK("不省人事", "昏迷", "(没|沒)(有)?(意识|意識|反应|反應|呼吸|气了|氣了)", "叫不醒", "喘不(过|過)气", "喘不(过|過)氣", "呼吸(困难|困難|不(了|過来|过来))", "(抽搐|抽筋倒|癫痫|癲癇|羊癫疯|羊癲瘋)", "(血流不止|大量出血|止不住血|血止不住|流了(好|很)多血|一直(在)?流血)", "胸口(好|很|非常)?(痛|疼|闷|悶)", "胸痛", "心(脏|臟)病(发|發)", "中(风|風)", "(喉咙|喉嚨|嘴唇|脸|臉|舌头|舌頭)(都)?(肿|腫)", "(过|過)敏性休克", "溺水", "淹(死|到了|水了人)", "(冒|好多|很多|浓|濃)(烟|煙)", "起火", "烧起来|燒起來", "(被困|困在|压在|壓在)", "倒(在地上|下了|下去)", "(嘴唇|脸|臉)(发|發)(紫|青)"),
      // Korean
      CJK("숨(을|이)?\\s?(안|못)\\s?쉬", "숨이\\s?(막|차서 죽|안 쉬어)", "호흡(이|을)?\\s?(곤란|안|못|이상)", "의식(이|을)?\\s?(없|잃)", "깨어나지\\s?않", "(안|못)\\s?일어나", "반응(이)?\\s?없", "기절", "발작", "경련", "피가\\s?(안\\s?멈|멈추지|계속|많이|너무|엄청)", "출혈", "가슴(이)?\\s?(아파|통증|조여|답답)", "심장\\s?마비", "뇌졸중", "(목|얼굴|입술|혀)(이|가)?\\s?(부었|붓고|부어)", "아나필락시스", "물에\\s?빠", "익사", "연기(가)?\\s?(나|차|들어|가득)", "불(이)?\\s?(붙|번지)", "타고\\s?있", "갇혔", "갇혀", "깔렸", "입술이\\s?(파래|보라)"),
      CJK("胸が.{0,4}(痛|苦し)", "煙(が|で)?(いっぱい|充満|すごい|出て|前が見え)", "火が(出て|出た|上が)", "顔の半分", "(ろれつ|呂律)", "(言葉|ことば|話し方)が(変|おかし|出ない)", "(落ちて|流されて)(上がって|浮いて)?こない", "流され", "呼吸(が)?(くるし|苦し|しにく|でき)", "(喉|のど)に詰ま", "詰まらせ", "顔(色)?が(真っ)?(青|紫)", "(パンパン|ぱんぱん)", "(轢かれ|はねられ)", "頭から血"),
      CJK("(全是|都是|满是|滿是|好多|满|滿)(烟|煙)", "(走廊|房间|房間|楼道|樓道|屋里|屋裡)(里|裡)?(全|都)?(是|有)?(烟|煙)(?!(雾|霧|味|灰))", "(呛|嗆)得", "喘不上(气|氣)", "嗓子(都)?(肿|腫)", "嘴(歪|斜)", "半(边|邊)(脸|臉)", "(说|說|講)(话|話)(不清|大舌)", "大舌(头|頭)", "(抬不起|动不了|動不了|不动了|不動了)", "掉(进|進|到)?(泳池|水里|水裡|河里|河裡|海里|海裡|池里)", "被(浪|水)(卷|捲|冲|沖)走", "被(车|車)撞", "(摇|搖|叫|拍)(都|也)?(不醒|唔醒)", "(不醒|唔醒)", "安眠(药|藥)", "吃了一整瓶", "血流不(停|止)", "(割|划|劃)(到|得)?(很深|好深)", "噎(到|住)", "咳不出", "(脸|臉)(发|發)(黑|紫|青)", "摔下(去|来|來)"),
      CJK("가슴(을|이)?\\s?(쥐어짜|조이|짓눌)", "피가\\s?(콸콸|철철|펑펑|줄줄)", "(안|못)\\s?멈춰", "얼굴(이)?\\s?(한쪽|반쪽)", "말이\\s?(어눌|이상|안\\s?나)", "(강|바다|수영장|물)에\\s?빠", "빠졌", "눈을\\s?(안|못)\\s?(떠|뜨)", "퉁퉁\\s?(붓|부)", "호흡이\\s?(힘들|가빠|어려)", "(차에|차한테)\\s?치"),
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
      CJK("报警(?!器)", "報警(?!器)", "抢劫", "搶劫", "小偷", "跟踪我", "跟蹤我", "泥棒", "ひったくり", "つけられて", "강도", "도둑", "따라오", "경찰"),
      CJK("警察(を|に)?(呼|通報)", "110番", "(つけ|付け)(られ|てく)", "ついて(くる|きて|こられ)", "後を(つけ|付け)", "ストーカー", "(つきまと|付きまと)", "(腕|手|肩|服|髪)を(つかま|掴ま|引っ張ら)", "(つかま|掴ま)れ", "(殴|なぐ)(ら|っ)", "蹴(ら|っ)", "(叩|たた)かれ", "(ナイフ|刃物|包丁)(を)?(持|向け|振り回|突きつけ|出し)", "(脅さ|脅迫|おどさ)", "(盗まれ|盗られ|すられ|スリにあ|スリに遭)", "強盗", "痴漢", "(体|胸|お尻|尻|足)を?(触|さわ)(ら|っ)", "(触|さわ)られ", "(帰|出|行か)して(くれない|もらえない)", "喧嘩", "けんか", "襲(わ|って)", "(侵入|押し入)", "不審者"),
      CJK("(跟着|跟著|尾随|尾隨|一直跟)", "(抓|拽|扯)(住)?(我|她|他)", "(打|揍)(我|她|他)(?!(电话|電話|的电话|的電話))", "被(打|揍|踢|抢|搶|偷|摸|袭击|襲擊)", "(殴打|毆打|踢我)", "(拿|持|带|帶|亮|掏)(着|著|出)?(刀|枪|槍)", "(威胁|威脅|恐吓|恐嚇)", "(抢|搶)(了|走)", "偷了我", "(色狼|咸猪手|鹹豬手|性(骚|騷)(扰|擾)|非(礼|禮)|摸我)", "不(让|讓)我(走|离开|離開|出去)", "(打架|打起来|打起來)", "(闯|闖)(进|進|入)"),
      CJK("미행", "스토커", "쫓아(오|와)", "(팔|손|어깨|옷|머리)(을|를)?\\s?(잡|붙잡|잡아당)", "붙잡", "때(리|렸|려)", "얻어맞", "(칼|흉기|총)(을|를|로|으로)?\\s?(든|들|위협|휘두|찌르|겨누|꺼내)", "(협박|위협)", "소매치기(를|당|에게|가 내)", "(훔쳐|훔쳤|도둑맞)", "(성추행|치한)", "(몸|가슴|엉덩이)(을|를)?\\s?만", "만졌", "못\\s?나가게", "(싸움|싸우고)", "침입", "신고"),
      CJK("ひったくら", "知らない(人|男|女)が(中|部屋|家|いる)", "殺(す|され)", "追いかけ", "待ち伏せ", "窓を割", "(割って|こじ開けて|無理やり)入", "降ろしてくれない", "(ドア|鍵)を?ロック", "ドアロック", "閉じ込め"),
      CJK("被(人)?摸", "(拽|扯)(着|著)", "拉我走", "(围|圍)(着|著)打", "被.{0,4}打", "有人(进|進)(了)?我(的)?(房|屋)", "(躲在|躲进|躲進)(厕所|廁所|衣柜|衣櫃|浴室)", "陌生(男|女)?人.{0,6}(房|躲|衣柜|衣櫃)", "(弄死|杀|殺)(我|你|了你)", "刀逼", "逼(着|著)", "撬", "(锁|鎖)(了|门|門|起來|起来|车门|車門)", "不(让|讓)我(们|們)?(下车|下車|离开|離開|走|出去)", "(痴汉|痴漢)", "追我"),
      CJK("따라와", "낚아채", "끌고\\s?가", "손목(을)?\\s?잡", "(사람|남자|사람들)(한테|에게)\\s?맞", "모르는\\s?(사람|남자|여자)(이|가)?\\s?(방|집|안에|있)", "방\\s?안에\\s?모르는", "문(을)?\\s?(두드|부수|따)", "부수려", "들어오려", "문\\s?잠그", "안\\s?내려(줘|주)"),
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
      CJK("(建物|部屋|ホテル|床|地面|ベッド|家|全部|すごく|めっちゃ|ずっと|また|急に)(が|も)?(すごく|ずっと)?揺れ", "揺れ(が)?(強|ひど|すご|止まら|大き)", "余震", "(緊急)?地震速報", "(警報|特別警報)", "(洪水|土砂崩れ|氾濫)"),
      CJK("(房子|楼|樓|房间|房間|整栋|整棟|床|地板|地面|什么都|什麼都|全部|东西都|東西都|一直|突然)(都|一直|在)*(在)?(晃|摇|搖|震)", "(余震|餘震)", "地震(预警|預警|警报|警報)", "(警报|警報)", "(洪水|泥石流|山体滑坡|土石流)"),
      CJK("(건물|방|호텔|바닥|땅|침대|집|다|전부|계속|갑자기|엄청|많이)(이|가|도)?\\s?흔들", "여진", "(경보|재난\\s?문자|긴급\\s?재난)", "(홍수|산사태|해일)"),
      CJK("피난\\s?(지시|명령|경보|권고)?"),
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
