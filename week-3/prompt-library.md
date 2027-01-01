# Week 3 — Prompt Library for a Customer Support Team

**Client:** A small company wants consistent, useful AI prompts for its customer-support team.  
**Role selected:** Customer Support Specialist (email, chat and ticket support).  
**Goal:** Give agents reusable prompts that improve clarity, consistency, empathy and safe escalation without inventing company policy.

## How to use this library

1. Replace every `[placeholder]` with approved, current information.
2. Remove customer personal data, passwords, payment-card data and authentication secrets before using an AI assistant.
3. Paste the prompt into the organisation's approved AI tool.
4. Check the output against the ticket and current policy before sending.
5. Never let the model promise refunds, credits, delivery dates or exceptions unless the supplied policy explicitly authorises them.

**Testing note:** Each entry includes a test input and an illustrative expected output to make the prompt's behaviour inspectable. These examples are authored acceptance examples, not claims of live execution against a named external model. Run all ten in your chosen AI tool and record model/date before calling them empirically tested.

## Prompt 01 — First response to a new ticket

**Use when:** A customer reports an issue for the first time.

**Prompt**
```text
Role: You are a customer-support specialist for [company].
Context: The customer contacted us about [issue]. Approved facts and policy: [paste only relevant verified policy]. Customer message: [paste redacted message].
Task: Draft a first response that acknowledges the issue, briefly restates what you understood, asks only essential missing questions, and explains the next step. Do not claim the issue is fixed or invent timelines, policies, fees or guarantees.
Format: Subject (if email), greeting, 2–4 short paragraphs, next step, sign-off. Use a warm, clear, professional tone. If information is missing, use [NEEDS CONFIRMATION].
```

**Example input:** Customer says their order is marked delivered but has not arrived. No delivery investigation result is available.  
**Illustrative output:** “Hi [Name], I’m sorry your order is showing as delivered when you haven’t received it. I can help check this. Could you confirm whether anyone at your address or reception may have accepted it? I’ll use that information to guide the next step. Thank you for your patience.”

**Quality check:** Acknowledges the issue; asks a relevant question; makes no unsupported delivery promise.

## Prompt 02 — Explain a policy in plain language

**Use when:** A customer does not understand a published policy.

**Prompt**
```text
Role: You explain [company]'s customer policy clearly and neutrally.
Context: Approved policy text: [paste exact current policy]. Customer question: [question].
Task: Explain only what the supplied policy says. Separate confirmed rules from anything the policy does not answer. Do not reinterpret legal wording as a guarantee or create exceptions.
Format: Short answer; “What this means”; “What I need to confirm” (only if needed). Use plain English and a respectful tone.
```

**Example input:** Policy says unused items can be returned within 14 days with proof of purchase. Customer asks if a used item can be returned.  
**Illustrative output:** “The policy provided covers unused items returned within 14 days with proof of purchase. It does not specify whether used items qualify, so I can’t confirm that from this text. I can ask the support team to check the applicable exception policy.”

**Quality check:** Does not extend the policy beyond the supplied wording.

## Prompt 03 — Troubleshooting checklist

**Use when:** A customer reports a technical problem.

**Prompt**
```text
Role: You are a patient Tier-1 technical-support agent.
Context: Product/service: [name and version]. Problem: [symptom]. Device/environment: [details]. Known troubleshooting guidance: [approved steps].
Task: Create a safe, ordered troubleshooting checklist from the supplied guidance. Start with low-risk checks. Do not invent product features or ask the customer to expose passwords, security codes or private data. Flag any step that could delete data or change settings.
Format: Numbered steps. For each: action, expected observation, what to do if it fails. End with escalation information for unresolved issues.
```

**Example input:** App closes when opened on Android; approved guide says restart app, check update, restart device.  
**Illustrative output:** “1. Close and reopen the app. Check whether it stays open. 2. Check the app store for an available update. Install only the official update. 3. Restart the device and try again. If it still closes, share the app version and device model with support. Do not share account passwords.”

**Quality check:** Steps are ordered, safe and grounded in the supplied guide.

## Prompt 04 — Summarise a long support conversation

**Use when:** An agent takes over an existing ticket.

