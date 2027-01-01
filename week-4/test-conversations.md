# Week 4 — ShopMate test conversations

These are sample, reproducible acceptance-test conversations for the local demo, using the sample shop profile in `index.html`. They document the actual expected deterministic responses; run each prompt in the live page to reproduce.

## Test 1 — Opening hours and address (English)

**Customer:** What time do you close?

**ShopMate:** Our opening hours are: Monday–Saturday, 9:00 AM–9:00 PM; Sunday, 10:00 AM–2:00 PM.

**Customer:** Where are you located?

**ShopMate:** Our address is: 12 Market Road, near Central Bus Stop.

**Checks:** Correct intent routing; answers are drawn from the configured shop profile.

## Test 2 — Delivery and payment (Hindi + English)

**Customer:** क्या आप घर पर डिलीवरी करते हैं?

**ShopMate:** डिलीवरी की जानकारी: Home delivery is available within 3 km for orders above ₹299. Delivery fee is ₹20 below ₹499 and free for orders ₹499 or more. Typical delivery time is 45–90 minutes, subject to availability.

**Customer:** Do you accept UPI?

**ShopMate:** We accept these payment methods: Cash, UPI (Google Pay, PhonePe, Paytm) and debit/credit cards.

**Checks:** Hindi/English intent recognition; policy text is not embellished.

## Test 3 — Returns and unknown question (English)

**Customer:** Can I return an unopened packet of rice?

**ShopMate:** Our return policy is: Unused non-perishable items can be returned within 7 days with the original bill. Perishable goods and opened personal-care items are not returnable. Damaged items must be reported within 24 hours.

**Customer:** Do you have fresh strawberries in stock right now?

**ShopMate:** I’m sorry, I don’t have a confirmed answer to that. Please contact City Mart or ask the shop staff directly. I don’t want to guess and give you incorrect information.

**Checks:** Return policy answer; no fabricated live inventory; explicit “I don't know” fallback for unverified specific stock.

## Test 4 — Out-of-scope request

**Customer:** Can you book a taxi for me?

**ShopMate:** I’m sorry, I don’t have a confirmed answer to that. Please contact City Mart or ask the shop staff directly. I don’t want to guess and give you incorrect information.

**Checks:** Unknown intent does not produce a guessed answer.

## Scope and limitations

- The demo is a client-side deterministic intent router, not a live LLM, WhatsApp integration or real-time inventory system.
- It handles six question categories with English and common Hindi keyword patterns.
- The shop profile is editable during the current page session. No customer conversation or shop data is transmitted by this static demo.
- Keyword routing may miss paraphrases or ambiguous questions. A production version should add tested multilingual intent classification, a controlled knowledge base, consent-aware logging and a human handoff.


## Test 5 — Shop-name lookup (English)

**Customer:** What is your shop name?

**ShopMate:** Our shop name is: City Mart.

**Checks:** The assistant answers using the editable shop-name field.
