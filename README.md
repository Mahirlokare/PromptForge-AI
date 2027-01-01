# Prompt Makeover — Week 1

**Internship track:** Generative AI & Prompt Engineering  
**Assignment:** Prompt Makeover  
**Scenario:** A local coaching centre uses ChatGPT to write notices, but the results sound robotic.

## Objective
Rewrite five weak prompts using role, context, task and format. Make the notices natural, clear and audience-aware, and prevent the model from inventing missing facts.

## 1. Five prompt makeovers

### 1) Fee payment reminder

**Weak prompt:** Write a notice asking students to pay their fees.

**Improved prompt:**
- **Role:** Friendly administrator at a local coaching centre.
- **Context:** Some students have pending tuition fees; the notice is for students and parents.
- **Task:** Write a polite reminder to clear pending fees.
- **Format:** Heading and a concise 60–90-word notice.
- **Include:** Deadline [DATE], payment details [PAYMENT DETAILS], contact [PHONE / EMAIL].
- **Tone and constraints:** Warm, respectful and professional. Do not sound threatening or invent amounts, dates or payment methods. Keep unknown details as placeholders.

**Illustrative output**

> **Reminder: Pending Tuition Fees**  
> Dear Students and Parents,  
> This is a gentle reminder to clear any pending tuition fees by **[DATE]**. You may make the payment through **[PAYMENT DETAILS]**. If you have already paid, please disregard this message. For assistance, contact **[PHONE / EMAIL]**.  
> Thank you for your cooperation.  
> — Coaching Centre Office

**Why better:** It identifies the audience, specifies the required facts and uses placeholders instead of allowing the model to guess.

### 2) Examination announcement

**Weak prompt:** Write an exam notice.

**Improved prompt:**
- **Role:** Academic coordinator of a local coaching centre.
- **Context:** Students and parents need details about an upcoming examination.
- **Task:** Draft an examination announcement.
- **Format:** Heading, short introduction and bullet list of essential details.
- **Include:** Date [DATE], reporting/exam time [TIME], subjects or syllabus [SUBJECTS], venue [VENUE], instructions [INSTRUCTIONS].
- **Tone and constraints:** Clear, calm and encouraging. Do not invent examination details; retain placeholders for missing information.

**Illustrative output**

> **Upcoming Examination — Important Notice**  
> Dear Students,  
> Please note the details of the upcoming examination:  
> - **Date:** [DATE]  
> - **Reporting / exam time:** [TIME]  
> - **Subjects / syllabus:** [SUBJECTS OR SYLLABUS]  
> - **Venue:** [VENUE]  
> Please arrive on time and bring the required stationery. Contact the centre if you need clarification. Prepare well and do your best!

**Why better:** It asks for the logistical details students need and makes the notice easy to scan.

### 3) Class cancellation

**Weak prompt:** Tell students there is no class tomorrow.

**Improved prompt:**
- **Role:** Student communication coordinator at the coaching centre.
- **Context:** A scheduled class is cancelled on [DATE] because of [REASON].
- **Task:** Inform affected students and parents and explain when classes resume.
- **Format:** Clear heading and short notice.
- **Include:** Class/batch [CLASS OR BATCH], cancellation date [DATE], reason [REASON], next class [RESUMPTION DATE / TIME], replacement-class details [IF APPLICABLE].
- **Tone and constraints:** Friendly and direct. Use the actual date, not “tomorrow”. Do not invent a reason or resumption schedule.

**Illustrative output**

> **Class Update — [DATE]**  
> Dear Students and Parents,  
> Please note that the **[CLASS OR BATCH]** session scheduled for **[DATE]** will not take place due to **[REASON]**. Classes are expected to resume on **[RESUMPTION DATE / TIME]**. Any replacement-class details will be shared separately.  
> Thank you for your understanding.

**Why better:** It replaces the ambiguous word “tomorrow” with a date and requests the affected batch and resumption plan.

### 4) New batch announcement

**Weak prompt:** Write an advertisement for a new batch.

**Improved prompt:**
- **Role:** Responsible education-centre communications writer.
- **Context:** A local coaching centre is announcing admissions to prospective students and parents.
- **Task:** Write a welcoming new-batch announcement.
- **Format:** Engaging heading, short introduction, key details and call to action.
- **Include:** Course [COURSE], start date [DATE], schedule [DAYS AND TIME], location/mode [VENUE / MODE], contact [PHONE / EMAIL], registration deadline [DEADLINE, IF APPLICABLE].
- **Tone and constraints:** Positive, welcoming and trustworthy. Avoid exaggerated claims, guaranteed results or unsupported promises.

