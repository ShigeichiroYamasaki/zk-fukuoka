<script setup>
import ProbabilityProtocolComparison from "../../.vitepress/theme/ProbabilityProtocolComparison.vue";
</script>

# Probability: foundations for learning ZK

Author: Shigeichiro Yamasaki  
Created: September 29, 2026  
Last updated: December 21, 2026

Understanding a zero-knowledge proof (a way to check a statement without revealing the secret information behind it) requires specifying what is random, what information each party sees, and when each random choice is made. This page begins with events and random variables, then develops probability distributions, conditional probability, independence, the order of random choices in protocols, expectation, and probability inequalities. It explains how a procedure that tries to tell two probability distributions apart (a distinguisher) is evaluated by comparing its output probabilities, both theoretically and through sample experiments. This leads to comparing the verifier’s record of a real interaction with a record generated without the secret information. The final sections apply these ideas to randomized checks and to limiting the chance that a false statement is accepted.

The explanations and examples are original to this site. For systematic study of probability, see Ross’s probability textbook [1]. This tutorial does not reproduce or adapt that textbook; it selects foundational ideas used in this course. For the connection between distinguishing probability distributions and zero-knowledge proofs in cryptography, see Okamoto and Nishide [2]. For the standard definition of computational indistinguishability and its connection to pseudorandomness, zero-knowledge, and simulation, this tutorial refers to Goldreich’s survey volume [3] and systematic textbook [4].

### Technical terms

This section introduces the technical terms used on this page. They are explained in more detail in the main course, but becoming familiar with them here will make the later sections easier to follow.
Probability terms themselves (events, random variables, expectation, and so on) are defined in the following sections.

#### Proposition

A **proposition** is a sentence whose truth value can be judged as true or false. For example, “91 is composite” is a proposition, and it is true.

#### Assertion

An **assertion** is the act of taking a proposition and stating that it is true or false. For example, saying “91 is composite” and presenting it as true is an assertion.
The proposition itself is distinct from the act of asserting its truth or falsity.

#### Prover and verifier

A **prover** asserts that the proposition determined by the public input is true and tries to demonstrate it. A **verifier** checks the proof by following a prescribed procedure.

#### Statement being proved

A cryptographic proof consists of a prover asserting that a proposition determined by the public input is true and a verifier checking that assertion. Some literature uses “statement being proved” to mean, more precisely, the proposition that is the object of the assertion, or the public input that determines it.

> **Terminology note.** This page distinguishes *proposition*, *assertion*, and *statement*.
>
> - A **proposition** is a sentence that can be judged true or false.
> - An **assertion** is the act of stating that a proposition is true or false.
> - A **statement** is a sentence that says something; it need not be evaluated for truth.
>
> In logic and mathematics, a proof establishes a proposition. This page follows that usage. Cryptography texts commonly call the content to be proved a *statement*: for public input $x$, it is the proposition that “$x$ satisfies a specified condition.” Some Japanese sources translate this cryptographic *statement* as 言明. In those sources, 言明 means the proposition (the content), not 言明 as used here for the act of asserting. Check which sense a source intends.

#### Witness

The number 7 can be used to check that the proposition “91 is composite” is true because it divides 91. In cryptography, information that can be used to verify that a proposition is true is called a **witness**. A witness is distinct both from the proposition and from the assertion made about it.

#### Interactive proof

An **interactive proof** is a proof procedure carried out through messages exchanged between a prover and a verifier.

#### Challenge

A random question or value sent by the verifier to the prover is called a **challenge**.

#### Commitment

A **commitment** is a mechanism by which the prover first sends a value “under seal,” so it cannot later be changed. It is expected to have two properties:

- **Binding:** after sending the commitment, the prover cannot open it as a different value.
- **Hiding:** before opening it, the verifier learns no information about the sealed value.

Binding is used mainly in soundness arguments; hiding is used mainly in zero-knowledge arguments.

#### Zero-knowledge proof

A **zero-knowledge proof** lets a verifier check that a proposition is true while revealing **nothing beyond the truth of the proposition**. Preventing witness leakage is one consequence of this requirement.

The comparison between the verifier’s view and a simulator’s record, explained later, makes “revealing nothing” precise.

#### Verifier’s view

In zero-knowledge, the record of what the verifier observes during an actual interaction—its own random coins and the messages it receives—is called the **verifier’s view**.

#### Simulator

A **simulator** is a probabilistic polynomial-time algorithm that uses no witness and generates a record using only the public input and the verifier’s behavior. Its record must be indistinguishable from the verifier’s actual view.

#### Simulator paradigm

The **simulator paradigm** defines “the verifier learns nothing beyond the truth of the proposition” by requiring that the verifier’s actual view cannot be distinguished from the simulator’s record. The idea is that information the verifier can generate for itself, without the witness, is not new knowledge gained from the interaction.

#### Cryptographic hash function

A general **hash function** maps data of arbitrary length to a fixed-length value. A function used with security expectations in a cryptographic protocol is required to have cryptographic properties such as collision resistance and is called a **cryptographic hash function** to distinguish it from a general hash function.

#### Fiat–Shamir transform

The **Fiat–Shamir transform** removes an interaction by computing the verifier’s challenge from the output of a cryptographic hash function applied to preceding messages. This page mentions it in Section 4; Session 9 treats it in detail.

#### Soundness error

The **soundness error** is an upper bound on the probability that a prover causes the verifier to accept a proposition that is actually false.

#### Soundness amplification

A technique for reducing the soundness error is called **soundness amplification**. These terms are explained again where they are needed below.

#### Distinguisher

A **distinguisher** is a randomized procedure that tries to tell two samples or probability distributions apart. It observes an input and outputs, for example, 0 to predict “from source 0” or 1 to predict “from source 1.”

#### Distinguishing power (output-probability difference)

The **distinguishing power** (or **output-probability difference**) of a distinguisher is the absolute difference between its probabilities of outputting 1 in two probabilistic experiments. The larger the difference, the better it distinguishes the distributions. This quantity is unrelated to statistical significance. Section 6 explains it in detail.

#### Random Oracle Model

The **Random Oracle Model (ROM)** treats a cryptographic hash function as an ideal function that returns a consistent random value for each input. Session 9 covers it in detail.

## 1. Experiments, sample spaces, and events

An operation whose outcome is uncertain is a **random experiment**. The set of all possible outcomes is the **sample space** $\Omega$, and an **event** is a subset of $\Omega$. **Probability** is a rule assigning an occurrence likelihood $\Pr[A]$ to each event, subject to three axioms:

1. $\Pr[A]\ge0$ for every event $A$.
2. $\Pr[\Omega]=1$.
3. For pairwise disjoint events $A_1,A_2,\ldots$, $\Pr[\bigcup_i A_i]=\sum_i\Pr[A_i]$.

If $\Omega$ is finite or countable, all its subsets may be treated as events. For continuous outcomes, specify a family $\mathcal{F}$ of measurable events (a sigma-algebra) on which probability can consistently be defined. The triple $(\Omega,\mathcal{F},\Pr)$ is a **probability space**. Most examples on this page are finite and discrete.

If one element is selected uniformly from a finite set $\Omega$, then

$$
\Pr[A]=\frac{|A|}{|\Omega|}.
$$

For example, choose $r$ uniformly from $S=\{0,1,2,3,4,5,6,7,8,9\}$. For $A=\{0,2,4,6,8\}$, we have $\Pr[r\in A]=5/10=1/2$. Whenever we say “choose at random,” we must specify the set and probability distribution used for the choice.

The complement of $A$ is written $A^c$. The event that $A$ or $B$ occurs is $A\cup B$; the event that both occur is $A\cap B$. The axioms imply the identities

$$
\Pr[A^c]=1-\Pr[A],\qquad
\Pr[A\cup B]=\Pr[A]+\Pr[B]-\Pr[A\cap B].
$$

Since $\Pr[A\cap B]\ge0$, in particular $\Pr[A\cup B]\leq\Pr[A]+\Pr[B]$. This is the **union bound**, which applies even when the events are dependent. It is useful when adding bounds for several possible causes of failure.

## 2. Random variables and probability distributions

A **random variable** $X$ is a function that assigns a numerical value $X(\omega)$ to each experiment outcome $\omega\in\Omega$. The variable itself is not moving randomly; it is a tool for describing a quantity whose value depends on the random outcome.

The **probability distribution** of a random variable $X$ is the probability law specifying how likely its values or sets of values are. A probability mass function, probability density function, or cumulative distribution function represents this law as a function.

