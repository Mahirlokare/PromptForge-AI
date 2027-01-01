# PromptForge AI — Generative AI & Prompt Engineering

A learning and project portfolio for a Generative AI & Prompt Engineering internship. The repository combines a Week 1 prompt-makeover assignment, an interactive browser-based prompt studio and beginner learning notes.

## Live project

**Prompt Makeover Studio:** The interactive demo source is included in this repository. GitHub Actions publishes the static site to the `gh-pages` branch. To activate the public site once, open **Settings → Pages**, choose **Deploy from a branch**, select `gh-pages` and `/ (root)`, then Save. The public site URL is [PromptForge AI](https://mahirlokare.github.io/PromptForge-AI/) after GitHub Pages finishes provisioning.

The studio is a client-side educational demo. It builds structured prompts in the browser using a deterministic template; it does not call ChatGPT, Claude, Gemini or another LLM API. No API key is required.

## Repository contents

| Path | Purpose |
|---|---|
| `index.html` | Prompt studio interface |
| `styles.css` | Responsive visual design |
| `app.js` | Scenario selection, prompt generation, quality checklist and copy action |
| `prompts/` | Five before-and-after prompt makeovers |
| `templates/` | Reusable coaching-centre notice prompt |
| `evaluation/` | Before-and-after criteria and review checklist |
| `learning-notes/` | Beginner notes, glossary and learning journal |

## Week 1 — Prompt Makeover

**Scenario:** A local coaching centre uses ChatGPT to write notices, but the results sound robotic.

### Deliverables

- [x] Five weak prompts rewritten using role, context, task and format.
- [x] Before-and-after examples with illustrative outputs.
- [x] One-line explanation for each improvement.
- [x] Reusable prompt template (stretch task).
- [x] Interactive prompt studio with five notice scenarios.
- [x] Quality checklist for role, context, task, format, tone and factual safeguards.

### Five notice scenarios

1. Fee payment reminder
2. Examination announcement
3. Class cancellation
4. New batch announcement
5. Holiday announcement

Detailed examples are available in the [prompts folder](prompts/).

## Interactive demo features

- Select one of five common coaching-centre notice scenarios.
- Choose an audience and tone.
- Add verified facts and context.
- Generate a structured prompt using role, context, task and format.
- Review a six-point prompt checklist.
- Compare a weak instruction with an improved approach.
- Copy the generated prompt for use in an AI assistant.

### Run locally

No build step or package installation is required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.
3. Choose a notice type, add details and generate a prompt.


## Week 2 — Fact-Checked Study Notes

**Topic:** How Artificial Neural Networks Learn — forward propagation, loss, backpropagation and gradient descent.

- [Open the Week 2 interactive FactCheck Study Lab](https://mahirlokare.github.io/PromptForge-AI/week-2/)
- [Read the fact-checked study notes and claim ledger](week-2/fact-checked-study-notes.md)
- [Use the two-tool comparison protocol](week-2/ai-tool-comparison-protocol.md)
- [Tool A raw-output worksheet](week-2/tool-a-output.md) · [Tool B raw-output worksheet](week-2/tool-b-output.md)

The claim ledger maps each factual claim to a supporting source. The error-audit section uses clearly labelled illustrative misconceptions, not fabricated quotations attributed to an external AI product. The stretch comparison is prepared but remains incomplete until two actual AI outputs are collected, checked and scored.

## Learning notes

- [Beginner notes: Generative AI & Prompt Engineering](learning-notes/beginner-notes.md)
- [Prompt engineering glossary](learning-notes/prompt-engineering-glossary.md)
- [Learning journal template](learning-notes/learning-journal-template.md)

## Design and engineering decisions

- Uses plain HTML, CSS and JavaScript to keep the demo lightweight and easy to inspect.
- Separates structure, styling and behaviour into individual files.
- Uses placeholders for missing details to reduce fabricated dates, fees and contact information.
- Provides responsive layouts for desktop and mobile screens.
- Keeps prompt generation local in the browser; user-entered details are not sent to an external AI service by this demo.

## Limitations and responsible use

The prompt studio creates a well-structured prompt; it does not generate or fact-check the final notice with an AI model. The generated prompt must be run in an AI assistant if a draft notice is needed. Verify dates, names, payment details, schedules and claims before publishing any notice. Do not enter confidential or sensitive personal information.

## Course roadmap

| Week | Project | Status |
|---|---|---|
| 1 | Prompt makeover | Documented; interactive demo included |
| 2 | Fact-checked study notes | Prepared: notes, claim ledger, error audit and comparison workspace |
| 3 | Prompt library for a job role | Complete: 10 prompts, examples, few-shot pattern and EvidenceGate tool |
| 4 | AI helper mini-tool | Complete: bilingual ShopMate, six question types, unknown-answer fallback and three documented test conversations |
| 5–6 | Capstone: AI workflow for a real user | Planned |

## Author

**Mahir Lokare**  
GitHub: [@Mahirlokare](https://github.com/Mahirlokare)

---

*Educational internship project. Sample notices are illustrative and contain placeholders; replace them with verified information before real-world use.*


## Verified live submission

- **Live website:** https://mahirlokare.github.io/PromptForge-AI/
- **Week 1 — Prompt Makeover:** https://mahirlokare.github.io/PromptForge-AI/
- **Week 2 — FactCheck Study Lab:** https://mahirlokare.github.io/PromptForge-AI/week-2/index.html
- **Week 2 comparison report:** [comparison-report.md](week-2/comparison-report.md)
- **Week 2 fact-checked notes:** [fact-checked-study-notes.md](week-2/fact-checked-study-notes.md)

GitHub Actions deployment was verified successful on 1 January 2027. The public homepage, Week 2 lab, and comparison report were opened and checked; no broken links were found in that verification.

**Evidence files:** The two source PDFs were reviewed from the conversation uploads. They are not yet committed as binary files in this repository; attach them to `week-2/evidence/` before claiming the raw PDFs are hosted here.


## Week 3 — Prompt Library for Customer Support

**Role:** Customer Support Specialist at a small company.

- [Open the interactive Week 3 prompt library](https://mahirlokare.github.io/PromptForge-AI/week-3/)
- [Read all 10 prompts, examples, few-shot patterns and safety checklist](week-3/prompt-library.md)

Includes ten reusable prompts for first responses, policy explanations, troubleshooting, handovers, delay updates, missing information, escalations, resolution replies, FAQs and pre-send quality review. Each includes an example input, illustrative output and quality check. The few-shot stretch task provides three on-brand examples. Example outputs are labelled illustrative; complete the test log against the organisation's chosen AI model before claiming empirical model testing.


### Original idea — EvidenceGate

Week 3 includes **EvidenceGate**, an interactive customer-support reply auditor inspired by Week 2's fact-checking and claim-ledger workflow. It flags common risky promises, sensitive-data requests and missing evidence cues, then provides a copyable evidence-check prompt. The checker is a transparent heuristic (not an LLM or factual verifier); numeric scoring was removed because phrase matching cannot establish factual accuracy. It now reports detected risk patterns and severity without claiming a safety guarantee. See the [live EvidenceGate tool](https://mahirlokare.github.io/PromptForge-AI/week-3/#evidence-gate) and its [design, limitations and test cases](week-3/prompt-library.md#original-idea--evidencegate-week-2-fact-checking-applied-to-customer-support).


## Week 3 final submission checklist

- [x] Ten customer-support prompts with role, context, task and output format.
- [x] Example input and illustrative output for each prompt.
- [x] Few-shot brand-voice examples.
- [x] Searchable, filterable interactive prompt library with copy actions.
- [x] Original EvidenceGate interactive support-reply triage tool, connecting Week 2 fact-checking to Week 3 customer support.
- [x] Risk-control documentation, test matrix, limitations and human-review safeguards.
- [x] Public Week 3 page: https://mahirlokare.github.io/PromptForge-AI/week-3/

**Testing honesty:** Example outputs and test-matrix expected results are not presented as external-model test results. EvidenceGate uses local phrase-based heuristics and does not semantically verify claims against policy. Human review remains mandatory.


## Week 4 — ShopMate AI Helper

**Client story:** A shop owner needs replies to common WhatsApp questions in Hindi and English.

- [Open the live Week 4 ShopMate helper](https://mahirlokare.github.io/PromptForge-AI/week-4/)
- [Read the Week 4 implementation README](week-4/README.md)
- [Review five sample test conversations](week-4/test-conversations.md)

The interactive mini-tool handles six intents: opening hours, location, delivery, payment, returns/refunds and product information. The shop owner can edit the sample business knowledge. It uses bilingual keyword rules and answers from the configured fields. Unknown or unconfirmed specific-stock questions trigger an explicit “I don't know” response rather than a fabricated answer.

**Implementation boundary:** This is a working client-side prototype, not a connected WhatsApp Business bot or external LLM. It requires no API key, and it does not claim to access live stock or send messages. See the Week 4 README for limitations and production next steps.