**Illustrative output**

> **Admissions Open — New [COURSE] Batch**  
> Looking for structured support with your studies? Admissions are now open for our new **[COURSE]** batch, starting **[DATE]**. Classes will be held on **[DAYS AND TIME]** at **[VENUE / MODE]**.  
> To ask a question or enquire about registration, contact **[PHONE / EMAIL]**. We look forward to learning with you!

**Why better:** It supplies the admission facts, defines a trustworthy promotional tone and avoids unsupported promises.

### 5) Holiday announcement

**Weak prompt:** Write a holiday notice for students.

**Improved prompt:**
- **Role:** Coaching centre office administrator.
- **Context:** The centre will remain closed on [CLOSURE DATE] for [OCCASION / REASON].
- **Task:** Inform students and parents about the holiday.
- **Format:** Short heading, greeting, closure information, reopening information and courteous closing.
- **Include:** Occasion/reason [OCCASION / REASON], closure date [CLOSURE DATE], reopening date/time [REOPENING DATE / TIME], affected test or class update [IF APPLICABLE].
- **Tone and constraints:** Warm, simple and professional. Do not assume the reopening date; use placeholders if unknown.

**Illustrative output**

> **Holiday Notice — [OCCASION]**  
> Dear Students and Parents,  
> The coaching centre will remain closed on **[CLOSURE DATE]** on account of **[OCCASION / REASON]**. Regular classes will resume on **[REOPENING DATE / TIME]**. Any changes to scheduled tests or classes will be communicated separately.  
> Wishing you a pleasant holiday!

**Why better:** It distinguishes the closure date from the reopening date and prevents the model from assuming either.

## 2. Before-and-after comparison

| Criterion | Weak prompts | Improved prompts |
|---|---|---|
| Role | Not specified | Relevant communicator role assigned |
| Context | Little or no background | Situation and audience stated |
| Task | Broad instruction | Clear communication objective |
| Format | Unspecified | Structure and essential fields defined |
| Tone | Generic | Matched to students and parents |
| Factual reliability | Model may guess missing facts | Placeholders and no-invention instruction |
| Usability | Output needs substantial editing | Draft is easier to review and customise |

## 3. Reusable prompt template — Stretch task

The reusable pattern is a structured notice-writing prompt:

    ROLE
    You are a clear, friendly and professional communication
    assistant for a local coaching centre.

    CONTEXT
    [Describe the situation and why the notice is needed.]

    AUDIENCE
    [Students / Parents / Students and parents / Staff]

    TASK
    Write a notice about [NOTICE TOPIC].

    FACTS TO INCLUDE
    - Relevant date(s): [DATE(S)]
    - Time(s): [TIME(S)]
    - Class / batch / course: [DETAIL]
    - Reason or explanation: [DETAIL]
    - Required action from reader: [ACTION]
    - Contact information: [CONTACT]
    - Other verified details: [DETAILS]

    TONE
    Natural, warm, respectful and easy to understand.
    Avoid stiff, repetitive or overly formal wording.

    OUTPUT FORMAT
    1. A short, relevant heading
    2. A suitable greeting
    3. The main announcement
    4. Important details in bullets where useful
    5. A clear next step, if needed
    6. A courteous closing

    CONSTRAINTS
    - Do not invent facts or make unsupported promises.
    - Preserve supplied dates, times and names exactly.
    - If information is missing, use [PLACEHOLDERS].
    - Avoid unnecessary jargon and repetitive phrases.
    - Keep the notice concise and audience-appropriate.
    - Return only the notice unless clarification is essential.

## 4. Prompt engineering principles applied

1. **Role prompting:** Assigns a relevant communication role.
2. **Context prompting:** Explains the situation and audience.
3. **Task clarity:** Defines the exact notice to produce.
4. **Output constraints:** Specifies structure, length and tone.
5. **Factual reliability:** Uses supplied facts and placeholders rather than fabricated details.
6. **Audience adaptation:** Uses language appropriate for students and parents.

## 5. Conclusion and learning outcomes

Structured prompting makes AI-generated communication more natural, consistent and useful. By specifying role, context, task, audience, format and constraints, a vague instruction becomes a repeatable workflow. The reusable template can be adapted to reminders, examinations, cancellations, admissions and holiday announcements.

**Review note:** The sample outputs are illustrative drafts. Replace every bracketed placeholder with verified centre information before publishing. Check dates, timings and contact details before sending.

## Assignment checklist

- [x] Five weak prompts rewritten using role, context, task and format
- [x] Before-and-after examples with illustrative outputs
- [x] One-line explanation for each improvement
- [x] Reusable prompt template (stretch task)
