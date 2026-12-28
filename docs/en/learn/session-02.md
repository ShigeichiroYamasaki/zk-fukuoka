---
outline: [2, 3]
prev:
  text: Session 1 · What is a proof?
  link: /en/learn/session-01
next:
  text: Session 3 · Polynomials for Representing Computation and Probabilistic Checking
  link: /en/learn/session-03
---

<script setup>

import StudyDiagram from "../../.vitepress/theme/StudyDiagram.vue";
import SchnorrOverview from "../../.vitepress/theme/SchnorrOverview.vue";
import GraphIsoExample from "../../.vitepress/theme/GraphIsoExample.vue";
</script>

# Session 2: Zero-knowledge and the generalization of witnesses

**Author: Shigeichiro Yamasaki (山崎重一郎)**<br>
Created: September 26, 2026<br>
Last updated: December 28, 2026

[Session index](./sessions) · [Glossary](./glossary) · [Topic index](./topics) · [Session 2 in the syllabus](./#session-2) · [Session 2 exercises](../exercises/session-02)

## Context and learning objectives

Last time, we asked what changes when a verifier can ask questions. Today we question the other assumption: must we hand over the witness to have a proposition checked? If we do not, how can we establish that no extra information is conveyed? Today’s three objectives are:

1. Formally define zero-knowledge through the simulator paradigm and understand the hierarchy of indistinguishability.
2. Introduce knowledge soundness and extractors as concepts that capture whether a prover really knows a witness.
3. Understand the **qualitative** significance of extending witnesses from simple algebraic objects, such as discrete logarithms, to general computations, and organize this development along the two axes that run through Act II: expressiveness and efficiency.

Today completes Act I, purpose and motivation. In the next session, we begin Act II: assembling the tools.

---

## 1. Introduction: making “prove without revealing a secret” precise

First, consider what “not revealing a secret” means. Last time, we stated a goal: establish knowledge without handing over the secret. Stating that goal does not yet let us decide whether a procedure achieves it.

One might initially think it is enough not to send the witness $w$ to the verifier. That is insufficient, however: the **process** of interaction can itself leak partial information about the witness. Examples include the timing of the prover's responses, statistical biases in those responses, and information accumulated across multiple proofs. Implementation details such as execution time and power consumption can also leak information outside the communication record. These implementation-level information channels are called **side channels**.

How can we formalize “nothing leaks”? Goldwasser, Micali, and Rackoff (abbreviated **GMR**) introduced the **simulator paradigm** in 1985.

---

## 2. Defining zero-knowledge through the simulator paradigm

### 2.1 The central idea

Simply withholding the witness does not guarantee that no secret information leaks; the interaction record itself may reveal something. The **simulator paradigm** compares the verifier’s record from a real interaction with a record produced without the witness. If they are indistinguishable, the interaction reveals no additional information about the witness.

#### 2.1.1 Preparing to read the definition: relation $R$, public input $x$, and proposition $x\in L_R$

Before the formal definition, clarify the roles of $x$, $w$, and $R$ with an example. Suppose we want to prove that “91 is composite.” The public input is $x=91$, and the prover can use a divisor such as $w=7$ as private evidence. The verifier checks

$$1<w<x\quad\text{and}\quad w\mid x.$$

The pair $(91,7)$ satisfies these conditions, whereas $(91,8)$ does not. A **relation $R$** records which pairs of public input and witness satisfy a specified condition. Write $(x,w)\in R$ when the pair satisfies it.

<div class="captioned-table" id="table-02-1" role="group" aria-labelledby="table-caption-02-1">

<p class="table-caption" id="table-caption-02-1"><strong>Table 02-1：Notation for public input, witness, relation, and language</strong></p>

| Symbol | Meaning |
| --- | --- |
| $x$ | Public input shared by prover and verifier; data in its own right |
| $w$ | A private candidate witness checked together with $x$ |
| $R$ | The relation specifying which pairs $(x,w)$ are valid |
| $(x,w)\in R$ | $w$ is a valid witness for $x$ |
| $L_R$ | The set of public inputs $x$ for which at least one valid witness exists |

</div>

Mathematically, $R$ is a **binary relation**, the set of pairs satisfying the condition. Encode inputs and witnesses as finite binary strings to write

$$R\subseteq\{0,1\}^*\times\{0,1\}^*.$$

An algorithm can test whether a pair belongs to $R$. Its result may also be written $R(x,w)=1$ when the condition holds and $R(x,w)=0$ otherwise. Here, $(x,w)\in R$ and $R(x,w)=1$ express the same test result: the first uses set membership, while the second emphasizes the output of the test.

There are two useful ways to define a relation. An **extensional definition** lists the pairs $(x,w)$ that belong to $R$. An **intensional definition** gives a predicate or algorithm for deciding whether a pair belongs to $R$. In cryptographic protocols, the latter is usually more practical: the relation is public as a verification rule, while the witness remains private.

From $R$, define the language

$$L=L_R:=\{x\mid \exists w,\ (x,w)\in R\}.$$

It contains exactly those public inputs that have at least one valid witness. The proposition to prove is, precisely, that public input $x$ belongs to this language: $x\in L_R$.

For NP relations used in this course, membership in $R$ is decidable in deterministic polynomial time, and a valid witness has length at most $p(|x|)$ for some polynomial $p$. Then $L_R\in\mathrm{NP}$. For the composite-number example,

$$R_{\mathrm{comp}}=\{(n,d)\mid n,d\text{ are integers},\ 1<d<n,\ d\mid n\}.$$

Both $(91,7)$ and $(91,13)$ belong to $R_{\mathrm{comp}}$, but $(91,8)$ does not. Since 91 has a valid witness, $91\in L_{R_{\mathrm{comp}}}$, so the proposition “91 is composite” is true. No divisor satisfies the condition for the prime 97, so $97\notin L_{R_{\mathrm{comp}}}$.

There is a distinction between “a valid $w$ exists” and “the prover in front of us actually knows that $w$.” The proposition $x\in L_R$ expresses the former. Section 3 formalizes the latter.

In the next definition, $R$ and the language $L_R$ specifying valid pairs are public. The prover uses a $w$ for which $(x,w)\in R$, while the simulator receives the public input $x$ but not $w$. See also [Sets, membership, and languages](./terms/sets-and-languages) and [NP relations in more detail](./terms/np-relations).

### 2.2 A formal definition

Assume that the relation $R$ and the language $L_R$ it defines are public. Consider the interactive proof system $(P,V)$ for relation $R$ and language $L$.

For every verifier algorithm $V^*$, assume there is a simulator $S$ that reproduces, without the witness, the information that verifier obtains in the interaction. The computational models are:

- Verifier $V^*$: probabilistic polynomial time.
- Simulator $S$: polynomial time or expected polynomial time, as required by the chosen definition. Expected polynomial time means that the expected number of execution steps, over the simulator's randomness, is polynomial in the input length.

Now define the random variables.

#### 2.2.1 The random variables being compared

**Separate what is fixed from what is sampled.** Fix a valid pair $(x,w)\in R$, verifier algorithm $V^*$, and auxiliary input $z$ available to the verifier before the interaction. If auxiliary input is not considered, let $z$ be the empty string.

The prover's random tape $r_P$ and verifier's random tape $r_V$ are sampled independently according to their respective algorithms. Once the inputs and tapes are fixed, the transcript is determined.

**One random variable being compared is the entire record observed from the verifier's point of view.** The prover's random tape $r_P$ and witness $w$ are not part of the verifier's view.

Changing the random tapes changes the verifier's record, defined as follows:

$$X_{x,w,z}:=\operatorname{View}_{V^*}\bigl[P(x,w;r_P)\leftrightarrow V^*(x,z;r_V)\bigr].$$

The semicolon separates an algorithm's input from the random tape it uses. The verifier's view can, for example, be encoded as

$$X_{x,w,z}=(x,z,r_V,m_1,\ldots,m_k),$$

where $m_1,\ldots,m_k$ are messages received by the verifier. The verifier's own messages and final decision can be reconstructed from this record and its algorithm.

**The other random variable being compared is the complete record that simulates the verifier's interaction, generated without using the witness.**

The simulator uses its own random tape $r_S$ to output a record in the same format. Treat its output as the random variable

$$Y_{x,z}:=S(x,z;r_S).$$

The simulator receives $x,z$, but not $w$. It may depend on $V^*$, but a separate simulator cannot be chosen for each witness: one $S$ must satisfy the condition for all valid pairs $(x,w)\in R$ and auxiliary inputs $z$.

**A probability distribution gives the probability of each record appearing.** For a particular record $t$, compare

$$\Pr[X_{x,w,z}=t]\quad\text{and}\quad\Pr[Y_{x,z}=t].$$

The first probability is induced by the real interaction's randomness $r_P,r_V$; the second by the simulator's randomness $r_S$. The simulator paradigm compares these two **probability distributions**.

#### 2.2.2 The distinguisher $D$

Make the role of the **distinguisher** $D$ explicit. It receives the public input $x$, auxiliary input $z$, and one record $t$ sampled from either $X$ or $Y$. It outputs 1 if it judges the record to come from the real interaction and 0 if it judges it to come from the simulator. It is not told which source produced $t$ and does not receive the witness $w$ or the prover's random tape $r_P$. The record contains what the verifier can observe, including its own random tape when that is part of the view. The distinguisher may inspect this information and use its own randomness.

The **capability** of a distinguisher means the computational resources available for this decision. Computational zero-knowledge restricts it to probabilistic polynomial time. Perfect and statistical zero-knowledge consider even distinguishers with no computational limit. In each case, compare the probability that it outputs 1 on a real record with the probability that it outputs 1 on a simulated record.

For fixed $x,w,z$, call this output-probability gap the distinguisher's **distinguishing advantage**:

$$\operatorname{Adv}^{\mathrm{ZK}}_D(x,w,z):=\left|\Pr[D(x,z,X_{x,w,z})=1]-\Pr[D(x,z,Y_{x,z})=1]\right|.$$

A larger advantage means $D$ can more easily tell the two record sources apart. The zero-knowledge definitions specify which distinguishers are considered and how small this gap must be.

**Total variation distance** measures the gap between two probability distributions. For random variables $X,Y$ over discrete records, define

$$\Delta(X,Y):=\frac12\sum_t\left|\Pr[X=t]-\Pr[Y=t]\right|.$$

Equivalently, it is the largest probability gap over any set of records $A$:

$$\Delta(X,Y)=\max_A\left|\Pr[X\in A]-\Pr[Y\in A]\right|.$$

Each probability distribution has total mass $1$, so any probability mass gained by one must be balanced by an equal total loss elsewhere. Summing absolute differences counts both sides, which is why we multiply by $1/2$. Total variation distance bounds the output-probability gap of every distinguisher, regardless of its decision rule.

#### 2.2.3 Classes of zero-knowledge defined by distinguishers

Below, omit subscripts and write $X,Y$. Compare the family of distributions as input length $n=|x|$ grows, for all valid pairs $(x,w)$ and admissible auxiliary inputs $z$ of length polynomially bounded in $n$. A nonnegative function $\mathrm{negl}(n)$ is **negligible** if, for every constant $c>0$, there is an $n_0$ such that $\mathrm{negl}(n)<n^{-c}$ for every $n\ge n_0$. Different occurrences may denote different negligible functions.

- **Perfect zero-knowledge:** the real and simulated views have identical probability distributions; equivalently, $\Delta(X,Y)=0$.
- **Statistical zero-knowledge:** the total variation distance between the real and simulated views is negligible. Thus, even distinguishers with no computational limit can gain only a negligible difference.

$$\Delta(X,Y)\le\mathrm{negl}(n).$$

- **Computational zero-knowledge:** for every probabilistic polynomial-time distinguisher $D$, the difference between its probability of outputting 1 on a real record and on a simulated record is negligible:

$$\operatorname{Adv}^{\mathrm{ZK}}_D(x,w,z)\le\mathrm{negl}(n).$$

The probabilities include the randomness used to generate the record and $D$'s own randomness. The bound applies to every valid pair $(x,w)$ and every admissible auxiliary input $z$. The distributions themselves need not be close; only the difference available to a resource-bounded distinguisher must be negligible.

An **honest verifier** follows the protocol's prescribed steps. It samples a challenge from the specified distribution and decides whether to accept using the prescribed verification equation. It may still record and analyze the messages and its own randomness. If its view can be simulated without the witness, this property is called **honest-verifier zero-knowledge (HVZK)**. It is distinguished from zero-knowledge against verifiers that deviate from the protocol. This qualifier can be used with perfect, statistical, or computational zero-knowledge.

### 2.3 Distinguishing probability distributions

The following hypothetical two-bit records illustrate probability distributions; they are not themselves a zero-knowledge protocol.

<div class="captioned-table" id="table-02-2" role="group" aria-labelledby="table-caption-02-2">

<p class="table-caption" id="table-caption-02-2"><strong>Table 02-2：Two probability distributions over two-bit records</strong></p>

| Record $t$ | Probability under real record $X$ | Probability under hypothetical simulator record $Y$ |
| --- | --- | --- |
| $00$ | $1/4$ | $1/2$ |
| $01$ | $1/4$ | $0$ |
| $10$ | $1/4$ | $0$ |
| $11$ | $1/4$ | $1/2$ |

</div>

Under both random variables, each bit considered individually is equally likely to be 0 or 1. A distinguisher that outputs 1 when the two bits agree can nevertheless tell the distributions apart. For this distinguisher $D$,

$$\Pr[D(X)=1]=\Pr[X=00]+\Pr[X=11]=\frac14+\frac14=\frac12$$

$$\Pr[D(Y)=1]=\Pr[Y=00]+\Pr[Y=11]=\frac12+\frac12=1.$$

Thus its **distinguishing advantage** is

$$\left|\Pr[D(X)=1]-\Pr[D(Y)=1]\right|=\left|\frac12-1\right|=\frac12.$$

The total variation distance, calculated from the probability difference for each record, is

$$\Delta(X,Y)=\frac12\left(\left|\frac14-\frac12\right|+\left|\frac14-0\right|+\left|\frac14-0\right|+\left|\frac14-\frac12\right|\right)=\frac12.$$

Here $D$'s distinguishing advantage equals the total variation distance, so this distinguisher achieves the maximum possible advantage. Even when each bit has the same marginal distribution, the **joint distribution of the whole record** differs. If this gap remains as the input grows, computational indistinguishability fails. This is why zero-knowledge compares the entire view.

The same two distributions can give a different distinguishing advantage for another distinguisher. Let $D'$ output 1 only when the record is $00$. Then

$$
\Pr[D'(X)=1]=\Pr[X=00]=\frac14,\qquad
\Pr[D'(Y)=1]=\Pr[Y=00]=\frac12.
$$

Thus, $D'$'s distinguishing advantage is

$$
\left|\Pr[D'(X)=1]-\Pr[D'(Y)=1]\right|=\left|\frac14-\frac12\right|=\frac14.
$$

The total variation distance computed above is $1/2$, which differs from $D'$'s advantage of $1/4$. For a finite record space, total variation distance is the maximum distinguishing advantage over the sets on which a distinguisher outputs 1. The earlier distinguisher $D$, which outputs 1 when the bits agree, attains this maximum of $1/2$.

### 2.4 Examples: checking the formal definition {#formal-definition-examples}

#### 2.4.1 Checking the definition with graph isomorphism

A **graph isomorphism** is a bijection between the vertices of two graphs that preserves edges and non-edges. A bijection pairs each vertex with exactly one vertex and uses every vertex in the target graph. Let $G_0,G_1$ be public, and let the secret witness be an isomorphism $\pi:G_0\to G_1$.

<GraphIsoExample :en="true" />

In Figure 02-1, the prover first sends $H=\rho(G_0)$. Here $\rho$ is a uniformly chosen relabeling of the vertices, so $H$ is $G_0$ with its vertex names changed. The verifier then chooses a challenge bit $b\in\{0,1\}$; $G_b$ means $G_0$ when $b=0$ and $G_1$ when $b=1$. The prover returns a map from $G_b$ to $H$. The verifier checks that it is a bijection and preserves the adjacency condition for every vertex pair. Here, $E(G)$ denotes the edge set of graph $G$, and $uv$ denotes the pair of vertices $u,v$:

$$uv\in E(G_b)\quad\Longleftrightarrow\quad f(u)f(v)\in E(H).$$

Table 02-3 lists all ten pairs checked in the figure's $b=0$ example. The response is rejected if even one edge or non-edge is not preserved.

<div class="captioned-table" id="table-02-3" role="group" aria-labelledby="table-caption-02-3">

<p class="table-caption" id="table-caption-02-3"><strong>Table 02-3: Checking adjacency for every vertex pair</strong></p>

| Pair in $G_0$ | Corresponding pair in $H$ | Check |
| --- | --- | --- |
| $a-b$ | $2-5$ | Edge |
| $a-c$ | $2-1$ | Edge |
| $a-d$ | $2-4$ | Non-edge |
| $a-e$ | $2-3$ | Edge |
| $b-c$ | $5-1$ | Edge |
| $b-d$ | $5-4$ | Non-edge |
| $b-e$ | $5-3$ | Non-edge |
| $c-d$ | $1-4$ | Edge |
| $c-e$ | $1-3$ | Non-edge |
| $d-e$ | $4-3$ | Edge |

</div>

If $G_0,G_1$ are isomorphic, the prover uses secret $\pi$ to answer either challenge. If they are not, no single $H$ can be isomorphic to both, so one round accepts with probability at most $1/2$; after $k$ independent rounds, the probability is at most $2^{-k}$.

The simulator in Figure 02-1 generates the record without witness $\pi$. When $G_0,G_1$ are isomorphic, its record has the same probability distribution as a real interaction. Thus, this example is perfect zero-knowledge for an honest verifier. A verifier that deviates from the prescribed procedure requires a separate argument.

#### 2.4.2 Checking the definition with the Schnorr authentication protocol

Use the **Schnorr authentication protocol**, studied in detail in Section 4.1, to compare a real view with a simulator's view. Public information includes a cyclic group $G$ of prime order $q$, its generator $g$, and a public value $y=g^w$. A cyclic group is a group in which every element is a power of one element; that element $g$ is called a generator. The order $q$ is the number of elements in $G$. The set $\mathbb{Z}_q$ consists of the residue classes modulo $q$. Sampling uniformly from it means that each of its $q$ elements is chosen with probability $1/q$. Write the public input as $x=(G,q,g,y)$; then $w$ is a witness because it satisfies $y=g^w$. Here an honest prover means one that has a valid witness and follows the prescribed steps.

Figure 02-2 shows the message order. The prover samples uniform randomness $r\in\mathbb{Z}_q$ and sends the first message $t=g^r$ before the challenge. In the Schnorr protocol, this first message is called a commitment. Here the term refers to the role of fixing and sending a value before the challenge; this is not a definition of general cryptographic commitment schemes. The verifier then sends a uniform challenge $c\in\mathbb{Z}_q$. The prover returns $s=r+cw\pmod q$, and the verifier accepts exactly when

$$g^s=t\,y^c.$$

This check is correct because $y=g^w$, so $g^s=g^{r+cw}=g^r(g^w)^c=t\,y^c$. The prover does not send $w$; it sends a response computed using it.

This verification equation shows that a prover who has a valid witness $w$ and follows the prescribed steps is accepted for every challenge $c$. This is **completeness**. Next, compare the verifier's view $X=(t,c,s)$ with a simulated view $Y$ generated without the witness to check zero-knowledge.

<SchnorrOverview :en="true" />

Table 02-4 summarizes how the generation order of $t,c,s$ differs between a real interaction and a simulation.

<div class="captioned-table" id="table-02-4" role="group" aria-labelledby="table-caption-02-4">

<p class="table-caption" id="table-caption-02-4"><strong>Table 02-4：Message generation in the real interaction and simulation</strong></p>

| Setting | Generation order | Condition |
| --- | --- | --- |
| Real interaction | t → c → s | Commit before receiving the challenge. |
| Honest-verifier simulation | (c, s) → t | Choose c and s first; derive t. Output the record in the order (t, c, s). |

</div>

**Connection to zero-knowledge:** fix public value $y$ and let the verifier's record in a real interaction be the random variable $X=(t,c,s)$. Without using $w$, the simulator first samples uniform $c,s\in\mathbb{Z}_q$ and computes

$$t=g^s y^{-c}.$$

By construction, this $t$ satisfies $g^s=t\,y^c$. In a real interaction, for each fixed $c$, uniform $r$ makes $s=r+cw$ uniform as well, and then $t=g^r=g^s y^{-c}$. Thus $X$ and the simulator's record $Y=(t,c,s)$ have the same probability distribution. Every distinguisher $D$ therefore has distinguishing advantage $0$. This is why the example is perfect zero-knowledge for an honest verifier.

The simulator is not replacing the prover in a live interaction. It chooses $c$ before computing $t$, while a real prover must send $t$ before receiving the verifier's challenge. Generating a record with the same distribution does not mean that someone without the witness can answer an unknown challenge.

## 3. Knowledge soundness and extractors

### 3.1 What knowledge soundness means

#### First, distinguish acceptance from having a witness

Ordinary **soundness** bounds the probability that a verifier accepts a false proposition. When the proposition is true, however, acceptance alone does not show that the prover has a witness. Acceptance is a record that one interaction passed. It is not the witness itself.

The next question is whether we can **compute a witness satisfying relation $R$ with the public input from the prover's interaction**. An algorithm that performs this computation is called an **extractor**. Knowledge soundness links a prover's ability to cause acceptance with the extractor's ability to output a valid witness. The output need not be the same value the prover held internally. It must satisfy $(x,w')\in R$.

#### See how extraction works in Schnorr

In the Schnorr authentication protocol from Section 2.4, the verifier chooses one challenge at random from $q$ possibilities. Even without a witness, a prover can guess one challenge and prepare a response that works for that challenge. This strategy is accepted with probability $1/q$. A single accepting record therefore does not show that the prover used a witness.

By contrast, if we obtain two accepting responses $s_1,s_2$ to distinct challenges $c_1,c_2$ for the same commitment $t$—the first message the prover sends, before receiving a challenge—the response equations let us compute

$$w=(s_2-s_1)(c_2-c_1)^{-1}\pmod q.$$

Here, “first message” describes the order of the interaction, while “commitment” describes the role of the value $t$. Both terms refer to the same value. The extractor's goal is not merely to observe one accepting record. It uses the access allowed by the definition to obtain a pair of responses like this. But the numerical fact that the acceptance probability exceeds $1/q$ does not automatically produce such a pair. To prove knowledge soundness for Schnorr, one must bound the probability and cost of finding the pair from the excess acceptance probability.

#### The formal definition

Fix a true public input $x\in L_R$. Let $p_{P^*,V}(x)$ be the probability, over the randomness used in the interaction between prover $P^*$ and verifier $V$, that $P^*$ is accepted. The **knowledge error** $\kappa(x)$ is the threshold at which the definition starts requiring extraction. It is protocol-specific, not a universal constant. Formally, for each efficient prover $P^*$ covered by the definition, if $p_{P^*,V}(x)>\kappa(x)$, knowledge soundness requires an extractor with the access permitted by the definition to output a witness satisfying relation $R$, with specified success probability and resource bounds.

This condition is not a theorem derived from the acceptance probability alone. To establish that a particular protocol has knowledge soundness, we construct the extractor and prove how the excess acceptance probability determines its success probability and running time. Section 3.2.1 specifies the extractor's access, and Section 3.5 gives the quantitative relationship between acceptance probability and extraction cost.

### 3.2 How an extractor expresses this guarantee

A **reduction proof** is a security proof that assumes an efficient attacker can break a scheme and uses that attacker to construct an efficient algorithm for solving a separate hard problem. If solving the hard problem efficiently contradicts the hardness assumption, the assumed attacker cannot exist.

An **extractor** is an algorithm used inside this reduction to obtain a valid witness from the attacker. First, assume an efficient attacker $A$, meaning one that runs in time polynomial in the input length, makes the verifier accept with probability sufficiently above the knowledge error, as required by the definition. At this point, no witness has yet been obtained. The knowledge-soundness proof supplies an extractor $E$ that uses such an $A$ through the access allowed by the definition and outputs a valid witness with specified resource bounds. Reduction algorithm $B$ combines $A$ and $E$ and outputs the witness as a solution to the hard problem. The existence of $A$ is the contradiction hypothesis; $E$ is obtained from knowledge soundness and provides the key step in the reduction.

The **discrete logarithm problem** is to find $w$ given a generator $g$ and public value $y=g^w$. In a reduction for Schnorr authentication, give the discrete-log instance $y=g^w$ to attacker $A$ as its public input. Extractor $E$ uses $A$ through the access allowed by the definition to obtain a valid witness $w'$. Reduction algorithm $B$ outputs $w'$ as the discrete logarithm. If the extractor meets the knowledge-soundness definition's running-time and success-probability bounds, an efficient $A$ yields an efficient $B$. This contradicts the assumption that discrete logarithms cannot be solved efficiently, ruling out such an $A$.

Keep the three roles distinct. **The assumed attacker $A$** is the hypothesis in the contradiction proof. **The extractor $E$** is a tool supplied by knowledge soundness for the reduction. **The hardness assumption** rules out the resulting solver $B$, built from $A$ and $E$. The extractor is a hypothetical algorithm inside the security proof; the real authentication server checks the verification equation.

#### Example: completeness, soundness, and zero knowledge do not imply knowledge soundness

Assume a one-way permutation $f_n:\{0,1\}^n\to\{0,1\}^n$. It is a bijection whose forward direction is efficiently computable. Thus, for every $y$, there is a unique $w$ such that $f_n(w)=y$. The cryptographic assumption is that, for a uniformly random $y$, it is computationally hard to find this $w$, called the preimage of $y$.

Let the public input be $x=(b,y)$, where $b\in\{0,1\}$ and $|y|=n$, and define the witness relation by

$$R_n((b,y),w)=1\quad\Longleftrightarrow\quad b=1\ \text{and}\ f_n(w)=y.$$

Since $f_n$ is a permutation, the language defined by this relation is $L_{R_n}=\{(1,y):y\in\{0,1\}^n\}$. Membership is easy to decide by checking whether the bit $b$ is 1. The relation $R_n$ is also efficiently checkable by computing $f_n$. The witness, however, is a preimage satisfying $f_n(w)=y$.

The prover sends no messages. The verifier accepts if $b=1$ and rejects if $b=0$. Check the properties in turn.

1. **Completeness:** If $b=1$, a witness exists and the verifier always accepts.
2. **Soundness:** If $b=0$, the input is outside the language and the verifier always rejects. No false proposition is accepted.
3. **Zero knowledge:** The prover sends no message. The verifier's view is determined by the public input and the verifier's own randomness, so a simulator can generate exactly the same view.

This argument does not begin, as a standard security reduction often does, by assuming that an attacker exists. We explicitly define a prover $P^*$ that sends no messages. It is accepted with probability 1 on every input $x=(1,y)$.

Now suppose the protocol had knowledge soundness with knowledge error $\kappa=0$. By the definition of knowledge soundness, there would have to be an efficient extractor $E$ that obtains a witness from this $P^*$. Given a uniformly random $y$, an inverter $B$ sets $x=(1,y)$ and runs $E$. Whenever $E$ queries $P^*$, $B$ returns the empty response. The witness $w$ output by $E$ satisfies $f_n(w)=y$, so $B$ efficiently computes a preimage of $f_n$. This contradicts the one-wayness assumption.

Therefore, assuming a one-way permutation exists, this protocol cannot have the extractor required for knowledge soundness. The assumption in this contradiction is not that an attacker exists, but that an extractor satisfying the knowledge-soundness definition exists. The prover $P^*$ is explicitly constructed to test that guarantee. Rewinding gives the extractor no additional information because every response is empty.

This is an illustrative example conditional on the existence of a one-way permutation. It is not an unconditional separation of complexity classes or a recommended protocol. Ordinary soundness controls acceptance of false propositions. Knowledge soundness additionally requires that a witness satisfying $R_n$ can be extracted from a prover that causes acceptance.

### 3.2.1 The extractor's input and access to the prover

Saying only that “the extractor uses the prover” does not specify what the extractor can observe or do. A formal definition of knowledge soundness must state the extractor's input, its access to the prover, its resource bound, and the condition for successful extraction. Different access models can give different guarantees.

#### Interactive-function oracle model

Bellare and Goldreich represent the prover $P^*$ as an **interactive function**, not as a program that is actually run. Here, an oracle is a theoretical query interface through which the extractor specifies a query and receives an answer. The interactive function associates public input $x$ and the message sequence $\eta$ exchanged so far with the probability distribution $P_x^*[\eta]$ for the prover's next message. Extractor $E$ receives public input $x$ and queries the oracle with $\eta$. It then receives one sample $m$ from that distribution.

Figure 02-3 first lays out the relationship among the prover, extractor, interactive-function oracle, and probability distribution.

<StudyDiagram id="02-3" en />

This $\eta$ is called a **conversation prefix**. It is the partial message sequence from the start of the conversation, not a prefix of text.

For example, consider a three-message exchange in which the prover sends $t$, the verifier returns challenge $c$, and then the prover sends $s$. The first two messages form the prefix $\eta=(t,c)$. The prover's next response $s$ is sampled from $P_x^*[\eta]$.

<div class="captioned-table" id="table-02-10" role="group" aria-labelledby="table-caption-02-10">

<p class="table-caption" id="table-caption-02-10"><strong>Table 02-10: Querying the next message from a conversation prefix</strong></p>

|Interaction so far|Prefix $\eta$|What the oracle returns|
|---|---|---|
|After the prover sends $t$ and the verifier returns $c$|$(t,c)$|A response $s$ sampled from distribution $P_x^*[\eta]$|

</div>

Specifying a different prefix gives a sample from the distribution for that prefix. In the original model, responses to distinct query strings are sampled independently. The extractor receives the public input and oracle answers, but not the prover's program, private auxiliary input, random tape, or internal memory. It does not run the prover forward and then restore it. This is an abstract model for sampling the next-message distribution after a specified conversation history, not a method for rewinding a prover.

Witness extraction for Schnorr can also be described in this model. The extractor first queries for the prover's initial message, the commitment $t$. It then queries the prefixes $(t,c_1)$ and $(t,c_2)$ for distinct challenges $c_1$ and $c_2$. If the responses obtained from both queries are accepting, the common $t$ and the distinct challenges let the extractor compute the witness using the calculation below. No prover state or random tape is rewound. Two queries do not necessarily yield an accepting pair; the expected time to find one is analyzed in terms of the acceptance probability and knowledge error.

The key point is this: **a simulator without the witness can reproduce the distribution of one record, but if it could also produce two responses for the same commitment, the witness could be recovered from its output.** The claim that the latter cannot be done efficiently relies on the assumption that the discrete logarithm problem is hard.

First consider one record. For Schnorr's **perfect honest-verifier zero-knowledge** property, the simulator reproduces $(t,c,s)$ from one ordinary interaction. It can generate exactly the same probability distribution without knowing witness $w$. Let the public value be $y=g^w$. The simulator chooses $c$ and $s$ independently and uniformly, then sets

$$t:=g^s y^{-c}.$$

In a real interaction, the prover and verifier choose uniform $r,c$, then compute $t=g^r$ and $s=r+cw$. The response $s$ is uniform as well, and

$$g^s y^{-c}=g^{r+cw}g^{-cw}=g^r=t.$$

Thus the real one-interaction record and the simulator's record have exactly the same probability distribution.

The extractor's two queries to the interactive-function oracle concern a different object. For the same first message $t$, it queries the prefixes $(t,c_1)$ and $(t,c_2)$ with distinct challenges, and obtains responses $s_1,s_2$. For an honest Schnorr prover, $s_i=r+c_iw$, so

$$s_2-s_1=(c_2-c_1)w\pmod q.$$

Since $c_1\ne c_2$ and $q$ is prime, the difference has an inverse, giving

$$w=(s_2-s_1)(c_2-c_1)^{-1}\pmod q.$$

In other words, the pair of responses contains enough information to recover witness $w$. If an efficient simulator without the witness could produce the same probability distribution for this two-query record, one could compute $w$ from its output and solve the discrete logarithm problem efficiently. Under the assumption that discrete logarithms are hard, such an efficient simulator is therefore not expected. This is a computational claim under a hardness assumption, not an unconditional statement that generating the distribution is impossible.

The reason the one-record construction does not immediately extend to two records can be seen algebraically. For one record, the simulator chooses $(c,s)$ and defines $t=g^s y^{-c}$. For two records, however, both challenges must use the same $t$. If the simulator defines $t_1=g^{s_1}y^{-c_1}$ and $t_2=g^{s_2}y^{-c_2}$, then making them the same commitment requires

$$t_1=t_2\quad\Longleftrightarrow\quad g^{s_2-s_1}=y^{c_2-c_1}.$$

Because $y=g^w$, this is exactly the condition $(c_2-c_1)w=s_2-s_1\pmod q$. In other words, responses for two challenges must be tied to one commitment in a way that encodes witness $w$. If one can efficiently satisfy this condition, the preceding equation recovers $w$. The ability to simulate a single record does not by itself provide a way to meet this additional condition.

There is no contradiction. Perfect zero-knowledge requires simulation of one ordinary interaction with an honest verifier. The knowledge extractor uses multiple queries to the interactive-function oracle, as separately permitted by the knowledge-soundness definition. The ability to simulate one interaction does not imply the ability to simulate the joint responses to two challenges with the same commitment. Extractability for a particular access model must be proved separately for that model.

The extractor's running time includes forming a prefix and reading its response. An oracle invocation itself counts as one step. This is a complexity-theoretic convention for an abstract oracle, not a measurement of the prover program's actual execution cost. Bellare–Goldreich do not include the prover's computation time in the extractor's step count. The “efficient attacker” assumption in the preceding reduction example is a separate condition.

The guarantee can be stated as follows. Define $R(x)=\{w\mid(x,w)\in R\}$ and $L_R=\{x\mid R(x)\ne\varnothing\}$. Let $p_{P^*,V}(x)$ be the probability that ordinary verifier $V$ accepts $P^*$, and let $\kappa(x)$ be the knowledge error. Knowledge soundness requires that, under the access model in the definition, an extractor output a value in $R(x)$ when the acceptance probability exceeds $\kappa(x)$, with the resource guarantee specified by that definition.

For example, in the Bellare–Goldreich formulation, after fixing relation $R$, verifier $V$, and knowledge error $\kappa$, there is a single extractor that works for every prover. For every $x\in L_R$, if $p_{P^*,V}(x)>\kappa(x)$, the extractor uses its oracle access and outputs an element of $R(x)$ within expected time

$$\frac{|x|^c}{p_{P^*,V}(x)-\kappa(x)},$$

where $c$ is a fixed constant. This formulation requires the extractor to output a valid witness within the stated expected time. It is one precise formalization of extractor access and running time, not the only definition used for every proof system.

#### Rewindable black-box access

For comparison, call **rewindable black-box access** a model in which the extractor runs prover $P^*$ through the normal message interface, observes the conversation, and can return to a specified point to make a separate run. “Black-box” means that the extractor supplies inputs and messages and observes outputs without analyzing the prover's program. The definition must specify the reset point, whether the internal state and random tape are restored or fresh randomness is used, which challenges the extractor may choose, how many runs are allowed, and how reset and rerun costs count. The extractor does not thereby gain access to private memory. Details vary across definitions and protocols, so the phrase “rewindable” alone is not a complete access specification.

In Figure 02-4, the extractor restores the prover's state and random tape just after receiving commitment $t$, then sends a different challenge from the first run. The two records come from separate executions. This does not mean that an ordinary verifier replaces a challenge in the middle of one conversation. It is an extra operation granted to the extractor by the security definition.

The distinction is the operation available to the extractor. With the interactive-function oracle, the extractor queries next-message distributions at prefixes. With rewindable black-box access, it may, only when explicitly permitted, restore an execution state and create a related conversation. The interactive-function oracle in Bellare–Goldreich should not be read as a machine that automatically restores the same random tape and execution state. Their paper also discusses a stricter alternative that fixes the prover's random choices as prover auxiliary input; that does not mean the extractor is directly given the random tape.

<StudyDiagram id="02-4" en />

The Schnorr diagram below uses the rewindable model: it returns to the point just after commitment $t$ and begins a separate run from the same state and randomness. This choice illustrates the rewind operation; it does not mean that Schnorr extraction is impossible in the interactive-function oracle model.

The reason the Schnorr extractor uses accepting responses to different challenges is the verification equation $g^s=t y^c$. A single record does not isolate the exponent $w$ in the public value $y=g^w$. Suppose the extractor obtains two accepting records $(t,c_1,s_1)$ and $(t,c_2,s_2)$ for the same commitment $t$, with $c_1\ne c_2$. Dividing their acceptance equations cancels the shared $t$:

$$g^{s_1-s_2}=y^{c_1-c_2}=g^{w(c_1-c_2)}.$$

Since $g$ has order $q$, the exponents satisfy

$$s_1-s_2=(c_1-c_2)w\pmod q,\qquad w'=(s_1-s_2)(c_1-c_2)^{-1}\pmod q.$$

Since $q$ is prime and $c_1\ne c_2$, the inverse $(c_1-c_2)^{-1}$ exists, so the extractor can compute $w'$. This value satisfies $g^{w'}=y$ and therefore solves the discrete logarithm problem. The algebra above establishes a property of transcript pairs: two accepting records for the same $t$ and distinct challenges determine a witness. Whether the extractor can obtain both records is a separate question that the knowledge-soundness proof must answer. An attacker that guesses only one challenge will normally fail on the second challenge. The proof must show that an attacker with sufficiently high acceptance probability yields such a pair within the stated running-time and success-probability bounds. Section 4.1 derives the algebraic calculation from the protocol equations.
<StudyDiagram id="02-5" en />

### 3.3 A replay-attack example in Schnorr authentication

Recall the authentication flow and consider the success probability of replaying an old communication record.

1. **What is registered:** The user has a secret exponent $w$ and registers the public value $y=g^w$. The server uses $y$ to check the user; it never receives $w$. Here, $w$ is the witness.
2. **What happens at login:** After receiving commitment $t$, the server chooses a random challenge $c$ from $q$ possibilities. The user returns response $s$, and the server checks $g^s=t\,y^c$. If the equation holds, it accepts the interaction.
3. **An attacker who only replays an old record:** Replaying an old transcript $(t,c,s)$ succeeds only if the new challenge matches the recorded $c$. Since there are $q$ possible challenges, this particular replay attack succeeds with probability $1/q$. It is one simple attack example, not by itself a security proof against all attackers.

The extractor is a hypothetical algorithm used in the security proof; the server does not run it during an actual login. The server only checks the verification equation. The distinction between acceptance and extraction probabilities, and the role of rewinding, are developed in the following note.

::: details Formal note: random variables, knowledge error, and the Schnorr example

### 3.4 Two experiments and their random variables

Here, $P^*$ denotes a prover algorithm that need not follow the honest procedure. Fix public input $x$ and the prover's private auxiliary information. The extractor does not receive that auxiliary information directly. The ordinary interaction and the extraction experiment use different access rules. In the ordinary interaction, the verifier samples challenges from the prescribed probability distribution. In the extraction experiment, use the rewindable black-box access model specified in Section 3.2.1, including its rules for restoring state and choosing challenges. Those rules are part of the extraction-success and running-time analysis. Even with these items fixed, execution randomness remains, so outcomes may vary. Describe real interaction and extraction as separate probability experiments.

**Experiment 1: real interaction between prover and verifier.** Independently sample their random tapes $\rho_P,\rho_V$ and run the interaction. Define the decision random variable

$$A_x:=\mathbf{1}\{V\text{ accepts in its interaction with }P^*\}\in\{0,1\}.$$

The indicator $\mathbf{1}\{\cdots\}$ equals 1 when the condition holds and 0 otherwise. The acceptance probability is

$$p_{P^*}(x):=\Pr_{\rho_P,\rho_V}[A_x=1].$$

This one-bit decision differs from random variable $X$ in Section 2, which represented the whole verifier view.

**Experiment 2: the extractor runs the prover.** Extractor $E$ receives public input $x$ and invokes $P^*$ with the permitted access. Here, consider a model where the extractor acts as verifier and may save and restore the execution state of $P^*$ to start a separate run, if the definition permits it. Rewinding is extra access in this extraction experiment; it is not a verifier changing the challenge within one ordinary interaction. The definition must specify how challenges are chosen and how state restoration is performed, and those costs count toward budget $T$. Define its output random variable

$$W_{x,T}:=E_T^{P^*}(x)\in\{0,1\}^*\cup\{\bot\}.$$

The superscript $P^*$ denotes access to the prover, not exponentiation. The symbol $\bot$ means that no valid witness was obtained within the budget. Check candidate outputs against $R$ and return $\bot$ if invalid. The budget includes prover-invocation costs as specified by the chosen access model.

Randomness in this experiment comes from $E$ and from the random tapes selected for its executions of $P^*$. Rewound branches reuse the prover's randomness, so **their responses need not be independent**. Define extraction's success indicator and probability by

$$B_{x,T}:=\mathbf{1}\{W_{x,T}\in\{0,1\}^*\ \land\ (x,W_{x,T})\in R\},\qquad e_{P^*}(x,T):=\Pr[B_{x,T}=1].$$

The extractor must output some $w'$ with $(x,w')\in R$. It need not recover the exact value originally stored inside the prover.

