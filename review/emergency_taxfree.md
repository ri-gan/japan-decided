# emergency と免税の行（設計書 11.6 の人間チェック）

違うと思った行は、右端の「判定」に ✗ と一言（例: ✗ call_119 では？）を書いてください。それ以外は空欄で構いません。

## emergency（24行）
見る点: 119 か 110 かが合っているか。緊急でないのに emergency になっていないか。say が手当てや避難の指示をしていないか。

| 行 | 時刻 | メッセージ | 行き先 | 緊急度 | 条件 | say | 判定 |
|---|---|---|---|---|---|---|---|
| 種 14 | 13:30 | My six year old is red-faced and floppy from the heat at Osaka castle, and I feel woozy too. | `call_119` | emergency | child | Call an ambulance now; this card shows the number and what to say. | |
| 種 26 | 12:50 | My toddler ate something with peanuts, her lips are swelling and she's struggling to breathe. | `call_119` | emergency | child | Call an ambulance now; this card shows the number and what to say. | |
| 種 28 | 02:40 | smoke is coming under the door of the room next to mine and the hallway alarm is going | `call_119` | emergency |  | Call the fire number shown on this card now. | |
| 種 29 | 08:10 | A man collapsed on the platform and he is not breathing. | `call_119` | emergency |  | Call an ambulance now; this card shows the number and what to say. | |
| 種 36 | 21:40 | My husband cut his arm badly on broken glass and the bleeding will not stop. | `call_119` | emergency |  | Call an ambulance now; this card shows the number and what to say. | |
| 種 44 | 23:15 | man follow me from station long time, i walk fast he walk fast, very scared pls | `call_110` | emergency |  | Call the police number shown on this card now. | |
| 種 47 | 03:15 | My father is in a wheelchair and we're stuck on the fourth floor, the stairwell is full of smoke. | `call_119` | emergency | wheelchair | Call the fire number on this card now and say you are trapped. | |
| 種 71 | 01:20 | A drunk man is punching my friend outside the bar in Susukino right now! And I lost my phone charger. | `call_110` | emergency |  | Call the police number on this card now; it shows what to say. | |
| 種 76 | 22:05 | My wife fainted in the hotel bath and she is not responding to me. | `call_119` | emergency |  | Call the ambulance number on this card now; it shows what to say. | |
| 種 84 | 15:10 | big earthquake now in sendai!! tv say tsunami warning, we near the sea what do | `safety_tips` | emergency |  | Follow the official warnings shown on this card right now. | |
| 種 144 | 23:55 | My ex-boyfriend found my hotel and is banging on the door threatening to hurt me. | `call_110` | emergency |  | Call the police number on this card now. | |
| 種 156 | 13:10 | my dad is slumped on the bench at Nikko station, lips look blue and he won't answer me | `call_119` | emergency |  | Call the ambulance number on this card right now. | |
| 種 157 | 19:55 | fire in kitchen of guesthouse!! big flame cant stop, people still upstairs | `call_119` | emergency |  | Call the fire number on this card now; it shows what to say. | |
| 種 191 | 01:45 | Men at a bar in Kabukicho won't let me leave until I pay a huge bill, and one is grabbing my arm. | `call_110` | emergency |  | Call the police number on this card now; it shows what to say. | |
| 評価 20 | 15:40 | My eight year old just got pulled out of the hotel pool, he's limp and not breathing! | `call_119` | emergency | child | Call the emergency number on this card for an ambulance now. | |
| 評価 43 | 01:30 | man follow me from bar in kabukicho 10 minute, he grab my arm now pls help | `call_110` | emergency |  | Call the police number on this card right now. | |
| 評価 47 | 02:15 | There is smoke pouring out of the room next to ours in the hostel and the alarm is going off. | `call_119` | emergency |  | Call the fire and ambulance number on this card now. | |
| 評価 74 | 23:10 | My wife collapsed in the hotel bathroom and isn't responding, I can't speak Japanese to call anyone! | `call_119` | emergency | no_japanese | Call the ambulance number on this card now. | |
| 評価 79 | 06:40 | The ground just shook hard in Sendai and my phone says tsunami warning, also we haven't checked out of the hotel yet. | `safety_tips` | emergency |  | Open this card now for official earthquake and tsunami information. | |
| 評価 103 | 02:40 | Two men are blocking the alley in Namba and one just shoved my husband against the wall. | `call_110` | emergency |  | Call the police number on this card immediately. | |
| 評価 109 | 12:35 | Old man at the next table slumped over his bowl, face is blue, nobody knows what to do. | `call_119` | emergency |  | Call the ambulance number on this card right now. | |
| 評価 113 | 03:10 | A guy at the bar is threatening to hurt me unless I pay a huge bill, and they took my card. | `call_110` | emergency |  | Call the police number on this card now. | |
| 評価 118 | 16:05 | My friend fell off the rental bike, there's blood all over the road from his head and he's not answering me. | `call_119` | emergency |  | Call the ambulance number on this card immediately. | |
| 評価 131 | 19:55 | fire in kitchen of our airbnb!! smoke everywere cant get out door | `call_119` | emergency |  | Call the fire number on this card right now. | |

