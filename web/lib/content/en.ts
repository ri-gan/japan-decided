// English source of all content text: the 40 catalog cards and everything written around them.
// Translations live next to this file: ja.ts, zh-Hans.ts, zh-Hant.ts, ko.ts (type ContentStrings).
// Variables are written as {name} and filled in with fmt() from lib/strings. Keep them as they are.
// Text between *stars* is shown with emphasis.
// Japanese shown to staff (show_ja, sign labels, SOS lines) is not here: it is the same in every language.
export const en = {
  // ---- catalog cards, per id. title / first_step / source are the same text as data/catalog.json ----
  // (ids, links, Japanese lines and check dates stay in the JSON). Cards we wrote ourselves have no source.
  items: {
    vjw: {
      title: "Open Visit Japan Web",
      first_step: "Open Visit Japan Web and show your QR code at immigration and customs.",
      source: "Digital Agency",
    },
    connectivity: {
      title: "Get online: Wi-Fi, SIM, eSIM",
      first_step: "Check the official guide to Wi-Fi, SIM cards and pocket Wi-Fi rental.",
      source: "JNTO",
    },
    airport_access: {
      title: "Get from airport to city",
      first_step: "Open the official airport access guide and pick your airport.",
      source: "JNTO",
    },
    cash_atm: {
      title: "Find an ATM nearby",
      first_step: "Open the map and go to the nearest ATM.",
      source: "Google Maps",
    },
    route: {
      title: "Get directions by train",
      first_step: "Open the map and type your destination to see the route.",
      source: "Google Maps",
    },
    ic_card: {
      title: "Get or charge an IC card",
      first_step: "Read the official IC card guide, then use a station ticket machine.",
      source: "JNTO",
    },
    last_train: {
      title: "Check your last train",
      first_step: "Open the map, type your destination and check the last departure tonight.",
      source: "Google Maps",
    },
    taxi: {
      title: "Get a taxi",
      first_step: "Show the driver your destination written in Japanese.",
      source: "JNTO",
    },
    lost_on_train: {
      title: "Left something on a train",
      first_step: "Show this message to station staff at the nearest station.",
    },
    food_search: {
      title: "Find food nearby",
      first_step: "Open the map and pick a restaurant near you.",
      source: "Google Maps",
    },
    ticket_machine: {
      title: "Meal ticket machine help",
      first_step: "Show this message to the restaurant staff.",
    },
    allergy: {
      title: "Tell staff your allergy",
      first_step: "Show this message to the staff before you order.",
    },
    diet: {
      title: "Vegetarian, vegan or halal",
      first_step: "Show this message to the staff before you order.",
      source: "JNTO",
    },
    restaurant_manners: {
      title: "Restaurant manners in Japan",
      first_step: "Read the official guide to eating out in Japan.",
      source: "JNTO",
    },
    taxfree_refund: {
      title: "Tax-free is now a refund",
      first_step: "Pay tax in store and keep the receipt. Within 90 days, get the customs check at the airport before you leave; the shop then refunds the tax.",
      source: "Japan Tourism Agency (MLIT)",
    },
    card_declined: {
      title: "Card not working",
      first_step: "Try another card, or withdraw cash at an ATM.",
      source: "JNTO",
    },
    coin_locker: {
      title: "Store your luggage",
      first_step: "Open Coin Locker Navi and allow location. It lists lockers and luggage storage near you (site in Japanese).",
      source: "Coin Locker Navi",
    },
    luggage_delivery: {
      title: "Send luggage ahead",
      first_step: "Look for a Hands-Free Travel counter or ask your hotel front desk.",
      source: "JNTO",
    },
    trash: {
      title: "No bin nearby",
      first_step: "Bins are usually at convenience stores and stations. Open the map to find the nearest one.",
      source: "Google Maps",
    },
    trash_sorting: {
      title: "Ask how to sort trash",
      first_step: "Show this message to your host or hotel staff.",
    },
    toilet: {
      title: "Find a toilet nearby",
      first_step: "Open Toilet Search. It finds toilets near you, with filters like accessible or baby-changing.",
      source: "Toilet Search (App Store)",
      alt_source: "Google Maps",
    },
    onsen: {
      title: "Onsen rules and tattoos",
      first_step: "Read the official onsen guide before you enter the bath.",
      source: "JNTO",
    },
    smoking: {
      title: "Find a smoking area",
      first_step: "Open the map and go to the nearest smoking area.",
      source: "Google Maps",
    },
    etiquette: {
      title: "Manners at shrines and trains",
      first_step: "Read the official list of do's and don'ts.",
      source: "JNTO",
    },
    hotline: {
      title: "Talk to the visitor hotline",
      first_step: "Call the Japan Visitor Hotline, open 24 hours in English.",
      source: "JNTO",
    },
    medical_find: {
      title: "Find a hospital or clinic",
      first_step: "Search the official list of medical institutions by area and language.",
      source: "JNTO",
    },
    pharmacy: {
      title: "Explain symptoms at a pharmacy",
      first_step: "Show this message to the pharmacist.",
      source: "Google Maps",
    },
    lost_item: {
      title: "Report a lost item",
      first_step: "Go to the nearest police box (koban) and show this message.",
      source: "JNTO",
    },
    theft: {
      title: "Report a theft",
      first_step: "Go to the nearest police box (koban) and show this message.",
      source: "JNTO",
    },
    embassy: {
      title: "Lost passport: contact your embassy",
      first_step: "Find your embassy in the official list and contact it.",
      source: "Japan Tourism Agency (Safety tips site)",
    },
    safety_tips: {
      title: "Get official disaster alerts",
      first_step: "Install the official Safety tips app for alerts and evacuation information.",
      source: "Japan Tourism Agency (Safety tips site)",
    },
    typhoon: {
      title: "Check transport disruptions",
      first_step: "Check the official safe travel page for train and flight status.",
      source: "JNTO",
    },
    heat: {
      title: "Feeling unwell from heat",
      first_step: "Open the official guide for visitors who feel ill.",
      source: "JNTO",
    },
    taxfree_airport: {
      title: "Tax refund at the airport",
      first_step: "Before baggage check-in, scan your passport at the tax-free kiosk with all your purchases in hand.",
      source: "Japan Tourism Agency (MLIT)",
    },
    airport_time: {
      title: "When to reach the airport",
      first_step: "Check your airline's check-in deadline and allow extra time for tax refunds.",
    },
    departure_tax: {
      title: "Departure tax: 3,000 yen",
      first_step: "Since 1 July 2026 the departure tax is 3,000 yen each time you leave Japan.",
      source: "JNTO",
    },
    leftover_cash: {
      title: "Use up leftover yen",
      first_step: "Spend your coins at airport shops or exchange notes at an airport counter.",
    },
    call_119: {
      title: "Call ambulance or fire",
      first_step: "Call the number below now.",
      source: "Fire and Disaster Management Agency (FDMA)",
    },
    call_110: {
      title: "Call the police",
      first_step: "Call the number below now.",
    },
    fallback: {
      title: "Ask the Japan Visitor Hotline",
      first_step: "Call the Japan Visitor Hotline for help in English, 24 hours.",
      source: "JNTO",
    },
    express_ticket: {
      title: "Limited express and seat tickets",
      first_step: "Read the official Shinkansen guide. Limited express trains need an extra ticket.",
    },
    bus: {
      title: "Ride a local bus",
      first_step: "Read the official guide to riding buses in Japan.",
    },
    hotel_help: {
      title: "Ask the front desk how to use it",
      first_step: "Show this message to the hotel front desk.",
    },
    menu_help: {
      title: "Can't read the menu",
      first_step: "Show this message to the staff.",
    },
    ask_staff: {
      title: "Ask staff a quick question",
      first_step: "Pick your question and show it to the staff.",
    },
    waiting_list: {
      title: "Join the waiting list",
      first_step: "Show this message to the staff at the entrance.",
    },
    phone_booking: {
      title: "Ask the hotel to call for you",
      first_step: "Show this message to your hotel's front desk.",
    },
  },
  // ---- topics, urgency, constraints ----
  categories: {
    arrival: { label: "Arrival", blurb: "Entry, SIM, cash" },
    transport: { label: "Getting around", blurb: "Trains, IC card, taxi" },
    food: { label: "Food", blurb: "Order, allergy, diet" },
    shop_money: { label: "Shopping & money", blurb: "Tax refund, cards" },
    manners: { label: "Manners & daily life", blurb: "Trash, toilet, onsen" },
    health_trouble: { label: "Health & trouble", blurb: "Clinic, theft, lost" },
    disaster: { label: "Disaster & weather", blurb: "Quake, typhoon, heat" },
    departure: { label: "Leaving Japan", blurb: "Refund, airport, tax" },
    emergency: { label: "Emergency" },
    none: { label: "Anything else" },
  },
  urgency: {
    low: "No rush",
    medium: "Soon",
    high: "Urgent",
    emergency: "Emergency",
  },
  constraints: {
    stroller: "With stroller",
    wheelchair: "Wheelchair",
    open_now: "Needs it open now",
    cash_only: "Cash only",
    no_japanese: "No Japanese",
    child: "With a child",
  },

  // ---- what happens after the first step, per card id ----
  next: {
    vjw: ["No QR code? Paper forms are available at the airport."],
    connectivity: ["Airport counters rent pocket Wi-Fi and sell SIM cards.", "Free Wi-Fi is common at stations and convenience stores."],
    airport_access: ["Buy a ticket at the airport counter, or tap in with an IC card."],
    cash_atm: ["ATMs at 7-Eleven and Japan Post usually accept foreign cards."],
    route: ["Pay with an IC card so you can skip the ticket machine."],
    ic_card: [
      "Top-ups at station machines are usually cash only.",
      "Touch the card on the gate going in and coming out.",
      "Gate stops you? Top up at the fare adjustment machine (精算機) before the exit.",
    ],
    last_train: ["Last trains are often earlier than you expect and very crowded. Reach the platform early."],
    taxi: [
      "The rear door opens and closes by itself. Don't pull it.",
      "Many taxis take cards and IC cards. Ask before you ride if unsure.",
    ],
    lost_on_train: [
      "Tell them the line, direction, time and which car you were in.",
      "Not found today? Items are usually sent to the line's lost-and-found office, then to the police.",
    ],
    ticket_machine: ["Hand the ticket to the staff or put it on the counter.", "Wait for your food. You don't pay again."],
    allergy: ["Point to the allergen on screen. Staff may check the ingredient list.", "If they're not sure, choose another dish."],
    card_declined: ["ATMs at 7-Eleven and Japan Post usually accept foreign cards."],
    coin_locker: [
      "Put your bag in, close the door and pay with coins or an IC card.",
      "Keep the receipt or PIN. You need it to open the locker.",
      "Lockers at big stations fill up early in the day.",
    ],
    luggage_delivery: [
      "Fill in the slip with your hotel or airport address.",
      "It usually arrives the next day or later. Keep what you need tonight.",
    ],
    trash: ["Bins are split by type. Check the labels below.", "No bin at all? Take it back to your hotel."],
    toilet: ["Flush with the panel buttons below. Don't press 呼出 (call).", "Many stations and convenience stores have free toilets."],
    onsen: [
      "Wash your whole body at the shower seats before you get in.",
      "Keep your towel and hair out of the water.",
      "Have a tattoo? Check the bath's rule first. Some offer private baths.",
    ],
    medical_find: ["Bring your passport, insurance details and any medicine you take.", "You usually pay at the counter before you leave."],
    pharmacy: ["Tell them about allergies and other medicine you take.", "Some medicines need a doctor's prescription in Japan."],
    lost_item: ["The officer fills in a lost-property report with you.", "Keep the report number for your insurance."],
    theft: ["The officer takes a report with you.", "Keep the report number. Your insurance will ask for it."],
    embassy: [
      "Report the loss at a police box first and keep the report number.",
      "Bring photos and any ID to the embassy for an emergency travel document.",
    ],
    safety_tips: ["Turn on notifications so alerts reach you.", "When an alert comes, follow staff and local announcements."],
    typhoon: ["Check your airline's flight status too.", "Stay indoors while the storm passes."],
    heat: ["Move somewhere cool, drink water and rest.", "Confused or can't drink? Call 119."],
    express_ticket: ["Rapid and express trains usually need only the normal fare ticket.", "Not sure? Show the Japanese to station staff before you board."],
    bus: ["In big cities you usually board at the front and pay a flat fare.", "Elsewhere, board at the middle door, take a numbered ticket and pay at the front when you get off.", "Press a stop button before your stop."],
    hotel_help: ["Point at the remote or panel, or show a photo of it."],
    menu_help: ["Point at the dish on the picture menu or screen."],
    ask_staff: ["Staff can answer by tapping a reply on the full screen."],
    waiting_list: ["Write your name in the alphabet and the number of people.", "Stay nearby. Names are called in order."],
    phone_booking: ["Have the shop name, date, time and number of people ready."],
  },

  // ---- the next card to try when the first step does not work, per card id ----
  planB: {
    coin_locker: "All lockers full? Send your bag ahead instead.",
    trash: "Not sure which bin? Ask how to sort it.",
    last_train: "Missed it? Get a taxi.",
    card_declined: "Need cash instead? Find an ATM.",
    food_search: "Vegetarian, vegan or halal?",
    ticket_machine: "Have a food allergy?",
    lost_on_train: "Not found? Report the lost item.",
    medical_find: "Just need medicine?",
    pharmacy: "Feeling worse? Find a clinic.",
  },

  // ---- signs on the spot: meaning of each Japanese label, same order as SIGNS[...].rows in lib/signs.ts ----
  signs: {
    toilet: {
      title: "Buttons on the toilet panel",
      rows: ["Flush", "Full flush", "Half flush", "Rear wash", "Front wash", "Stop", "Emergency call, not flush", "Accessible toilet"],
    },
    trash: {
      title: "Labels on the bins",
      rows: ["Burnable", "Non-burnable", "Cans", "Glass bottles", "Plastic (PET) bottles", "Plastic packaging"],
    },
    coin_locker: {
      title: "On the locker panel",
      rows: ["Free", "In use", "Small · Medium · Large", "Pay with your IC card", "PIN code", "Take out your bag"],
    },
    ticket_machine: {
      title: "On the ticket machine",
      rows: ["Meal ticket", "Regular size", "Large size", "Extra topping", "Cancel", "Change", "Cash only"],
    },
  },

  // ---- meaning of each card's Japanese line (show_ja in data/catalog.json), per card id ----
  show: {
    connectivity: "Where can I buy a SIM card or a Wi-Fi router?",
    cash_atm: "Where is an ATM that accepts foreign cards?",
    route: "I want to go here. Which train should I take?",
    ic_card: "I'd like to buy an IC card. Where can I get one?",
    last_train: "What time is the last train?",
    taxi: "Please take me here.",
    lost_on_train: "I left something on the train. Could you look for it?",
    ticket_machine: "I don't know how to buy a meal ticket. Could you show me?",
    allergy: "I have a food allergy. Do you have dishes without this ingredient?",
    diet: "I can't eat meat or fish. Is there anything I can eat?",
    taxfree_refund: "I'd like the tax-free procedure, please.",
    card_declined: "Can I use this card? Is there another way to pay?",
    coin_locker: "Where are the coin lockers?",
    luggage_delivery: "I'd like to send this luggage to my hotel.",
    trash: "Where is a trash bin?",
    trash_sorting: "Could you tell me how to sort the trash?",
    toilet: "Where is the toilet?",
    onsen: "I have a tattoo. May I use the bath?",
    smoking: "Where is the smoking area?",
    medical_find: "I need a hospital. Could you tell me a nearby one?",
    pharmacy: "I feel unwell. Could you recommend medicine for my symptoms?",
    lost_item: "I lost something. Could you check whether it was handed in?",
    theft: "I was robbed. I'd like to file a theft report.",
    embassy: "I lost my passport. I'd like to file a loss report.",
    typhoon: "Is this train running?",
    heat: "I feel sick from the heat. Is there somewhere I can rest?",
    taxfree_airport: "Where is the tax-free procedure kiosk?",
    leftover_cash: "Can I pay in cash and put the rest on a card?",
    express_ticket: "Do I need a limited express ticket to ride this train?",
    bus: "Does this bus go here?",
    hotel_help: "I don't know how to use something in my room. Could you show me?",
    menu_help: "Do you have a menu with pictures or in English? What do you recommend?",
    ask_staff: "Is this spicy?",
    waiting_list: "Do I write my name and wait? How long is the wait?",
    phone_booking: "Could you call this restaurant to make a reservation for me?",
  },

  // ---- meaning of the SOS lines, same order as SOS_PHRASES in lib/phrases.ts ----
  sos: [
    "Please call an ambulance.",
    "Please call the police.",
    "Please help me.",
    "I can't speak Japanese. Does anyone speak English?",
    "Please tell me the address of this place.",
  ],

  // ---- phrase builders: the traveller's side of the allergy, diet and taxi lines ----
  allergens: {
    peanut: "peanuts",
    shrimp: "shrimp",
    crab: "crab",
    walnut: "walnuts",
    cashew: "cashews",
    wheat: "wheat",
    buckwheat: "buckwheat (soba)",
    egg: "eggs",
    milk: "dairy",
    soy: "soy",
    sesame: "sesame",
    fish: "fish",
    shellfish: "shellfish",
  },
  diets: {
    vegetarian: { label: "Vegetarian", meaning: "I can't eat meat or fish." },
    vegan: { label: "Vegan", meaning: "I can't eat meat, fish, eggs or dairy." },
    halal: { label: "Halal", meaning: "I can't eat pork or anything with alcohol." },
  },
  symptoms: {
    fever: "fever",
    cough: "cough",
    throat: "sore throat",
    headache: "headache",
    stomach: "stomach ache",
    diarrhea: "diarrhoea",
    nausea: "nausea",
    dizzy: "dizziness",
    rash: "rash",
    tooth: "toothache",
    injury: "injury",
  },
  since: {
    today: "It started today.",
    yesterday: "It started yesterday.",
    days: "It started 2–3 days ago.",
    week: "It started more than 1 week ago.",
  },
  sinceChip: {
    today: "Today",
    yesterday: "Yesterday",
    days: "2–3 days",
    week: "1 week+",
  },
  lostWhat: {
    wallet: "wallet",
    phone: "smartphone",
    bag: "bag",
    umbrella: "umbrella",
    passport: "passport",
    camera: "camera",
    keys: "keys",
    ic: "IC card",
  },
  lostColor: {
    black: "black",
    white: "white",
    red: "red",
    blue: "blue",
    brown: "brown",
    silver: "silver",
  },
  lostWhen: {
    hour: "About 1 h ago",
    morning: "This morning",
    today: "Today",
    yesterday: "Yesterday",
  },
  lostWhere: {
    train: "Train",
    taxi: "Taxi",
    shop: "Shop",
    street: "Street",
  },
  lostGo: {
    train: "Show this to station staff. Tell them the line, direction and car if you know.",
    taxi: "Call the taxi company on your receipt, or show this at a police box (koban).",
    shop: "Show this to the shop staff.",
    street: "Show this at the nearest police box (koban).",
  },
  askStaff: {
    spicy: "Is this spicy?",
    receipt: "A receipt, please.",
    hold: "Could you hold this for me?",
    tryOn: "May I try this on?",
    bag: "I don't need a bag.",
  },
  phrase: {
    // put between the allergens in {list}, and between two sentences of one line
    listSeparator: ", ",
    sentenceSeparator: " ",
    allergy: "I'm allergic to {list}.",
    allergySevere: "Even a small amount is dangerous.",
    allergyAsk: "Do you have dishes without it?",
    dietAsk: "Is there anything I can eat?",
    symptoms: "I have {list}.",
    chronic: "I have a chronic illness.",
    meds: "I take regular medicine.",
    askPharmacy: "Could you recommend medicine for this?",
    askDoctor: "I'd like to see a doctor.",
    lostThing: "my {item}",
    lostThingColor: "my {color} {item}",
    lost: "I lost {thing} {where} {when}. Could you check if it was handed in?",
    lostAt: {
      train: "on a train",
      taxi: "in a taxi",
      shop: "in a shop",
      street: "on the street",
    },
    lostWhenText: {
      hour: "about 1 hour ago",
      morning: "this morning",
      today: "today",
      yesterday: "yesterday",
    },
  },
  // what the staff's tap answers mean (STAFF_REPLIES in lib/phrases.ts)
  staffReplies: {
    yes: "Yes",
    no: "No",
    wait: "Please wait a moment",
    there: "It's over there (follow their hand)",
    none: "We don't have it",
    unknown: "I don't know",
  },

  // ---- home: "What changed this year" rows (links are in app/page.tsx, same order) ----
  changed: [
    { k: "Nov", t: "Tax-free is now a refund", d: "Pay tax in store; customs check at the airport" },
    { k: "Jul", t: "Departure tax is ¥3,000", d: "Each time you leave Japan" },
    { k: "→", t: "Leaving soon? Checklist", d: "Steps + 90-day countdown per purchase" },
  ],

  // ---- leaving checklist: every line is taken from the official pages linked on that screen ----
  leaving: [
    {
      title: "While you shop",
      when: "Purchases from 1 Nov 2026",
      steps: {
        pay: { title: "You pay the tax in the shop now", body: "Tax-free shops charge the full price. You get the tax back later, from the shop, after customs checks your goods." },
        min: { title: "5,000 yen or more, excluding tax", body: "Per shop, per day. Keep every receipt." },
        carry: { title: "Keep goods and receipts in your carry-on", body: "You must show all the goods on a receipt at the airport. Checked bags can't be taken back out." },
        use: { title: "Don't open or eat consumables yet", body: "Food, drinks, cosmetics and medicine used before the customs check are not refunded. Tell the customs counter." },
      },
    },
    {
      title: "At the airport",
      when: "Within 90 days of purchase",
      steps: {
        kiosk: { title: "Tax-free kiosk before baggage check-in", body: "Scan your passport with all your purchases in hand. Go there before you check in your bags." },
        result: { title: "Green = done. Red = customs counter", body: "If the screen shows red, take your goods and receipts to the customs counter." },
        vjw: { title: "Or do it online with Visit Japan Web", body: "At Narita, Haneda, Kansai, Chubu, Fukuoka, New Chitose and Naha, before security." },
        transfer: { title: "Flying domestic first?", body: "Do the customs check at the airport you finally leave Japan from." },
        time: { title: "Allow extra time", body: "Queues can be long and a missed flight is not compensated." },
      },
    },
    {
      title: "After customs",
      when: "Before and after you fly",
      steps: {
        refund: { title: "The shop sends your refund", body: "Customs passes the record to the shop. If the refund doesn't arrive, contact the tax-free shop, not the airport." },
        deptax: { title: "Departure tax: 3,000 yen", body: "Since 1 July 2026, charged each time you leave Japan." },
        yen: { title: "Use up leftover coins", body: "Spend them at the airport before you fly." },
      },
    },
  ],

  // ---- "How it works" page ----
  how: {
    title: "How it decides",
    intro: "The information tourists need already exists on official sites. What is missing is the one move: *which* one to open. So the AI only chooses. It never writes facts.",
    layers: [
      {
        title: "Fixed rule layer",
        body: "Patterns for life-threatening situations, violence and earthquakes. Adds a 119 / 110 / alerts button instantly. Never waits for the AI, never hides its card.",
        tag: "0 ms",
      },
      {
        title: "Router trained with Adaption",
        body: "Qwen3-4B-Base + LoRA from AutoScientist, 4-bit, runs on a laptop with Ollama. It does not write answers. It returns one JSON object: which service, how urgent, what constraints.",
        tag: "~1.2 s",
      },
      {
        title: "Validation layer",
        body: "Must be valid JSON, the service must exist in the catalog, the one-line summary has no digits and at most 15 words. Anything else is dropped and you pick from topics instead.",
        tag: "rejects, never guesses",
      },
      {
        title: "Catalog of {count} official services",
        body: "Every link checked (HTTP 200 on 2026-12-18). Phone numbers live in code, never in model output. Japanese lines to show staff are fixed text, never generated.",
        tag: "the only source of facts",
      },
    ],
    trainedTitle: "Trained with Adaption",
    data: [
      { k: "Data design", v: "40 destinations × 6 writing styles (plain, broken English, indirect, with a constraint, two problems, decoys). Urgency comes from a fixed table, not taste." },
      { k: "Adaptive Data", v: "1,956 rows imported and graded. Prompts kept word-for-word (the model must handle real, messy input)." },
      { k: "AutoScientist", v: "Tiny (under 10B), Qwen3-4B-Base, LoRA. Search settled on r=32, alpha=64, lr 1.5e-4, 4 epochs." },
      { k: "Test", v: "{count} messages never seen in training, scored by script." },
    ],
    compareLink: "See before / after on real messages",
    afterTitle: "After the link",
    afterIntro: "33 of 40 cards open an official or dedicated service directly. Then the card keeps helping on the spot:",
    after: [
      { t: "What happens next", d: "The steps after the first one, on 25 cards" },
      { t: "What the signs say", d: "Toilet panel, bin labels, lockers, ticket machines: 28 words decoded" },
      { t: "If that doesn't work", d: "The next verified card, one tap away" },
      { t: "Right now", d: "Late at night: last train, taxi, the 24h hotline" },
      { t: "My cards", d: "Hotel address, allergies, diet: fill in once, show in one tap" },
      { t: "Bins near me", d: "Mapped bins and convenience stores by distance (OpenStreetMap)" },
    ],
    privacyTitle: "Privacy",
    privacy: "Only your message and your local time are sent to the router, which can run on the same machine. No account. Your location is used only when you tap \"Bins near me\", for that one OpenStreetMap search. My cards, saved cards and recent questions stay in your browser.",
  },

  // ---- before/after page: text for data/compare.json (numbers stay in the JSON; same order) ----
  compare: {
    metrics: ["Right destination", "Emergencies caught by the model", "2026 tax rules", "Answer time (median)"],
    tags: ["2026 tax-free rules", "Emergency", "Emergency", "Emergency"],
    urgency: { low: "low", medium: "medium", high: "high", emergency: "emergency" },
    trainedModel: "Qwen3-4B-Base + Adaption LoRA (4-bit, Ollama: the setup used in the demo)",
    note: "After: the 4-bit model in Ollama, the same setup as the demo (Apple Silicon Mac, 2026-12-18). Before: the untrained base model in bf16 on the same Mac. The fixed rule layer catches emergencies on its own as well, without waiting for the model.",
  },

  // ---- browser tab titles and descriptions ----
  meta: {
    home: { description: "Stuck in Japan? Type one line. Get the one official service that solves it, and Japanese to show staff." },
    share: { description: "Type one line. Get the one official service, Japanese to show staff, and an SOS screen that works offline." },
    saved: { title: "Saved cards", description: "Your saved cards, on this device." },
    leaving: { title: "Leaving Japan checklist", description: "Tax-free refund steps since 1 Nov 2026 and a 90-day customs countdown." },
    how: { title: "How it works", description: "Fixed emergency rules, an Adaption-trained 4B router, validation, and a verified catalog. The model picks, never writes." },
    catalog: { title: "All services", description: "Every official service the app can pick from." },
    compare: { title: "Before vs after training", description: "The same 4B model before and after Adaption training, side by side." },
    sos: { title: "Emergency — 119, 110", description: "Call 119 or 110 and show Japanese to people nearby. Works offline." },
  },
} as const;
