---
outline: [2, 3]
prev:
  text: Session 6 · Low-degree testing and soundness amplification
  link: /en/learn/session-06
next:
  text: Session 8 · Polynomial commitments and cryptographic commitment theory
  link: /en/learn/session-08
---

<script setup>
import PairingGroupsDiagram from "../../.vitepress/theme/PairingGroupsDiagram.vue";
import StudyDiagram from "../../.vitepress/theme/StudyDiagram.vue";
</script>

# Session 7: Elliptic curves and pairings

**Author: Shigeichiro Yamasaki (山崎重一郎)**<br>
Created: September 26, 2026<br>
Last updated: December 21, 2026

[Sessions](./sessions) · [Topics](./topics) · [Session 7 in the syllabus](./#session-7) · [Session 7 exercises](../exercises/session-07)

## Position in the course and learning objectives

So far, we have studied polynomial evaluations and how to check a table’s proximity to low-degree polynomials. Today we add another tool. How can we check multiplication relations while handling values as group elements? This question motivates elliptic curves and pairings, preparing us to read Groth16 in Act III.

There are three learning objectives:

1. Understand the definition and basic structure of elliptic curve groups.
2. Understand bilinear pairings and the new cryptographic capabilities they provide.
3. Understand the types and relationships of hardness assumptions, including discrete logarithms and q-SDH, and the basic structure of security arguments based on reductions.

Session 2 used algebraic properties to establish Schnorr special soundness and honest-verifier simulation. Hardness of recovering the secret exponent from the public key relies on discrete logarithms. Distinguish these roles. Pairings extend the available algebraic tools toward succinct systems such as Groth16.

::: tip Prerequisites
This session uses Session 3’s finite fields and multiplicative groups, the discrete-log relation and witness from Session 2’s Schnorr protocol, and the cryptographic idea of proving security under assumptions. Familiarity with point addition, scalar multiplication, group order, and generators is enough; elliptic-curve number theory and pairing algorithms are not prerequisites. Review the [finite-fields and polynomials](./finite-fields-tutorial), [vectors and matrices](./linear-algebra-tutorial), and [cryptographic security](./cryptographic-security-tutorial) tutorials as needed.
:::

### Roadmap for this session

<div class="captioned-table" id="table-07-1" role="group" aria-labelledby="table-caption-07-1">

<p class="table-caption" id="table-caption-07-1"><strong>Table 07-1：Learning sequence from groups to security reductions</strong></p>

| Stage | Question | Connection to later sessions |
| --- | --- | --- |
| Elliptic-curve groups | What algebraic structure do points form? | Discrete-log assumptions and group operations |
| Bilinear pairings | How can group elements test a product of exponents? | Groth16 verification in Session 11 |
| Hardness assumptions | What computational task is assumed difficult? | The basis for protocol security |
| Reduction arguments | If an attacker existed, what hard problem could it solve? | Explaining security relative to assumptions |

</div>

Figure 07-1 shows a learning example of points over a finite field, not a smooth real curve or a secure cryptographic curve. From pairings onward, shift from geometric intuition to the algebraic properties of group operations and maps.

---

## 1. Elliptic curve groups

### 1.1 Definition

First specify the objects on which we will compute. For a prime $p>3$, consider the following equation over the finite field $\mathbb{F}_p$.

$$y^2 = x^3 + ax + b \quad (4a^3 + 27b^2 \ne 0)$$

where $(x, y) \in \mathbb{F}_p \times \mathbb{F}_p$, together with a point at infinity $O$. The discriminant condition $4a^3+27b^2 \ne 0$ ensures that the curve has no singularities.

### 1.2 Group structure

A set of points alone is not yet a cryptographic tool. Defining point addition gives a finite abelian group with the point at infinity $O$ as its identity.

#### Point addition: a line and a reflection

Over the real numbers, the rule has a geometric picture. Draw a line through two distinct points $P,Q$ and let $R$ be its third intersection with the curve. Define their sum as the reflection of $R$ across the $x$ axis: $P+Q=-R$. When $P=Q$, use the tangent line instead. On a curve $y^2=x^3+ax+b$, reflection is $(x,y)\mapsto(x,-y)$.

This picture motivates the same addition rule over a finite field. Cryptographic point coordinates are finite-field elements, not real numbers, so slopes and coordinates are computed with finite-field arithmetic. When $Q=-P$, the line through the two points is vertical and their sum is defined to be the point at infinity $O$. Thus $O$ is the additive identity and $P+O=P$.

#### A finite-field addition example

Consider the curve $E:y^2=x^3+2x+2$ over $\mathbb F_{17}$. The point $P=(5,1)$ lies on it. To double $P$, use the tangent slope

$$\lambda=\frac{3x_P^2+2}{2y_P}=\frac{77}{2}=13\pmod{17}.$$

Since $2^{-1}=9\pmod{17}$, division by 2 means multiplying by 9, and $77\cdot9=81=13\pmod{17}$. The coordinates are

$$x_{2P}=\lambda^2-2x_P=6,\qquad y_{2P}=\lambda(x_P-x_{2P})-y_P=3,$$

so $[2]P=P+P=(6,3)$. This small example illustrates the group law; it is not a cryptographically secure curve parameter set.

In general, if $P=(x_1,y_1)$ and $Q=(x_2,y_2)$ have different $x$ coordinates, compute the slope $\lambda=(y_2-y_1)/(x_2-x_1)$ and then

$$x_{P+Q}=\lambda^2-x_1-x_2,\qquad y_{P+Q}=\lambda(x_1-x_{P+Q})-y_1.$$

For $P=Q$, use the tangent slope $\lambda=(3x_1^2+a)/(2y_1)$. These divisions are not real-number divisions: they mean multiplication by a multiplicative inverse in the finite field.

#### Scalar multiplication and notation

An integer multiple of $P$ means repeated point addition. Define $[0]P=O$, $[1]P=P$, and for positive integers $n$,

$$[n+1]P=[n]P+P.$$

For example, $[2]P=P+P$ and $[3]P=P+P+P$. Write the reflected point as $-P$, so $[-n]P=-([n]P)$. If the group has order $q$, then $[q]P=O$ and scalar coefficients can be reduced modulo $q$. For a scalar $a\in\mathbb F_q$, we write its scalar multiplication map as $[a]$ and its action on $P$ as **$[a]P$**. The scalar goes inside the brackets, followed by the point on which the map acts. Thus $[a]P$ means “the point $P$ multiplied by $a$”; it is not an encoding notation with a group-type subscript such as $[a]_1$. Section 2.4 gives the map definition $[a]:G_i\to G_i$ explicitly.

<StudyDiagram id="07-1" :en="true" />

### 1.3 Why use elliptic curves?

The discrete-log problem can also be defined in $\mathbb{F}_p^*$ from Session 3. One reason to choose elliptic curves is that appropriate curves allow shorter keys at a comparable security level. This is not a guarantee for every curve; assess the chosen group, known attacks, and required security together.

---

## 2. Bilinear pairings

### 2.1 Definition

First, recall the general meaning of a bilinear map. Given vector spaces $V,W,U$ over a field $K$, a map $B:V\times W\to U$ is **bilinear** when it is linear in each input separately. That is, for all $u,u_1,u_2\in V$, $v,v_1,v_2\in W$, and $\alpha,\beta\in K$,

$$
B(\alpha u_1+\beta u_2,v)=\alpha B(u_1,v)+\beta B(u_2,v),\qquad
B(u,\alpha v_1+\beta v_2)=\alpha B(u,v_1)+\beta B(u,v_2).
$$

For example, the ordinary dot product $B(u,v)=\sum_i u_iv_i$ takes two vectors and returns a field element; it is a bilinear map.

A **cryptographic bilinear pairing** $e$ has the same algebraic property of being bilinear in each input, but its input and output types differ from an ordinary dot product. Its inputs are points in two cyclic groups $G_1,G_2$, and its output is an element of a third group $G_{T}$. The source groups use addition, while the target group uses multiplication. If we rewrote the target operation in additive notation, the same bilinear laws would apply; in the usual multiplicative notation, addition in an input corresponds to multiplication in the output, and scalar multiplication corresponds to exponentiation. A pairing is not a different algebraic notion of bilinearity; it is a bilinear map between differently typed groups, with a multiplicative target operation.

This lets us handle products of exponents across two groups. Consider the map

$$e: G_1 \times G_2 \to G_{T}$$

where $q$ is prime and $G_1,G_2,G_{T}$ are cyclic groups of order $q$, satisfying:

- **Bilinearity:** $e(P_1+P_2,Q)=e(P_1,Q)e(P_2,Q)$ and $e(P,Q_1+Q_2)=e(P,Q_1)e(P,Q_2)$. Consequently, for scalars $a,b\in\mathbb F_q$, $e([a]P,[b]Q)=e(P,Q)^{ab}$, where $P,P_1,P_2\in G_1$ and $Q,Q_1,Q_2\in G_2$.
- **Non-degeneracy:** $e(P, Q) \ne 1$ when $P$ and $Q$ are generators.
- **Efficient computability:** $e$ can be computed in polynomial time.

Here $G_1,G_2$ are the input groups and $G_{T}$ is the output group. Section 2.4 specifies their elements and operations. For now, note that a pairing is a bilinear map between differently typed groups.

### 2.2 Pairing-friendly curves

Making pairings easy to compute is not enough; some choices undermine security. We need to balance efficient pairing computation with hardness of discrete logarithms. Examples of curves designed for this purpose include:

- **BN254:** A Barreto–Naehrig curve that has long been widely used in many systems.
- **BLS12-381:** A curve widely adopted for its higher security level.

Selecting parameters such as the embedding degree requires number-theoretic analysis. For now, the key point is that carefully designed curves balance security and efficiency and are used in practice.

### 2.3 The new capability provided by pairings

ECDH (Elliptic-Curve Diffie–Hellman key exchange) makes the pairing's distinct role easier to see. In a group of order $q$, Alice chooses secret $a$ and sends $A=[a]P$; Bob chooses secret $b$ and sends $B=[b]P$. Alice computes $[a]B=[ab]P$ with her secret, while Bob computes $[b]A=[ab]P$ with his. They derive a shared key from this point using a key-derivation function. An observer sees $P,A,B$, but under the Computational Diffie–Hellman assumption, cannot compute $[ab]P$. ECDH's purpose is to let the two participants derive a shared secret.

With a pairing, anyone can compute $e([a]P,[b]Q)=e(P,Q)^{ab}$ from points $[a]P\in G_1$ and $[b]Q\in G_2$ in distinct input groups. This output is therefore public, not a secret key like the ECDH shared key. The purpose is different: a pairing lets us check relations involving the product of values encoded in group elements without recovering $a$ or $b$. Ordinary group operations alone cannot form this product relation without knowing the exponents. This **multiplicative verification capability** lets SNARKs such as Groth16 check polynomial multiplication relations from the QAP in Session 4. ECDH supports secret-key agreement; pairings support publicly checkable algebraic relations. They are not interchangeable schemes.

In practical pairings, $G_1$ and $G_2$ have distinct generators and point types, so read the equation as $e([a]P_1,[b]P_2)=g_{T}^{ab}$. We will use this distinction in the following sections and when studying Groth16.

### 2.4 Coordinate fields, scalar fields, and three groups {#pairing-math}

The field containing point coordinates need not equal the field of scalars. Keep $\mathbb F_p$ as the coordinate field, and now assume the common group order $q$ is prime. Scalars belong to $\mathbb F_q$: since $[q]P=O$, scalar multiplication depends only on the scalar modulo $q$. **Groth16's R1CS and QAP coefficients live in this scalar field.** Do not confuse $q$ with the coordinate modulus $p$.

Let $P_1\in G_1$ and $P_2\in G_2$ be generators. For a scalar $a\in\mathbb F_q$, define the **scalar multiplication map** $[a]:G_i\to G_i$ by $R\mapsto[a]R$. Thus $[a]$ is a map acting on a point, and $[a]P_i$ is the point obtained by multiplying generator $P_i$ by $a$. Let $g_{T}=e(P_1,P_2)$ generate the target group. We write

$$[a]P_1,\qquad [b]P_2,\qquad g_{T}=e(P_1,P_2),\qquad g_{T}^c.$$

We use additive notation for the source groups and multiplicative notation for the target: $[a]P_i$ is the result of the scalar multiplication map, while $g_{T}^a$ is the target-group element corresponding to exponent $a$.

<div class="captioned-table" id="table-07-2" role="group" aria-labelledby="table-caption-07-2">

<p class="table-caption" id="table-caption-07-2"><strong>Table 07-2：Pairing types and their corresponding scalar operations</strong></p>

| Object | Notation and operation | Scalar interpretation |
|---|---|---|
| $G_1$ | $[a]P_1+[b]P_1=[a+b]P_1$, $[k]([a]P_1)=[ka]P_1$ | Addition and multiplication by known $k\in\mathbb F_q$ |
| $G_2$ | $[a]P_2+[b]P_2=[a+b]P_2$, $[k]([a]P_2)=[ka]P_2$ | Addition and multiplication by known $k\in\mathbb F_q$ |
| $G_{T}$ | $g_{T}^{a}g_{T}^{b}=g_{T}^{a+b}$ | Addition of exponents |
| Pairing | $e([a]P_1,[b]P_2)=g_{T}^{ab}$ | Multiplication of two scalars |

</div>

We now connect the notation to concrete group constructions.

The symbols alone can obscure what these sets contain, so let us distinguish the three groups. A **subgroup** is a subset of a larger group that is closed under the group operation and contains the identity and inverses. In an elliptic-curve group, the elements are curve points and the operation is point addition.

- $G_1$ and $G_2$ are subgroups of order $q$ (that is, with $q$ elements) selected from suitable elliptic-curve groups. Their elements are points and their operation is addition. A pairing treats them as distinct input types. In implementations, $G_1$ often uses points on a curve over the base field, while $G_2$ uses points represented on a curve over an extension field or on its twist.
- $G_{T}$ is not a set of elliptic-curve points. It is a subgroup of order $q$ inside the multiplicative group $\mathbb F_{p^k}^{*}$ of **nonzero** elements of the extension field $\mathbb F_{p^k}$. Its elements are nonzero field elements, its operation is multiplication, and its identity is $1$.

In practical asymmetric pairings, a $G_1$ point cannot simply be used in the $G_2$ input position. The **embedding degree** explains why extension fields occur in $G_2$ and $G_{T}$: it is the smallest positive integer $k$ such that $q\mid(p^k-1)$, and determines the extension field used for the target group.

All three groups have $q$ elements, but their elements and operations differ: $G_1,G_2$ add points, while $G_{T}$ multiplies field elements. Figure 07-2 shows the types: two point groups go in, and a multiplicative subgroup of a field receives the output.

For example, a subgroup of order 7 generated by $P$ contains $O,[1]P,[2]P,[3]P,[4]P,[5]P,[6]P$; adding $P$ once more returns to $[7]P=O$. In an actual $G_1$, these symbols stand for points on an elliptic curve, not just abstract labels.

<PairingGroupsDiagram en />

Work through a small **abstract example**. Let the groups have order $q=7$, let $P\in G_1,Q\in G_2$ be generators, and set $g_{T}=e(P,Q)$. Non-degeneracy gives $g_{T}\ne1$; in a cyclic group of prime order 7, every non-identity element is a generator, so $g_{T}$ generates $G_{T}$. Here $[2]P$ means $P+P$, and $[3]Q$ means $Q+Q+Q$. Bilinearity gives

$$
e([2]P,[3]Q)=e(P,Q)^{2\cdot3}=g_{T}^{6}.
$$

Exponents are computed modulo the group order, so the exponent here is $6$. This symbolic example illustrates how the number of point additions becomes a product in the exponent; it is not an actual pairing calculation or a cryptographic parameter set. The relationship between real curve groups and fields is revisited in [Section 2.4](#pairing-math). Weil and Tate pairings are constructions that realize such maps. We will focus on the verification equations enabled by their properties, not on their computation algorithms.

### 2.5 Applying bilinearity to verification equations {#pairing-product-check}

Using the bilinearity from Section 2.1 and notation from Section 2.4, we can replace a scalar-product equality with a comparison of group elements. Since $g_{T}\ne1$ by non-degeneracy and the group has prime order $q$, $g_{T}$ also has order $q$. Therefore,

$$e([a]P_1,[b]P_2)=e([c]P_1,P_2)\quad\Longleftrightarrow\quad ab=c\text{ in }\mathbb F_q.$$

Checking the left side does not require recovering the scalars. In an abstract order-101 example, $a=7,b=9,c=63$ gives $g_{T}^{63}$ on both sides; $c=64$ fails. This illustrates exponent arithmetic, not a concrete secure elliptic-curve construction.

Likewise,

$$e([a]P_1,[b]P_2)=e([c]P_1,P_2)e([h]P_1,[z]P_2)\quad\Longleftrightarrow\quad ab=c+hz.$$

This helps read [Session 4's QAP relation](./session-04#qap-worked-math), $\mathcal A(\tau)\mathcal B(\tau)=\mathcal C(\tau)+H(\tau)Z(\tau)$. This does not mean that Groth16 sends these four evaluations directly.

Pairing output lies in $G_{T}$ and cannot simply be fed back into the pairing to multiply by another unknown scalar. Encoding a value as a point also does not automatically hide it: if $a\in\{0,1\}$, compare $[a]P_1$ with $O$ and $P_1$. Discrete-log hardness and zero-knowledge are distinct properties.

### 2.6 Evaluating at a secret point using group elements {#encoded-polynomial-evaluation}

An **SRS** is a *structured reference string*: public parameters generated during setup and referenced by the prover and verifier according to their roles. Despite the word “string,” in this example it is an ordered list of group elements. The entries are structured: they correspond to powers of a setup scalar $\tau$.

Consider a simplified setup for polynomials of maximum degree $d$. Let $P_1$ generate $G_1$, and use a secret $\tau\in\mathbb F_q$ to compute $[1]P_1=P_1,[\tau]P_1=\tau P_1,\dots,[\tau^d]P_1=\tau^dP_1$. Publish these group elements. Here $[a]P_1$ is the result of applying scalar multiplication map $[a]$ to $P_1$; it does not publish the number $a$. A security premise is that no one knows $\tau$ after setup. A distributed setup depends on conditions such as at least one honest participant erasing their secret contribution. If the secret remains known, the security of the construction may be undermined.

For example, if $f(X)=2+3X+X^2$, an SRS up to degree 2 lets the prover compute

$$[2]P_1+[3]([\tau]P_1)+[\tau^2]P_1=[2+3\tau+\tau^2]P_1=[f(\tau)]P_1.$$

The left side uses only scalar multiplication by the known coefficients and group addition. The prover need not know $\tau$ or directly read the numerical value $f(\tau)$.

<StudyDiagram id="07-4" :en="true" />

In general, for $f(X)=\sum_{j=0}^d f_jX^j$, an SRS containing $[1]P_1,[\tau]P_1,\dots,[\tau^d]P_1$ enables

$$\sum_{j=0}^d [f_j]([\tau^j]P_1)=[f(\tau)]P_1.$$

This is a **multi-scalar multiplication (MSM)**: known coefficients multiply points, and the results are added. It is analogous to Session 4's dot product, with encoded values replacing scalars. The published output is the group encoding $[f(\tau)]P_1$, not the numerical value $f(\tau)$. Here we focus on the powers-of-$\tau$ portion of the SRS.

Groth16's proving key additionally contains circuit-dependent combinations and encodings involving $1/\delta$. Using a supplied point $[u/\delta]P_1$ does not mean the prover numerically divides by an unknown $\delta$. The available key elements determine which computations can be performed.

### 2.7 Reading Groth16's verification equation as a scalar identity {#groth16-pairing-derivation}

As preparation for Session 11, check why a correctly generated proof satisfies verification. The following rewrites the [original Groth construction](https://iacr.org/archive/eurocrypt2016/96650272/96650272.pdf) in our QAP notation.

Let $z_0=1,z_1,\dots,z_m$ be an assignment. Public indices $I$ include 0; private indices $J$ form the complementary set. For column polynomials $A_j,B_j,C_j$, define explanatory scalars

$$U=\sum_jz_jA_j(\tau),\quad V=\sum_jz_jB_j(\tau),\quad W=\sum_jz_jC_j(\tau).$$

A valid assignment satisfies $UV=W+H(\tau)Z(\tau)$. Define

$$S_I=\sum_{j\in I}z_j(\beta A_j(\tau)+\alpha B_j(\tau)+C_j(\tau)),$$
$$S_J=\sum_{j\in J}z_j(\beta A_j(\tau)+\alpha B_j(\tau)+C_j(\tau)),$$

so $S_I+S_J=\beta U+\alpha V+W$. For nonzero $\gamma,\delta$ and fresh proof randomness $r,s\in\mathbb F_q$, set

$$a=\alpha+U+r\delta,\qquad b=\beta+V+s\delta,$$
$$c=\frac{S_J+H(\tau)Z(\tau)}{\delta}+sa+rb-rs\delta.$$

The proof contains $\pi_A=[a]P_1,\pi_B=[b]P_2,\pi_C=[c]P_1$, not the numerical scalars. They are computed through proving-key linear combinations. The construction provides the key elements needed to encode the $rb$ term in $G_1$; it does not convert $\pi_B$ from $G_2$ to $G_1$.

Using verification-key points $K_j=[(\beta A_j(\tau)+\alpha B_j(\tau)+C_j(\tau))/\gamma]P_1$, compute

$$\mathrm{IC}=\sum_{j\in I}[z_j]K_j=[S_I/\gamma]P_1.$$

Expansion gives

$$\begin{aligned}
ab&=\alpha\beta+\beta U+\alpha V+UV+s\delta(\alpha+U)+r\delta(\beta+V)+rs\delta^2\\
&=\alpha\beta+S_I+S_J+H(\tau)Z(\tau)+s\delta(\alpha+U)+r\delta(\beta+V)+rs\delta^2\\
&=\alpha\beta+S_I+\delta c.
\end{aligned}$$

The first step expands the product; the second substitutes the QAP identity; the third uses the definition of $c$. Both $sa$ and $rb$ contain $rs\delta$, so one copy must be subtracted. Bilinearity translates this scalar identity into

$$e(\pi_A,\pi_B)=e([\alpha]P_1,[\beta]P_2)\,
 e(\mathrm{IC},[\gamma]P_2)\,e(\pi_C,[\delta]P_2).$$

**The verifier compares target-group elements without recovering secret scalars.** This calculation establishes completeness for correctly generated proofs. Knowledge soundness and zero-knowledge require separate arguments, discussed with the original paper's model in Session 11. Implementations must also validate inputs, including curve and subgroup membership.

Public-input MSM work depends on the number of public inputs, while the proof has three group elements and the number of pairings is constant. Groth16 does not check every circuit multiplication with a separate pairing.

::: tip Connection to PLONK: pairings support KZG openings
The original PLONK uses KZG polynomial commitments. Pairings help verify evaluation openings of committed polynomials; PLONK's copy constraints themselves are checked with a permutation argument and grand product over the scalar field. Do not conflate this with pairings directly checking the circuit wiring. Read [Session 8 on KZG](./session-08) alongside [Session 12's overview](./session-12).
:::


---

## 3. A types and relationships of cryptographic hardness assumptions {#_3-a-hierarchy-of-cryptographic-hardness-assumptions}

### 3.1 Why are assumptions needed?

More available operations do not by themselves give a secure scheme. Specify which problem the adversary is assumed unable to solve. For each assumption, ask what the adversary receives and what it is challenged to compute, rather than memorizing its name.

### 3.2 The discrete logarithm (DL) assumption

The DL assumption says that an adversary given a generator $g$ of a group $G$ and $g^x$ cannot efficiently recover $x$. Notice the asymmetry between computing an exponentiation and reversing it. Schnorr in Session 2 checked knowledge of such a secret exponent.

### 3.3 Moving to stronger assumptions

DL alone may not suffice to prove a scheme’s required properties. Some constructions use hardness problems with richer input or assumptions about knowledge behind an output. The following examples distinguish computational hardness from knowledge assumptions involving extractors.

- **The q-SDH (q-Strong Diffie–Hellman) assumption:** Given $g, g^x, g^{x^2}, \dots, g^{x^q}$, it is hard to find a pair of the form $(c, g^{1/(x+c)})$ with $x+c\ne0$. Here q bounds the supplied powers; it is separate from the group order denoted q in Section 2. Exponents and c are taken modulo the prime group order. It is used in analyses such as KZG evaluation binding. Original Groth16 knowledge soundness is analyzed separately in the generic bilinear group model.
- **The Knowledge-of-Exponent Assumption (KEA):** An adversary given $g$ and $g^x$ that outputs a pair $(g^a, (g^x)^a)$ is assumed to know the exponent $a$. Unlike standard computational hardness assumptions, this is an assumption about knowledge.

### 3.4 What the distinction between standard and non-standard assumptions means

Labels such as “standard” and “non-standard” do not order all security guarantees on one scale. Assess the history of analysis, information given to the adversary, and whether an extractor’s existence is assumed. q-SDH and KEA are different kinds of assumptions. Groth16’s original knowledge-soundness analysis in Session 11 uses the generic bilinear group model; distinguish it from q-SDH-based evaluation binding for KZG.

### 3.5 Quantum computers and post-quantum cryptography

A **qubit** is a basic unit of information represented by a quantum state. Before measurement, its state can be represented as a superposition of the 0 and 1 components. **Interference** is the way these components can reinforce or cancel one another during a computation. Quantum computers use this property; they do not simply try every answer at once and read out the correct one. Some known quantum algorithms exploit the structure of particular problems.

Shor’s algorithm solves integer factorization and the discrete logarithm problem in polynomial time on a sufficiently large, error-corrected quantum computer. Therefore, cryptography whose security relies on elliptic-curve discrete logarithms, including pairing-based assumptions built on those groups, would not remain secure against such a computer. Pairings are powerful tools for checking multiplication relations, but their security premises are affected by quantum computing.

**Post-quantum cryptography** is a collective name for cryptographic schemes designed to remain secure against quantum-enabled attackers, using problems such as lattice problems or cryptographic hash functions that are not known to be efficiently solvable by current quantum algorithms. This is not an absolute guarantee. Security depends on the problem, construction, parameters, and future analysis. Session 13 will compare hash-based STARK constructions with pairing-based systems from this perspective.

| Topic in this session | Outlook against quantum computers |
| --- | --- |
| Elliptic-curve discrete logarithms and pairing-based assumptions | Shor’s algorithm would undermine their security on a sufficiently large quantum computer |
| Constructions based on lattice problems or cryptographic hash functions | Designed to target resistance to currently known quantum algorithms; each construction and parameter set still needs evaluation |

Resistance to quantum computers does not follow from a scheme’s name alone. Check which problem its security relies on.

#### 3.5.1 Pairing-like capabilities from lattices and current research

A **lattice** is a set of points formed by integer linear combinations of basis vectors. Lattice cryptography bases security on the difficulty of certain computational problems involving lattices. One example is the Short Integer Solution (SIS) problem. Given a public matrix $A$ modulo $q$, the task is to find a nonzero, short integer vector $\mathbf{x}$ such that $A\mathbf{x}=\mathbf{0}\pmod q$. Module-SIS adds algebraic structure from rings and modules to this problem.

A bilinear pairing takes two group elements and produces a value corresponding to the product of their exponents. An ideal tool that extends this property to three or more inputs is a **multilinear map**. For example, a map with $k$ inputs has the form

$$
e_k(g^{a_1},\ldots,g^{a_k})=g_T^{a_1a_2\cdots a_k}
$$

Here $g$ is a generator of the input group, and $g_T$ is a generator of the output group. This equation is an idealized representation of the algebraic property sought from a multilinear map. For $k=2$, it has the same form as a bilinear pairing. Lattice-based **graded encodings** aim to approximate this multilinear behavior. They assign levels to encoded values, allow addition at a level, and allow multiplication to advance the level. Finally, a **zero test** checks whether an encoding at the final level represents zero, allowing the construction to test a relation involving products.

An early representative was the candidate multilinear map over ideal lattices by Garg, Gentry, and Halevi. A multilinear map, however, is not itself the bilinear pairing from elliptic-curve groups $G_1$ and $G_2$ to $G_T$. Its security assumptions also differ. Early candidates faced attacks and continuing security reassessments. They should therefore not be treated as an established drop-in replacement for the pairing used by Groth16.

Many recent lattice-based proof systems pursue a different route. Instead of recreating pairings, they use lattice-based commitments directly. A prover commits to a short witness and proves that it satisfies the required constraints. These constructions can be combined with polynomial interactive oracle proofs (PIOPs, covered in Session 10) and polynomial commitments to obtain succinct arguments. Their security is based on lattice problems such as SIS and Module-SIS.

Recent work mainly addresses two challenges. One is to build lattice-based polynomial commitments and prove evaluations efficiently using a split-and-fold approach inspired by FRI. The other is to recursively combine proofs about short witnesses while reducing proof size and verification time. The 2026 RoKoko preprint proposes a construction with linear-time proving and polylogarithmic communication and verification asymptotically, and reports proofs of about 110 KB in its experiments. This is an evaluation reported in one research manuscript. Results across systems depend on different settings and measurement conditions, so the numbers should not be compared directly.

| Research direction | Relationship to pairings | Main open challenge |
| --- | --- | --- |
| Multilinear maps and graded encodings over lattices | Extend the ability to handle products of exponents and seek pairing-like capabilities | Establish security and concrete efficiency, and determine whether they can safely serve the same applications as existing pairing systems |
| Lattice-based polynomial commitments and succinct arguments | Build proof systems from lattice problems instead of replacing pairings directly | Improve proof size, verification time, preprocessing, and the strength of security assumptions together |

The research question is therefore broader than “build a lattice version of a pairing.” It asks whether the succinct verification role played by pairings can be achieved with a different collection of lattice-based components. Research on succinct, post-quantum arguments is progressing, but lattice-based systems have not generally replaced pairing-based systems.

---

## 4. Security proofs by reduction

### 4.1 The basic idea

Suppose an adversary can break the scheme. Can we use it to solve another problem? Such a construction makes the connection between an attack and an assumed hardness problem explicit. A reduction has the following basic form:

> If an efficient adversary $\mathcal{A}$ can break a protocol $\Pi$, then we can use $\mathcal{A}$ to construct an efficient algorithm $\mathcal{B}$ that solves a supposedly hard computational problem $P$, such as discrete logarithms.

If this construction is possible, then assuming $P$ is hard implies that breaking $\Pi$ is also hard. This is the basic form of a **reduction proof**.

<span id="figure-07-3"></span>
<span id="caption-07-3"></span>

<div class="captioned-table" id="table-07-3" role="group" aria-labelledby="table-caption-07-3">

<p class="table-caption" id="table-caption-07-3"><strong>Table 07-3：A reduction turns an attacker into a solver</strong></p>

| Step / stage | Explanation |
| --- | --- |
| 1. Suppose an attacker A breaks the protocol | Use A’s inputs and outputs |
| 2. Construct reduction B | Use A as a subroutine to solve a hard problem |
| 3. Compare with the hardness assumption | Account for B’s runtime and success probability |

</div>

Read security together with its assumption, model and reduction loss. DL, q-SDH and KEA are not a simple linear ranking.

### 4.2 Why this form matters

A reduction establishes that an attack is difficult if the assumed problem is difficult. It does not prove the assumption itself. Rewinding and the forking lemma from Session 6 can help construct the algorithm establishing that relationship. Check the allowed access and how success probability and running time change.

This perspective explains why an assumption such as q-SDH might be introduced: it enables a security proof for a construction by reducing an attack on that construction to the assumed-hard problem.

---

## Summary and next session

Today we studied a tool for checking multiplication and the premises for using it securely. Distinguish available computations from security guarantees.

- The definition of elliptic curve groups and their role as cryptographically useful finite abelian groups.
- The definition of bilinear pairings and their multiplicative verification capability.
- The practical role of pairing-friendly curves such as BN254 and BLS12-381.
- The progression from discrete logarithms to q-SDH and KEA, and the distinction between standard and non-standard assumptions.
- Shor’s algorithm and its impact on elliptic-curve discrete logarithms, plus the basic idea of post-quantum cryptography.
- The difference between lattice multilinear maps and lattice-based polynomial commitments and succinct arguments, along with current research challenges.
- Reductions as a way to establish cryptographic security relative to assumptions.

In Session 8, we will study polynomial commitments: committing to a polynomial and later revealing its value at a chosen point in a verifiable way. We will examine both KZG commitments, which use today's pairings, and FRI-based commitments, which use FRI from Session 6, alongside the cryptographic definitions of binding and hiding.

---

## References and further reading

[1] Silverman, [*The Arithmetic of Elliptic Curves*](https://link.springer.com/book/10.1007/978-0-387-09494-6) — a standard textbook on elliptic curves; publisher's page for the second edition.

[2] Boneh and Franklin, [“Identity-Based Encryption from the Weil Pairing,” CRYPTO 2001](https://www.iacr.org/archive/crypto2001/21390212.pdf) — a classic starting point for cryptographic applications of pairings; public conference-version PDF. [Author's publication page and 2003 full version](https://crypto.stanford.edu/~dabo/pubs/abstracts/bfibe.html).

[3] Barreto and Naehrig, [“Pairing-Friendly Elliptic Curves of Prime Order,” SAC 2005](https://eprint.iacr.org/2005/133) — public IACR ePrint version with PDF; the conference proceedings were published in 2006.

[4] Katz and Lindell, [*Introduction to Modern Cryptography*](https://www.cs.umd.edu/~jkatz/imc.html) — textbook treatment of reduction-based security; author's book page, contents, and errata. The supplied manuscript specifies Chapter 11; check the contents of the edition you are using.

[5] Shor, P. W., [“Algorithms for Quantum Computation: Discrete Logarithms and Factoring,” *Proceedings of the 35th Annual Symposium on Foundations of Computer Science*, pp. 124–134, 1994](https://klein.mit.edu/~shor/papers/algsfqc-dlf.pdf) — polynomial-time quantum algorithms for factoring and discrete logarithms.

[6] National Institute of Standards and Technology, [“What Is Post-Quantum Cryptography?”](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography) — overview of post-quantum cryptography and schemes based on lattices and hashes.

[7] Garg, S., Gentry, C., and Halevi, S., “Candidate Multilinear Maps from Ideal Lattices,” *Advances in Cryptology – EUROCRYPT 2013*, Lecture Notes in Computer Science, vol. 7881, pp. 1–17, 2013. [IACR Cryptology ePrint Archive, Report 2012/610](https://eprint.iacr.org/2012/610) — candidate multilinear maps based on ideal lattices.

[8] Coron, J.-S., Lee, M. S., Lepoint, T., and Tibouchi, M., “Cryptanalysis of GGH15 Multilinear Maps,” *IACR Cryptology ePrint Archive*, Report 2015/1037, 2016. [Public paper](https://eprint.iacr.org/2015/1037) — attacks on GGH15 and some variants of GGH13.

[9] Fenzi, G., Moghaddas, H., and Nguyen, N. K., “Lattice-Based Polynomial Commitments: Towards Asymptotic and Concrete Efficiency,” *IACR Cryptology ePrint Archive*, Report 2023/846, 2023. [Public paper](https://eprint.iacr.org/2023/846) — constructions and evaluations of lattice-based polynomial commitments.

[10] Albrecht, M. R., Fenzi, G., Lapiha, O., and Nguyen, N. K., “SLAP: Succinct Lattice-Based Polynomial Commitments from Standard Assumptions,” *IACR Cryptology ePrint Archive*, Report 2023/1469, 2023. [Public paper](https://eprint.iacr.org/2023/1469) — a construction using the Module-SIS assumption and an FRI-inspired evaluation proof.

[11] Klooß, M., Lai, R. W. F., Nguyen, N. K., and Osadnik, M., “RoK, Paper, SISsors – Toolkit for Lattice-based Succinct Arguments,” *IACR Cryptology ePrint Archive*, Report 2024/1972, 2024. [Public paper](https://eprint.iacr.org/2024/1972) — components and challenges in lattice-based succinct arguments.

[12] Klooß, M., Lai, R. W. F., Nguyen, N. K., Osadnik, M., and Tucci, L., “RoKoko: Lattice-based Succinct Arguments, a Committed Refinement,” *Open Cryptology*, manuscript 2026/575, 2026. [Public manuscript](https://opencryptology.org/2026/575/text) — a recent proposal for lattice-based succinct arguments; preprint.

## Suggested discussion questions

- Present $e([a]P, [b]Q) = e(P,Q)^{ab}$ and let students explore what it enables before discussing Section 2.3, highlighting the nontrivial new capability.
- Ask why some protocols cannot be proved secure using standard assumptions alone, and discuss the motivation for introducing non-standard assumptions.
- Have students explain the reduction structure in their own words: if an adversary existed, we could use it to solve another problem. Encourage them to notice the resemblance to proof by contradiction.

---

## Session 7 exercise

Check the lecture concepts with calculations and concrete examples in the [Session 7 exercise](../exercises/session-07).
