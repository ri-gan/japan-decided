# v2 additions to the generation spec (2026-12-21)

Read data/spec/generation_spec.md first; everything there still applies. This file adds 7 items
and changes what "fallback" covers. catalog_ids.json and urgency_table.json already include them.

## What each new card does (the "say" must only describe this; never promise more)
| item_id | category | the card gives the tourist |
|---|---|---|
| express_ticket | transport | the official guide to train types (limited express needs an extra ticket; rapid/express/local; reserved cars) and a line to show station staff |
| bus | transport | the official guide to riding local buses (pay on or off, numbered ticket, stop button) and a line to show the driver |
| hotel_help | manners | a line to show the hotel front desk asking how to use the air conditioner / washer / water heater / bath |
| menu_help | food | a line to show staff asking for a picture or English menu and the recommended dish |
| ask_staff | shop_money | short lines to show staff: is it spicy, a receipt please, can you hold this, can I try it on |
| waiting_list | food | a line to show staff asking whether to write a name on the list and how long the wait is |
| phone_booking | food | a line to show the hotel front desk asking them to call a restaurant to book / change / cancel |

## fallback now also covers (no card; the hotline card)
- renting a power bank / phone charger on the go
- clothing or shoe size conversion
- sold out, closed today, fully booked, long wait at an attraction, rainy-day alternative plans

## Boundaries (decide with these)
- express_ticket vs route: asking HOW TO GET from A to B or which line/transfer -> route.
  Asking about the TYPE of train or an EXTRA ticket/seat -> express_ticket.
- bus vs ic_card: buying/charging the IC card -> ic_card. How paying/riding works on a bus -> bus.
- bus vs taxi: only bus.
- menu_help vs ticket_machine: a meal ticket MACHINE at the entrance -> ticket_machine.
  A paper/handwritten menu, a table QR code or tablet -> menu_help.
- menu_help vs restaurant_manners: tipping, paying at the register, slurping -> restaurant_manners.
- menu_help vs diet/allergy: the need is "no meat / allergy" -> diet / allergy, even if the menu is unreadable.
- waiting_list vs ticket_machine: a numbered ticket or a name list for a QUEUE -> waiting_list.
- ask_staff vs diet/allergy: "is it spicy" -> ask_staff; "does it contain pork/peanuts" -> diet/allergy.
- ask_staff vs coin_locker / luggage_delivery: shop holding an item they will buy -> ask_staff;
  storing own luggage -> coin_locker; sending luggage -> luggage_delivery.
- phone_booking vs food_search: finding a place to eat -> food_search; the place needs a PHONE booking -> phone_booking.
- hotel_help vs toilet: toilet buttons -> toilet (any toilet, including hotel).
- hotel_help vs connectivity: hotel Wi-Fi -> connectivity.
