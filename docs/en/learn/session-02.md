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
Last updated: December 22, 2026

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

One might initially think it is enough not to send the witness $w$ to the verifier. That is insufficient, however: the **process** of interaction can itself leak partial information about the witness. Examples include the timing of the prover's responses, statistical biases in those responses, and information accumulated across multiple proofs.

How can we formalize “nothing leaks”? Goldwasser, Micali, and Rackoff (abbreviated **GMR**) introduced the **simulator paradigm** in 1985.

---

Timing and power side channels are not automatically covered by the abstract zero-knowledge definition: its guarantee concerns the verifier view included in the model.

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
- Simulator $S$: polynomial time or expected polynomial time.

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

Below, omit subscripts and write $X,Y$. Compare the family of distributions as input length $n=|x|$ grows, with auxiliary-input length polynomially bounded in $n$. The notation $\mathrm{negl}(n)$ denotes a nonnegative function that eventually becomes smaller than every inverse polynomial; different occurrences may denote different negligible functions.

- **Perfect zero-knowledge:** the real and simulated views have identical probability distributions; equivalently, $\Delta(X,Y)=0$.
- **Statistical zero-knowledge:** the total variation distance between the real and simulated views is negligible. Thus, even distinguishers with no computational limit can gain only a negligible difference.

$$\Delta(X,Y)\le\mathrm{negl}(n).$$

- **Computational zero-knowledge:** for every probabilistic polynomial-time distinguisher $D$, the difference between its probability of outputting 1 on a real record and on a simulated record is negligible:

$$\operatorname{Adv}^{\mathrm{ZK}}_D(x,w,z)\le\mathrm{negl}(n).$$

  The probabilities include the randomness used to generate the record and $D$'s own randomness. The bound applies to every valid pair $(x,w)$ and every admissible auxiliary input $z$. The distributions themselves need not be close; only the difference available to a resource-bounded distinguisher must be negligible.

An **honest verifier** follows the protocol's prescribed steps. For example, it samples a challenge from the specified distribution and decides accept or reject using the specified verification equation. It may still record and analyze the messages and its own randomness. If its view can be simulated without the witness, this property is called **honest-verifier zero-knowledge (HVZK)**. Distinguish it from zero-knowledge against verifiers that deviate from the protocol, for example by changing how they choose challenges.

### 2.3 Example: checking the formal definition

#### 2.3.1 Distinguishing two probability distributions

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

The indistinguishability condition concerns the distributions of the random variable $X$, representing the real verifier view, and $Y$, representing the simulator output, for the same fixed public input. Restricting a dishonest prover's power for soundness and restricting a distinguisher's power for zero-knowledge are separate axes. Being an argument does not imply computational zero-knowledge; for example, the original paper for Groth16, a proof system studied in Session 11, proves perfect zero-knowledge.

#### 2.3.2 Checking the definition with graph isomorphism

A **graph isomorphism** is a bijection between vertices that preserves edges and non-edges. Let $G_0,G_1$ be public, and let the secret witness be an isomorphism $\pi:G_0\to G_1$.

<GraphIsoExample :en="true" />

In the real interaction in Figure 02-1, the prover sends $H=\rho(G_0)$ first, then returns a map from $G_b$ to $H$ for the verifier's challenge $b$. The verifier checks that the map is a bijection and satisfies the following condition for every vertex pair:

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

### 2.4 Checking the definition with the Schnorr authentication protocol

Use the **Schnorr authentication protocol**, studied in detail in Section 4.1, to compare a real view with a simulator's view. Public information consists of a generator $g$ of a cyclic group $G$ of order $q$ and a public value $x=g^w$. Only the prover knows the secret exponent $w$. The witness is an exponent satisfying the relation $x=g^w$.

Figure 02-2 shows the message order. The prover samples uniform randomness $r\in\mathbb{Z}_q$ and sends the commitment $t=g^r$. The verifier then sends a uniform challenge $c\in\mathbb{Z}_q$. The prover returns $s=r+cw\pmod q$, and the verifier accepts exactly when