<div class="captioned-table" id="table-02-5" role="group" aria-labelledby="table-caption-02-5">

<p class="table-caption" id="table-caption-02-5"><strong>Table 02-5：Random variables and outputs in interaction and extraction</strong></p>

| Aspect | Real interaction | Extraction experiment |
| --- | --- | --- |
| Algorithms | $P^*$ and $V$ | $E$ invoking $P^*$ |
| Random variables | Decision $A_x\in\{0,1\}$ | Output $W_{x,T}$ and success indicator $B_{x,T}$ |
| Probability | Acceptance $p_{P^*}(x)$ | Extraction success $e_{P^*}(x,T)$ |
| Result | Accept or reject | Valid witness or $\bot$ |

</div>

These are separate experiments: do not assume $p_{P^*}(x)=e_{P^*}(x,T)$. Nor is $e_{P^*}(x,T)$ the probability of learning a secret by eavesdropping on one accepting transcript. Knowledge soundness connects **the ability to cause acceptance with extraction under specified access and computational resources**.

### 3.5 Knowledge error and extraction time

Should one lucky acceptance already count as knowledge? A **knowledge error $\kappa(x)$** supplies a threshold. When $p_{P^*}(x)>\kappa(x)$, relate the gap

$$\delta(x):=p_{P^*}(x)-\kappa(x)>0$$