For a discrete random variable, the distribution can be represented by the **probability mass function (PMF)**, which lists the probability of each value:

$$
p_X(x)=\Pr[X=x].
$$

The values of a PMF are nonnegative and sum to $1$. For example, choose $r$ uniformly from $S=\{0,1,\ldots,9\}$ and define $X=r\bmod 2$. Then $p_X(0)=p_X(1)=1/2$.

When probability distributions are represented by functions, distinguish which function is meant. A continuous random variable with a density is described by a **probability density function (PDF)** $f_X$, and interval probabilities are obtained by integration:

$$
\Pr[a\le X\le b]=\int_a^b f_X(x)\,dx.
$$

The value $f_X(x)$ is not the probability that $X=x$. For example, the density of the uniform distribution $U[0,1]$ is 1 on $[0,1]$, while the probability of any single point is 0.

For any real-valued random variable, discrete or continuous, the **cumulative distribution function (CDF)** is defined by

$$
F_X(x)=\Pr[X\le x].
$$

It provides a uniform way to represent a probability distribution. For $U[0,1]$, $F_X(x)=0$ for $x<0$, $F_X(x)=x$ for $0\le x\le1$, and $F_X(x)=1$ for $x>1$. A probability distribution uniquely determines its CDF, and the CDF determines the distribution. For a discrete distribution, the CDF is a step function that accumulates the point masses.

This page follows a consistent terminology policy: **probability distribution** names the general law; PMF, PDF, and CDF are called the **probability mass function**, **probability density function**, and **cumulative distribution function**, respectively. The phrase **“probability distribution function”** is avoided because some sources use it for the CDF while others use it more broadly. When the CDF is meant, say “cumulative distribution function.”

### Joint and marginal distributions

When two random variables $X,Y$ are defined on the same experiment, the probability of each pair $(x,y)$,

$$
p_{X,Y}(x,y)=\Pr[X=x\;\text{and}\;Y=y],
$$

is the **joint probability distribution**. The individual distributions $p_X,p_Y$ are the **marginal probability distributions**, obtained by summing over the other variable:

$$
p_X(x)=\sum_y p_{X,Y}(x,y),\qquad p_Y(y)=\sum_x p_{X,Y}(x,y).
$$

Equal marginals do not imply equal joint distributions. Consider two processes that output a pair of bits. Process A outputs $00$ and $11$, each with probability $1/2$. Process B outputs $01$ and $10$, each with probability $1/2$. In either process, each bit individually is $0$ or $1$ with probability $1/2$, but the joint distributions differ. Testing whether the two bits are equal distinguishes the processes perfectly.

Thus individual probability distributions may fail to capture dependence or information in the complete record. Zero-knowledge compares the verifier’s complete view as a random variable.

## 3. Conditional probability and independence

When $\Pr[B]>0$, the probability of $A$ given that $B$ has occurred is the **conditional probability**

$$
\Pr[A\mid B]=\frac{\Pr[A\cap B]}{\Pr[B]}.
$$

It describes whether knowing that $B$ occurred changes the chance of $A$.

Rearranging the definition gives the **product rule**, $\Pr[A\cap B]=\Pr[B]\Pr[A\mid B]$. Repeated application yields the **chain rule** for events $E_1,\ldots,E_k$:

$$
\Pr[E_1\cap\cdots\cap E_k]=\prod_{i=1}^{k}\Pr\bigl[E_i\mid E_1\cap\cdots\cap E_{i-1}\bigr].
$$

This is used in Section 8 on soundness amplification.

### Law of total probability and Bayes’ theorem

Suppose events $B_1,\ldots,B_m$ are pairwise disjoint and cover $\Omega$ (exactly one must occur). Then

$$
\Pr[A]=\sum_{j=1}^{m}\Pr[B_j]\Pr[A\mid B_j],
$$

the **law of total probability**, a basic way to calculate probabilities by cases. For example, it can sum the probability of an outcome over the verifier’s possible challenge values.

If $\Pr[A]>0$, then

$$
\Pr[B_j\mid A]=\frac{\Pr[B_j]\Pr[A\mid B_j]}{\sum_l\Pr[B_l]\Pr[A\mid B_l]}.
$$

This is **Bayes’ theorem**: it gives the probability that the cause was $B_j$ after observing outcome $A$. It is related to how a distinguisher infers a source from an observation (Section 6).

### Independence

Events $A$ and $B$ are **independent** if knowing that $B$ occurred does not change the probability of $A$; that is,

$$
\Pr[A\mid B]=\Pr[A]
$$

(equivalently, $\Pr[A\cap B]=\Pr[A]\Pr[B]$).

For three or more events, pairwise independence alone is not enough. Events $E_1,\ldots,E_k$ are **mutually independent** if for every subset $I\subseteq\{1,\ldots,k\}$,

$$
\Pr\left[\bigcap_{i\in I}E_i\right]=\prod_{i\in I}\Pr[E_i].
$$

When this page says “independent trials,” it means mutually independent trials. Then the probability of any specified combination of outcomes factors into the product of the individual probabilities. Do not multiply probabilities without establishing the required independence.

Random variables $X,Y$ are independent exactly when their joint probability distribution factors into the product of their marginal distributions: $p_{X,Y}(x,y)=p_X(x)p_Y(y)$.

Section 4 compares the case where a prover fixes a value before the challenge with the case where it chooses after seeing the challenge. Conditional probability and the order of available information explain why their success probabilities differ.

## 4. The order of random choices in cryptographic protocols

#### Probability experiment

Section 3 defined conditional probability as the probability of one event given that another has occurred. In a cryptographic protocol, we must also specify **who chooses each value, when it is chosen, and what information is available at that point**. Changing the order lets a later chooser adapt to earlier values, which can change the success probability.

### Example: fixing a value before the challenge or responding afterward

Suppose a verifier chooses a fair bit $C\in\{0,1\}$ and a prover supplies a bit $A$. If the prover fixes $A$ before the verifier samples $C$ independently, then for either fixed value of $A$,

$$
\Pr[A=C]=\frac12.
$$

If the prover can see $C$ before choosing $A$, it can set $A=C$ and succeed with probability $1$. The difference is not in the bits or the test, but in the **order of choices and the information available to the prover**.

| Procedure | Order of choices | What the prover knows when choosing | Probability of $A=C$ |
| --- | --- | --- | ---: |
| Commit first | Prover chooses $A$, then verifier independently chooses $C$ | It does not yet know $C$ | $1/2$ |
| Respond after seeing challenge | Verifier chooses $C$, then prover chooses $A$ | It knows $C$ | $1$ (by choosing $A=C$) |

### Representing a protocol as a probability experiment

A typical interactive proof proceeds as follows: the prover sends an initial message, the verifier samples a random challenge, and the prover responds. Let $R_P$ and $R_V$ be the honest prover’s and verifier’s random coins. Write the public input, which determines the proposition being proved, as $x$ and the private information used to verify it (the witness) as $w$. For an honest prover, denote the first message by $M=\mathsf{First}(x,w;R_P)$, the challenge by $C=\mathsf{Challenge}(x,M;R_V)$, and the response by $Z=\mathsf{Response}(x,w,M,C;R_P)$. These function names abbreviate the prescribed step at each stage. In a soundness analysis, an arbitrary cheating prover $P^*$ without the witness may use its own random coins $R_A$ and choose $M$ and $Z$ in any way. Some protocols make the first message a commitment, but this is not true of every protocol. The verifier’s accept/reject result can be represented by a random variable $Y\in\{0,1\}$ determined by this record.

After receiving $M$, the verifier chooses the challenge using fresh randomness $R_V$ that is independent of $M$. Even conditioned on a fixed $M$, the challenge retains its original probability distribution. For example, for a uniform $k$-bit challenge,

$$
\Pr[C=c\mid M=m]=2^{-k}.
$$

This independence is a premise of the probability calculation. If the prover fixes its first message before seeing the challenge, it cannot rewrite that message to fit the challenge. This is why the success probability in the earlier $A,C$ example remains $1/2$.

This order alone does not prove protocol security. The analysis must also establish how the initial message is fixed, whether the challenge can be predicted, and whether the prover can prepare multiple responses. In the Fiat–Shamir transform, the verifier’s challenge is computed by applying a cryptographic hash function to earlier messages. Security depends on which messages enter the hash input and how the prover can choose its queries.

Conversely, if the prover can choose its first message after seeing the challenge, it may be able to construct a matching record without a witness. Many standard interactive-proof simulators exploit this by choosing the challenge first and constructing the rest of the record afterward (an example appears at the end of Section 6). The order of choices is useful both for soundness (preventing cheating) and for zero-knowledge (protecting secrets).

