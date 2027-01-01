# Week 4 — ShopMate test conversations

**Demo profile:** City Mart (sample data configured in `week-4/index.html`).

These are five documented acceptance-test conversations for the deterministic browser demo. The response examples below match the current sample profile. They are test cases, not claims that a real shop or live inventory was connected.

## Test 1 — Opening hours and location (English)

**Customer:** What time do you close?

**ShopMate:** Our opening hours are: Monday–Saturday, 9:00 AM–9:00 PM; Sunday, 10:00 AM–2:00 PM.

**Customer:** Where are you located?

**ShopMate:** Our address is: 12 Market Road, near Central Bus Stop.

**Checks:** Correct intent routing; both answers come from the configured shop profile.

## Test 2 — Delivery and payment (Hindi + English)

**Customer:** क्या आप घर पर डिलीवरी करते हैं?

**ShopMate:** डिलीवरी की जानकारी: Home delivery is available within 3 km for orders above ₹299. Delivery fee is ₹20 below ₹499 and free for orders ₹499 or more. Typical delivery time is 45–90 minutes, subject to availability.

**Customer:** Do you accept UPI?

**ShopMate:** We accept these payment methods: Cash, UPI (Google Pay, PhonePe, Paytm) and debit/credit cards.

**Checks:** Hindi delivery intent is recognised; policy details are read from the shop profile. The current prototype retains the configured English policy text after the Hindi prefix.

## Test 3 — Returns and unknown stock (English)

**Customer:** What is your return policy?

**ShopMate:** Our return policy is: Unused non-perishable items can be returned within 7 days with the original bill. Perishable goods and opened personal-care items are not returnable. Damaged items must be reported within 24 hours.

**Customer:** Do you have fresh strawberries in stock right now?

**ShopMate:** I’m sorry, I don’t have a confirmed answer to that. Please contact City Mart or ask the shop staff directly for help. I don’t want to guess and give you incorrect information.

**Checks:** Return policy is grounded in configured details; the assistant does not fabricate live inventory.

## Test 4 — Out-of-scope request

**Customer:** Can you book a taxi for me?

**ShopMate:** I’m sorry, I don’t have a confirmed answer to that. Please contact City Mart or ask the shop staff directly for help. I don’t want to guess and give you incorrect information.

**Checks:** Unknown intent triggers the explicit fallback rather than an invented answer.

## Test 5 — Shop-name lookup

**Customer:** What is your shop name?

**ShopMate:** Our shop name is: City Mart.

**Checks:** The assistant reads the editable shop-name field.

## Manual acceptance checklist

- [x] Six intent categories are implemented: shop name, hours, location, delivery, payment, returns and product information (six customer-question types; shop-name is an additional supported intent).
- [x] English and common Hindi keywords are recognised.
- [x] Five sample conversations are documented above.
- [x] Unknown and out-of-scope questions use an explicit fallback.
- [x] Specific live-stock claims are not invented.

## Scope and limitations

- This is a client-side deterministic intent router, not a live LLM, WhatsApp integration or real-time inventory system.
- It handles common English and Hindi keyword patterns; it is not a full multilingual language-understanding model.
- The shop profile is editable during the current page session. Settings are not persisted after the session.
- No customer conversation or shop data is transmitted by this static demo.
- Keyword matching can miss unusual phrasing or ambiguous questions. A production version should add tested multilingual intent classification, a controlled knowledge base, consent-aware logging and a human handoff.