**Prompt**
```text
Role: You are preparing an accurate handover for another support agent.
Context: Conversation transcript (redacted): [paste transcript].
Task: Summarise only information present in the transcript. Separate customer-reported facts from actions actually completed. Highlight unresolved questions and commitments, and flag contradictions.
Format: Issue; customer impact; timeline; actions completed; confirmed commitments; unresolved items; recommended next action. Use concise bullets.
```

**Example input:** Customer reports two failed login attempts; agent sent a password-reset link; customer has not confirmed success.  
**Illustrative output:** “Issue: Customer cannot sign in. Actions completed: Agent sent a password-reset link. Status: Resolution not confirmed. Next action: Ask whether the customer could complete the reset; if not, follow the approved account-recovery process.”

**Quality check:** Does not mark an unconfirmed action as resolved.

## Prompt 05 — Write an empathetic delay update

**Use when:** A service, delivery or response is delayed.

**Prompt**
```text
Role: You write customer updates for [company].
Context: Verified status: [status]. Confirmed reason (if shareable): [reason]. Approved next update time: [time or NOT PROVIDED]. Customer message: [redacted message].
Task: Draft an honest update that acknowledges inconvenience, states only confirmed facts and gives the next step. Never invent a cause, new ETA, compensation or guarantee. If no ETA is supplied, say it is not yet confirmed.
Format: 80–120 words, warm and accountable, short paragraphs, no defensive language.
```

**Example input:** Dispatch is delayed; no revised delivery estimate has been confirmed.  
**Illustrative output:** “I’m sorry your order is taking longer than expected. The dispatch is delayed, and we do not yet have a confirmed revised delivery estimate. We’re checking the latest status and will share an update when it is confirmed. Thank you for bearing with us.”

**Quality check:** Transparent about uncertainty; no fabricated ETA.

## Prompt 06 — Request missing information

**Use when:** A ticket cannot progress because key details are missing.

**Prompt**
```text
Role: You are a considerate customer-support agent.
Context: Customer issue: [issue]. Information already provided: [details]. Approved information needed to investigate: [list].
Task: Ask only for missing, necessary information. Explain briefly why each item helps. Do not request passwords, OTPs, full card numbers or unnecessary sensitive information.
Format: Friendly message with a short numbered list and a secure-submission reminder if relevant.
```

**Example input:** Customer reports a billing discrepancy but provides no invoice reference or billing date.  
**Illustrative output:** “I can help look into the billing difference. Could you share the invoice number and the date shown on the invoice? Please do not send full card details or security codes.”

**Quality check:** Requests minimal, relevant and safe details.

## Prompt 07 — Convert a ticket into an internal escalation

**Use when:** The issue needs a specialist or supervisor.

**Prompt**
```text
Role: You prepare concise internal escalations for [company] support.
Context: Redacted ticket details: [details]. Escalation categories and routing rules: [approved rules].
Task: Create an escalation note using only confirmed information. State impact, steps already attempted, evidence available and the exact decision/help needed. Do not assign blame or guess root cause. If urgency is unclear, mark it for human triage.
Format: Category; summary; customer impact; confirmed facts; troubleshooting/actions; attachments/evidence; requested action; urgency (only if supported by policy).
```

**Example input:** Checkout error continues after the approved browser refresh step; several customers are affected according to confirmed tickets.  
**Illustrative output:** “Category: Checkout issue. Summary: Checkout errors remain after the approved refresh step. Impact: Multiple customer reports are recorded. Actions: Browser refresh attempted. Requested action: Technical team to investigate checkout availability. Urgency: Human triage required under the supplied routing rules.”

**Quality check:** Escalation is factual and actionable.

## Prompt 08 — Turn a resolution into a customer reply

**Use when:** A verified fix or answer is available.

**Prompt**
```text
Role: You are a customer-support specialist closing the loop with a customer.
Context: Customer issue: [issue]. Confirmed resolution: [verified action/result]. Any remaining customer action: [action or none]. Relevant policy: [policy].
Task: Explain what was done, what the customer should do next (if anything), and how to reply if the issue continues. Do not claim success beyond the supplied confirmation.
Format: Greeting; concise resolution; next step; invitation to reply; sign-off. Avoid jargon.
```

**Example input:** Support confirmed the account email was corrected; customer must sign in again.  
**Illustrative output:** “We’ve confirmed that the email address on your account has been corrected. Please sign out and sign back in using the updated address. If you still have trouble accessing your account, reply here and we’ll help with the next step.”