When writing a probability, state, for example, the challenge distribution conditioned on a fixed first message, or the probability that a false statement is accepted over both verifier randomness and the cheating prover’s randomness $R_A$. The order of choices connects conditional probability and independence with the information available to an adversary. Keep asking “what was fixed first, and what could each party see before choosing?” when reading later sections on randomized checks and soundness error.

<figure class="protocol-experiment-figure">
<figcaption>Figure 4-1: Interactive proofs and the Fiat–Shamir transform shown as sequence diagrams. After the transform, the challenge is no longer exchanged; both prover and verifier derive it from the same input.</figcaption>
<ProbabilityProtocolComparison :en="true" />
</figure>

## 5. Expectation and probability inequalities

If a discrete random variable $X$ takes value $x$ with probability $p_x$, its **expectation** is

$$
\mathbb{E}[X]=\sum_x x\,p_x.
$$

Expectation is a long-run average; it does not mean that every individual trial produces that value.

For a uniformly random bit $X$, for example, $\mathbb{E}[X]=0\cdot\frac12+1\cdot\frac12=\frac12$.

### Linearity of expectation

For random variables $X,Y$ with finite expectations and constants $a,b$, expectation is **linear**:

$$
\mathbb{E}[aX+bY]=a\mathbb{E}[X]+b\mathbb{E}[Y].
$$

In particular, for a finite sum,

$$
\mathbb{E}\left[\sum_{i=1}^{k}X_i\right]=\sum_{i=1}^{k}\mathbb{E}[X_i].
$$

This does not require the $X_i$ to be independent.

### Representing the number of failures with indicator variables

#### Bernoulli trial

A **Bernoulli trial** is an experiment whose outcome is classified as success or failure. Its success probability may be $p$ and its failure probability $1-p$. Textbooks often use “Bernoulli trials” for repeated trials that are independent and have the same success probability. To avoid ambiguity, this page explicitly says **independent Bernoulli trials** whenever independence is needed.

#### Indicator variable

Let $I_i=1$ if trial $i$ fails, and $I_i=0$ if it succeeds. This random variable is an **indicator variable** for failure and is a Bernoulli random variable taking values 0 and 1. If the failure probability on trial $i$ is $p_i$, then

$$
\mathbb{E}[I_i]=0\cdot(1-p_i)+1\cdot p_i=p_i=\Pr[\text{trial $i$ fails}].
$$

The number of failures $F$ in $k$ trials is the sum of these individual 0/1 counts:

$$
F=I_1+I_2+\cdots+I_k.
$$

Therefore, by linearity of expectation,

$$
\mathbb{E}[F]=\sum_{i=1}^{k}\mathbb{E}[I_i]=\sum_{i=1}^{k}p_i.
$$

For example, if three checks have failure probabilities $0.1$, $0.02$, and $0.01$, their expected number of failures is $0.1+0.02+0.01=0.13$. This calculation does not require the trials to be independent. By contrast, calculating the probability of at least one failure as $1-\prod_i(1-p_i)$ requires the failure events to be mutually independent.

The point is to calculate the expected number of failures first, then bound the probability that this count is large using Markov’s inequality.

### Markov's inequality: bounding an upper tail from the mean

Let $X$ be a nonnegative random variable with finite expectation, and let $a>0$. Then

$$
\Pr[X\ge a]\leq\frac{\mathbb{E}[X]}{a}.
$$

This is **Markov's inequality**. It uses only the expectation, with no assumption about the distribution's shape or independence. For example, let $F$ count failures in 20 checks, each with failure probability $0.01$. Linearity of expectation gives $\mathbb{E}[F]=0.2$, even without independence. Hence the probability of at least four failures is at most $\Pr[F\ge4]\le0.2/4=0.05$. This bound can be conservative and larger than the actual probability.

The proof is one line. Since $X\ge0$, we always have $X\ge a\cdot\mathbf{1}[X\ge a]$, where $\mathbf{1}[\cdot]$ is 1 when the condition holds and 0 otherwise. Taking expectations gives $\mathbb{E}[X]\ge a\Pr[X\ge a]$; divide by $a$ to obtain the inequality.

#### Application: averaging argument

If a random variable $X$ takes values in $[0,1]$ and $\mathbb{E}[X]=\varepsilon$, then

$$
\Pr\left[X\ge\frac{\varepsilon}{2}\right]\ge\frac{\varepsilon}{2}.
$$

To see this, set $p=\Pr[X\ge\varepsilon/2]$. Since $X\le1$, we have $\varepsilon=\mathbb{E}[X]\le p\cdot1+(1-p)\cdot\frac{\varepsilon}{2}$, which implies $p\ge\varepsilon/2$. For example, suppose a prover is accepted with probability $\varepsilon$ over its random choice $r$ and the verifier’s challenge $c$. Let $X$ be its acceptance probability over $c$ when $r$ is fixed. Then at least an $\varepsilon/2$ fraction of choices of $r$ have acceptance probability at least $\varepsilon/2$. Such averaging arguments occur in soundness proofs that rewind a prover.

### Chebyshev's inequality: bounding deviations from the mean

If a random variable $X$ has expectation $\mu$ and finite variance $\sigma^2=\mathbb{E}[(X-\mu)^2]$, then for every $t>0$,

$$
\Pr[|X-\mu|\ge t]\leq\frac{\sigma^2}{t^2}.
$$

This is **Chebyshev's inequality**. It follows by applying Markov's inequality to $Y=(X-\mu)^2$; it bounds the probability of a large deviation using the variance. For example, after 100 fair coin tosses, the observed fraction of heads $\widehat p$ has expectation $0.5$ and variance $0.25/100=0.0025$. Thus $\Pr[|\widehat p-0.5|\ge0.1]\le0.0025/0.1^2=0.25$. For an average of independent, identically distributed samples, the variance decreases in proportion to $1/n$, improving this bound as the sample count grows.

### Hoeffding's inequality: bounding additive deviations of bounded variables

Suppose independent random variables $X_1,\ldots,X_n$ satisfy $a_i\le X_i\le b_i$. For their sum $S=\sum_i X_i$ and any $t>0$, the upper-tail probability is bounded by

$$
\Pr[S-\mathbb{E}[S]\ge t]\le\exp\!\left(-\frac{2t^2}{\sum_i(b_i-a_i)^2}\right).
$$

For deviations in either direction, Hoeffding's inequality gives

$$
\Pr[|S-\mathbb{E}[S]|\ge t]\le 2\exp\!\left(-\frac{2t^2}{\sum_i(b_i-a_i)^2}\right).
$$

It needs independence and bounds on the variables, but not their detailed distributions. Since it measures deviation by a specified absolute amount $t$, it is useful for **additive deviations**.

For example, in 100 independent trials with success probability $0.1$, the success count $S$ has expectation 10. Reaching at least 20 successes means exceeding the expectation by 10. Since each indicator $X_i$ lies in $[0,1]$, Hoeffding gives

$$
\Pr[S\ge20]\le\exp\!\left(-\frac{2\cdot10^2}{100}\right)=e^{-2}\approx0.135.
$$

The later section on statistical identification uses this inequality to bound how far the average of a distinguisher's 0/1 outputs can be from its true output probability.

### Chernoff bounds: controlling relative deviations in independent trials

Let $X_1,\ldots,X_n$ be independent Bernoulli random variables (each taking value 0 or 1; their success probabilities may differ), let $X=\sum_i X_i$, and write $\mu=\mathbb{E}[X]$. For every $\delta>0$, the upper tail satisfies

$$
\Pr[X\ge(1+\delta)\mu]\le\left(\frac{e^\delta}{(1+\delta)^{1+\delta}}\right)^\mu\le\exp\!\left(-\frac{\mu\delta^2}{2+\delta}\right).
$$

For $0<\delta<1$, the lower tail satisfies

$$
\Pr[X\le(1-\delta)\mu]\le\exp\!\left(-\frac{\mu\delta^2}{2}\right).
$$

These are **Chernoff bounds**. The proof applies Markov's inequality to $e^{\lambda X}$, factors the expectation using independence of the $X_i$, and chooses a suitable $\lambda$. The bounds control a **relative (multiplicative) deviation** from the mean $\mu$.

For example, run 100 independent trials, each succeeding with probability $0.1$. The success count $X$ has mean $\mu=10$. At least 20 successes means $X\ge2\mu$, so the upper-tail bound with $\delta=1$ gives

$$
\Pr[X\ge20]\le e^{-10/3}\approx0.036.
$$