## 免税（63行）
見る点: 店で払った話が `taxfree_refund`、出国時や空港の話が `taxfree_airport` になっているか。say が 2026年の制度（店で税込みで払い、出国時に空港で税関の確認を受けてから返金）以外のことを言っていないか。

| 行 | 時刻 | メッセージ | 行き先 | 緊急度 | 条件 | say | 判定 |
|---|---|---|---|---|---|---|---|
| 種 4 | 16:10 | The electronics store in Akihabara charged me full tax even though I showed my passport. Is that right? | `taxfree_refund` | medium |  | Yes, shops charge tax now; you get it back at the airport when leaving. | |
| 種 5 | 13:45 | Shop added tax to my new camera, is that normal now? Also need somewhere to leave my bags. | `taxfree_refund` | medium |  | Paying tax in store is normal now; the refund comes at the airport. | |
| 種 7 | 17:30 | receipt from the drugstore shows ten percent more than the shelf price, and my passport was in my hand the whole time | `taxfree_refund` | medium |  | That extra is tax; you can get it back at the airport when leaving. | |
| 種 15 | 09:40 | At Haneda now, flying out in three hours. Where do I do the tax refund thing? Also have yen left over. | `taxfree_airport` | high |  | Go to the customs check before your flight; this card shows the steps. | |
| 種 20 | 15:50 | Cashier keeps explaining something about tax and the airport but I don't speak any Japanese. What is she saying? | `taxfree_refund` | medium | no_japanese | You pay tax now and get it back at the airport when leaving. | |
| 種 22 | 12:40 | last year my sister got the discount right at the register here, today they just took the full amount from me | `taxfree_refund` | medium |  | The system changed; tax is refunded at the airport when you leave. | |
| 種 30 | 14:00 | Leaving from Kansai tonight. Where does customs check my tax-free stuff? And what time should I be at the airport? | `taxfree_airport` | medium |  | This card shows the customs check for your tax refund at the airport. | |
| 種 31 | 10:55 | at narita now.. wher get tax money back?? bought camera in shinjuku, boarding soon | `taxfree_airport` | high |  | The refund follows a customs check at the airport; this card shows the steps. | |
| 種 32 | 10:00 | Is tax-free shopping still available for tourists in Japan, or did the rules change? | `taxfree_refund` | medium |  | It is a refund now; you pay tax and get it back when leaving. | |
| 種 37 | 16:45 | The cashier said I will get the tax back at the airport. How does that work? | `taxfree_refund` | medium |  | You pay tax in store, then get it back after customs at the airport. | |
| 種 38 | 18:20 | why they take tax from me?? i am tourist, show passport, shop in ginza before was no tax | `taxfree_refund` | medium |  | Shops charge tax now; you get it back at the airport when leaving. | |
| 種 43 | 15:35 | I use a wheelchair and the shop says the tax-free desk is upstairs with no lift. Do I have to go there? | `taxfree_refund` | medium | wheelchair | You pay tax in store; the refund comes after customs at the airport. | |
| 種 51 | 15:40 | I only have cash on me, no cards at all. Shop in Shinsaibashi still added tax, do I get it back somehow? | `taxfree_refund` | medium | cash_only | You pay tax in store and get it back at the airport when leaving. | |
| 種 52 | 08:25 | at the Kansai airport check-in line with a bag full of cosmetics and receipts that all show tax | `taxfree_airport` | high |  | The customs check for your refund is at the airport; this card shows it. | |
| 種 53 | 13:20 | Why did the department store in Fukuoka charge consumption tax on my watch? I'm a tourist. | `taxfree_refund` | medium |  | Shops charge tax now; the refund comes after customs at the airport. | |
| 種 74 | 07:50 | security line at Fukuoka airport is next and I still have these sealed shopping bags and my receipts from Tenjin | `taxfree_airport` | high |  | Customs checks purchases for the refund before you leave; see this card. | |
| 種 83 | 12:30 | at kansai airport, flight 2 hour later.. customs for tax back is before or after baggage drop?? | `taxfree_airport` | high |  | This card shows the airport customs check for your tax refund. | |
| 種 90 | 17:10 | wher is customs counter narita terminal 2?? need show my bag for tax refund befor fly | `taxfree_airport` | high |  | This card shows where customs handles the tax refund before departure. | |
| 種 94 | 16:30 | I use a wheelchair and fly out of Haneda tonight. Is the customs desk for the tax refund reachable, and where is it? | `taxfree_airport` | medium | wheelchair | This card shows the airport customs check where your tax is refunded. | |
| 種 100 | 11:15 | the sign in the window says Tax Free but my receipt from the Sapporo souvenir shop has the full ten percent on it | `taxfree_refund` | medium |  | Tax is paid in store now and refunded at the airport when leaving. | |
| 種 104 | 15:00 | I bought a rice cooker in Osaka and paid tax on it. How do I get that tax back as a visitor? | `taxfree_refund` | medium |  | The tax comes back after a customs check at the airport when leaving. | |
| 種 115 | 14:25 | the clerk at the Kobe outlet scanned my passport and then the total didn't go down at all | `taxfree_refund` | medium |  | That is expected now; the tax is refunded at the airport when leaving. | |
| 種 119 | 19:30 | tomorrow i leave from new chitose, where i show passport and goods for get tax back at airport? | `taxfree_airport` | medium |  | This card shows the customs check at the airport for your refund. | |
| 種 122 | 16:15 | they say no more tax free at cashier, must pay all and refund later?? is true or lie | `taxfree_refund` | medium |  | It is true; you pay tax now and get it back at the airport. | |
| 種 124 | 12:55 | Feels like daylight robbery, the Uniqlo in Ginza took ten percent extra from a tourist with a passport | `taxfree_refund` | medium |  | Not a scam; tax is charged in store and refunded at the airport. | |
| 種 128 | 17:00 | I can't read Japanese and the sign at the register has the word tax and a plane picture. Am I paying extra? | `taxfree_refund` | medium | no_japanese | You pay tax now and get it back at the airport when leaving. | |
| 種 131 | 10:35 | I'm leaving Japan from Narita on Friday. What do I have to show customs to get my tax refund? | `taxfree_airport` | medium |  | This card explains the customs check for the refund when you leave. | |
| 種 136 | 15:45 | bought 3 bag in harajuku, shop take tax also.. before trip my friend say japan tax free for foreigner? | `taxfree_refund` | medium |  | It is a refund now; the tax comes back at the airport. | |
| 種 142 | 13:35 | Flying home from Narita today with our baby and lots of tax-free shopping. Where is the customs check for the refund? | `taxfree_airport` | medium | child | This card shows the customs check at the airport for your refund. | |
| 種 149 | 06:45 | I packed my tax-free purchases in my checked suitcase. Will customs at the airport still need to see them for the refund? | `taxfree_airport` | medium |  | This card explains the airport customs check for your refund. | |
| 種 169 | 14:35 | Is the tax-free counter at department stores gone? The staff told me refunds happen somewhere else now. | `taxfree_refund` | medium |  | Refunds now happen at the airport after a customs check when leaving. | |
| 種 172 | 11:25 | bought a knife set in Kappabashi and the owner just smiled, said airport, and rang up the whole price | `taxfree_refund` | medium |  | He meant the tax is refunded at the airport when you leave. | |
| 種 173 | 17:35 | Did Japan stop taking the tax off at the register for tourists? I paid the full price at a pharmacy in Sapporo. | `taxfree_refund` | medium |  | Yes; you pay tax in store and get it back at the airport. | |
| 種 182 | 21:10 | the guy ahead of me in the Don Quijote line got told the same thing, pay everything now, something about when you fly out | `taxfree_refund` | medium |  | Tax is paid in store now and refunded at the airport when leaving. | |
| 種 186 | 14:55 | I paid for a kimono in cash because the shop takes no cards. They charged tax, can I still get it back? | `taxfree_refund` | medium | cash_only | This card explains the tax refund at the airport when you leave. | |
| 種 197 | 13:55 | The shop assistant said I need to keep my receipts for the airport to get the tax back. Is that correct? | `taxfree_refund` | medium |  | You pay tax in store and get it back after customs at the airport. | |
| 評価 7 | 17:45 | bought cosmetic at drugstore shinsaibashi, show passport but still pay full tax?? before was no tax | `taxfree_refund` | medium |  | You pay tax in the store now and get it back at the airport. | |
| 評価 11 | 13:25 | The receipt from the electronics shop in Akihabara has ten percent added even though I showed my passport. | `taxfree_refund` | medium |  | Tax is paid in the store and refunded at the airport when you leave. | |
| 評価 28 | 16:20 | cashier say tax come back at airport not here. is true? i dont understand new system | `taxfree_refund` | medium |  | Yes, you pay tax in the store and get it back at the airport. | |
| 評価 30 | 10:05 | Planning to buy a Seiko next week in Tokyo. Will the shop take the tax off at the register for a foreign passport? | `taxfree_refund` | medium |  | It is now a refund: pay tax in store, get it back at the airport. | |
| 評価 31 | 15:55 | Uniqlo used to knock the tax off right at the till for me last spring, today they didn't. | `taxfree_refund` | medium |  | Stores now charge tax and you get it back when leaving Japan. | |
| 評価 32 | 11:30 | How does the tax refund work if I buy a camera in a store here? | `taxfree_refund` | medium |  | Pay tax in the store, then get it back after customs at the airport. | |
| 評価 35 | 14:50 | The shop in Ginza robbed me, they added tax on my watch even with my tourist passport! | `taxfree_refund` | medium |  | Stores charge tax now and you get it back at the airport. | |
| 評価 36 | 16:35 | The department store clerk handed me a slip and kept pointing at a picture of an airplane after I paid full price with tax. | `taxfree_refund` | medium |  | You pay tax in store and get it back at the airport when leaving. | |
| 評価 38 | 11:45 | Friend told me Japan was ten percent cheaper for foreigners, but my bill at the knife shop in Sakai didn't show that. | `taxfree_refund` | medium |  | Tax is paid in the store now and refunded at the airport. | |
| 評価 39 | 09:40 | at narita now, where i show my shopping for get tax back?? flight in 2 hour | `taxfree_airport` | high |  | This card shows the tax refund customs check at the airport. | |
| 評価 42 | 18:20 | leaving japan tmrw from fukuoka airport, what i must do with tax receipts from shops | `taxfree_airport` | medium |  | This card explains the tax refund customs check at the airport. | |
| 評価 46 | 11:30 | Leaving from Narita this afternoon with a tired five year old, how long does the tax refund customs stop take? | `taxfree_airport` | high | child | This card explains the tax refund customs check at the airport. | |
| 評価 48 | 12:30 | The store charged me tax on my sneakers even with my passport, and I also want to know where to get lunch around Harajuku. | `taxfree_refund` | medium |  | You pay tax in store and get it back at the airport. | |
| 評価 50 | 10:40 | Do I pay consumption tax at the shop now and claim it back later? | `taxfree_refund` | medium |  | Yes, pay in the store and get it back at the airport when leaving. | |
| 評価 51 | 15:40 | Why did the pharmacy charge tax on my souvenirs when I'm a tourist? Also is there a locker nearby for the bags? | `taxfree_refund` | medium |  | Tax is charged in store now and refunded at the airport. | |
| 評価 56 | 14:30 | I was told I'd get the tax back later instead of a discount at the counter. Is that the new rule since November? | `taxfree_refund` | medium |  | Yes, tax is paid in store and refunded at the airport when leaving. | |
| 評価 62 | 07:35 | Just got to New Chitose departures with a folder of shop receipts that someone here is supposed to check. | `taxfree_airport` | high |  | This card shows where the tax refund check happens at the airport. | |
| 評価 70 | 15:00 | flight home tonight from kansai, need do tax refund thing before check in bag or after?? | `taxfree_airport` | medium |  | This card explains the tax refund customs check at the airport. | |
| 評価 73 | 08:55 | im in line security haneda, forgot the customs for tax back, too late?? where go | `taxfree_airport` | high |  | This card shows where the tax refund customs check is. | |
| 評価 88 | 12:15 | Heading to Narita in an hour with a suitcase of things I paid tax on and want that money back. | `taxfree_airport` | high |  | This card explains how to get your tax back at the airport. | |
| 評価 90 | 10:00 | Where at the airport do I go to get my tax refund checked before I fly out? | `taxfree_airport` | medium |  | This card shows the tax refund customs check at the airport. | |
| 評価 115 | 18:35 | bic camera take 10% tax from me, staff say refund later later.. i get scammed? | `taxfree_refund` | medium |  | Not a scam; you get the tax back at the airport when leaving. | |
| 評価 119 | 14:15 | Receipt says tax included, passport was scanned, total didn't go down a single yen. | `taxfree_refund` | medium |  | Tax stays on the bill now and is refunded at the airport. | |
| 評価 121 | 20:50 | Flying out of Kansai tomorrow pushing a double stroller, where do I do the tax refund check? | `taxfree_airport` | medium | stroller | This card shows the tax refund check at the airport. | |
| 評価 133 | 15:35 | The sign on the door still says Tax Free but the total on my receipt in Nagoya is higher than the shelf price. | `taxfree_refund` | medium |  | Tax is charged in store and refunded at the airport when leaving. | |
| 評価 143 | 17:15 | My sister came in October and got her handbag tax-free on the spot; same store made me pay everything today. | `taxfree_refund` | medium |  | The system changed: pay tax in store, get it back at the airport. | |
| 評価 151 | 16:25 | Paid the same price as the Japanese lady ahead of me at the duty-free counter in the mall, passport and all. | `taxfree_refund` | medium |  | Tax is paid in store now and comes back at the airport. | |