$$g^s=t\,x^c.$$

This check is correct because $x=g^w$, so $g^s=g^{r+cw}=g^r(g^w)^c=t\,x^c$. The prover does not send $w$; it sends a response computed using it.

This verification equation shows that an honest prover with a valid witness $w$ is accepted for every challenge $c$. This is **completeness**.

Soundness needs a distinction here. Ordinary soundness means that a false proposition is unlikely to be accepted. In this setting, however, the public value $x$ is an element of the cyclic group $G$, so some exponent $w$ satisfying $x=g^w$ always exists mathematically. Authentication is about whether the prover knows such a $w$, rather than whether the proposition is true. The relevant guarantee is therefore **knowledge soundness**. A prover that merely guesses the verifier's challenge among $q$ possibilities has acceptance probability $1/q$. If a prover's acceptance probability exceeds this baseline by a non-negligible amount, an extractor can obtain a valid $w$ from its interaction. The extractor's resources and success probability depend on the size of this gap. As Section 4.1 shows, accepting responses to distinct challenges for the same $t$ determine $w$. Thus, under the assumption that discrete logarithms are hard, an efficient attacker cannot raise its acceptance probability noticeably above $1/q$. Section 3 explains knowledge soundness and the role of the extractor.

<SchnorrOverview :en="true" />

Table 02-4 summarizes how the generation order of $t,c,s$ differs between a real interaction and a simulation.

<div class="captioned-table" id="table-02-4" role="group" aria-labelledby="table-caption-02-4">

<p class="table-caption" id="table-caption-02-4"><strong>Table 02-4：Message generation in the real interaction and simulation</strong></p>

| Setting | Generation order | Condition |
| --- | --- | --- |
| Real interaction | t → c → s | Commit before receiving the challenge. |
| Honest-verifier simulation | (c, s) → t | Choose c and s first; derive t. Output the record in the order (t, c, s). |

</div>

**Connection to zero-knowledge:** fix public value $x$ and let the verifier's record in a real interaction be the random variable $X=(t,c,s)$. Without using $w$, the simulator first samples uniform $c,s\in\mathbb{Z}_q$ and computes

$$t=g^s x^{-c}.$$

By construction, this $t$ satisfies $g^s=t\,x^c$. In a real interaction, for each fixed $c$, uniform $r$ makes $s=r+cw$ uniform as well, and then $t=g^r=g^s x^{-c}$. Thus $X$ and the simulator's record $Y=(t,c,s)$ have the same probability distribution. Every distinguisher $D$ therefore has distinguishing advantage $0$. This is why the example is perfect zero-knowledge for an honest verifier.

The simulator is not replacing the prover in a live interaction. It chooses $c$ before computing $t$, while a real prover must send $t$ before receiving the verifier's challenge. Generating a record with the same distribution does not mean that someone without the witness can answer an unknown challenge.

## 3. Knowledge soundness and extractors

### 3.1 What knowledge soundness means

Ordinary **soundness** bounds the probability that a verifier accepts a false proposition. When the proposition is true, soundness alone does not tell us whether **the prover responding now has a witness satisfying it**. Knowledge soundness addresses this question.

In plain terms, if a prover can convince the verifier more often than it could by “mere luck,” its interaction should let us construct a witness that makes the proposition true. The extracted witness need not be the exact value the prover started with. What matters is that the public input $x$ and witness $w'$ satisfy the relation $R$, that is, $(x,w')\in R$.

The protocol-specific baseline for “mere luck” is called the **knowledge error**, written $\kappa(x)$. In the graph-isomorphism example it is $1/2$, the chance of guessing a random one-bit challenge; in Schnorr it is $1/q$, the chance of guessing the challenge. If the acceptance probability is $p$, knowledge soundness relates the excess $p-\kappa(x)$ to the extractor's success probability and running time. One accepting transcript does not, by itself, reveal a witness.