This is an upper bound, not the actual probability. Hoeffding's inequality gives $e^{-2}\approx0.135$ for the same event. Chernoff uses the Bernoulli setting and the mean to bound a relative deviation more tightly here, yielding $e^{-10/3}\approx0.036$. Hoeffding applies more broadly to sums of independent bounded variables. Markov uses only the expectation, while Chebyshev also uses the variance; choose among them by balancing assumptions against the tightness of the bound.

**Why include Chernoff bounds in this tutorial?** They show how to estimate the chance that a sum of independent 0/1 outcomes deviates substantially from its mean. For example, when distinguishing probability distributions, recording a distinguisher's output for each sample makes the number of outputs equal to 1 a sum of Bernoulli random variables. The same kind of bound is useful for analyzing majority decisions or rules that accept while allowing up to a threshold number of failures.

However, the soundness amplification in Section 8—accepting only when every test passes—has a miss probability bounded directly by $\epsilon^k$ via the chain rule; Chernoff bounds are not needed for that calculation. Chernoff bounds are a more general tool for conditions based on the **number** of successes or failures, such as accepting despite a limited number of failed tests. In a cryptographic protocol, an adversary may adapt its later actions to earlier outcomes, so a security proof must establish the required independence or appropriate conditional-probability bounds before applying Chernoff.

### Collision bound (birthday bound)

Choose $q$ values independently and uniformly from a set of $N$ possible values. By applying the union bound to the $\binom{q}{2}$ pairs, the probability that any two values collide is at most

$$
\Pr[\text{collision}]\le\binom{q}{2}\cdot\frac1N=\frac{q(q-1)}{2N}.
$$

Each pair agrees with probability $1/N$. For example, even after generating $q=2^{64}$ values from a $2^{256}$-element hash-output space, the collision probability is at most $2^{128}/2^{257}=2^{-129}$. This bound often appears when assessing the chance of an accidental collision after $q$ queries in commitment or Fiat–Shamir analyses. Conversely, collisions may become likely when $q$ is on the order of $\sqrt N$.

## 6. Distinguishing probability distributions

This section applies the random variables and expectations from the previous sections to comparing probability distributions. A sample $z$ is drawn from one of two distributions $P_0,P_1$, and a distinguisher $D$ predicts its source. Output $1$ means “from $P_1$,” and output $0$ means “from $P_0$.” The prediction may be wrong, and $D$ may use internal randomness.

### Standard definition: compare output probabilities in two experiments

Goldreich’s standard cryptographic definition expresses the comparison as **two separate experiments**, rather than as two decisions applied to one sample [3][4]. The exact definitions of computational indistinguishability are in those references; the presentation below is simplified for this tutorial.

#### Security parameter

A **security parameter** $n$ is a positive integer specifying the scale at which security is evaluated; increasing it normally increases the required computation.
The distinguisher also receives the unary string $1^n$. This lets it use computation scaled to $n$, even when the sample itself is shorter than $n$.

#### Probabilistic polynomial-time algorithm

A **probabilistic polynomial-time algorithm** may use random bits and has running time bounded by a polynomial in $n$.

#### Negligible function

A **negligible function** is a nonnegative function that approaches zero faster than every inverse polynomial. More precisely, a function $\varepsilon:\mathbb{N}\to\mathbb{R}_{\ge 0}$ is negligible exactly when

$$
\forall c>0,\ \exists N_c\in\mathbb{N},\ \forall n\ge N_c:\quad 0\le\varepsilon(n)<\frac{1}{n^c}.
$$

This is equivalent to requiring that, for every positive polynomial $p(n)$, we have $\varepsilon(n)<1/p(n)$ for all sufficiently large $n$. Cryptography texts sometimes write $\operatorname{negl}(n)$ for the value of a function satisfying this condition. The notation does not name one particular function. Different occurrences may stand for different negligible functions.

For example, $2^{-n}$ is negligible. In contrast, $1/n^2$ is not negligible because for $c=3$ the inequality $1/n^2<1/n^3$ never holds, however large $n$ becomes.

##### Closure properties of negligible functions

Cryptographic proofs often add negligible probabilities or multiply them by a polynomial. These operations preserve negligibility under the following conditions:

- A finite sum of negligible functions is negligible.
- The product of a negligible function and a nonnegative function bounded by a polynomial is negligible. In particular, counting the same negligible failure bound a polynomial number of times still gives a negligible total.
- A finite product of negligible functions is negligible.

For example, $\varepsilon(n)=2^{-n}$ is negligible, and so is $n^3\varepsilon(n)$. Multiplying by a polynomial does not change the fact that $2^{-n}$ eventually becomes smaller than the reciprocal of every polynomial. Also, independence is not needed for the union bound: if each of $k(n)$ failure events has probability at most $\varepsilon(n)$, the probability that at least one occurs is at most $k(n)\varepsilon(n)$. If $k(n)$ is polynomially bounded, this total failure probability remains negligible.

The common bound matters when summing polynomially many terms: each term should be bounded by the same negligible function $\varepsilon(n)$. An arbitrary list of different negligible functions does not automatically have a negligible sum when the number of terms grows with $n$.

#### Distribution ensembles

Distribution ensembles $X_n,Y_n$ are sequences that specify one probability distribution for each parameter $n$; their sample lengths are assumed to be bounded by a polynomial in $n$.

#### Computational indistinguishability

Here, **indistinguishable** means that no efficient distinguisher can tell the two distribution ensembles apart with a noticeable advantage as the security parameter $n$ grows.

First fix one distinguisher $A$. We compare the probability that it outputs $1$ in two separate experiments:

1. Draw a sample from $X_n$ and give $(\text{sample},1^n)$ to $A$.
2. Draw a sample from $Y_n$ and give $(\text{sample},1^n)$ to the same $A$.

The absolute difference between these two probabilities is the distinguisher’s **output-probability difference**:

$$
\begin{aligned}
q_0^A(n)&=\Pr[A(X_n,1^n)=1],\\
q_1^A(n)&=\Pr[A(Y_n,1^n)=1],\\
d_A(n)&=|q_0^A(n)-q_1^A(n)|.
\end{aligned}
$$

Here, $q_0^A(n)$ is the probability of output $1$ in the first experiment, and $q_1^A(n)$ is that probability in the second. The probabilities include both the random sample and the distinguisher’s own random coins. Since $d_A(n)$ is the absolute difference between these probabilities, a large value means that $A$ can more easily tell the experiments apart, while a small value means it has little distinguishing power.

Next, write “negligible difference” explicitly. A function $\varepsilon(n)$ is **negligible** if, for every positive polynomial $p(n)$, it eventually satisfies

$$
\varepsilon(n)<\frac{1}{p(n)}.
$$

Thus, the ensembles $X_n,Y_n$ are computationally indistinguishable if the output-probability difference $d_A(n)$ is negligible for **every probabilistic polynomial-time distinguisher $A$**. With the quantifiers shown, this means

$$
\forall A\in\mathrm{PPT},\ \forall\text{ positive polynomials }p,\ \exists N_{A,p},\ \forall n\ge N_{A,p}:\quad d_A(n)<\frac{1}{p(n)}.
$$

In other words, once the distinguisher and polynomial $p$ are fixed, there is a threshold $N_{A,p}$ after which the output-probability difference is smaller than $1/p(n)$. The threshold may depend on both choices. For example, $2^{-n}$ is negligible, whereas $1/n^2$ is not: choosing $p(n)=n^3$ shows that $1/n^2<1/n^3$ never holds for large $n$.

**Negligibility is a property of a family as $n$ varies.** A small output-probability difference at just one value of $n$ does not establish computational indistinguishability. Some definitions also allow nonuniform polynomial-size circuits; this tutorial does not cover that variant.

“Negligible” is a property as $n$ varies; it has no meaning for just two distributions at one fixed value of $n$. For the simpler discussion below, fix $n$ and write its two distributions as $P_0,P_1$. Let $q_i$ be the probability that $D$ outputs $1$ in the separate experiment using $P_i$, including any internal randomness of $D$:

$$
q_0=\Pr_{z\sim P_0}[D(z)=1],\qquad q_1=\Pr_{z\sim P_1}[D(z)=1].
$$

In this notation, the definition above becomes the **output-probability difference** (the distinguisher’s power)

$$
d_D(P_0,P_1)=|q_0-q_1|=\left|\Pr_{z\sim P_0}[D(z)=1]-\Pr_{z\sim P_1}[D(z)=1]\right|.
$$

