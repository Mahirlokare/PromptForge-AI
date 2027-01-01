# Week 2 — Fact-Checked Study Notes
## Topic: How Artificial Neural Networks Learn

**Course task:** Generate notes for one topic, mark every factual claim verified with its source, list incorrect or made-up claims found during review, and (stretch) compare two AI tools using the same prompt.

**Scope:** Introductory feed-forward neural networks trained with gradient-based optimisation. This is a conceptual study guide, not a complete treatment of every architecture or optimiser.

---

## 1. What is a neural network?

An artificial neural network is a parameterised computational model made of connected layers. It transforms input data into predictions. Its trainable parameters commonly include weights and biases. [C1]

A layer typically computes a weighted combination of its inputs, adds a bias, and applies an activation function. The activation function can introduce non-linearity, allowing a network to represent more than a simple linear transformation. [C2]

## 2. How learning happens

Training is an iterative process. A typical supervised-learning loop has these stages:

1. **Forward propagation:** Pass an input through the network to calculate a prediction. [C3]
2. **Loss calculation:** Compare the prediction with the target using a loss function. The loss quantifies the model's error according to the chosen objective. [C4]
3. **Backpropagation:** Use the chain rule to calculate gradients of the loss with respect to trainable parameters. [C5]
4. **Parameter update:** An optimiser uses those gradients to update weights and biases. In basic gradient descent, the update moves opposite the gradient, scaled by a learning rate. [C6]
5. **Repeat:** Continue over batches and training iterations; an epoch conventionally means one pass through the training dataset. [C7]

### Forward propagation

For a layer, a simplified expression is:

\[
z = Wx + b, \qquad a = f(z)
\]

Here, (x) is the input vector, (W) is a weight matrix, (b) is a bias vector, (z) is the pre-activation value, (f) is an activation function, and (a) is the layer output. The exact dimensions depend on the layer. [C2, C3]

### Loss function

The loss function measures how well predictions match target values under a chosen objective. Different tasks use different losses; for example, regression and classification commonly use different loss functions. There is no single loss function that is best for every task. [C4]

### Backpropagation is not the same as gradient descent

Backpropagation efficiently computes derivatives of the loss with respect to model parameters by applying the chain rule through the computation graph. An optimiser, such as gradient descent, then uses those gradients to change the parameters. They are related but distinct operations. [C5, C6, C8]

### Gradient descent

A basic parameter update is:

\[
\theta_{t+1} = \theta_t - \eta\,\nabla_{\theta}L(\theta_t)
\]

where \(\theta\) represents trainable parameters, \(L\) is the loss, \(\nabla_{\theta}L\) is its gradient, and \(\eta\) is the learning rate. [C6]

The learning rate controls update size. If it is too large, training may become unstable or overshoot; if too small, learning can be very slow. A suitable value depends on the model, data and optimisation setup. [C9]

## 3. Small worked intuition

Imagine a network predicts a student's exam score from study hours and practice-test performance. It produces a prediction, compares it with the known score using a selected loss, calculates how the loss changes with each weight, and updates those weights. Repeating this process can improve predictions on training examples. Whether it generalises to new students must be evaluated on separate data. [C3, C4, C5, C6, C10]

## 4. Important distinction: training vs generalisation

A lower training loss does not by itself prove that a model will perform well on unseen data. Keep separate validation or test data for evaluating generalisation. [C10]

---

## 5. Claim-by-claim verification ledger

Every factual claim in the notes above is mapped to at least one source below. "Verified" means the cited reference supports the stated claim; it does not mean the source is infallible or that the claim applies to every possible neural-network design.