### 3.2 How an extractor expresses this guarantee

An extractor is not a device run by the prover or verifier in the ordinary protocol. It is a **hypothetical algorithm used inside a cryptographic security proof**. To prove security by contradiction, first assume that an efficient attacker can make the verifier accept more often than the baseline. Knowledge soundness guarantees an extractor $E$ for such a prover: using the access allowed by the definition, it outputs a valid witness. If that witness can be used to solve a hard problem such as discrete logarithm, then combining the attacker with the extractor gives an efficient algorithm for solving that hard problem. This contradicts the assumption that the problem cannot be solved efficiently. We can then conclude that such an attacker does not exist.

The extractor does not itself prove the hardness assumption. Knowledge soundness guarantees the extractor's existence; the hardness assumption is then used to rule out an efficient attacker by showing that the attacker and extractor would solve the hard problem. Depending on the proof system, the extractor may **rewind** the prover to the same state and rerun it with a different challenge. The access model, running time, and extraction success probability are all part of the guarantee.

**Now follow this argument in Schnorr.** Let the public value be $x=g^w$, with secret exponent $w$ as the witness. In a security proof, the extractor uses access allowed by the definition (for example, rewinding) to obtain two different challenges $c_1,c_2$ and accepting responses $s_1,s_2$ for the same commitment $t$. Dividing the two verification equations,

$$g^{s_1}=t x^{c_1},\qquad g^{s_2}=t x^{c_2},$$

gives $g^{s_1-s_2}=x^{c_1-c_2}$. The response equation $s_i=r+c_iw$ also gives $s_1-s_2=w(c_1-c_2)$. Since the challenges differ and $q$ is prime, $c_1-c_2$ has an inverse modulo $q$. Thus,

$$w'=(s_1-s_2)(c_1-c_2)^{-1}\pmod q$$

satisfies $g^{w'}=x$, so it is a valid witness. This derivation of the extraction formula does not use the discrete logarithm hardness assumption.

The security proof next assumes that an efficient attacker, given only public value $x$, can make the verifier accept noticeably more often than the $1/q$ baseline. Knowledge soundness guarantees an extractor that uses this attacker to find an exponent $w'$ such that $g^{w'}=x$. That would solve the discrete logarithm problem efficiently, contradicting the independent hardness assumption. Therefore, no attacker can exceed the baseline by a non-negligible amount. The extractor does not run during an actual login; the server only checks the verification equation.
<StudyDiagram id="02-3" en />

### 3.3 The guarantee needed for Schnorr authentication

Follow the security argument step by step.

1. **What is registered:** The user has a secret exponent $w$ and registers the public value $x=g^w$. The server uses $x$ to check the user; it never receives $w$. Here, $w$ is the witness.
2. **What happens at login:** After receiving commitment $t$, the server chooses a random challenge $c$ from $q$ possibilities. The user returns response $s$, and the server checks $g^s=t\,x^c$. If the equation holds, it accepts the interaction.
3. **An attacker who only replays an old record:** Replaying an old transcript $(t,c,s)$ succeeds only if the new challenge matches the recorded $c$. Since there are $q$ possible challenges, this replay succeeds with probability $1/q$. This is the knowledge-error threshold for Schnorr.
4. **Suppose an attacker can do better:** Assume an attacker can cause acceptance more often than this guessing baseline by a non-negligible amount. Knowledge soundness says that an extractor can use the attacker in the security proof to efficiently obtain the witness $w$ for public value $x$.

This last step connects extraction to security. Computing $w$ from $x=g^w$ is the discrete logarithm problem, which is assumed to be hard. Combining the attacker with the extractor would give an efficient way to solve that problem, contradicting the assumption. We therefore conclude that such an attacker cannot exist under the assumption.

The extractor is a hypothetical algorithm used in the security proof; the server does not run it during an actual login. The server only checks the verification equation. The formal note below distinguishes acceptance probability from extraction success and shows how rewinding works.