Here $q_0$ is the false-positive rate (a sample from $P_0$ is labeled as $P_1$), and $q_1$ is the true-positive rate (a sample from $P_1$ is labeled as $P_1$). Thus the output-probability difference is their absolute difference.

| Actual source of sample | Probability that the distinguisher outputs 1 | Meaning |
| --- | --- | --- |
| $P_0$ | $q_0$ | False-positive rate: incorrectly classifies $P_0$ as $P_1$ |
| $P_1$ | $q_1$ | True-positive rate: correctly classifies $P_1$ as $P_1$ |

A difference of $0$ means that this distinguisher’s output alone cannot distinguish the two experiments. A difference of $1$ means it outputs $1$ with certainty in one experiment and $0$ with certainty in the other, so it separates them perfectly. This quantity is not a statistical significance level or a $p$-value, nor is it itself a classification accuracy. If the source $P_0$ or $P_1$ is selected uniformly and the labels are assigned in the favorable direction, the best accuracy is $1/2+d_D(P_0,P_1)/2$.

### Example: compare distributions through a distinguisher’s output

Consider a sample consisting of two bits. Let $P_0$ output $00$ and $11$ with probability $1/2$ each, and let $P_1$ output $01$ and $10$ with probability $1/2$ each.

| Sample $z$ | $P_0(z)$ | $P_1(z)$ |
| --- | ---: | ---: |
| $00$ | $1/2$ | $0$ |
| $01$ | $0$ | $1/2$ |
| $10$ | $0$ | $1/2$ |
| $11$ | $1/2$ | $0$ |

Let distinguisher $D_{\ne}$ output 1 exactly when the two bits differ. A sample from $P_0$ always has equal bits, so $q_0=\Pr_{z\sim P_0}[D_{\ne}(z)=1]=0$. A sample from $P_1$ always has different bits, so $q_1=\Pr_{z\sim P_1}[D_{\ne}(z)=1]=1$. Thus the output-probability difference is $|q_1-q_0|=1$, and this distinguisher perfectly separates the distributions. By contrast, distinguisher $D_{\mathrm{first}}$ outputs 1 only when the first bit is 0. Under either distribution, this happens with probability $1/2$, so $q_0=q_1=1/2$ and the difference is 0. The same pair of probability distributions can therefore produce different output-probability differences depending on which feature the distinguisher tests.

### Example: distinguishing distributions on four values

Let a sample be one of $z\in\{0,1,2,3\}$. In this example, $P_0$ tends to produce smaller values and $P_1$ tends to produce larger values. Each column sums to 1.

| Sample value $z$ | $P_0(z)$ | $P_1(z)$ |
| ---: | ---: | ---: |
| 0 | 0.50 | 0.10 |
| 1 | 0.30 | 0.20 |
| 2 | 0.15 | 0.30 |
| 3 | 0.05 | 0.40 |

<figure>
<svg viewBox="0 0 640 350" role="img" aria-labelledby="dist-chart-title dist-chart-desc" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;max-width:720px;height:auto;margin:0 auto;background:#fff;border:1px solid #d1d5db;border-radius:12px">
  <title id="dist-chart-title">Two probability distributions and the region where the distinguisher outputs one</title>
  <desc id="dist-chart-desc">Probability mass at values zero through three, with P0 in purple and P1 in blue. The pale orange region contains values two and three, where the distinguisher outputs 1 to classify the sample as coming from P1. The probability of this region is 0.2 under P0 and 0.7 under P1.</desc>
  <rect x="342" y="55" width="248" height="225" fill="#fff4d6"/>
  <text x="466" y="73" text-anchor="middle" font-size="14" fill="#7c4a03" font-family="system-ui, sans-serif">D(z)=1 region: z≥2</text>
  <g stroke="#d1d5db" stroke-width="1"><line x1="92" y1="280" x2="590" y2="280"/><line x1="92" y1="240" x2="590" y2="240"/><line x1="92" y1="200" x2="590" y2="200"/><line x1="92" y1="160" x2="590" y2="160"/><line x1="92" y1="120" x2="590" y2="120"/><line x1="92" y1="80" x2="590" y2="80"/></g>
  <g font-family="system-ui, sans-serif" font-size="12" fill="#374151" text-anchor="end"><text x="82" y="284">0.0</text><text x="82" y="244">0.1</text><text x="82" y="204">0.2</text><text x="82" y="164">0.3</text><text x="82" y="124">0.4</text><text x="82" y="84">0.5</text></g>
  <g fill="#6d4aff"><rect x="128" y="80" width="32" height="200" rx="3"/><rect x="253" y="160" width="32" height="120" rx="3"/><rect x="378" y="220" width="32" height="60" rx="3"/><rect x="503" y="260" width="32" height="20" rx="3"/></g>
  <g fill="#168aad"><rect x="166" y="240" width="32" height="40" rx="3"/><rect x="291" y="200" width="32" height="80" rx="3"/><rect x="416" y="160" width="32" height="120" rx="3"/><rect x="541" y="120" width="32" height="160" rx="3"/></g>
  <g font-family="system-ui, sans-serif" font-size="13" fill="#111827" text-anchor="middle"><text x="163" y="303">0</text><text x="288" y="303">1</text><text x="413" y="303">2</text><text x="538" y="303">3</text><text x="340" y="330">Sample value z</text></g>
  <g font-family="system-ui, sans-serif" font-size="13" fill="#111827"><rect x="408" y="22" width="14" height="14" rx="2" fill="#6d4aff"/><text x="428" y="34">P₀</text><rect x="476" y="22" width="14" height="14" rx="2" fill="#168aad"/><text x="496" y="34">P₁</text></g>
  <line x1="92" y1="280" x2="590" y2="280" stroke="#4b5563" stroke-width="1.5"/><line x1="92" y1="55" x2="92" y2="280" stroke="#4b5563" stroke-width="1.5"/>
</svg>
<figcaption>Figure: compare the probability masses assigned to sample values 2 and 3, for which the distinguisher outputs 1.</figcaption>
</figure>

Choose $D(z)=1$ when $z\ge2$ (classifying the sample as coming from $P_1$), and $D(z)=0$ otherwise. The shaded region contains exactly the values for which $D$ outputs 1. Under $P_0$, this event has probability $q_0=P_0(2)+P_0(3)=0.15+0.05=0.20$. Under $P_1$, it has probability $q_1=P_1(2)+P_1(3)=0.30+0.40=0.70$. Therefore, this distinguisher's output-probability difference is $|q_1-q_0|=|0.70-0.20|=0.50$. The distinguisher first chooses the set of samples on which it outputs 1, then compares how much probability each distribution assigns to that set.

Here the distinguisher chooses $\{2,3\}=\{z:P_1(z)>P_0(z)\}$, which maximizes the output-probability difference. The result equals the total variation distance $\frac12(0.40+0.10+0.15+0.35)=0.50$ introduced below.

We can also estimate the difference from finite samples. Suppose ten samples from $P_0$ are $0,1,0,2,1,0,3,0,1,0$, and ten from $P_1$ are $0,1,2,3,2,3,1,3,0,3$.

| Sample value | Count from $P_0$ (relative frequency) | Count from $P_1$ (relative frequency) |
| ---: | ---: | ---: |
| 0 | 5 (0.50) | 2 (0.20) |
| 1 | 3 (0.30) | 2 (0.20) |
| 2 | 1 (0.10) | 2 (0.20) |
| 3 | 1 (0.10) | 4 (0.40) |

In these observations, $D=1$ on $\widehat q_0=(1+1)/10=0.20$ of the $P_0$ samples and $\widehat q_1=(2+4)/10=0.60$ of the $P_1$ samples. The estimated output-probability difference is $|0.60-0.20|=0.40$. It differs from the theoretical value $0.50$ because a finite sample fluctuates by chance. More samples tend to bring the estimate closer to the theoretical value, but a finite experiment need not match it exactly.

### Statistical distance and total variation distance

**Statistical distance** is a general name for numerical measures of how different two probability distributions are; the phrase alone does not specify one formula. Choose the measure for the setting and state its definition. Cryptography texts sometimes use *statistical distance* to mean total variation distance, but terminology varies. This tutorial uses **total variation distance**, which directly measures distinguishing power for finite discrete distributions.

For distributions $P,Q$ and a set $A$ of sample values, $|P(A)-Q(A)|$ is the difference between the probabilities that a sample falls in $A$. The total variation distance is the largest such difference over all sets $A$:

$$
\Delta(P,Q)=\max_A|P(A)-Q(A)|=\frac12\sum_z|P(z)-Q(z)|.
$$

