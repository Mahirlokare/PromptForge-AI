# Week 2 — Two-AI Tool Comparison Report

**Topic:** How Artificial Neural Networks Learn  
**Comparison basis:** Two user-provided study-note PDFs covering the same topic.  
**Integrity note:** Tool A explicitly identifies itself as Grok 4 (xAI). Tool B's PDF does not identify the generating AI tool/model. It is therefore labelled "Tool B — model not disclosed"; it must not be assumed to be ChatGPT or Gemini. The two PDFs are compared as submitted artifacts, not as a controlled same-prompt experiment, because the original prompts and generation settings were not supplied.

## 1. Materials reviewed

| Label | Submitted file | Attribution visible in document |
|---|---|---|
| Tool A | `ANN_Learning_Study_Notes.pdf` | Grok 4 (xAI), explicitly stated in model disclosure |
| Tool B | `ANN_Learning_Fact_Checked_Study_Notes(1).pdf` | No AI product/model disclosure found in the reviewed document |

Both documents cover ANN architecture, forward propagation, loss functions, backpropagation, gradient descent, learning rate, generalisation, misconceptions and references.

## 2. Side-by-side evaluation

Scores below are an editorial assessment of the supplied documents, not benchmark measurements. Scale: 1 = weak, 5 = excellent.

| Criterion | Tool A: Grok 4 | Tool B: model undisclosed | Evidence / rationale |
|---|---:|---:|---|
| Factual explanation | 4 | 4 | Both correctly separate forward pass, loss, gradient calculation and parameter updates. |
| Technical depth | 5 | 4 | Tool A includes universal approximation, computational-graph details, and more detailed discussion of loss/gradient behaviour. |
| Beginner clarity | 4 | 4 | Both use headings, examples and definitions; Tool B's shorter examples are approachable. |
| Source traceability | 3 | 4 | Tool A names strong sources but also includes broad/secondary references and claims that need claim-level mapping. Tool B lists Google, PyTorch and textbook references, though its claims are not individually mapped in a full ledger. |
| Handling uncertainty / limitations | 4 | 4 | Tool A labels a biological claim contested; Tool B states the model/task limitations and avoids claiming a real benchmark. |
| **Total / 25** | **20** | **20** | Tie under this rubric; Tool A is more expansive, Tool B is more concise and practical. |

## 3. Strengths

### Tool A — Grok 4
- Explicit model attribution makes provenance clearer.
- Covers the universal approximation theorem with a caveat that the simplified statement has technical conditions.
- Explains computational graphs and cached activations.
- Includes a claim-status table and distinguishes established from contested claims.
- Discusses loss/activation combinations and practical optimisation details.

### Tool B — model not disclosed
- Gives clear worked calculations for a neuron forward pass, MSE, binary cross-entropy and a gradient update.
- Clearly distinguishes backpropagation (gradient calculation) from gradient descent (parameter update).
- Explains training, validation and test sets separately.
- Includes useful terminology, misconceptions and scope limitations.
- References Google and PyTorch educational documentation plus Deep Learning by Goodfellow, Bengio and Courville.

## 4. Issues and claims requiring care

### Tool A
1. It says the input layer has "no learnable parameters or non-linearity here". This is a common convention for a basic dense feed-forward network, not a universal statement about every architecture or preprocessing/input layer.
2. The statement that cross-entropy with sigmoid/softmax yields a logit gradient of (p − y) needs its usual assumptions: the standard compatible binary or softmax-cross-entropy setup. It should not be generalised to arbitrary loss/output combinations.
3. It gives typical learning-rate values. These are illustrative starting points, not universal recommendations; the correct value depends on the model, optimiser, data and schedule.
4. The source table marks claims as established, but a reader should still inspect the cited source passages. A bibliography alone does not prove every sentence.

### Tool B
1. The statement that weights control the "strength" of connections is an intuition; weights can be positive, negative or zero and their effect depends on the rest of the network.
2. The sigmoid output being an estimated pass probability is a modelling interpretation that depends on training, calibration and data quality; it is not automatically a reliable real-world probability.
3. The document lists references but does not provide a claim-by-claim source mapping for every factual statement.
4. The PDF does not disclose which AI tool/model generated it, so model identity cannot be verified from the artifact.

**No fabricated AI quotations are reported.** These are review observations and qualifications, not claims that either tool actually made a hallucinated citation. No clearly demonstrable invented fact was identified from the reviewed excerpts; this does not establish that every statement and every reference has been independently verified.

## 5. Overall conclusion

Both submitted study-note documents provide a sound introductory explanation of feed-forward neural-network training. Tool A (Grok 4) is more technically expansive and transparent about model identity. Tool B is concise, contains useful worked arithmetic and gives a practical explanation of generalisation, but its model identity is not disclosed. Under the stated rubric, both receive 20/25.

For a fully controlled stretch-task experiment, rerun the exact same prompt in both named tools, preserve the raw responses, record model/version and date, and verify each citation. The supplied PDFs alone do not prove that the original prompts were identical.

## 6. Reproducibility checklist

- [x] Two study-note artifacts received and reviewed.
- [x] Tool A's stated model recorded.
- [x] Tool B's missing model attribution disclosed.
- [x] Same-topic strengths and weaknesses compared.
- [x] Scores assigned using one shared rubric.
- [ ] Original identical prompt and generation settings recorded.
- [ ] Every source URL opened and each claim checked against the exact supporting passage.
- [ ] Tool B model identity confirmed by the user, if known.

**Submission honesty:** This report compares the two supplied documents. Do not describe it as a fully controlled same-prompt test until the missing prompt/model details are recorded.