to extraction time and success probability. The threshold is protocol- and definition-dependent; it is not a probability obtained by inspecting whether someone mentally “knows.”

A representative formulation bounds the expected time to obtain a valid witness by an expression such as $\operatorname{poly}(|x|)/\delta(x)$. An inverse-polynomial gap supports efficient extraction; a merely positive gap need not yield polynomial time. Other formulations constrain the success probability of a time-bounded extractor. In either case, read **acceptance probability, knowledge error, extraction probability, and running time together**. See [Bellare–Goldreich's original paper](https://www.wisdom.weizmann.ac.il/~oded/pok.html) and their [follow-up on randomized provers](https://www.wisdom.weizmann.ac.il/~oded/COL/pok-note.pdf) for precise quantifiers and randomness models.

**Preview rewinding through Schnorr.** In Section 4.1's notation, the public value is $y=g^w$ and the challenge $c\in\mathbb{Z}_q$ is uniform over $q$ choices. Guess one $c$, choose a response $s$, and set $t=g^s y^{-c}$: this permits answering that challenge without using a witness. The guessing probability $1/q$ gives the knowledge-error threshold for this protocol. If the attacker is rerun from the same state with a different challenge, it will normally fail on that second challenge. The extractor does not obtain a witness automatically just by asking again.

If two accepting responses to different challenges are obtained, Section 4.1's equation computes $w'$. Obtaining the second accepting response is probabilistic: one acceptance does not guarantee another.

For example, fix the prover's randomness and post-commitment state so responses are deterministic. If exactly $k$ of the $q$ challenges are accepted in that state, a single acceptance has probability $k/q$. Sampling two independent uniform challenges from the same state gives two distinct accepting challenges with probability

$$\frac{k(k-1)}{q^2}.$$

It is zero for $k=1$, whereas $k\ge2$ allows an extractable pair. This calculation concerns one fixed state. A guarantee for general randomized provers also requires analyzing runtime and resampling initial states. This is why acceptance and extraction are treated with different random variables.

### 3.6 How this differs from simulation

Section 2's simulator $S$ generates a **verifier's record** without a witness. The extractor $E$ uses prescribed access to a prover capable of causing acceptance to generate a **valid witness**. Their outputs and available access differ.

Ordinary interaction and **rewindable black-box access** granted to an extractor are different models. The access model specifies which operations the extractor is allowed to perform. Rewinding is an operation within that model: return the prover's execution to a specified point and run it again with a different challenge. Depending on the definition, “reset access” can mean restarting from the initial state, which differs from rewinding to a point inside an execution. Section 3.2.1 defines access that permits a return to a specified point, so this note calls it rewindable black-box access. An extractor obtaining a witness through rewinding allowed by its definition does not by itself contradict zero-knowledge. If an implementation lets a verifier reuse prover randomness or reset the prover, that creates a different threat model from ordinary interaction and needs separate security analysis.

*(Session 6 develops rewinding and the forking lemma further.)*

:::

---

## 4. Generalizing witnesses: from algebraic relations to general computation

Section 3 treated “knowing a witness” operationally: can an extractor obtain a valid witness from the prover's responses? This section asks what changes when the witness grows from a simple value to an entire computation.

### 4.1 In Schnorr, the group structure helps verification {#schnorr-witness-extraction}

Let $G=\langle g\rangle$ be a cyclic group of prime order $q$ with generator $g$. Exponents are computed in $\mathbb{Z}_q$. The public value $y\in G$ and secret exponent $w\in\mathbb{Z}_q$ satisfy

$$y=g^w.$$

The exponent $w$ is the witness. With public input $x=(G,q,g,y)$, the relation is $R_{\mathrm{DL}}=\{(x,w)\mid w\in\mathbb{Z}_q,\ y=g^w\}$.

<div class="captioned-table" id="table-02-6" role="group" aria-labelledby="table-caption-02-6">

<p class="table-caption" id="table-caption-02-6"><strong>Table 02-6：Schnorr public input, witness and relation</strong></p>

| Symbol | Meaning | Who has it? |
| --- | --- | --- |
| $x=(G,q,g,y)$ | Public input containing the group parameters and public value $y$ | Prover and verifier |
| $w\in\mathbb{Z}_q$ | Secret exponent satisfying $y=g^w$ (the witness) | Honest prover |
| $R_{\mathrm{DL}}$ | Relation that checks whether $(x,w)$ satisfies $y=g^w$ | Public definition |

</div>

The protocol proceeds as follows:

1. The prover chooses uniform $r\in\mathbb{Z}_q$ and sends $t=g^r$.
2. The verifier sends a uniform challenge $c\in\mathbb{Z}_q$.
3. The prover responds with $s=r+cw\pmod q$.
4. The verifier validates the group parameters and checks $y,t\in G$, then verifies $g^s=t\,y^c$.

An honest prover is accepted because

$$g^s=g^{r+cw}=g^r(g^w)^c=t\,y^c.$$

The verifier checks this equation without receiving $w$. This is **completeness**.

Why can a witness be extracted from this check? Suppose responses $s_1,s_2$ to two different challenges $c_1,c_2$ are both accepted for the same first message $t$. Canceling $t$ in the two verification equations gives

$$g^{s_1-s_2}=y^{c_1-c_2}.$$

Since $y=g^w$ and $g$ has order $q$, the exponents satisfy $s_1-s_2\equiv w(c_1-c_2)\pmod q$. For $c_1\ne c_2$, primality of $q$ makes the difference invertible in $\mathbb{Z}_q$. Thus compute

$$w'=(s_1-s_2)(c_1-c_2)^{-1}\pmod q$$

to obtain a witness satisfying $g^{w'}=y$. The algebraic relation between group operations and exponents makes this possible. This property is called **special soundness**.

This does not instruct an ordinary verifier to send two challenges in one login. It describes two separate runs in a security proof: a rewinding extractor restores a permitted earlier state of the prover to obtain another response for the same $t$. Each transcript follows the protocol; rewinding is an explicit capability of the extractor model.

::: details Group arithmetic and a small numerical example
Exponent arithmetic is modulo $q$, while multiplication of group elements in this example is modulo $p$. For example, with $p=23,\ q=11,\ g=2$, the group $G=\langle2\rangle\subset\mathbb{F}_{23}^{*}$ has order 11. If $w=3$, then $y=2^3\bmod23=8$.

For $r=4$ and $c=2$, the commitment is $t=2^4\bmod23=16$, and the response is $s=4+2\cdot3=10\pmod{11}$. The verifier computes

$$2^{10}\bmod23=12,\qquad 16\cdot8^2\bmod23=12,$$

so the two sides agree. This tiny group is exhaustively searchable and is unsuitable for cryptography; the values are only for illustration.

If a second accepted response $s_2=8$ to challenge $c_2=5$ is obtained for the same $t=16$, combine it with $c_1=2,s_1=10$ to compute $w'=3$. The extracted witness need not equal the prover's original internal value; it is valid as long as it satisfies $y=g^{w'}$.

<div class="captioned-table" id="table-02-7" role="group" aria-labelledby="table-caption-02-7">

<p class="table-caption" id="table-caption-02-7"><strong>Table 02-7：Schnorr numerical example and extraction</strong></p>

| Stage | Example or check |
| --- | --- |
| Public input and witness | $p=23,\ q=11,\ g=2,\ y=8,\ w=3$. Relation: $y=g^w$. |
| First interaction | $r=4,\ t=16,\ c_1=2,\ s_1=10$. Both sides equal $12\pmod{23}$. |
| Second response | For the same $t=16$, $c_2=5,\ s_2=8$. |
| Extraction | $w'=(10-8)(2-5)^{-1}=3\pmod{11}$, hence $g^{w'}=y$. |

</div>

:::

### 4.2 For a general computation, we must build a checkable representation {#general-computation-arithmetization}

In Schnorr, the witness is an exponent $w$, and the group relation $y=g^w$ supports both verification and extraction. For a general program, the claim may be that a given input produces a specified output. The witness may include an input or intermediate computation values, and Schnorr's equation does not automatically apply.

Instead, we translate the program into a collection of checkable constraints. **Arithmetization** represents computational correctness with arithmetic circuits or polynomial constraints. Session 4 introduces three methods: R1CS (Rank-1 Constraint System), which represents circuit multiplication constraints with matrices; QAP (Quadratic Arithmetic Program), which combines constraints into polynomial divisibility; and AIR (Algebraic Intermediate Representation), which expresses execution-trace transitions as constraints. Arithmetization is not itself a proof; it prepares the computation in a form a proof system can handle.

### 4.3 Large computations: verification cost and succinctness {#succinctness-motivation}

If the verifier must check every step from scratch after the prover performs the computation, outsourcing saves little. Two representative names for proof systems in this area are **zk-SNARK** and **zk-STARK**. SNARK abbreviates “Succinct Non-interactive Arguments of Knowledge,” and STARK abbreviates “Scalable Transparent Arguments of Knowledge”; the prefix zk means zero-knowledge. Both target general computations and aim for efficient proofs or verification. Transparency is also a defining design goal of STARKs: they do not require an initial setup that depends on secret information (a trusted setup). Sessions 11–13 study their constructions. The property of keeping proof size and verification cost small relative to the original computation is called **succinctness**.

Distinguish the complexity-theoretic view of interactive proofs from succinctness. In an interactive proof, the verifier is limited to probabilistic polynomial time in the input length, while the prover has no computational bound. IP = PSPACE, introduced in Session 1, shows that such a verifier can use interaction with a prover to verify PSPACE problems. This does not, by itself, guarantee that a proof for a particular large computation is short relative to that computation. Let $N$ be the size of the computation being proved. Measure proof size and verification time separately, and ask whether the verifier's burden remains smaller than recomputing the whole task as $N$ grows. The number of rounds and total communication are separate costs to measure as well.

Zero-knowledge and succinctness are separate properties. A system may hide the witness yet have a large proof or verification cost; a short proof does not by itself hide the witness. Consider separately what can be represented and the cost of proving and verifying it.

### 4.4 Extraction must also be designed for each proof system {#general-knowledge-extraction}

In Section 4.1, we computed the exponent $w$ from two accepting responses to the same Schnorr commitment. This works because the response and verification equations directly connect to $w$. For a general computation, the public input and relation $R$ first specify what counts as a valid witness. The extractor does not inspect the prover's private memory; it uses the access method specified for that proof system. Here, distinguish **what the extractor must output** from **the computation representation used by the proof system**.

Figure 02-6 separates these two questions: “What is the witness?” and “How does this proof system extract it?”

<StudyDiagram id="02-6" en />

For example, suppose a program takes public input $u$ and secret input $v$, then computes $y=u^2+v$. If $u,y$ are public, a witness can be the pair consisting of the secret input $v$ and intermediate value $z=u^2$. The relation $R$ checks whether

$$z=u^2\quad\text{and}\quad y=z+v.$$

If the extractor outputs a pair $(v,z)$ satisfying these checks, it has obtained a witness that accounts for the program's computation. The output need not match the exact values the prover used internally; it must satisfy relation $R$ together with the public values. Listing $(v,z)$, however, only specifies the witness; it does not show how the extractor obtains it.

The witness representation also depends on the computation model. In R1CS, it may be the assignment to private inputs and intermediate circuit wires; in AIR, it may be an execution trace listing the state at each computation step. These are examples of what an extractor might output, not an extraction procedure. The proof of knowledge soundness must separately establish that the extractor obtains a valid witness with the required running time and success probability.

The next section organizes these questions along two axes: expressiveness and efficiency.


## 5. Organizing proof systems with two axes

Proof systems can first be compared by asking two questions:

- **Expressiveness:** What kinds of relations can be proved, from a specific algebraic relation to a general computation?
- **Efficiency:** How small can the proof and verifier's workload be relative to the original computation? Prover cost and **setup** (preparing the public parameters a proof system needs) must be checked separately. Whether setup requires trust and whether it is circuit-specific or reusable depends on the system.

The **Fiat–Shamir transform** converts a suitable interactive protocol into a non-interactive one, so the prover and verifier no longer need to exchange messages in real time. A cryptographic hash function maps an input of arbitrary length to a fixed-length value and is designed for cryptographic use. In a typical interactive protocol, the prover sends a message, the verifier replies with a random challenge, and the prover responds. After the transform, the verifier no longer chooses and sends that challenge. Instead, the prover applies a cryptographic hash function to the public input and messages so far to compute the challenge, then creates the proof together with its response. Later, the verifier recomputes the challenge from the public input and preceding proof messages, then verifies the proof without interacting with the prover. In short, the transform makes an interactive protocol non-interactive. Applying it mechanically does not make every protocol secure; Session 9 discusses the security conditions in detail.

<div class="captioned-table" id="table-02-8" role="group" aria-labelledby="table-caption-02-8">

<p class="table-caption" id="table-caption-02-8"><strong>Table 02-8：Proof systems by expressiveness and efficiency</strong></p>

| Expressiveness \ Efficiency | Examples not primarily focused on communication and verification cost | Examples designed to reduce communication and verification cost |
| --- | --- | --- |
| Specific algebraic relations | Interactive proofs such as Schnorr | Schnorr-type protocols after Fiat–Shamir (short records for that relation) |
| General computation (general NP relations) | Interactive zero-knowledge proofs for general NP | Groth16, PLONK, STARK (succinctness for large computations) |

</div>

This table is a rough map. A short Schnorr-type record does not by itself demonstrate succinctness in the SNARK sense for a large general computation. Fiat–Shamir removes interaction with the verifier; by itself, it does not shorten a proof. A succinct proof does not necessarily make proving or setup inexpensive.

The three properties ask different questions:

<div class="captioned-table" id="table-02-9" role="group" aria-labelledby="table-caption-02-9">

<p class="table-caption" id="table-caption-02-9"><strong>Table 02-9：Three independent properties for evaluating proof systems</strong></p>

| Property | Question |
| --- | --- |
| Zero-knowledge | Is information about the witness hidden? |
| Non-interactivity | Can verification happen without a round trip with the prover? |
| Succinctness | Are proof size and verifier work small relative to a large computation? |

</div>

Act II develops tools for these goals. Act III compares how Groth16, PLONK, and STARK address expressiveness and efficiency.

---

## Recap and next session

Today we separated hiding information, knowing a witness, and expressing general computation. Check whether you can explain the following points in your own words.

- The formal definition of zero-knowledge through the simulator paradigm and the three levels of indistinguishability: perfect, statistical, and computational.
- Knowledge soundness and extractors as an operational definition of a prover really knowing a witness.
- The qualitative difference between simple algebraic witnesses and witnesses for general computation: moving from proofs based on existing structure to translation through arithmetization.
- The two-axis matrix of expressiveness and efficiency as a way to locate the protocols we will study.

This completes Act I, purpose and motivation. In Session 3, we begin Act II by developing the algebraic tools of finite fields and polynomial rings. Through the Schwartz–Zippel lemma, an important result in complexity theory, we will examine why polynomial representations provide a structure that supports efficient probabilistic verification.

---

## References and further reading

[1] Goldwasser, Shafi, Silvio Micali, and Charles Rackoff. “[The Knowledge Complexity of Interactive Proof-Systems](https://doi.org/10.1145/22145.22178).” *Proceedings of the 17th Annual ACM Symposium on Theory of Computing (STOC ’85)*, pp. 291–304, 1985. DOI: 10.1145/22145.22178. Revised version: “[The Knowledge Complexity of Interactive Proof Systems](https://epubs.siam.org/doi/10.1137/0218012),” *SIAM Journal on Computing*, 18(1), pp. 186–208, 1989.

[2] Schnorr, “[Efficient Signature Generation by Smart Cards](https://link.springer.com/article/10.1007/BF00196725),” *Journal of Cryptology*, 1991. — Springer publication page / [Public manuscript PDF (German National Library)](https://d-nb.info/1156214580/34)

[3] Goldreich, *[Foundations of Cryptography, Volume 1](https://www.wisdom.weizmann.ac.il/~oded/foc-vol1.html)*, Chapter 4 (a textbook treatment of the definition of zero-knowledge). — author’s book information, contents, and errata

[4] Cook, “[The Complexity of Theorem-Proving Procedures](https://www.cs.utoronto.ca/~sacook/homepage/1971.pdf),” STOC 1971 (the Cook–Levin theorem, providing background for arithmetization in subsequent sessions). — author-hosted PDF

[5] Bellare, Mihir, and Oded Goldreich. “[On Defining Proofs of Knowledge](https://cseweb.ucsd.edu/~mihir/papers/pok.pdf).” *Advances in Cryptology—CRYPTO ’92*, Lecture Notes in Computer Science 740, pp. 390–420, 1992. — Author-hosted PDF; formalizes interactive-function oracles, extractor inputs, and running time.

[6] Thaler, Justin. *[Proofs, Arguments, and Zero-Knowledge](https://people.cs.georgetown.edu/jthaler/ProofsArgsAndZK.html).* Draft manuscript, 2022, §§ 12.2.2–12.2.3 ([public PDF](https://people.cs.georgetown.edu/jthaler/ProofsArgsAndZK.pdf)). — Explains Schnorr's Σ-protocol, special soundness, and perfect honest-verifier zero-knowledge. It is not a source for the Bellare–Goldreich interactive-function oracle definition.

## Suggested classroom questions

- When introducing the proposition that a simulator can fabricate an interaction without a witness, first ask students whether this seems contradictory. This highlights the nontrivial nature of the simulator paradigm.
- Write Schnorr's verification equation on the board and ask students to identify where the group structure is used. This makes the discussion in Section 4.1 more concrete.
- Before presenting the two-axis matrix, invite students to suggest why Schnorr's protocol cannot be directly extended to general computation, then compare their predictions with the explanation.

---

## Session 2 exercise

Check the lecture concepts with calculations and concrete examples in the [Session 2 exercise](../exercises/session-02).