The final equality is the probability-mass-function formula for finite or countable sample spaces. The maximum is attained by choosing $A$ to contain the values where $P(z)-Q(z)$ is positive; the total positive difference is half the sum of absolute differences.

When the distinguisher’s computational power is unrestricted, the maximum output-probability difference over a finite sample space equals the total variation distance $\Delta(P_0,P_1)$. A distinguisher that outputs 1 exactly when the sample lies in $A$ achieves the difference $|P_0(A)-P_1(A)|$. A small total variation distance makes the distributions hard to distinguish by any test. In **computational indistinguishability**, cryptography restricts distinguishers to probabilistic polynomial time and requires the output-probability difference of every such distinguisher to be negligible in the security parameter. Two distributions may have a large total variation distance yet remain indistinguishable to efficient distinguishers.

The total variation distance satisfies the triangle inequality, $\Delta(P_0,P_2)\le\Delta(P_0,P_1)+\Delta(P_1,P_2)$. Computational distinguishing power can likewise be bounded by summing the differences across intermediate distributions. This is the basis of the **hybrid argument**.

#### Hybrid argument

Consider tuples of $m$ samples. Let $H_0$ be the distribution of $m$ samples all drawn from $P_0$, and $H_m$ the distribution of $m$ samples all drawn from $P_1$. For $0\le i\le m$, let $H_i$ draw the first $i$ samples from $P_1$ and the remaining samples from $P_0$. For any distinguisher $D$, the triangle inequality gives

$$
|\Pr[D(H_0)=1]-\Pr[D(H_m)=1]|\le\sum_{i=1}^{m}|\Pr[D(H_{i-1})=1]-\Pr[D(H_i)=1]|.
$$

Adjacent hybrids differ only in the source of one sample, so each term is bounded by the distinguishing power for one sample. Thus, if that power is at most $\varepsilon$ for one sample, it is at most $m\varepsilon$ for the tuple. If $m$ is polynomial and $\varepsilon$ is negligible, $m\varepsilon$ remains negligible. This is a basic tool when zero-knowledge proofs involve repetitions or multiple proofs.


### Supplementary note: chi-square tests as an experimental check

When a fixed distinguisher $D$ outputs either $0$ or $1$, the output counts from samples drawn from $P_0$ and $P_1$ can be arranged in a $2\times2$ contingency table. A **chi-square test** can then test whether the two sources have different output proportions. This is an experimental test of the hypothesis that the distinguisher's output probabilities are equal under the two sources. The test statistic measures the differences between observed counts and counts expected under the hypothesis, and is compared approximately with a chi-square distribution [5].

In the sample above, the output-1 counts are 2 for $P_0$ and 6 for $P_1$; the output-0 counts are 8 and 4, respectively. Under the hypothesis of equal output proportions, the expected counts in each source row are 6 for output 0 and 4 for output 1. Pearson's chi-square statistic is about $3.33$ (1 degree of freedom, with a $p$-value of about $0.07$). Since one expected cell count is 4, the chi-square approximation can be unreliable for such a small sample. We should not conclude that “there is no difference”; rather, this small experiment has not clearly detected one with this test. More samples or a method suitable for small expected counts may be needed.

The chi-square test examines differences in the output of the selected distinguisher, or in categories chosen in advance. Failing to detect a difference does not prove that no difference exists, much less that no other distinguisher can tell the sources apart. The differences a test can detect depend on its categories and sample size.

Zero-knowledge is not defined by this particular testing procedure. For a verifier, compare the view it obtains in a real interaction with the view generated by its corresponding simulator, and consider the output-probability difference (distinguishing power) of distinguishers. **Statistical zero-knowledge** requires the maximum difference over distinguishers without computational limits—equivalently, the appropriate statistical distance (total variation distance on a finite discrete space)—to be negligible in the security parameter. **Computational zero-knowledge** requires the distinguishing power to be negligible for every probabilistic polynomial-time distinguisher [6]. Thus, chi-square tests are supplementary tools for examining sample data; distinguishing power and statistical distance are the concepts used to define and prove zero-knowledge.

### Separate identity, observation, and distinguishing power

To read these claims precisely, separate “Are these two things identical?” from “Can a particular observer tell them apart?” The first asks about the objects themselves. The second can be answered only after specifying what information is observable and how it may be judged.

#### Identity in probability theory

Leibniz’s Identity of Indiscernibles [7]—the philosophical idea that things sharing every property are identical—can introduce this distinction. But indistinguishability in probability and cryptography is not a claim of identity. It compares objects only through specified observations and distinguishers.

Even in probability, “the same” has several meanings. For random variables $X,Y$ on the same probability space $(\Omega,\mathcal{F},\Pr)$, $X=Y$ means that they take equal values at every outcome. If $\Pr[X=Y]=1$, they are **equal almost surely**. By contrast, $X\overset{d}=Y$ means that they have the same probability distribution. Equal distributions do not require equal values outcome by outcome; the variables may even be defined on different probability spaces. Thus equality of distributions does not imply identity of random variables [8].

| What is compared | Condition | What follows |
| --- | --- | --- |
| Pointwise equality of random variables | $X(\omega)=Y(\omega)$ for every $\omega$ | Their values agree on each outcome |
| Almost-sure equality | $\Pr[X=Y]=1$ | Their values agree except on a probability-zero event |
| Equality of distributions | The probability assigned to every value or event is the same | The law of a single sample is the same |
| Indistinguishability for a distinguisher | Its output-probability difference is small | That observer’s specified view and computational power reveal little difference |

#### Contents of the observation record

Next specify **what is observed**. Let $T$ be an object and let an observation procedure $O$ produce a record $Z=O(T)$. A distinguisher usually receives this record, not the object itself. If the observation procedure discards information, distinct objects may look the same in the record. Conversely, two individual values may have the same marginal distributions while a joint observation reveals a difference in their dependence. In the earlier A/B example, each bit has the same marginal distribution, but observing the pair distinguishes the methods perfectly. Therefore, state whether the observation consists of one sample, multiple samples, auxiliary information, or an entire interaction transcript.

#### Distinguishing power and output-probability difference

A **distinguisher** $D$ is a randomized procedure that receives an observation $z$ and outputs a bit predicting its source. If its internal random coins are $R_D$, its output is $D(z;R_D)\in\{0,1\}$. Adopt the convention that output $1$ means “from $P_1$,” and set $q_i=\Pr_{z\sim P_i,\,R_D}[D(z;R_D)=1]$. The distinguisher’s **distinguishing power** can be measured by the difference between its output probabilities in the two experiments:

$$
d_D(P_0,P_1)=|q_1-q_0|.
$$

If the difference is zero, this distinguisher’s output follows the same probability law for both sources. A larger difference means that it detects more information about the source. When the source is selected uniformly, and output labels are assigned in the favorable direction, its success probability is $1/2+d_D/2$. This measures the distinguisher’s performance; it does not say that the two objects are identical.

If computation is unrestricted and any subset of the sample space can be used as a decision rule, the maximum distinguishing power equals the total variation distance $\Delta(P_0,P_1)$. Restricting computation or the number of observations narrows the set of available tests. Computational indistinguishability in cryptography typically says that every probabilistic polynomial-time distinguisher has negligible distinguishing power as the security parameter grows. Standard cryptography lecture notes formalize the concept by defining the distinguisher’s output-probability difference and restricting its computational power [9].

The order of reasoning is therefore: specify the objects, specify the observation procedure, specify the distinguisher’s resources, measure the output-probability difference, and then state whether that difference is small. A failure to detect a difference in one experiment does not prove that the distributions are equal or that every distinguisher is unable to tell them apart. Always state which observation and which class of distinguishers the conclusion covers.

### Estimating from samples: separate theoretical probabilities from observations

An experiment observes finitely many samples, not the distributions themselves. Collect independent samples from $P_0$ and $P_1$ under the same conditions, then apply a distinguisher $D$ chosen **before seeing the samples**. Choosing or adjusting the distinguisher after seeing these samples invalidates the guarantee below. If $D$ uses randomness, draw fresh independent coins for each sample. If $P_i$ supplies $n_i$ samples, estimate its probability of outputting $1$ by

$$
\widehat q_i=\frac{1}{n_i}\sum_{j=1}^{n_i}\mathbf{1}[D(z_{i,j})=1].
$$

The estimated difference from the observations is $\widehat d_D=|\widehat q_1-\widehat q_0|$. In the four-value example above, the observed frequencies give $\widehat q_0=0.20$ and $\widehat q_1=0.60$, hence an estimated difference of $0.40$ for a theoretical difference of $0.50$. This keeps the theoretical output-probability difference separate from its finite-sample estimate.