::: details Formal note: random variables, knowledge error, and the Schnorr example

### 3.4 Two experiments and their random variables

**Fix public input $x$, the prover algorithm $P^*$, and its private auxiliary information.** The extractor need not receive that information; regard it as incorporated into $P^*$. Execution randomness still changes the outcome. Describe real interaction and extraction as separate experiments.

**Experiment 1: real interaction between prover and verifier.** Independently sample their random tapes $\rho_P,\rho_V$ and run the interaction. Define the decision random variable

$$A_x:=\mathbf{1}\{V\text{ accepts in its interaction with }P^*\}\in\{0,1\}.$$

The indicator $\mathbf{1}\{\cdots\}$ equals 1 when the condition holds and 0 otherwise. The acceptance probability is

$$p_{P^*}(x):=\Pr_{\rho_P,\rho_V}[A_x=1].$$

This one-bit decision differs from random variable $X$ in Section 2, which represented the whole verifier view.

**Experiment 2: the extractor runs the prover.** Extractor $E$ receives public input $x$ and invokes $P^*$ with the permitted access. It may emulate the verifier and choose queries or rewinds based on responses. With computational budget $T$, define its output random variable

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

Fix public input x and prover strategy P\*, including its private information.<br>Do not assume that P\* starts with a witness.

<div class="captioned-table" id="table-02-6" role="group" aria-labelledby="table-caption-02-6">

<p class="table-caption" id="table-caption-02-6"><strong>Table 02-6：Acceptance and extraction: different experiments and random variables</strong></p>

| Item | Explanation | Equation / condition |
| --- | --- | --- |
| Real interaction: P\* ↔ V | Sample prover and verifier randomness and interact.<br>V outputs accept or reject.<br>A\_x is the binary decision variable. | p\_&#123;P\*&#125;(x) = Pr[A\_x = 1] |
| Extraction experiment: E ↔ P\* | E emulates a verifier and invokes P\*.<br>This model permits reruns and rewinding.<br>Output W: valid witness w′ or failure ⊥.<br>B = 1 for (x, W) ∈ R; otherwise B = 0. | W = E\_T^&#123;P\*&#125;(x); e\_&#123;P\*&#125;(x,T) = Pr[B = 1] |

</div>

Knowledge soundness: when acceptance p exceeds knowledge error κ,<br>relate p − κ to extraction success and runtime.<br>p and e are not the same probability.

E is an algorithm in the security proof, not a third participant in normal interaction. Rewound responses share randomness and need not be independent. Section 2’s S outputs a record; E outputs a witness.

### 3.5 Knowledge error and extraction time

Should one lucky acceptance already count as knowledge? A **knowledge error $\kappa(x)$** supplies a threshold. When $p_{P^*}(x)>\kappa(x)$, relate the gap

$$\delta(x):=p_{P^*}(x)-\kappa(x)>0$$

to extraction time and success probability. The threshold is protocol- and definition-dependent; it is not a probability obtained by inspecting whether someone mentally “knows.”