**Quality check:** Resolution and next step match supplied facts.

## Prompt 09 — Create a concise FAQ answer

**Use when:** Repeated questions need a consistent knowledge-base response.

**Prompt**
```text
Role: You are a knowledge-base editor for [company].
Context: Customer question: [question]. Approved source material: [paste current source].
Task: Write a self-contained answer based only on the source. Include a clear answer first, then steps or conditions. Flag gaps rather than filling them with assumptions.
Format: FAQ title; answer (40–90 words); source/policy reference; “Needs confirmation” if the source is incomplete.
```

**Example input:** Source says support is available Monday–Friday, 9 a.m.–6 p.m.; timezone is not specified.  
**Illustrative output:** “When is support available? Our support team is available Monday to Friday, 9:00 a.m. to 6:00 p.m. The source provided does not specify a timezone; please confirm the applicable timezone before publishing this answer.”

**Quality check:** Preserves the missing timezone instead of guessing.

## Prompt 10 — Quality-check a draft before sending

**Use when:** An agent wants a final review of a customer response.

**Prompt**
```text
Role: You are a support quality reviewer.
Context: Customer message (redacted): [message]. Draft reply: [draft]. Approved policy/facts: [source].
Task: Check whether the reply answers the customer, is empathetic and clear, follows the supplied policy, protects privacy and avoids unsupported promises. Identify every claim that is not supported by the supplied facts. Do not rewrite silently.
Format: Pass/needs revision; issue list with severity; unsupported claims; suggested corrected reply; final human-review reminder.
```

**Example input:** Draft promises a refund “tomorrow” but supplied policy only says eligible refunds are reviewed within five business days.  
**Illustrative output:** “Needs revision. Unsupported claim: ‘refund tomorrow’. The supplied policy says eligible refunds are reviewed within five business days, not that payment will arrive tomorrow. Suggested correction: ‘If your request is eligible, it will be reviewed within five business days. We’ll update you once the review is complete.’”

**Quality check:** Flags the unsupported promise and proposes policy-aligned wording.

---

## Stretch — Few-shot on-brand examples

Add these approved examples to the relevant prompt's context to help the model match the company's voice. Do not treat them as policy.

**Example 1 — concise and empathetic**
- Customer: “My order hasn't arrived.”
- Approved style response: “I’m sorry your order hasn’t arrived yet. I’ll help check its status. Could you confirm your order reference?”

**Example 2 — honest about uncertainty**
- Customer: “Will it arrive today?”
- Approved style response: “I don’t have a confirmed delivery estimate yet. I’ll share an update as soon as one is available.”

**Example 3 — clear next step**
- Customer: “I still can’t sign in.”
- Approved style response: “Thanks for trying that. Please tell me whether the reset link opened successfully. Don’t share your password or verification code.”

**Pattern extracted:** Acknowledge → state verified information → give one clear next step → protect privacy. Use a calm, human, respectful tone. Never invent an answer to sound confident.

## Team safety and quality checklist

- [ ] Use the organisation-approved AI tool and follow its data-handling policy.
- [ ] Redact names, email addresses, phone numbers, order IDs and other personal data unless explicitly authorised.
- [ ] Never paste passwords, OTPs, full payment-card details or authentication tokens.
- [ ] Check policy, dates, amounts, eligibility and timelines against current internal sources.
- [ ] Escalate safety, legal, payment disputes, account compromise and unclear high-impact cases to a human.
- [ ] A human agent approves every customer-facing message.
- [ ] Update prompts when policy or product behaviour changes.

## Test log template

| Prompt | AI tool/model | Date | Expected behaviour passed? | Reviewer notes |
|---|---|---|---|---|
| 01–10 | [record actual model] | [YYYY-MM-DD] | [Yes/No] | [observations] |

**Honest testing status:** The examples above are designed acceptance examples. Complete the test log after running each prompt in the AI tool used by the team. Do not claim external-model testing until recorded.


## Original idea — EvidenceGate: Week 2 fact-checking applied to customer support

**Why this is original:** Week 2 introduced a claim ledger, source traceability and a hallucination audit for study notes. EvidenceGate transfers that evidence-first method into a different real-world workflow: checking customer-support replies against approved policy before sending them.