Finite samples fluctuate by chance, so an error margin should be accompanied by a statement of how reliably it covers the true value. Here $\alpha$ ($0<\alpha<1$) is a chosen upper bound on the probability that the guarantee fails. For example, setting $\alpha=0.05$ limits that probability to 5%; its complement, $1-\alpha=0.95$, is called a **95% confidence level**. This is not a probability assigned to the unknown $q_i$. It is a guarantee about the proportion of repeated sampling runs in which the method’s error ranges contain the true values.

Hoeffding’s inequality lets us choose error margins $r_i$ so that the two estimates $\widehat q_0,\widehat q_1$ simultaneously fall within the following ranges with confidence at least $1-\alpha$:

$$
|\widehat q_i-q_i|\le r_i,\qquad r_i=\sqrt{\frac{\log(4/\alpha)}{2n_i}},
$$

where $q_i=\Pr_{z\sim P_i}[D(z)=1]$ and $n_i$ is the number of samples drawn from $P_i$. To guarantee both estimates together at level $1-\alpha$, allocate at most $\alpha/2$ failure probability to each one. Thus the estimation error for the output-probability difference is at most $r_0+r_1$ with confidence at least $1-\alpha$. Increasing the sample count narrows this range at roughly the rate $1/\sqrt{n_i}$. For finite-valued random variables, empirical frequencies estimate the probability mass functions; one can also compare the empirical total variation $\frac12\sum_z|\widehat P_0(z)-\widehat P_1(z)|$, while remembering that it too is only a finite-sample estimate.

Here is why the inequality applies. For each sample, set $X_{i,j}=\mathbf{1}[D(z_{i,j})=1]$. This is a Bernoulli random variable taking values 0 or 1, with expectation $q_i$. For the average $\widehat q_i$ of $n_i$ independent samples, Hoeffding’s inequality states

$$
\Pr\!\left[|\widehat q_i-q_i|>r\right]\le 2e^{-2n_i r^2}.
$$

It bounds the probability that the sample average differs from the true probability by more than $r$; that probability decreases exponentially with the sample count. To make the bound hold for both the $P_0$ and $P_1$ samples simultaneously, assign at most $\alpha/2$ failure probability to each and use the union bound. This gives $r_i=\sqrt{\log(4/\alpha)/(2n_i)}$. The reverse triangle inequality then gives $\bigl||\widehat q_1-\widehat q_0|-|q_1-q_0|\bigr|\le |\widehat q_1-q_1|+|\widehat q_0-q_0|$, so the two error margins bound the error in the estimated output-probability difference.

For example, set $\alpha=0.05$, allowing at most a 5% chance that the guarantee fails, and take $n_i=1000$ independent samples from each distribution. The simultaneous confidence level is 95%, and each $r_i\approx0.047$. Thus, with 95% confidence, the observed output-probability difference is within about $0.094$ of the true value. This is a conservative upper bound; it does not mean the actual error will be that large. With fewer samples the margin is wider: at 10 samples per distribution, each $r_i\approx0.468$, so this inequality alone gives little useful precision.

Such an experiment asks whether a particular distinguisher detects a difference with the available samples. Failing to detect one does not prove that the distributions are equal or computationally indistinguishable to every efficient distinguisher. The latter requires a theoretical security proof that accounts for the security parameter, sample budget, and computational resources.

The empirical total variation distance is also biased upward. If the sample space is large relative to the number of samples, two samples from the same distribution may still have a positive empirical distance because most values are never observed or appear only once. Do not conclude that the distributions differ solely from this estimate when the sample count is small relative to the sample space.

### Connection to zero-knowledge

Zero-knowledge is defined with the following order of quantifiers: for every (possibly dishonest) probabilistic polynomial-time verifier $V^*$, there exists a probabilistic polynomial-time simulator $S$ such that, for every true proposition $x$, the view that $V^*$ obtains in a real interaction is indistinguishable from the record output by $S$ without the witness.

The strength of “indistinguishable” gives three variants:

- If the real view and simulated record have exactly the same probability distribution, the protocol is **perfect zero-knowledge**.
- If their total variation distance (the largest possible difference between probabilities assigned to the same event) is negligible in the security parameter, it is **statistical zero-knowledge**.
- If every probabilistic polynomial-time distinguisher has negligible distinguishing power, it is **computational zero-knowledge**.

The question is not whether individual records are identical run by run, but whether a distinguisher can tell their probability distributions apart.

#### Simulator paradigm

