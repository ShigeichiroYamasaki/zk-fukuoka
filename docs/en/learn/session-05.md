---
outline: [2, 3]
prev:
  text: Session 4 · Arithmetization techniques and complexity theory
  link: /en/learn/session-04
next:
  text: Session 6 · Low-degree testing and soundness amplification
  link: /en/learn/session-06
---

<script setup>
import StudyDiagram from "../../.vitepress/theme/StudyDiagram.vue";
import Session05EvaluationFigure from "../../.vitepress/theme/Session05EvaluationFigure.vue";
import Session05TheoryFigure from "../../.vitepress/theme/Session05TheoryFigure.vue";
</script>

# Session 5: Error-correcting codes and the information-theoretic perspective

**Author: Shigeichiro Yamasaki (山崎重一郎)**<br>
Created: September 26, 2026<br>
Last updated: December 21, 2026

[Sessions](./sessions) · [Topics](./topics) · [Session 5 in the syllabus](./#session-5) · [Session 5 exercises](../exercises/session-05)

## Position in the course and learning objectives

Last time, we translated computation into polynomial constraints. Today, consider what to check when receiving a table of polynomial values. Can we identify the original information if some entries differ? How different is a table obtained from a low-degree polynomial from one that is not? Coding theory gives us tools for these questions.

There are three learning objectives:

1. Understand Reed–Solomon codes as a natural encoding based on polynomial evaluation representations.
2. Understand how to evaluate error-correcting codes through information-theoretic perspectives, including Shannon and Hamming bounds.
3. Become familiar with list decoding and preview its connection to later quantitative soundness analysis.

Today's material provides the foundation for low-degree testing and FRI in Session 6. It also introduces a somewhat different but important perspective within Act II: measuring the robustness of proofs in the language of information theory.

The sequence is deliberate: define the allowed tables as Reed–Solomon codewords, derive correction capability from distance, distinguish probabilistic channel errors from worst-case errors, and then relax unique decoding to list decoding. Shannon capacity concerns a communication channel; the distances in Sections 2 and 3 describe worst-case properties of a code. They are not two formulas for the same error probability.

---

::: tip Probability prerequisites
The prerequisites are random variables, events, independence, logarithms, and binomial coefficients. A channel model represents symbol changes as random variables and uses their probabilities to calculate entropy. Hamming-distance guarantees, by contrast, assume no probability distribution and count differing positions in the worst case. No prior expertise in coding or information theory is required. Review the probability tutorial and Session 3’s finite-field and polynomial material as needed.
:::

### Roadmap for this session

<div class="captioned-table" id="table-05-4" role="group" aria-labelledby="table-caption-05-4">

<p class="table-caption" id="table-caption-05-4"><strong>Table 05-4：Learning sequence from code definition to list decoding</strong></p>

| Question | Tool | What it provides |
| --- | --- | --- |
| What tables are valid evaluations? | Degree bounds and Reed–Solomon codes | The set of allowed tables |
| How do we measure differences between tables? | Hamming and minimum distance | Correctable error and erasure ranges |
| How does the error assumption affect the guarantee? | Shannon capacity and Hamming bound | The distinction between probabilistic channels and worst-case errors |
| What if the answer is not unique? | List decoding | A relation between candidate lists and distance |

</div>

This sequence moves from the form of valid evaluation tables to worst-case correction and candidate lists. First, see how the polynomial constraints from arithmetization connect to evaluation tables.

## 1. Why do we need coding theory? — Motivation

### 1.1 Why arithmetization alone is not enough

Arithmetization specifies conditions satisfied by a correct computation. But a table submitted by the prover need not be the kind of object to which those conditions safely apply. Instead of a low-degree polynomial, the prover might select convenient values independently at each point. First define valid tables and how to measure deviation from them.

To prepare to answer this question, we introduce the concept of a **code**, particularly Reed–Solomon codes.

### 1.2 The fundamental question of coding theory

Communication adds redundancy so that the original message can be recovered after corruption. In a proof system, keeping valid data objects sufficiently separated can likewise help detect invalid data. Channel noise and deliberate prover misconduct have different causes, however; we will distinguish their error models.

<Session05EvaluationFigure stage="motivation" number="05-1" en />

---

## 2. Reed–Solomon codes

::: tip Mathematical prerequisites
Construct coefficient and evaluation fields in [Session 3: finite fields from irreducible polynomials](./session-03#extension-field-construction). For division, remainders, and roots, review [polynomial ring basics](./session-03#_3-1-definitions-and-basic-operations).
:::

### 2.1 Definition

Session 3, Section 3.4 defined Reed–Solomon (RS) codes as evaluation words of degree-bounded polynomials over a finite field. Here we fix notation for the later discussion. Let the coefficient field be $K=\mathbb F_q$, let $D=(x_1,\ldots,x_n)$ be an ordered list of distinct evaluation points, and let $1\le d<n$.

$$\mathcal C=\{(f(x_1),\ldots,f(x_n)):f\in K[X],\ \deg f<d\}\subseteq K^n.$$

This is an RS code. The codeword length is $n$, its dimension is $d$, and each field element is one symbol. A polynomial of degree less than $d$ is determined by $d$ coefficients, but we evaluate it at $n$ points. The extra $n-d$ symbols provide redundancy. Session 3’s interpolation property now serves as a structure for protecting information.

<Session05EvaluationFigure stage="encoding" number="05-2" en />

### 2.2 Minimum distance

Recall the minimum distance derived for RS codes in Session 3, Section 3.4. Its value is

$$\delta = n - d + 1$$

Two distinct codewords differ by a nonzero polynomial of degree at most $d-1$. By the root bound proved in Session 3, they agree at no more than $d-1$ positions and therefore differ at least $n-d+1$ positions. Session 3 also showed that this lower bound is attained by constructing a polynomial with $d-1$ chosen evaluation points as roots. A larger minimum distance allows more errors to be corrected.

### 2.3 Error-correcting capability

For minimum distance $\delta$, errors in at most $t$ positions can be uniquely corrected when $2t<\delta$. Thus up to $\lfloor(\delta-1)/2\rfloor$ errors can be corrected. An RS code attains $\delta=n-d+1$, the Singleton bound $\delta\le n-d+1$ for a code of length $n$ and dimension $d$. Codes attaining this bound are called MDS codes.

<div class="captioned-table" id="table-05-1" role="group" aria-labelledby="table-caption-05-1">

<p class="table-caption" id="table-caption-05-1"><strong>Table 05-1：See RS distance in five evaluations</strong></p>

| Evaluation x | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| f(x)=2x+1 | 1 | 3 | 5 | 0 | 2 |
| g(x)=1 | 1 | 1 | 1 | 1 | 1 |
| Match? | ✓ | × | × | × | × |

</div>

RS code over F₇ of degree &lt;2, evaluated at 0–4. With n=5 and d=2, minimum distance is 4 and one error is uniquely correctable. The two displayed codewords differ in four positions.

<StudyDiagram id="05-4" number="05-3" en />

### 2.4 Code rate and relative distance {#rs-parameters}

To compare RS codes, look separately at how much information they can carry and how far apart their codewords are. The **code rate** and **relative minimum distance** measure these two properties.

A length-$n$ word has $q$ possible symbols in each position, so there are $q^n$ possible words. A polynomial of degree less than $d$ is determined by its $d$ coefficients, giving $q^d$ possible polynomials. If there are $n>d$ distinct evaluation points, the root bound from Session 3 implies that two different polynomials cannot give the same evaluation table. Thus the RS code has $|\mathcal C|=q^d$ codewords.

The code rate $R$ is the information carried by one codeword divided by the number $n$ of transmitted symbols. Using base-$q$ logarithms,

$$R=\frac{\log_q|\mathcal C|}{n}=\frac{d}{n}.$$

Here $\log_q|\mathcal C|=d$ counts the information needed to select one codeword, measured in $q$-ary symbols. The code has $n-d$ symbols of redundancy. This does not designate particular evaluation positions as redundant. It is the difference between the word length and the code's number of degrees of freedom. A higher rate allows more codewords at the same length, but leaves less room to separate them.

The minimum distance $\delta$ is the smallest number of positions in which two distinct codewords differ. For an RS code, $\delta=n-d+1$. The relative minimum distance $\delta/n$ divides this distance by the word length so that codes of different lengths can be compared. For RS codes,

$$\frac{\delta}{n}=\frac{n-d+1}{n}=1-R+\frac1n.$$

Thus, at fixed length $n$, increasing the degree bound $d$ raises the rate but lowers the relative minimum distance. With a smaller distance, the range of arbitrary-position errors that can be guaranteed correctable also shrinks. Figure 05-4 compares two RS codes with $n=5$.

<Session05TheoryFigure stage="parameters" number="05-4" en />

In Figure 05-4, raising the degree bound from $2$ to $4$ increases the number of codewords from $7^2=49$ to $7^4=2401$. The rate rises from $0.4$ to $0.8$. At the same time, minimum distance falls from $4$ to $2$, and relative minimum distance falls from $0.8$ to $0.4$. This illustrates the basic tradeoff between information rate and resistance to errors.

### 2.5 Errors, erasures, and uniqueness

#### 2.5.1 What is known about an error or an erasure?

An **error** is a received symbol with the wrong value. The decoder sees a value but does not know which position is wrong. An **erasure** is a position whose value is missing. The decoder does not know the value, but it does know the position. Figure 05-5 shows this difference.

<Session05TheoryFigure stage="errorsErasures" number="05-5" en />

Correcting errors at unknown positions is harder. Even when the received word contains the same number of wrong values, knowing their positions makes it easier to narrow down the candidates. That is why the minimum-distance accounting gives an unknown-position error weight two and a known-position erasure weight one. The next argument derives this difference by comparing two candidate codewords.

#### 2.5.2 When can two candidates not both fit?

Let $y$ be a received word of length $n$. Let $E$ be the set of positions whose values are erased, with $|E|=e$. Suppose two distinct codewords $c$ and $c'$ are both consistent with $y$ and each differs from the known received symbols in at most $t$ positions. Let $A$ be the positions outside $E$ where $c$ differs from $y$, and let $B$ be the positions outside $E$ where $c'$ differs from $y$. Each set has size at most $t$.

The two codewords may differ at all erased positions. Outside $E$, they can differ only in positions belonging to $A$ or $B$. Therefore,

$$d_H(c,c')\le |E|+|A|+|B|\le e+2t.$$

But distinct codewords are separated by at least the minimum distance $\delta$. If $2t+e<\delta$, two different codewords cannot both fit the received word. This is the **unique-decoding guarantee for a mixture of errors and erasures**.

For an RS code, $\delta=n-d+1$. Since $t$ and $e$ are integers, the condition can be written as

$$2t+e<\delta\quad\Longleftrightarrow\quad 2t+e\le n-d.$$

Thus up to $\lfloor(n-d)/2\rfloor$ errors alone, or $n-d$ erasures alone, can be guaranteed correctable. For the $[5,2,4]_7$ code, $\delta=4$. One error and one erasure give $2\cdot1+1=3<4$, so unique decoding is guaranteed.

At the boundary, uniqueness may fail. The two codewords $(1,3,5,0,2)$ and $(1,1,1,1,1)$ used in Section 2.3 differ at evaluation points $x=1,2,3,4$. If the received values are $(1,?,?,0,1)$, positions $x=1,2$ are erased, and each codeword differs from the known received values in at most one position. Here $t=1,e=2$, so $2t+e=4=\delta$. Unique decoding is not guaranteed.

We have shown a mathematical guarantee that the correct codeword is unique. A separate method is needed to find it efficiently. Section 5 gives a concrete decoding calculation.


---

## 3. The information-theoretic perspective: Shannon and Hamming bounds

### 3.1 Two different error models

Before asking how many errors can be corrected, decide how errors arise. Modeling natural noise probabilistically and allowing an adversary to choose positions and values deliberately require different guarantees.

The **Shannon model** specifies a probabilistic channel; independent symbol errors are one example. Channel capacity bounds rates achievable with asymptotically vanishing decoding error. Do not read reliable transmission as necessarily having zero error at finite blocklength.

**The Hamming model (worst-case errors):** Make no probabilistic assumption about error locations or values, and consider how much corruption can occur in the worst case. The Hamming bound, or sphere-packing bound, limits what codes can achieve against such errors.

### 3.2 Why this distinction matters for proof systems

In a channel model, a probability law specifies how errors arise after transmission. Decoding error probability is measured over the random noise generated by the channel. A prover in a proof system is not channel noise. A dishonest prover may deliberately choose data that is likely to pass, taking the public input and checking procedure into account.

The distinction is reflected in what the probability is taken over. For a channel, fix a codeword and measure decoding error over the channel randomness. For a proof system, fix a false statement and measure the acceptance probability over the verifier's randomness against data chosen by a dishonest prover. Soundness requires this probability to remain small even for the prover whose strategy is most likely to pass. In other words, the verifier's query is random, while the invalid data is not assumed to arise from a natural random process.

<div class="captioned-table" id="table-05-2" role="group" aria-labelledby="table-caption-05-2">

<p class="table-caption" id="table-caption-05-2"><strong>Table 05-2：Separate noise models from adversarial models</strong></p>

| Item | Explanation |
| --- | --- |
| Shannon perspective | Specify a probabilistic channel. Study rate and decoding failure probability. |
| Hamming perspective | Allow worst-case error locations and values. Study distance and error correction. |

</div>

In this course, an evaluation table of a low-degree polynomial is an RS codeword. A dishonest prover may choose a table far from every valid codeword. Hamming distance counts the differing positions without a probability assumption. A proximity test aims to find a far table by querying a small number of positions instead of reading every entry. Distance describes the worst case; the testing protocol's analysis supplies the guarantee from few queries. FRI in Session 6 is a concrete example.

<Session05EvaluationFigure stage="models" number="05-7" en />

Figure 05-7 starts with the same codeword in both panels. The channel model considers one received example produced according to a probability law; the Hamming model considers one error pattern whose positions and values may be chosen. The next figure shows how probability is assigned in a proof system.

<Session05TheoryFigure stage="models" number="05-8" en />

In the left side of Figure 05-8, the transmitted word is fixed and the channel's probabilistic noise is the random variable. On the right, the false statement and dishonest prover are fixed, and the verifier's query is the random variable. The invalid data is chosen to favor the prover, yet the acceptance probability must still be small. This is why worst-case distance and testing properties matter in proof systems.

### 3.3 Deriving the Hamming bound from ball volume

#### 3.3.1 Hamming balls and their volume

First define a **Hamming ball**. Given a length-$n$ word $c$, the radius-$t$ Hamming ball consists of words that differ from $c$ in at most $t$ positions:

$$B_t(c)=\{u\in\Sigma^n:d_H(u,c)\le t\}.$$

Here $\Sigma$ is an alphabet of $q$ symbols, and $d_H$ counts the positions at which two words differ. There are $q^n$ words of length $n$. To obtain a word that differs from the center in exactly $i$ positions, choose those positions in $\binom ni$ ways and choose one of the $q-1$ alternative symbols at each. Thus the number of words in the ball, called its volume, is

$$V_q(n,t)=\sum_{i=0}^{t}\binom ni(q-1)^i.$$

#### 3.3.2 Disjoint balls and the Hamming bound

Now consider radius-$t$ balls around codewords of a code with minimum distance $\delta$. Under unique decoding, each received word must identify a single transmitted codeword. If a word $u$ lay in balls around two distinct codewords $c_1,c_2$, it would not identify one of them. The triangle inequality would give

$$d_H(c_1,c_2)\le d_H(c_1,u)+d_H(u,c_2)\le 2t.$$

But distinct codewords are at distance at least $\delta$. Therefore, if $2t<\delta$, these balls cannot overlap.

There are $|\mathcal C|$ codewords, and each ball contains $V_q(n,t)$ words. Since the balls are disjoint and all fit among the $q^n$ possible words of length $n$,

$$|\mathcal C|V_q(n,t)\le q^n.$$

Take base-$q$ logarithms of both sides and divide by $n$. Using the code rate $R=\frac1n\log_q|\mathcal C|$ gives

$$R\le1-\frac1n\log_q V_q(n,t).$$

This is the **Hamming bound**, also called the **sphere-packing bound**. It is a necessary condition for a code that uniquely corrects every error pattern up to that radius. The inequality alone does not prove that such a code exists or give an efficient decoding algorithm.

<Session05TheoryFigure stage="hamming" number="05-9" en />

For a concrete example, consider a $[7,3,5]_7$ RS code. It has length $7$, $7^3$ codewords, and minimum distance $5$. The largest integer $t$ satisfying $2t<5$ is $t=2$, so radius-2 balls do not overlap. The volume of one ball is

$$V_7(7,2)=1+\binom71 6+\binom72 6^2=1+42+756=799.$$

All codeword balls together contain $7^3\cdot799=274057$ words, no more than the $7^7=823543$ possible words. This checks that the example obeys the Hamming bound; it does not show that the bound is attained. An MDS code can attain the Singleton bound without attaining the Hamming bound with equality.

### 3.4 Reading Shannon capacity through entropy

#### 3.4.1 Entropy and the channel

Let $X$ be the input random variable and $Y$ the output after one use of a channel. **Entropy** measures the uncertainty of a random variable. The base-$q$ entropy

$$H_q(X)=-\sum_x\Pr[X=x]\log_q\Pr[X=x]$$

is $1$ when one of $q$ symbols is chosen uniformly. Its unit is a $q$-ary symbol. A term with probability zero is defined as $0\log_q0=0$.

Consider a **$q$-ary symmetric channel**. It outputs the input with probability $1-\eta$, and with probability $\eta$ chooses uniformly among the other $q-1$ symbols. Here, errors in different uses are independent, given the inputs, so the channel has no memory. The conditional probabilities define the channel model, and $\eta$ is the probability that one use outputs a symbol different from its input. We use $0\le\eta\le1-1/q$.

#### 3.4.2 Deriving capacity from mutual information

The mutual information $I_q(X;Y)=H_q(Y)-H_q(Y\mid X)$ measures how much knowing the input reduces uncertainty about the output. **Channel capacity** is the maximum mutual information over input distributions:

$$C_q=\max_{P_X}I_q(X;Y).$$

We can find this maximum from entropy. If $X$ is uniform over the $q$ symbols, symmetry makes $Y$ uniform as well, so $H_q(Y)=1$. Given $X$, the output stays the same with probability $1-\eta$, and each other symbol occurs with probability $\eta/(q-1)$. Conditional entropy $H_q(Y\mid X)$ is the remaining uncertainty about $Y$ after the input is known, averaged over the input distribution. For this channel,

$$H_q(Y\mid X)=-(1-\eta)\log_q(1-\eta)-\eta\log_q\frac{\eta}{q-1}.$$

Set

$$h_q(\eta)=\eta\log_q(q-1)-\eta\log_q\eta-(1-\eta)\log_q(1-\eta).$$

In this channel, relabeling the input symbols relabels the transition probabilities in the same way. Averaging all symbol permutations of any input distribution gives the uniform distribution. Symmetry leaves mutual information unchanged under each permutation, and concavity means that the averaged, uniform distribution has at least as much mutual information. Thus uniform input achieves the maximum, and $C_q=1-h_q(\eta)$ in units of $q$-ary symbols per use. In bits, the capacity is $(1-h_q(\eta))\log_2q$. In other words, subtract the uncertainty introduced by the channel from the maximum information in one symbol.

<Session05TheoryFigure stage="shannon" number="05-10" en />

#### 3.4.3 Binary example and comparison of guarantees

For the binary symmetric channel, $q=2$ and $h_2(\eta)=-\eta\log_2\eta-(1-\eta)\log_2(1-\eta)$. At $\eta=0.1$, $h_2(0.1)\approx0.469$, so capacity is approximately $1-0.469=0.531$ bits per channel use. Shannon's coding theorem says that as blocklength grows, codes exist below capacity whose decoding error probability can be made arbitrarily small. Conversely, above capacity, the decoding error cannot tend to zero. The theorem does not promise zero error at finite length, automatic capacity achievement by RS, or an efficient decoder.

Entropy also appears in the Hamming bound. For fixed $q$ and $t/n\to\tau$ with $0<\tau<1-1/q$, the exponential growth of ball volume satisfies $\frac1n\log_qV_q(n,t)\to h_q(\tau)$. This is a combinatorial count of words within relative radius $\tau$. By contrast, $h_q(\eta)$ in Shannon capacity measures uncertainty under a channel with error probability $\eta$. Although the formulas look alike, the Hamming bound is necessary for correcting **every error pattern of weight at most $t$**, while Shannon capacity describes rates at which errors can be made small for a **specified probabilistic channel**.


---

## 4. List decoding: An advanced perspective

### 4.1 The limit of unique decoding

Beyond $(\delta-1)/2$ errors, the original codeword may not be uniquely determined. What if we relax the requirement of choosing exactly one? Instead, produce a short list of codewords within a specified distance. This is list decoding.

### 4.2 Why this concept matters: A preview

For Reed–Solomon codes, algorithms such as Guruswami–Sudan support list decoding in a range related to the Johnson bound. FRI analysis also needs to bound how many low-degree polynomials can be nearby. This does not mean the verifier performs list decoding on every execution; properties of candidate counts and distance inform the soundness-error analysis.

*We will not cover specific list-decoding algorithms today. The goal is to recognize the possibility of robust information recovery beyond unique decoding, and to understand that this idea supports later soundness analysis.*

Received word, possibly corrupted

<div class="captioned-table" id="table-05-3" role="group" aria-labelledby="table-caption-05-3">

<p class="table-caption" id="table-caption-05-3"><strong>Table 05-3：Unique versus list decoding: what must be returned?</strong></p>

| Item | Explanation |
| --- | --- |
| Unique decoding | Within the guaranteed radius, identify one codeword. |
| List decoding | Return a bounded list of codewords within a specified radius. |

</div>

Conceptual comparison. Allowing a list does not correct arbitrary corruption: radius and list-size conditions are required. FRI verification does not run a decoder at every query.

### 4.3 Candidate lists and the Johnson radius

Define the radius-$t$ list for a received word $r$ by

$$\mathcal L_t(r)=\{f\in K[X]:\deg f<d,\ d_H(\operatorname{ev}_D(f),r)\le t\}.$$

Within the unique-decoding radius it has at most one candidate. Beyond that, we need both inclusion of the transmitted candidate and control of list size.

A Johnson-type radius for RS is $J=n-\sqrt{n(d-1)}$. Guruswami–Sudan decoding handles a range strictly inside this radius. Boundary and runtime details depend on parameters, so use $t<J$ here and retain a gap from the boundary in asymptotic bounds. Its relative version is $1-\sqrt{(d-1)/n}$, approaching $1-\sqrt R$ for fixed rate $R=d/n$ as $n$ grows.

For $n=7,d=3$, unique decoding guarantees two errors, while $J=7-\sqrt{14}\approx3.258$ includes a list-decoding radius of three errors. Coding information alone need not identify which candidate was sent. Nor can this radius be substituted directly for FRI soundness error: folding and query analysis are additional requirements.

<Session05EvaluationFigure stage="list" number="05-11" en />


---

## 5. Exercises: Minimum distance and parameter design

Use the formulas to investigate what changes when evaluation points are added. Besides error tolerance, the amount of data and evaluation work changes. In the following examples, consider the guarantee together with the work needed to obtain it.

- Given concrete values of $n$ and $d$, calculate minimum distance and error-correcting capability.
- Discuss how choosing smaller or larger evaluation sets $D$ within the finite field changes the trade-off between the code rate $d/n$ and error-correcting capability.
- Ask why making $n$ too large worsens efficiency, particularly the prover's computational cost, as preparation for the design choices in FRI.

### 5.1 Recovering a polynomial from two corrupted symbols

Take $K=\mathbb F_7$, $D=(0,1,2,3,4,5,6)$, and $d=3$. Message $(1,2,1)$ represents $f(X)=1+2X+X^2$, whose codeword is

$$c=(1,4,2,2,4,1,0).$$

Rate is $3/7$, minimum distance is 5, and we can uniquely correct two errors or recover four erasures. Suppose values at points 1 and 4 are corrupted, producing $r=(1,5,2,2,6,1,0)$. Their locations are unknown to the receiver.

The Berlekamp–Welch approach solves simultaneously for an error-locator polynomial $E$ and $Q=Ef$. Assume at most two errors, set $E=X^2+e_1X+e_0$, and require $\deg Q\le4$. At all evaluation points impose

$$Q(x_i)=r_iE(x_i).$$

The two unknown coefficients of $E$ and five of $Q$ give seven unknowns in seven **linear equations**, since $r_i$ are known. For this example the solution is

$$E=(X-1)(X-4)=X^2+2X+4,\qquad Q=X^4+4X^3+2X^2+3X+4.$$

At corrupted points both $E$ and $Q$ vanish; elsewhere $r_i=f(x_i)$. Dividing $Q$ by $E$ leaves zero remainder and recovers $f=X^2+2X+1$. Finally re-evaluate and check disagreement with the received word in at most two positions. This uses both field division on coefficients and polynomial division with remainder.

<Session05EvaluationFigure stage="exercise" number="05-12" en />

### 5.2 Complexity and the distinction from FRI testing

Straightforward Horner evaluation at every point encodes in $O(nd)$ field operations. Solving the generalized decoding equations by ordinary elimination gives an upper bound of $O(n^3)$ field operations when $d+2t\le n$; this is not an optimal decoding complexity bound. Field-operation bit costs are additional. FFT/NTT acceleration requires suitable evaluation-domain structure.

FRI aims to test proximity to a low-degree code using few queries, rather than read the entire table and decode the message. Define $\Delta(r,\mathcal C)=\min_{c\in\mathcal C}d_H(r,c)/n$. For a particular fixed codeword $c$ differing in $\rho n$ positions, $s$ independent uniform position tests all agree with probability $(1-\rho)^s$. But **the nearest codeword is unknown, so this comparison is not automatically available**. The additional machinery is the subject of the next session.


---

## Summary and next session

Today we reread polynomial evaluation tables as codes. Check how distance between tables helps distinguish errors.

- Reed–Solomon codes encode degree-bounded polynomials through their evaluation representations. The correspondence established by Lagrange interpolation in Session 3 directly underpins this construction.
- Minimum distance determines error-correcting capability, and RS codes are MDS codes that attain the Singleton bound.
- Shannon's probabilistic model and Hamming's worst-case model address different kinds of errors; the latter perspective is central to soundness analysis in proof systems.
- List decoding provides an advanced perspective that supports the soundness analysis of FRI in the next session.

In Session 6, we will study FRI as a concrete technique for low-degree testing. Using today's coding-theoretic tools, we will examine how to efficiently check whether a function supplied by a prover is close to a low-degree polynomial. We will also introduce general principles of soundness amplification and cryptographic proof techniques such as rewinding and the forking lemma.

---

## References and further reading

[1] MacWilliams and Sloane, [*The Theory of Error-Correcting Codes*](https://neilsloane.com/doc/ms77.html) — a standard coding-theory textbook; author's book information and errata.

[2] Guruswami and Sudan, [“Improved Decoding of Reed-Solomon and Algebraic-Geometric Codes,” 1999](https://www.cs.cmu.edu/~venkatg/pubs/papers.html) — foundations of RS list decoding; the author's publication list links the full version in PostScript format. [Public PDF of the conference version](https://people.csail.mit.edu/madhu/papers/1998/gs.pdf).

[3] Shannon, [“A Mathematical Theory of Communication,” 1948](https://www.cs.yale.edu/homes/yry/readings/general/shannon1948.pdf) — the original paper underlying the Shannon limit; public PDF hosted by Yale University.

[4] Venkatesan Guruswami, [Introduction to Coding Theory — course notes](https://www.cs.cmu.edu/~venkatg/teaching/codingtheory/) — distance, bounds, and RS decoding.

[5] [RS list decoding lecture notes](https://www.cs.cmu.edu/~venkatg/teaching/au18-coding-theory/lec-scribes/RS-list-decoding.pdf) — Johnson radius and list decoding.

## Suggested discussion questions

- Before Section 3.2, ask whether random errors and errors deliberately introduced by an adversary require the same countermeasures. This helps motivate the Hamming model.
- Have students derive $\delta = n-d+1$ from the fact that a nonzero polynomial has no more roots than its degree, strengthening the connection to Session 3.
- Introduce list decoding as a relaxation: even if we cannot identify a unique answer, can we narrow the candidates down? Use this to prepare the question of why FRI can still guarantee soundness.

---

## Session 5 exercise

Check the lecture concepts with calculations and concrete examples in the [Session 5 exercise](../exercises/session-05).