A representative formulation bounds the expected time to obtain a valid witness by an expression such as $\operatorname{poly}(|x|)/\delta(x)$. An inverse-polynomial gap supports efficient extraction; a merely positive gap need not yield polynomial time. Other formulations constrain the success probability of a time-bounded extractor. In either case, read **acceptance probability, knowledge error, extraction probability, and running time together**. See [Bellare–Goldreich's original paper](https://www.wisdom.weizmann.ac.il/~oded/pok.html) and their [follow-up on randomized provers](https://www.wisdom.weizmann.ac.il/~oded/COL/pok-note.pdf) for precise quantifiers and randomness models.

**Preview rewinding through Schnorr.** In Section 4.1's notation, the public value is $y=g^w$ and the challenge $c\in\mathbb{Z}_q$ is uniform over $q$ choices. Guess one $c$, choose a response $s$, and set $t=g^s y^{-c}$: this permits answering that challenge without using a witness. The guessing probability $1/q$ gives the knowledge-error threshold for this protocol.

The extractor rewinds to the state after sending the same commitment $t$ and seeks two accepting responses $s_1,s_2$ to different challenges $c_1,c_2$. If obtained, it computes

$$w'=(s_1-s_2)(c_1-c_2)^{-1}\pmod q$$

and checks $y=g^{w'}$. Obtaining both accepting responses is a probabilistic event: one acceptance does not guarantee a second.

For example, fix the prover's randomness and post-commitment state so responses are deterministic. If exactly $k$ of the $q$ challenges are accepted in that state, a single acceptance has probability $k/q$. Sampling two independent uniform challenges from the same state gives two distinct accepting challenges with probability

$$\frac{k(k-1)}{q^2}.$$

It is zero for $k=1$, whereas $k\ge2$ allows an extractable pair. This calculation concerns one fixed state. A guarantee for general randomized provers also requires analyzing runtime and resampling initial states. This is why acceptance and extraction are treated with different random variables.

### 3.6 How this differs from simulation

Section 2's simulator $S$ generates a **verifier's record** without a witness. The extractor $E$ uses prescribed access to a prover capable of causing acceptance to generate a **valid witness**. Their outputs and available access differ.

Zero-knowledge protects against extra information being learned in ordinary interaction. Extraction with additional rewinding access does not by itself contradict that guarantee. If an implementation allows the verifier to force randomness reuse or reset the prover, its security in that setting needs separate analysis.

*(Session 6 develops rewinding and the forking lemma further.)*

:::

---

## 4. Generalizing witnesses: from algebraic relations to general computation

Section 3 treated “knowing a witness” operationally: can an extractor obtain a valid witness from the prover's responses? This section asks what changes when the witness grows from a simple value to an entire computation.

### 4.1 In Schnorr, the group structure helps verification {#schnorr-witness-extraction}

Let $G=\langle g\rangle$ be a cyclic group of prime order $q$ with generator $g$. Exponents are computed in $\mathbb{Z}_q$. The public value $y\in G$ and secret exponent $w\in\mathbb{Z}_q$ satisfy

$$y=g^w.$$

The exponent $w$ is the witness. With public input $x=(G,q,g,y)$, the relation is $R_{\mathrm{DL}}=\{(x,w)\mid w\in\mathbb{Z}_q,\ y=g^w\}$.

<div class="captioned-table" id="table-02-7" role="group" aria-labelledby="table-caption-02-7">

<p class="table-caption" id="table-caption-02-7"><strong>Table 02-7：Schnorr public input, witness and relation</strong></p>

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

This is not an instruction for an ordinary verifier to send two challenges. It describes a security proof in which an extractor rewinds the prover to obtain another response from the same $t$.

::: details Group arithmetic and a small numerical example
Exponent arithmetic is modulo $q$, while multiplication of group elements in this example is modulo $p$. For example, with $p=23,\ q=11,\ g=2$, the group $G=\langle2\rangle\subset\mathbb{F}_{23}^{*}$ has order 11. If $w=3$, then $y=2^3\bmod23=8$.

For $r=4$ and $c=2$, the commitment is $t=2^4\bmod23=16$, and the response is $s=4+2\cdot3=10\pmod{11}$. The verifier computes

$$2^{10}\bmod23=12,\qquad 16\cdot8^2\bmod23=12,$$

so the two sides agree. This tiny group is exhaustively searchable and is unsuitable for cryptography; the values are only for illustration.

If a second accepted response $s_2=8$ to challenge $c_2=5$ is obtained for the same $t=16$, combine it with $c_1=2,s_1=10$ to compute $w'=3$. The extracted witness need not equal the prover's original internal value; it is valid as long as it satisfies $y=g^{w'}$.

<div class="captioned-table" id="table-02-8" role="group" aria-labelledby="table-caption-02-8">

<p class="table-caption" id="table-caption-02-8"><strong>Table 02-8：Schnorr numerical example and extraction</strong></p>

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

Instead, we translate the program into a collection of constraints that can be checked. Representing a computation with circuits and polynomial constraints is called **arithmetization**. Session 4 introduces R1CS, QAP, and AIR as concrete methods. Arithmetization is not itself a proof; it prepares the claimed computation in a form a proof system can handle.

The key change is that a general computation does not automatically come with Schnorr's convenient verification equation. We must translate the computation into another representation.

### 4.3 Large computations: verification cost and succinctness {#succinctness-motivation}

If the verifier must check every step from scratch after the prover performs the computation, outsourcing saves little. Two representative names for proof systems in this area are **zk-SNARK** and **zk-STARK**. SNARK abbreviates “Succinct Non-interactive Arguments of Knowledge,” and STARK abbreviates “Scalable Transparent Arguments of Knowledge”; the prefix zk means zero-knowledge. Both target general computations and aim for efficient proofs or verification. Transparency is also a defining design goal of STARKs: they do not require a secret trusted setup. Sessions 11–13 study their constructions. These systems therefore also aim for **succinctness**: short proofs and low verification costs relative to the original computation.

Distinguish the complexity-theoretic view of interactive proofs from succinctness. In an interactive proof, the verifier is limited to probabilistic polynomial time in the input length, while the prover has no computational bound. IP = PSPACE, introduced in Session 1, shows that such a verifier can use interaction with a prover to verify PSPACE problems. This does not, by itself, guarantee that a proof for a particular large computation is short relative to that computation. The number of rounds, total communication, and the verifier's own computation are separate costs to measure.

**Succinctness** asks how the proof length and verification work compare with the size $N$ of the computation being proved. The goal is to keep both much smaller than redoing the entire computation, even as $N$ grows. For a particular system, check proof size and verifier time separately; one being small does not automatically make the other small.

Zero-knowledge and succinctness are separate properties. A system may hide the witness yet have a large proof or verification cost; a short proof does not by itself hide the witness. Consider separately what can be represented and the cost of proving and verifying it.

### 4.4 Extraction must also be designed for each proof system {#general-knowledge-extraction}

In Section 4.1, we computed the exponent $w$ from two accepting responses to the same Schnorr commitment. This works because the response and verification equations directly connect to $w$. For a general program, the witness may contain inputs and intermediate computation values. What should an extractor output, and how can it obtain those values?

First, define the public input and relation $R$ to specify which values count as a witness for a correct computation. Then give an extractor that uses the proof system’s interaction or proof data to output a witness satisfying that relation. Knowledge soundness requires more than listing candidate witness values: within the access model specified by the definition, the extractor must output a valid witness within the specified running time and with the required success probability. It does not inspect the prover’s private memory; its method depends on the proof system.

Figure 02-4 separates these two questions: “What is the witness?” and “How does this proof system extract it?”

<StudyDiagram id="02-4" en />

For example, suppose a program takes public input $u$ and secret input $v$, then computes $y=u^2+v$. If $u,y$ are public, a witness can be the pair consisting of the secret input $v$ and intermediate value $z=u^2$. The relation $R$ checks whether

$$z=u^2\quad\text{and}\quad y=z+v.$$

If the extractor outputs a pair $(v,z)$ satisfying these checks, it has obtained a witness that accounts for the program's computation. The output need not match the exact values the prover used internally; it must satisfy relation $R$ together with the public values. Listing $(v,z)$, however, only specifies the witness; it does not show how the extractor obtains it.

The witness representation also depends on the computation model. In R1CS, it may be the assignment to private inputs and intermediate circuit wires; in AIR, it may be an execution trace listing the state at each computation step. These describe what the extractor must output, not the extraction procedure itself. For a general computation, the proof system needs its own extractor, together with a proof that the output satisfies relation $R$ and that the required running time and success probability are met.

The next section organizes these questions along two axes: expressiveness and efficiency.


## 5. Organizing proof systems with two axes

Proof systems can first be compared by asking two questions:

- **Expressiveness:** What kinds of relations can be proved, from a specific algebraic relation to a general computation?
- **Efficiency:** How small can the proof and verifier's workload be relative to the original computation? Prover cost and **setup** (preparing the public parameters a proof system needs) must be checked separately. Whether setup requires trust and whether it is circuit-specific or reusable depends on the system.

The **Fiat–Shamir transform** converts a suitable interactive protocol into a non-interactive one, so the prover and verifier no longer need to exchange messages in real time. In a typical interactive protocol, the prover sends a message, the verifier replies with a random challenge, and the prover responds. After the transform, the verifier no longer chooses and sends that challenge. Instead, the prover applies a cryptographic hash function to the public input and messages so far to compute the challenge, then creates the proof together with its response. Later, the verifier recomputes the challenge from the public input and preceding proof messages, then verifies the proof without interacting with the prover. In short, the transform replaces the verifier's challenge step with hash-based challenge generation, allowing the interaction transcript to serve as a non-interactive proof. Applying it mechanically does not make every protocol secure; Session 9 discusses the security conditions in detail.

<div class="captioned-table" id="table-02-9" role="group" aria-labelledby="table-caption-02-9">

<p class="table-caption" id="table-caption-02-9"><strong>Table 02-9：Proof systems by expressiveness and efficiency</strong></p>

| Expressiveness \ Efficiency | Examples not primarily focused on communication and verification cost | Examples designed to reduce communication and verification cost |
| --- | --- | --- |
| Specific algebraic relations | Interactive proofs such as Schnorr | Schnorr-type protocols after Fiat–Shamir (short records for that relation) |
| General computation (general NP relations) | Interactive zero-knowledge proofs for general NP | Groth16, PLONK, STARK (succinctness for large computations) |

</div>

This table is a rough map. A short Schnorr-type record does not by itself demonstrate succinctness in the SNARK sense for a large general computation. Fiat–Shamir removes interaction with the verifier; by itself, it does not shorten a proof. A succinct proof does not necessarily make proving or setup inexpensive.

The three properties ask different questions:

<div class="captioned-table" id="table-02-10" role="group" aria-labelledby="table-caption-02-10">

<p class="table-caption" id="table-caption-02-10"><strong>Table 02-10：Three independent properties for evaluating proof systems</strong></p>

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

[1] Goldwasser, Micali, Rackoff, “[The Knowledge Complexity of Interactive Proof Systems](https://epubs.siam.org/doi/10.1137/0218012),” 1989. — SIAM, 1989 version

[2] Schnorr, “[Efficient Signature Generation by Smart Cards](https://link.springer.com/article/10.1007/BF00196725),” *Journal of Cryptology*, 1991. — Springer publication page / [Public manuscript PDF (German National Library)](https://d-nb.info/1156214580/34)

[3] Goldreich, *[Foundations of Cryptography, Volume 1](https://www.wisdom.weizmann.ac.il/~oded/foc-vol1.html)*, Chapter 4 (a textbook treatment of the definition of zero-knowledge). — author’s book information, contents, and errata

[4] Cook, “[The Complexity of Theorem-Proving Procedures](https://www.cs.utoronto.ca/~sacook/homepage/1971.pdf),” STOC 1971 (the Cook–Levin theorem, providing background for arithmetization in subsequent sessions). — author-hosted PDF

## Suggested classroom questions

- When introducing the proposition that a simulator can fabricate an interaction without a witness, first ask students whether this seems contradictory. This highlights the nontrivial nature of the simulator paradigm.
- Write Schnorr's verification equation on the board and ask students to identify where the group structure is used. This makes the discussion in Section 4.1 more concrete.
- Before presenting the two-axis matrix, invite students to suggest why Schnorr's protocol cannot be directly extended to general computation, then compare their predictions with the explanation.

---

## Session 2 exercise

Check the lecture concepts with calculations and concrete examples in the [Session 2 exercise](../exercises/session-02).