The simulator need not reproduce each real interaction one by one; it must match the distribution or indistinguishability condition required by the definition. This is the **simulator paradigm**. For formal definitions and diagrams, see [Session 2’s formal definition](./session-02#_2-2-a-formal-definition).

#### Example: the simulator chooses the challenge first

Consider the standard interactive proof of knowledge of a discrete logarithm $w$ such that $y=g^w$, where $g$ generates a group of prime order $q$. The honest prover chooses $a_0\in\mathbb{Z}_q$ uniformly, sends $a=g^{a_0}$, receives a challenge $c\in\mathbb{Z}_q$, then responds with $z=a_0+cw$. The verifier checks $g^z=a\cdot y^c$.

When the honest verifier chooses $c$ uniformly, the view $(a,c,z)$ has a certain distribution. Because $a_0$ is uniform, $z=a_0+cw$ is uniform and independent of $c$, and $a=g^z y^{-c}$ follows from them. A simulator that does not know $w$ can choose $c,z\in\mathbb{Z}_q$ independently and uniformly, set $a=g^z y^{-c}$, and output $(a,c,z)$. Both procedures produce the same distribution: a uniform pair $(c,z)$ followed by the value $a$ determined from it. Thus their views are perfectly indistinguishable in this honest-verifier case.

The simulator chooses $c$ and $z$ first, then constructs $a$ to match them. This is a concrete use of the reversed choice order from Section 4. This example covers an honest verifier; the general case of arbitrary verifiers is treated in Sessions 2 and 9.

### Connection to soundness error and randomized checks

In protocol analysis, distinguish the verifier’s random coins $R_V$ (which determine the challenge), the random coins $R_A$ of the cheating prover $P^*$ (called an adversary in cryptography), and the acceptance indicator $Y$. Encode acceptance as $Y=1$ and rejection as $Y=0$. The proposition $x$ is a fixed parameter, not a random event, so it is not appropriate to write soundness error as a conditional probability given that $x$ is false. Instead, take the worst case over false propositions and arbitrary cheating provers:

$$
\max_{x\ \text{false}}\ \max_{P^*}\ \Pr_{R_V,R_A}[Y=1]\le\epsilon.
$$

The probability is over the verifier’s randomness $R_V$ and the cheating prover’s randomness $R_A$. This distinguishes the randomized quantities from the worst-case choices of $x$ and $P^*$.

## 7. Randomized checks and the Schwartz–Zippel lemma

The Schwartz–Zippel lemma used in Session 3 is a typical probability-variable argument.

#### Finite fields

A **finite field** is a finite number system in which addition, subtraction, multiplication, and division by nonzero elements are possible.

First consider one variable. Let $h$ be a nonzero univariate polynomial over a finite field $\mathbb{F}$ with degree at most $d$, and choose the test point $r$ uniformly from a subset $S\subseteq\mathbb{F}$. A nonzero polynomial of degree at most $d$ has at most $d$ roots (inputs where its value is zero), so

$$
\Pr[h(r)=0]\leq\frac{d}{|S|}.
$$

The general **Schwartz–Zippel lemma** extends this to multiple variables. Let $h(x_1,\ldots,x_m)$ be a nonzero polynomial over $\mathbb{F}$ with total degree at most $d$, and choose $r_1,\ldots,r_m$ independently and uniformly from $S$. Then

$$
\Pr[h(r_1,\ldots,r_m)=0]\leq\frac{d}{|S|}.
$$

The one-variable root bound is the case $m=1$.

This lemma can test whether two polynomials $f,g$ are equal: set $h=f-g$. If $f\ne g$, then $h$ is nonzero, so the probability that they happen to agree at a random point is at most $d/|S|$. For $d=3$, the bound is $3/16$ when $|S|=16$, and $3/256$ when $|S|=256$. Increasing the test set decreases the bound. The set $S$ must consist of field elements, and its sampling must satisfy the lemma’s assumptions, such as uniformity.

Crucially, the test polynomial $h$ is fixed before the test point $r$ is chosen. If a prover can see $r$ and then freely choose $h$, it can make $h(r)=0$, and the bound cannot be applied as stated. Protocols enforce the relevant order by fixing a commitment before the challenge is sampled.

## 8. Soundness amplification by repetition

**Soundness amplification** means reducing the probability that a false statement is accepted (the soundness error), for example by repeating a test appropriately.

Run $k$ tests in sequence and accept only if every test passes. Let $E_i$ be the event that test $i$ passes. By the chain rule from Section 3,

$$
\Pr[E_1\cap\cdots\cap E_k]=\prod_{i=1}^{k}\Pr\bigl[E_i\mid E_1\cap\cdots\cap E_{i-1}\bigr].
$$

If we prove that, even conditioned on all previous outcomes, each test misses the cheating prover with probability at most $\epsilon$, then the probability that all $k$ tests miss it is at most

$$
\epsilon^k.
$$

If the tests are mutually independent, these conditional probabilities equal their unconditional probabilities, so the condition is automatic. For example, four tests with $\epsilon=1/4$ give a miss probability at most $(1/4)^4=1/256$.

If tests are dependent, or the prover can change its response after seeing earlier results, we must separately prove the conditional bound. Merely using fresh verifier randomness in each test does not remove dependencies through the prover’s internal state. Soundness amplification requires an argument about the repetition method and the adversary’s adaptive behavior. Parallel repetition, or arguments about computational soundness against efficient provers, may require additional proofs; the product bound does not automatically apply.

For this all-tests-must-pass repetition, the product $\epsilon^k$ follows from independent miss events. This is a different calculation from using a Chernoff bound to estimate an upper-tail probability for the number of missed tests. Chernoff bounds become relevant when acceptance depends on a threshold number of failures—for example, when some failed tests are allowed. In that case, the proof must still justify the needed independence or conditional-probability bounds, including against adaptive adversaries.

For failure events $E_1,\ldots,E_m$, the union bound gives

$$
\Pr\!\left[\bigcup_{i=1}^m E_i\right]\leq\sum_{i=1}^m\Pr[E_i].
$$

The events need not be independent. This is a basic method for bounding the probability that any of several protocol checks fails.

Thus, when one repetition contains several checks and the sum of their error probabilities is at most $\delta$, the union bound limits the error for that whole repetition by $\delta$. If we can also prove that, in each later repetition, the conditional probability of missing the dishonesty—given all previous outcomes—is at most $\delta$, then the probability of missing it in all $k$ repetitions is at most $\delta^k$. The soundness error therefore decreases exponentially as the number of repetitions grows. This is the central point of soundness amplification by repetition. If the conditional bound has not been established, we cannot conclude amplification by simply multiplying probabilities.

## 9. Where these ideas appear in the course

| Course topic | Probability tool | What to check |
| --- | --- | --- |
| Session 2: zero-knowledge | Total variation, distinguishing power, hybrid argument | Is $V^*$ arbitrary? What does $S$ avoid using? What are the distinguisher’s resources? |
| Session 3: Schwartz–Zippel lemma | Uniform random test point, probability bound | Is the polynomial fixed first? How is $S$ sampled? |
| Session 5: error-correcting codes | Distinguish random errors from worst-case errors | Is the error channel noise, or chosen by an adversary? |
| Session 6: soundness amplification | Chain rule, independent trials, conditional probability | Does the conditional probability bound persist under repetition? |
| Session 9: Random Oracle Model | Queries to random functions, birthday bound, adaptive choices | What is the query history and order of challenges? |

When calculating a probability, first write down what is randomized, how success or failure is defined as an event, and which random choices the probability ranges over. Then check assumptions such as uniformity, independence, and order of selection before applying a formula.

## 10. Exercises

**Exercise 1.** Choose $r$ uniformly from the subset $S=\{0,1,\ldots,15\}$ of the finite field $\mathbb{F}_{17}$. What upper bound does Schwartz–Zippel give for $\Pr[h(r)=0]$ when $h$ is a nonzero polynomial of degree at most $3$?

**Answer.** At most $3/16$. This is an upper bound; the actual probability need not equal $3/16$.

**Exercise 2.** A test’s miss probability is at most $1/8$, even conditioned on previous outcomes. What is the upper bound on the probability that all three tests pass?

**Answer.** By the chain rule, $(1/8)^3=1/512$. Independent tests satisfy the stated conditional bound.

**Exercise 3.** Failure events $A$ and $B$ each have probability at most $0.02$ and $0.03$. Bound the probability that at least one occurs without assuming independence.

**Answer.** $\Pr[A\cup B]\leq\Pr[A]+\Pr[B]\leq0.05$.

**Exercise 4.** A nonnegative random variable $X$ has expectation $3$. Use Markov’s inequality to bound $\Pr[X\ge12]$.

**Answer.** $\Pr[X\ge12]\leq\mathbb{E}[X]/12=3/12=1/4$.

**Exercise 5.** A random variable $X$ has expectation $10$ and variance $9$. Use Chebyshev’s inequality to bound $\Pr[|X-10|\ge6]$.

**Answer.** $\Pr[|X-10|\ge6]\leq9/6^2=1/4$.

**Exercise 6.** Choose $q=2^{10}$ values independently and uniformly from $N=2^{40}$ possibilities. Bound the probability that any two are equal.

**Answer.** By the birthday bound, $q(q-1)/(2N)<2^{20}/2^{41}=2^{-21}$.

**Exercise 7.** Use the law of total probability. A verifier chooses a fair bit $C$. A dishonest prover is accepted with probability 1 when $C=0$ and with probability 0 when $C=1$. What is its overall acceptance probability?

**Answer.** $\Pr[\text{accept}]=\Pr[C=0]\cdot1+\Pr[C=1]\cdot0=1/2$.

## Continue learning

- [Session 3: Polynomials for Representing Computation and Probabilistic Checking](./session-03): the Schwartz–Zippel lemma and error probability
- [Session 5: Error-correcting codes and information-theoretic perspective](./session-05): random errors versus adversarial errors
- [Session 6: Low-degree testing and soundness amplification](./session-06): repetition and soundness error
- [Session 9: Fiat–Shamir and the pros and cons of ROM](./session-09): deriving challenges from cryptographic hash-function outputs and the model that idealizes such a function as random

## References

[1] Ross, S. M. *A First Course in Probability* (10th ed.). Pearson. [Publisher information](https://www.pearson.com/en-us/subject-catalog/p/Ross-First-Course-in-Probability-A-10th-Edition/P200000006334/9780137504589)

[2] Okamoto, E., & Nishide, T. (2016). *Ango to Joho Security* [Cryptography and Information Security]. Corona Publishing, Risk Engineering Series 8. ISBN 978-4-339-07928-9. [Publisher information (Japanese)](https://www.coronasha.co.jp/np/isbn/9784339079289/)

[3] Goldreich, O. (1998). *Modern Cryptography, Probabilistic Proofs and Pseudorandomness*. Algorithms and Combinatorics, Vol. 17. Springer Berlin, Heidelberg. ISBN 978-3-540-64766-9. [Publisher information](https://link.springer.com/book/10.1007/978-3-662-12521-2), [author's PDF](https://www.wisdom.weizmann.ac.il/~oded/PDF/mcppp-v2.pdf)

[4] Goldreich, O. (2001). *Foundations of Cryptography, Volume 1: Basic Tools*. Cambridge University Press. ISBN 978-0-521-79172-4. [Publisher information](https://www.cambridge.org/core/books/foundations-of-cryptography/B61B6AD235D2034D511A5FF740415166)

[5] NIST/SEMATECH. (2012). “Do All the Processes Have the Same Proportion of Defectives?” *e-Handbook of Statistical Methods*, §7.4.6. [NIST](https://itl.nist.gov/div898/handbook/prc/section4/prc46.htm)

[6] “Statistical Zero Knowledge.” *CS6230: Foundations of Cryptography*, National University of Singapore, Lecture 6 (lecture notes). [PDF](https://www.comp.nus.edu.sg/~prashant/teaching/CS6230/files/notes/lecture06.pdf)

[7] Forrest, P. “The Identity of Indiscernibles.” *Stanford Encyclopedia of Philosophy*. [SEP](https://plato.stanford.edu/entries/identity-indiscernible/)

[8] Prob140 Textbook. “Equality of Random Variables.” [Prob140](https://textbook.prob140.org/notebooks-md/3_03_Equality.html)

[9] Carnegie Mellon University. *15-356 Cryptography Lecture Notes*. [PDF](https://www.cs.cmu.edu/~goyal/15356/lecture_notes.pdf)
