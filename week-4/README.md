# Week 4 — ShopMate AI Helper

**Brief:** A shop owner needs replies to common WhatsApp questions in Hindi and English.

## Live demo

https://mahirlokare.github.io/PromptForge-AI/week-4/

## What it does

ShopMate is a responsive, WhatsApp-style bilingual shop assistant mini-tool. It answers six common customer-question types, plus shop-name lookup from an editable shop profile:

1. Opening hours
2. Shop location
3. Delivery information
4. Payment methods
5. Returns and refunds
6. Product categories and availability guidance

It recognises common English and Hindi keywords and returns the matching shop information. The owner can edit the sample business details in the interface and save them for the current browser session.

## The required “I don't know” rule

When a question is outside the supported intents, or asks for information the shop profile cannot confirm (for example, live stock of a specific item), ShopMate does not invent an answer. It says it does not have confirmed information and directs the customer to the shop.

## Five documented sample test conversations

See [test-conversations.md](test-conversations.md) for reproducible examples covering:
- Opening hours and location.
- Hindi delivery question and English UPI question.
- Return policy followed by an unknown live-stock question.

Additional tests cover out-of-scope requests and shop-name lookup.

## Implementation

- Plain HTML, CSS and JavaScript; no build step, backend or API key.
- Bilingual keyword-based intent routing.
- Shop knowledge is stored in a clearly visible JavaScript configuration object and editable in the UI.
- Responses are populated only from configured fields.
- User and assistant messages are inserted with `textContent` / text nodes to avoid interpreting customer text as HTML.
- Responsive layout, keyboard-friendly form submission, visible labels and live chat announcements.

## Important limitations

This is a working educational prototype, not a connected WhatsApp bot or a generative LLM. It does not send messages, access live inventory, process orders or retain settings after the page session. Keyword matching can miss unusual phrasing. Before real use, connect an authorised WhatsApp Business provider, validate intents against real customer language, add reviewed business knowledge and a human handoff, and obtain appropriate privacy consent.

## Local run

Open `index.html` in a modern browser. No installation is required.