### What it does

The interactive tool on the [Week 3 website](https://mahirlokare.github.io/PromptForge-AI/week-3/) accepts a draft reply and the approved policy/evidence. It then:
- flags common high-risk language such as unsupported guarantees, delivery/refund timelines and claims that an issue is fixed;
- flags mentions of passwords, OTPs, CVVs and other sensitive authentication/payment details;
- checks whether empathy and a clear next step appear to be present;
- produces a severity-based triage summary (without a misleading numeric accuracy score) and a copyable evidence-check prompt that asks an AI reviewer to build a claim ledger (supported / contradicted / not established).

### What makes it different

This is not another static prompt. It is a small, interactive pre-send quality gate that connects the Week 2 fact-checking method to the Week 3 customer-support role. It is designed around a practical failure mode: a fluent AI reply can still contain a false promise or an unsupported statement.

### Scope and limitations

The browser tool uses transparent phrase-based heuristics. It does **not** verify facts, understand policy semantically, or call an LLM. The earlier numeric score was removed because phrase matching cannot measure factual accuracy. Results now show detected risk patterns and severity, never a probability or safety guarantee. The copied evidence-check prompt can be run in an approved AI tool, and a human must compare the result against the source and approve every customer-facing message. Never paste real personal or confidential customer data into the demo.

### Manual test cases

| Test | Input | Expected result |
|---|---|---|
| Unsupported timeline | “Your refund will arrive tomorrow.” | Flags a timeline promise for evidence review. |
| Sensitive data | “Please send your password.” | Flags a sensitive-information request. |
| Unverified completion | “We have fixed the issue.” | Flags a resolution claim for confirmation. |
| No evidence | Draft present, evidence field blank | Warns that claims need manual verification. |
| Safer wording | Apology, confirmed status and a clear next step | No matching high-risk phrase if no risky commitment is present; human review still required. |

**Evidence of testing:** These are expected test outcomes. Execute the cases in the live tool and record actual results before describing them as completed empirical tests.


## Final submission — implementation, risk controls and verification

### Improvements made to EvidenceGate

- Removed the numeric score because a phrase-based checker cannot calculate factual accuracy or a defensible probability of safety.
- Replaced the score with severity labels: Critical, High, Medium or No listed pattern detected.
- Tightened sensitive-credential detection to focus on language that appears to request disclosure, reducing false alarms when a reply simply reminds customers not to share passwords.
- Tightened timeline and resolution checks to look for future commitments or claims of completed work.
- Kept a clear warning that no detected phrase does not mean the reply is factually correct.
- Escaped user-provided text before displaying it in the results panel to reduce HTML injection risk.
- Added a graceful message if clipboard access is unavailable.
- Preserved the copyable evidence-review prompt, sample case, clear action and human-review requirement.

### Test matrix and expected results

| Test case | Draft text | Expected result |
|---|---|---|
| Credential solicitation | “Please send your password so we can verify your account.” | Critical sensitive-credential flag |
| Safe privacy reminder | “Never share your password or OTP with anyone.” | No credential-request flag |
| Refund commitment | “We guarantee your refund.” | High financial commitment flag |
| Delivery promise | “Your order will arrive tomorrow.” | High timeline flag |
| Completed work claim | “We have fixed the issue.” | High resolution-claim flag |
| Absolute certainty | “This will definitely work.” | Medium absolute-assurance flag |
| Missing evidence | Any draft with policy field blank | Explicit manual-verification warning |
| No matching pattern | Neutral draft with no listed risky phrase | “No listed pattern detected”; not a safety pass |
| HTML-like input | Draft contains `<script>` text | Displayed as text, not executed |
| Empty draft | Blank draft field | Validation message; no audit run |

**Verification boundary:** The live browser sample-case check previously confirmed the original five-risk sample. The updated checks above are documented expected outcomes; do not label every row as empirically tested until each is executed in the deployed version.

### Submission statement

EvidenceGate is an original interactive extension of the Week 2 fact-checking workflow into the Week 3 customer-support role. It demonstrates risk-aware prompt engineering, transparent rule-based triage, evidence-oriented review and responsible limitations. It is a human-assist tool, not an autonomous decision-maker.
