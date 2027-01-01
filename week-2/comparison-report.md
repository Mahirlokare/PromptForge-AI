# Week 2 — Two-AI Tool Comparison Report

**Topic:** How Artificial Neural Networks Learn. This report compares the two study-note PDFs supplied by the student. It is an artifact comparison, not a controlled same-prompt experiment: the original prompts and generation settings were not provided.

## 1. Materials and attribution

| Label | File | Attribution |
|---|---|---|
| Tool A | `ANN_Learning_Study_Notes.pdf` | Explicitly identifies Grok 4 (xAI). |
| Tool B | `ANN_Learning_Fact_Checked_Study_Notes(1).pdf` | No generating AI product/model identified in the reviewed PDF. |

Do not assume Tool B is ChatGPT or Gemini without confirmation.

## 2. Shared rubric

Scores are editorial assessments of the submitted documents, 1 (weak) to 5 (excellent), not benchmark results.

| Criterion | Tool A: Grok 4 | Tool B: model undisclosed | Reason |
|---|---:|---:|---|
| Factual explanation | 4 | 4 | Both correctly explain forward pass, loss, gradient computation and parameter updates. |
| Technical depth | 5 | 4 | Tool A includes universal approximation and more computational-graph detail. |
| Beginner clarity | 4 | 4 | Both use headings, examples and definitions. |
| Source traceability | 3 | 4 | Tool A has a claim-status table but some broad references; Tool B lists Google, PyTorch and textbook sources but lacks a full claim-to-source ledger. |
| Uncertainty and limitations | 4 | 4 | Both include qualifications and scope notes; Tool A explicitly marks biological plausibility as contested. |
| **Total / 25** | **20** | **20** | Tie under this rubric. |

## 3. Strengths

### Tool A — Grok 4
- Explicit model attribution.
- Covers universal approximation with a caveat about technical conditions.
- Explains computational graphs and cached activations.
- Includes a claim-status table and contested-claim discussion.
- Provides wider technical detail.

### Tool B — model not disclosed
- Worked arithmetic for a neuron forward pass, MSE, binary cross-entropy and a gradient update.
- Clearly distinguishes backpropagation from gradient descent.
- Separates training, validation and test sets.
- Includes terminology, misconceptions and scope limitations.
- References Google, PyTorch and Deep Learning by Goodfellow, Bengio and Courville.

## 4. Issues and qualifications found during review

### Tool A
1. "The input layer has no learnable parameters or non-linearity" is a common convention for a basic dense feed-forward network, not a universal statement about every architecture.
2. The logit-gradient simplification for cross-entropy with sigmoid/softmax requires the standard compatible loss/output setup; it should not be generalised to arbitrary combinations.
3. Typical learning-rate values are illustrative starting points, not universal recommendations.
4. A source list does not prove every individual claim; inspect the exact supporting passage.

### Tool B
1. "Weights control the strength of connections" is an intuition; weights can be positive, negative or zero and their effect depends on the rest of the network.
2. A sigmoid output is not automatically a reliable real-world probability; calibration and data quality matter.
3. References are listed, but claims are not comprehensively mapped to individual sources.
4. The PDF does not identify its generating model.

No fabricated AI quotations are reported. These are reviewer qualifications, not claims that either tool actually produced a hallucinated quotation. No clearly demonstrable invented fact was identified in the reviewed material; this does not prove every statement or reference has been independently verified.

## 5. Conclusion

Both documents provide a sound introductory explanation of feed-forward neural-network training. Tool A is more technically expansive and transparent about its model identity. Tool B is concise and practical, with useful worked calculations, but its model identity is unknown. Both score 20/25 using the shared rubric.

## 6. Reproducibility checklist

- [x] Two study-note artifacts received and reviewed.
- [x] Tool A model attribution recorded.
- [x] Tool B's missing model attribution disclosed.
- [x] Both compared using one rubric.
- [ ] Original identical prompt and generation settings recorded.
- [ ] Every source opened and checked against the exact supporting passage.
- [ ] Tool B model identity confirmed, if known.

**Integrity note:** This is a comparison of the two supplied documents. Do not describe it as a controlled same-prompt test until the original prompt and model details are recorded.