| ID | Claim checked | Status | Source |
|---|---|---|---|
| C1 | Neural networks are parameterised models with trainable weights and biases. | **Verified** | [Aalto OpenCS — Training a Neural Network](https://opencs.aalto.fi/en/courses/introduction-to-large-language-models/part-3/3-training-a-neural-network) |
| C2 | A layer combines inputs with weights and bias, then applies an activation function. | **Verified** | [Aalto OpenCS — Training a Neural Network](https://opencs.aalto.fi/en/courses/introduction-to-large-language-models/part-3/3-training-a-neural-network) |
| C3 | Forward propagation processes input through layers to produce a prediction. | **Verified** | [University of Toronto — Backpropagation Algorithm](https://www.teach.cs.toronto.edu/~csc311notes/neural_networks/backpropagation.html) |
| C4 | A loss function measures prediction error relative to a target. | **Verified** | [Google ML Glossary — Fundamentals](https://developers.google.com/machine-learning/glossary/fundamentals) |
| C5 | Backpropagation applies the chain rule to calculate loss gradients for parameters. | **Verified** | [Google — Neural Networks: Training using backpropagation](https://developers.google.com/machine-learning/crash-course/neural-networks/backpropagation) |
| C6 | Gradient descent uses gradients to update parameters in the negative-gradient direction, scaled by a learning rate. | **Verified** | [University of Toronto — Backpropagation Algorithm](https://www.teach.cs.toronto.edu/~csc311notes/neural_networks/backpropagation.html) |
| C7 | Training commonly repeats forward, backward and update steps over batches; an epoch is a pass through the dataset. | **Verified** | [Google ML Glossary — Fundamentals](https://developers.google.com/machine-learning/glossary/fundamentals) |
| C8 | Backpropagation computes gradients; the optimiser performs the parameter update. | **Verified** | [MIT Foundations of Computer Vision — Backpropagation](https://visionbook.mit.edu/backpropagation.html) |
| C9 | Learning-rate choice affects update size; too-large and too-small values can cause training problems. | **Verified** | [Aalto OpenCS — Training a Neural Network](https://opencs.aalto.fi/en/courses/introduction-to-large-language-models/part-3/3-training-a-neural-network) |
| C10 | Training performance alone does not establish generalisation; evaluate on separate data. | **Verified** | [Aalto OpenCS — Training a Neural Network](https://opencs.aalto.fi/en/courses/introduction-to-large-language-models/part-3/3-training-a-neural-network) |

## 6. Incorrect or misleading claims caught during draft review

The following are deliberately included as an error-audit exercise: they are plausible statements that must be rejected during review. They are **not** presented as quotations from a named external AI tool.

| Incorrect claim | Verdict | Correction | Evidence |
|---|---|---|---|
| "Backpropagation itself updates all the weights." | **Incorrect** | Backpropagation calculates gradients; an optimiser uses them to update parameters. | [MIT Foundations of Computer Vision](https://visionbook.mit.edu/backpropagation.html) |
| "A larger learning rate always makes a network learn faster and better." | **Incorrect** | An excessively large rate can destabilise training or overshoot; the rate must be selected and evaluated. | [Aalto OpenCS](https://opencs.aalto.fi/en/courses/introduction-to-large-language-models/part-3/3-training-a-neural-network) |
| "Backpropagation guarantees that training finds the global minimum." | **Unsupported / false as a guarantee** | Backpropagation computes gradients; it does not guarantee a global optimum. Optimisation behaviour depends on the loss landscape and optimiser. | [MIT Foundations of Computer Vision](https://visionbook.mit.edu/backpropagation.html) |
| "If training loss decreases, the model must perform well on unseen data." | **Incorrect** | Generalisation must be evaluated on separate validation/test data. | [Aalto OpenCS](https://opencs.aalto.fi/en/courses/introduction-to-large-language-models/part-3/3-training-a-neural-network) |

**Audit note:** In a real tool comparison, paste the exact outputs from each AI assistant into the comparison worksheet and replace this illustrative error list with mistakes actually observed in those outputs. Never attribute an invented quote to an AI product.

## 7. Conclusion

A neural network learns by repeatedly making predictions, measuring a loss, computing gradients with backpropagation, and updating parameters with an optimiser. Fact-checking is essential: the roles of backpropagation and gradient descent must not be confused, and good training performance must not be mistaken for proven generalisation.

---

## References

1. Google for Developers, [Machine Learning Glossary: ML Fundamentals](https://developers.google.com/machine-learning/glossary/fundamentals).
2. Google for Developers, [Neural Networks: Training using backpropagation](https://developers.google.com/machine-learning/crash-course/neural-networks/backpropagation).
3. Aalto OpenCS, [Training a Neural Network](https://opencs.aalto.fi/en/courses/introduction-to-large-language-models/part-3/3-training-a-neural-network).
4. University of Toronto, [The Backpropagation Algorithm](https://www.teach.cs.toronto.edu/~csc311notes/neural_networks/backpropagation.html).
5. MIT, [Foundations of Computer Vision — Backpropagation](https://visionbook.mit.edu/backpropagation.html).

**Verification date:** 1 January 2027. Links were checked during preparation. Review source content again before relying on these notes in a formal academic submission.
