// What happens after the first step, so the traveller is not surprised on the spot.
// Fixed text written by us from common, stable practice; no prices, times or numbers except 119.

export const NEXT_STEPS: Record<string, string[]> = {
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
};
