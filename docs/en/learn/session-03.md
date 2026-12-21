---
outline: [2, 3]
prev:
  text: Session 2 · Zero-knowledge and the generalization of witnesses
  link: /en/learn/session-02
next:
  text: Session 4 · Arithmetization techniques and complexity theory
  link: /en/learn/session-04
---

<script setup>
import StudyDiagram from "../../.vitepress/theme/StudyDiagram.vue";
import PolynomialVisual from "../../.vitepress/theme/PolynomialVisual.vue";
import PolynomialRepresentations from "../../.vitepress/theme/PolynomialRepresentations.vue";
import WitnessPolynomialExample from "../../.vitepress/theme/WitnessPolynomialExample.vue";
import ExecutionTraceOverview from "../../.vitepress/theme/ExecutionTraceOverview.vue";
import QAPGateWireMapping from "../../.vitepress/theme/QAPGateWireMapping.vue";
</script>

# Session 3: Polynomials for Representing Computation and Probabilistic Checking

**Author: Shigeichiro Yamasaki (山崎重一郎)**<br>
Created: September 26, 2026<br>
Last updated: December 21, 2026

[Session index](./sessions) · [Glossary](./glossary) · [Topic index](./topics) · [Session 3 in the syllabus](./#session-3) · [Supplement · Introductory finite-field exercise](./foundations) · [Session 3 exercises](../exercises/session-03)

## Context and learning objectives

Last time, we saw why general computations need translation into a form that can be checked. We now assemble the tools, starting with finite fields and polynomials. This translation is called **arithmetization**: representing a computation with polynomial or algebraic constraints over a finite field. As we introduce each definition, ask which property helps reduce the burden of verification.

Today's three objectives are:

1. Understand how finite fields and polynomials are used to check proofs.
2. Learn how values at a few points can reveal whether two polynomial expressions differ.
3. Understand how this idea helps verify proofs by checking only a small part.

In this session, we use random evaluations to test whether polynomial expressions are identical. The **Schwartz–Zippel lemma** bounds the chance that different polynomials happen to agree at a sampled point. Later, we examine the complexity-theoretic problem of using random evaluations to decide whether a polynomial is identically zero, and connect this test to interactive verification that checks a few values instead of reading an entire table.

In terms of the two-axis matrix introduced in the previous session, today we begin preparing the tools for arithmetization that support the expressiveness axis.

---

## 1. Why polynomials? — Revisiting the motivation

Why translate computation into polynomials? A polynomial is a finite sum of terms formed by multiplying coefficients by nonnegative integer powers of a variable. For example, in $2X^2+3X+1$, the coefficients are $2,3,1$. In Session 2, Schnorr used the group structure of its relation to obtain a verification equation. We cannot simply reuse that equation for arbitrary computation. Instead, we represent computation in a common algebraic language and use checking methods for that language.

The property to notice is that **distinct low-degree polynomials cannot agree at too many points**. The degree is the largest exponent with a nonzero coefficient. This suggests comparing values at random points instead of comparing every coefficient. An **evaluation table** lists the pairs $(x_i,f(x_i))$ obtained by evaluating a polynomial $f$ on a finite set $D=\{x_1,\ldots,x_m\}$. It represents the polynomial by its values at selected points rather than by its coefficients. Merely writing data as a polynomial does not compress it; it gives the data a structure useful for verification.

To prove a general computation correct, we need a checkable representation of whether its inputs and intermediate values satisfy the computation's conditions. This session develops the algebraic tools for representing a computation record with polynomials and checking those conditions.

<ExecutionTraceOverview number="03-1" :en="true" />

Figure 03-1 shows how states are recorded in step order and how the initial condition, state transitions, and final condition are checked. A concrete example with values appears later in Figure 03-4.

Points where two polynomials $p$ and $q$ agree are roots of their difference $h=p-q$. For example, let $p(x)=x^3+2x^2-2x+1$ and $q(x)=x^2+1$. Their difference is $h(x)=x(x+2)(x-1)$, which is zero only at $x=-2,0,1$. The two graphs therefore meet at three points. If distinct polynomials of degree at most 3 agreed at four points, their nonzero difference would have four roots. But a nonzero polynomial of degree at most 3 can have at most three roots. Figure 03-2 illustrates this root-count theorem with a concrete example over the real numbers.

<StudyDiagram id="03-10" number="03-2" :en="true" />

The same polynomial can be represented in several forms: a coefficient list, an expression, an evaluation table, or a graph. The coefficient list and expression describe the polynomial’s rule. An evaluation table records values only at selected inputs. A graph over the real numbers represents every input $x$ by the coordinate $(x,f(x))$; each row in an evaluation table is one selected point on that graph. Thus, the coefficient list and expression describe the whole polynomial, while an evaluation table contains information only at selected points. To determine the polynomial uniquely from a table, we need a degree bound. If its degree is at most $d$, values at $d+1$ or more distinct points determine it. Over a finite field, inputs and values are discrete, so we do not join them with continuous graph lines.

Figure 03-3 checks these relationships using $f(X)=X^2+1$. Its coefficient list $(a_0,a_1,a_2)=(1,0,1)$ represents $f(X)=a_0+a_1X+a_2X^2$. The symbol $X$ has not yet been assigned an input. Substituting the evaluation points $x=0,1,2$ gives the values $1,2,5$, respectively. The table rows $(0,1),(1,2),(2,5)$ appear as the same coordinate points on a graph over the real numbers.

<PolynomialRepresentations number="03-3" :en="true" />

In this example, the coefficient list, expression, evaluation table, and graph give different views of the same polynomial. Finding a polynomial from its evaluation values is called “interpolation.” Section 3.3 explains why we need a degree bound and distinct evaluation points.

To verify a computation, we make its operations, the values at each step, and the conditions connecting those values explicit. An “arithmetic circuit” represents a computation as addition and multiplication operations. An “execution trace” lists the values produced at each step. A “constraint” is an equation that checks whether the recorded values follow the stated operation. Inputs known to the prover but withheld from the verifier are “private inputs”; inputs or outputs also shown to the verifier are “public inputs” or “public outputs.” A “witness” is a set of values, such as private inputs and intermediate results, that satisfies the constraints for the public inputs and outputs. We can also represent an execution trace as a polynomial by treating each step index as an input and its value as the output. But encoding the trace as a polynomial and checking whether the computation followed its constraints are separate tasks.

**To turn an arithmetic circuit into polynomials, rewrite each gate’s output rule as a difference that must be zero.** Consider a circuit that squares its input and then adds one. Let $r_0$ be the input, $r_1$ the output of the squaring gate, and $r_2$ the output of the addition gate. The wire between the gates is represented by using the same variable $r_1$ in both equations.

$$\underbrace{r_1-r_0^2}_{\text{squaring gate}}=0,\qquad
  \underbrace{r_2-r_1-1}_{\text{addition gate}}=0.$$

These polynomial equations expressing the input-output relation of each gate are called **arithmetic constraints**. A tuple assigning values to the wires, such as $(r_0,r_1,r_2)$, is a **candidate assignment**. Substituting a candidate assignment into the left-hand polynomials gives the **residuals**: a residual of $0$ means that constraint is satisfied; a nonzero residual means it is not. For $(r_0,r_1,r_2)=(3,9,10)$ the residuals are $(0,0)$. Changing only the intermediate value to get $(3,8,10)$ produces $(-1,1)$. Checking the arithmetic constraints one by one exposes the error even though the input and output stay the same.

The two kinds of polynomials have different roles. A **circuit constraint polynomial** takes wire values and returns a gate residual. The **trace interpolation polynomial** takes a step index and returns the recorded value. An incorrect trace can also be interpolated, so correctness still requires checking the arithmetic constraints. Session 4 shows how to combine the gate constraints as polynomial divisibility instead of checking each one separately.

Figure 03-4 uses a computation over $\mathbb{F}_{17}$ that squares a private input and adds 1 to show the relation between an arithmetic circuit, an execution trace, an evaluation table, and an interpolating polynomial.

<WitnessPolynomialExample number="03-4" :en="true" />

---

<span id="_2-basics-of-finite-fields"></span>

## 2. Finite fields: from integer remainders to polynomial remainders

A **finite field** has finitely many elements, and every nonzero element has a multiplicative inverse. To represent general computations with polynomials, we need a place where coefficients can be computed exactly. A finite field can be understood by extending integer remainder arithmetic to polynomial remainders. This section establishes that connection; the [finite-field and polynomial tutorial](./finite-fields-tutorial) covers detailed arithmetic.

<span id="_2-1-what-is-a-finite-field"></span>

### 2.1 Division in the integers and polynomial rings

A **Euclidean domain** is an algebraic structure with addition and multiplication, in which the product of two nonzero elements is nonzero and division can be expressed using a quotient and a remainder. For integers, the absolute value of the remainder is smaller than the absolute value of the divisor. For polynomials over a field $K$, division gives a remainder of lower degree than the divisor. Thus the integer ring $\mathbb Z$ and the polynomial ring $K[T]$ are both Euclidean domains.

In the integers, a prime $p$ has no positive divisors other than 1 and $p$. Identify integers with the same remainder modulo $p$ to obtain $\mathbb Z/(p)$. If $p$ is prime, every nonzero remainder has a multiplicative inverse, so this is the finite field $\mathbb F_p$. For example, in $\mathbb F_7$, $3\cdot5\equiv1\pmod7$, so $3^{-1}=5$ and $2/3\equiv2\cdot5\equiv3\pmod7$.

<span id="_2-2-a-brief-mention-of-extension-fields"></span>

### 2.2 Constructing an extension field from an irreducible polynomial {#extension-field-construction}

In the polynomial setting, an **irreducible polynomial** plays a role analogous to a prime integer. Just as a prime has no positive divisors other than 1 and itself, an irreducible polynomial cannot be factored into lower-degree polynomials over its coefficient field. Identifying polynomials with the same remainder modulo an irreducible polynomial $m(T)$ forms a quotient; every nonzero element of this quotient has a multiplicative inverse, so it is a field.

For an irreducible polynomial $m(T)\in\mathbb F_p[T]$ of degree $k$, we obtain
$$
\mathbb F_p[T]/(m(T))\cong\mathbb F_{p^k}.
$$
This parallels the integer construction
$$
\mathbb Z/(p)\cong\mathbb F_p.
$$
The first uses polynomial remainders modulo the irreducible polynomial $m(T)$; the second uses integer remainders modulo the prime $p$.

<div class="captioned-table" id="table-03-1" role="group" aria-labelledby="table-caption-03-1">

<p class="table-caption" id="table-caption-03-1"><strong>Table 03-1: Corresponding constructions of finite fields from integers and polynomials</strong></p>

| Integers | Polynomials |
| --- | --- |
| Choose a prime $p$ in the integer ring $\mathbb Z$ | Choose an irreducible polynomial $m(T)$ in the polynomial ring $\mathbb F_p[T]$ |
| Use remainders modulo $p$ | Use remainders modulo $m(T)$ |
| $\mathbb Z/(p)\cong\mathbb F_p$ | $\mathbb F_p[T]/(m(T))\cong\mathbb F_{p^k}$, where $k=\deg m$ |

</div>

For example, $m(T)=T^2+T+1$ is irreducible in $\mathbb F_2[T]$: neither 0 nor 1 is a root. Setting $\alpha=[T]$ gives $\alpha^2=\alpha+1$. The quotient has four elements, $0,1,\alpha,\alpha+1$, and forms $\mathbb F_4$. The polynomial $T^3+T+1$ is also irreducible over $\mathbb F_2$ and gives the eight-element field $\mathbb F_8$. Here the goal is to understand the construction; the [tutorial](./finite-fields-tutorial) provides practice with arithmetic in these fields.

<span id="_2-3-the-structure-of-the-multiplicative-group"></span>

### 2.3 Field elements and evaluation points

From here on, write $K=\mathbb F_q$ for the finite field used for coefficients. The nonzero elements of $K$ form a cyclic multiplicative group (all elements are powers of one element), so we can choose structured evaluation points. For example, a subgroup (a subset closed under multiplication) of order (number of elements) $2^r$ requires $2^r$ to divide $q-1$. This condition is used by the **NTT (number-theoretic transform)** to speed up multipoint evaluation and interpolation. The algorithm itself is outside this section.

> **Key idea:** $\mathbb Z/(p)$ is a finite field built from integer remainders, while $\mathbb F_p[T]/(m(T))$ is an extension field built from remainders of an irreducible polynomial. Next, we use the resulting field as the coefficient field of the polynomial ring $K[X]$, the language for expressing computations. The polynomial $m(T)$ constructs the coefficient field; computation polynomials use a separate indeterminate $X$.

---

## 3. Basics of polynomial rings

### 3.1 Definitions and basic operations

$K[X]$ is the set of univariate polynomials with coefficients in a finite field $K$, equipped with addition, subtraction, and multiplication; with these operations it forms a **ring** (an algebraic structure with these operations). Here we review the notation needed to read polynomials as representations of computation. Section 3.5 shows how conditions at specified points can be collected into one divisibility condition.

A polynomial describes a computation before an input is substituted. For example, $f(X)=X^2+1$ represents “square the input and add 1.” Substituting $X=2$ gives $f(2)=5$, the result for that input. **Equality of polynomials is different from equality of their values at one point.** This distinction motivates later probabilistic tests.

#### The coefficient field and the polynomial ring

Write $K$ for the coefficient field, either a prime field $\mathbb F_p$ or an extension $\mathbb F_{p^k}$. The ring $K[X]$ consists of finite expressions

$$f(X)=a_0+a_1X+\cdots+a_dX^d,\qquad a_i\in K.$$

Here $X$ is an **indeterminate**, not yet assigned a value and not the private input itself. Equality means equality of every coefficient. Add matching coefficients; multiply by distributing and collecting terms of equal degree. For example, in $\mathbb F_7[X]$,

$$(X+3)(X+5)=X^2+8X+15=X^2+X+1.$$

Reduce coefficients modulo 7, not powers of $X$. The highest nonzero coefficient determines the degree; a nonzero constant has degree zero. Treat the zero polynomial separately, or use the convention $\deg0=-\infty$.

Unlike a field, not every nonzero polynomial in $K[X]$ has an inverse; for example, $1/X$ is not a polynomial. For nonzero polynomials,

$$\deg(fg)=\deg f+\deg g.$$

Thus the product of two nonzero polynomials is nonzero. The ring has **no zero divisors**, a fact used in the root-count theorem below.

#### The extension-field polynomial and the computation polynomial

Section 2 constructed the coefficient field $K$ from remainders modulo an irreducible polynomial $m(T)$. The variable $T$ represents elements of that extension field. A computation polynomial instead uses a separate indeterminate $X$ and belongs to $K[X]$. For example, in $\alpha X^2+X+1$, the relation defined by $m(T)$ applies when calculating the coefficient $\alpha$; it does not replace $X^2$ with $X+1$. Keep these two polynomial roles distinct.

As discussed in Section 2.1, for $g\ne0$ there are unique quotient and remainder polynomials such that

$$f=qg+r,\qquad r=0\ \text{or}\ \deg r<\deg g.$$

When the remainder is zero, $g$ **divides** $f$, written $g\mid f$. For example, in $\mathbb F_7[X]$,

$$X^2+1=(X-1)(X+1)+2.$$

The remainder is nonzero, so $X-1$ does not divide $X^2+1$. In polynomial division, inverses are used for coefficients in the field, not for the polynomial $X-1$ itself.

### 3.2 The basic theorem on the number of roots

The following fundamental fact holds for polynomials over a field:

> **Theorem:** If $f(X) \in K[X]$ is not identically zero and has degree $d$, where $K$ is a field, then $f$ has at most $d$ roots.

This theorem has two roles in the next topics. In the next section, it explains why there can be at most one interpolating polynomial; in Section 4, it helps bound the error probability of checking at a random point. The absence of zero divisors in a field supports the root bound.

In general, take $d+1$ distinct points $(x_0,y_0),\dots,(x_d,y_d)$ and suppose two polynomials $f$ and $g$, each of degree at most $d$, pass through all of them. Passing through the same points means that $f(x_i)=g(x_i)=y_i$ for every $i$. Their difference $h=f-g$ therefore satisfies $h(x_i)=f(x_i)-g(x_i)=y_i-y_i=0$ at all $d+1$ points. Thus $h$ has $d+1$ distinct roots. Since $f$ and $g$ have degree at most $d$, $h$ also has degree at most $d$. The root-count theorem says a nonzero polynomial of degree at most $d$ can have at most $d$ roots. Therefore $h$ must be the zero polynomial, which means $f=g$. This proves that for any degree bound $d$, there is at most one polynomial of degree at most $d$ through the $d+1$ specified points. The root-count theorem alone does not prove existence; the Lagrange formula in the next section constructs such a polynomial.

Figure 03-5 illustrates this general argument with two concrete cases. The left panel uses three points for degree bound 2; the right uses four points for degree bound 3. In both, one more distinct point than the degree bound determines a unique polynomial. The root-count proof above applies to every degree bound $d$.

<PolynomialVisual kind="interpolation" number="5" :en="true" />

### 3.3 Lagrange interpolation

**Lagrange interpolation** is a method for finding the polynomial that passes through specified points with given values.

First, distinguish the number of interpolation points from the degree bound. Assume that all interpolation points have distinct $x$-coordinates. With $n$ points, the standard choice is a degree bound of $n-1$. For a fixed degree bound $d$, the cases are:

| Number of points and degree bound | Existence and uniqueness |
| ---------------------------------- | ------------------------ |
| $n=d+1$                            | For any specified values, exactly one polynomial of degree at most $d$ exists |
| $n<d+1$                            | An interpolating polynomial exists, but the degree bound alone does not make it unique |
| $n>d+1$                            | It exists only if the values fit a polynomial of degree at most $d$; if it exists, it is unique |

Now take the standard case: $d+1$ distinct points $(x_0, y_0), \dots, (x_d, y_d)$ and degree bound $d$. The Lagrange formula constructs a polynomial passing through all the specified values, so it proves existence. Its uniqueness follows from the root-count theorem in Section 3.2.

$$f(X) = \sum_{i=0}^{d} y_i \prod_{j \ne i} \frac{X - x_j}{x_i - x_j}.$$

Each product in the formula is a **Lagrange basis polynomial**. For example, over $\mathbb{F}_7$, take the specified points $x_0=0,x_1=1,x_2=2$. The basis polynomial for $x_0$ is

$$\ell_0(X)=\frac{(X-1)(X-2)}{(0-1)(0-2)}=\frac{(X-1)(X-2)}{2}.$$

Since $2^{-1}=4$ in $\mathbb{F}_7$, we get $\ell_0(0)=1$. The factors $X-1$ and $X-2$ make $\ell_0(1)=\ell_0(2)=0$. Thus this polynomial is 1 at its designated point and 0 at the other specified points. The other basis polynomials are constructed in the same way; multiplying each $\ell_i$ by its target value $y_i$ and adding them gives a polynomial with all the specified values. For example, the points $(0,1),(1,2),(2,5)$ determine $f(X)=X^2+1$. **Given a degree bound and sufficiently many distinct points, coefficients and evaluation values specify the same polynomial.** Arithmetization will turn tables into polynomials; a **polynomial commitment** is a cryptographic commitment that binds its creator to a polynomial and supports proofs of selected evaluation values. Notice why both representations are useful.

The same correspondence has a linear-algebra form using a **Vandermonde matrix**. Write a degree-at-most-two polynomial as $f(X)=a_0+a_1X+a_2X^2$, and collect its coefficients in $c=(a_0,a_1,a_2)^T$. Its values $y=(f(x_0),f(x_1),f(x_2))^T$ at three points are

$$
y=Vc,\qquad V=\begin{pmatrix}1&x_0&x_0^2\\1&x_1&x_1^2\\1&x_2&x_2^2\end{pmatrix}.
$$

Each row of $V$ describes evaluation at one point. Its determinant, a number used to test whether a matrix is invertible, is $(x_1-x_0)(x_2-x_0)(x_2-x_1)$. It is nonzero when the three points are distinct. Therefore $V$ has an inverse and the coefficients can be recovered from the values as $c=V^{-1}y$. Lagrange interpolation expresses this inverse transformation in terms of **basis polynomials**. For more on basis vectors and row reduction, see the [vectors and matrices tutorial](./linear-algebra-tutorial).

For the same three points $(0,1),(1,2),(2,5)$, display the following matrix and inverse over the rationals. Over $\mathbb F_7$, interpret the denominators as multiplicative inverses; the interpolation result is the same.

$$
V=\begin{pmatrix}1&0&0\\1&1&1\\1&2&4\end{pmatrix},\qquad
V^{-1}=\begin{pmatrix}1&0&0\\-\frac32&2&-\frac12\\\frac12&-1&\frac12\end{pmatrix},\qquad
y=\begin{pmatrix}1\\2\\5\end{pmatrix}.
$$

Thus $c=V^{-1}y=(1,0,1)^T$, so $f(X)=1+X^2$. Each column of $V^{-1}$ contains the coefficients of the corresponding Lagrange basis polynomial: multiplying that column by $V$ gives a unit vector (one coordinate is 1 and all others are 0) at its designated point. Hence $c=V^{-1}y$ is the same computation as weighting each basis polynomial by its target value $y_i$ and adding the results.

First view the construction as a curve over the reals. Interpolate $(0,1),(1,2),(2,5)$ with degree at most two. With $\ell_0=(X-1)(X-2)/2$, $\ell_1=-X(X-2)$ and $\ell_2=X(X-1)/2$,

$$f(X)=1\ell_0(X)+2\ell_1(X)+5\ell_2(X)=X^2+1.$$

At each prescribed point exactly one basis is one. Adding the weighted bases gives $X^2+1$. The degree bound is essential: without it, other polynomials can pass through the same prescribed points.



<div class="captioned-table" id="table-03-2" role="group" aria-labelledby="table-caption-03-2">

<p class="table-caption" id="table-caption-03-2"><strong>Table 03-2：Weighted basis and polynomial values at interpolation points</strong></p>

| x | ℓ₀(x) | 2ℓ₁(x) | 5ℓ₂(x) | f(x) |
| --- | --- | --- | --- | --- |
| 0 | 1 | 0 | 0 | 1 |
| 1 | 0 | 2 | 0 | 2 |
| 2 | 0 | 0 | 5 | 5 |

</div>

Now read the same $X^2+1$ over $\mathbb{F}_7$: for example, $f(3)=10\equiv3\pmod7$. Coordinates no longer describe the real curve.

<StudyDiagram id="03-2" number="03-6" :en="true" />

### 3.4 Reed–Solomon codes: codeword definition and error correction {#reed-solomon-code}

Reed–Solomon (RS) codes evaluate a degree-bounded polynomial over a finite field at several points and use the redundant evaluations to recover data when values are changed or missing. A missing value can be recovered by polynomial interpolation when its position is known; a changed value at an unknown position is corrected by checking the received values against the degree bound. First, consider the small example in Figure 03-7.

Evaluate $f(X)=X^2+1$ over $\mathbb F_7$ at $D=(0,1,2,3,4)$. The resulting sequence is $(1,2,5,3,3)$. This polynomial has three coefficients, while five evaluation values are sent, adding redundancy to the original data. A **position** is a coordinate or slot in the sequence where a symbol (a finite-field element) is stored; it is not the symbol itself. The evaluation point $x=2$ corresponds to the third coordinate, whose symbol is $f(2)=5$. In the left panel, that symbol has changed to 1, but the receiver is not told which coordinate changed. Comparing the received sequence with evaluations of degree-at-most-2 polynomials uniquely identifies the original sequence in this example. In the right panel, the second and fourth coordinates, corresponding to $x=1$ and $x=3$, are blank. Since their positions are known, interpolate a degree-at-most-2 polynomial from the three remaining evaluations to recover the missing symbols $f(1)=2$ and $f(3)=3$.

Now define distance for codes in general, independently of Reed–Solomon codes. An **alphabet** is the set from which symbols are drawn. A **code** is a set of symbol sequences of the same length $n$ over a common alphabet, and each sequence in it is a **codeword**. The number of positions where two codewords $u$ and $v$ contain different symbols is their **Hamming distance**:

$$d_H(u,v)=|\{i\in\{1,\ldots,n\}\mid u_i\ne v_i\}|.$$

If a code $C$ contains at least two codewords, its **minimum distance** is the smallest Hamming distance among all pairs of distinct codewords:

$$d(C)=\min_{u,v\in C,\ u\ne v}d_H(u,v).$$

The lower part of Figure 03-7 illustrates these definitions with abstract symbol sequences, separately from the finite-field polynomial example.

<StudyDiagram id="03-12" number="03-7" :en="true" />

The codewords $c_1,c_2,c_3$ in the lower section are length-5 sequences over the alphabet $\{a,b,c\}$. Codewords $c_1$ and $c_2$ differ at positions 2 and 5, so their Hamming distance is 2. The three pairwise distances are 2, 3, and 3. Each edge in the graph represents a codeword pair and is labelled by its Hamming distance. The smallest edge label, 2, is the minimum distance of this code. This abstract code illustrates the general concept and is separate from the RS evaluation example.

In an RS code, each finite-field element is one **symbol**. An **error** is a symbol changed at a position that is not known in advance; an **erasure** is a missing value whose position is known.

For the general definition, let $\mathbb F_q$ be a finite field with $q$ elements, and let $D=(a_1,\ldots,a_n)$ be $n$ distinct evaluation points. For $1\le k\le n\le q$, define the evaluation sequence of a polynomial $f$ of degree less than $k$ by

$$
\mathrm{Enc}_{D,k}(f)=(f(a_1),\ldots,f(a_n))\in\mathbb F_q^n.
$$

The set of all sequences obtained this way is the RS code with parameters $D,k$:

$$
\mathrm{RS}_{D,k}=\{\mathrm{Enc}_{D,k}(f)\mid f\in\mathbb F_q[X],\ \deg f<k\}.
$$

The elements of this RS code are the **codewords**. Each codeword contains $n$ symbols, so $n$ is the code's **length**. The set from which symbols are drawn, here $\mathbb F_q$, is the **alphabet**. A polynomial of degree less than $k$ has $k$ coefficients. Evaluations at $n\ge k$ distinct points determine it uniquely: otherwise the difference of two such polynomials would have degree at most $k-1$ and at least $k$ roots. Thus the codewords form a $k$-dimensional vector space over $\mathbb F_q$; $k$ is the code's **dimension**.

RS code parameters are written $[n,k,d]_q$. Here $n$ is the length, $k$ is the dimension, $d$ is the minimum distance defined above, and $\mathbb F_q$ is the alphabet. For an RS code,

$$d=n-k+1.$$

This formula says that evaluating two distinct polynomials of degree less than $k$ at $n$ distinct points produces sequences that differ in at least $n-k+1$ positions.

More generally, distinct codewords are evaluations of distinct polynomials of degree at most $k-1$. Their difference is nonzero, so by the root-count theorem it can vanish at no more than $k-1$ evaluation points. These roots are exactly the positions where the two sequences agree. Out of $n$ positions, they must therefore differ in at least $n-(k-1)=n-k+1$ positions. Conversely, choose $k-1$ points from $D$ and form a degree-$(k-1)$ polynomial having exactly those roots. Its evaluation vector is nonzero at exactly $n-k+1$ positions, so the lower bound is attained and the minimum distance is exactly $d=n-k+1$.

Minimum distance also explains unique correction. If a received sequence has at most $t$ unknown errors, it is within distance $t$ of the original codeword. If it were also within distance $t$ of a different codeword, those two codewords would be at distance at most $2t$, by the triangle inequality. That contradicts their minimum distance when $2t<d$. Thus the original codeword is the unique candidate. With $e$ erasures at known positions, two candidates that both fit the received symbols could differ only at those $e$ positions. If $e<d$, they cannot be distinct, so up to $d-1$ erasures can be recovered uniquely. This example is a $[5,3,3]_7$ code, so it corrects one error or two erasures. Session 5 develops error-correction capability in more detail.

### 3.5 The mathematical basis for divisibility with roots and vanishing polynomials {#qap-polynomial-prerequisites}

Section 3.2 established that a nonzero polynomial of degree $d$ has at most $d$ roots. Section 3.3 showed how values in a table can be represented by one polynomial, and Section 3.4 treated its evaluations as an RS codeword. Now ask how conditions at several specified points can be expressed as a single algebraic condition. The key is to express roots as polynomial factors.

To connect these ideas, translate roots into divisibility. Division of $f$ by $X-a$ leaves a constant remainder $r$. Substituting $X=a$ gives $r=f(a)$, hence the factor theorem:

$$f(a)=0\quad\Longleftrightarrow\quad (X-a)\mid f(X).$$

For distinct points $a_1,\ldots,a_m$, multiply the corresponding linear factors:

$$D=\{a_1,\ldots,a_m\},\qquad Z_D(X)=\prod_{j=1}^{m}(X-a_j).$$

The equivalence follows from polynomial division. Write the quotient as $Q(X)$ and remainder as $R(X)$:

$$F(X)=Q(X)Z_D(X)+R(X),\qquad R=0\ \text{or}\ \deg R<m.$$

Since $Z_D(a_j)=0$, we have $F(a_j)=R(a_j)$. If $F$ vanishes at all specified points, then $R$ has $m$ distinct roots. But $\deg R<m$, so the root-count theorem forces $R$ to be the zero polynomial. Conversely, if $R=0$, then $F=QZ_D$ and $F(a_j)=0$ for every $j$. Therefore,

$$\forall a\in D:\ F(a)=0\quad\Longleftrightarrow\quad Z_D\mid F\quad\Longleftrightarrow\quad \exists H\in K[X]:F=HZ_D.$$

Call $Z_D$ the **vanishing polynomial**. Distinctness matters: listing point 1 twice does not make $F(1)=0$ imply $(X-1)^2\mid F$. A domain of $m$ distinct points also requires at least $m$ elements in the coefficient field. The quotient notation $K[X]/(Z_D)$ treats polynomials that differ by a multiple of $Z_D$ as equivalent.

For example, let $K=\mathbb F_7$ and $D=\{1,2\}$. Then

$$Z_D=(X-1)(X-2)=X^2+4X+2$$

$$F=X^3+6=(X+3)(X^2+4X+2)=(X+3)Z_D.$$

Thus $F(1)=F(2)=0$, the quotient is $H=X+3$, and the remainder is zero. In contrast, $G=F+1=X^3$ satisfies $G=(X+3)Z_D+1$: its remainder is 1 and $G(1)=G(2)=1$. This example also shows that the remainder is zero exactly when the polynomial vanishes at both specified points.

#### 3.5.1 QAP (Quadratic Arithmetic Program): collecting constraints as divisibility {#qap-divisibility}

Section 1 defined an **arithmetic constraint** as a polynomial equation expressing a gate's input-output relation, and a **candidate assignment** as the tuple of wire values substituted into those equations. Substituting the candidate assignment gives one number for each constraint. This number is its **residual**; the constraint is satisfied when the residual is zero. For example, if the values of the left factor, right factor, and right-hand side of constraint $j$ are $\lambda_j$, $\mu_j$, and $\nu_j$, then its residual is $\rho_j=\lambda_j\mu_j-\nu_j$.

A **QAP (Quadratic Arithmetic Program)** represents arithmetic constraints with polynomials and combines them into one divisibility condition. Assign a distinct evaluation point $a_j$ to the $j$th constraint. Substitute the candidate assignment into that constraint's left factor, right factor, and right-hand side to obtain values $\lambda_j,\mu_j,\nu_j$. For a simple multiplication gate $x\cdot y=t$, these are the values on its left-input wire $x$, right-input wire $y$, and output wire $t$. Figure 03-8 shows this correspondence for a gate with two distinct inputs. In a general constraint, each factor or the right-hand side may be a linear form combining several wire values. Interpolate the left-factor, right-factor, and right-hand-side values across the constraint points to obtain polynomials $A(X),B(X),C(X)$. By interpolation, $A(a_j)=\lambda_j$, $B(a_j)=\mu_j$, and $C(a_j)=\nu_j$. Set $F(X)=A(X)B(X)-C(X)$. Then

$$F(a_j)=A(a_j)B(a_j)-C(a_j)=\lambda_j\mu_j-\nu_j=\rho_j.$$

Thus the **residual polynomial** is a polynomial whose values at the assigned evaluation points encode the numerical residuals of the arithmetic constraints. $F$ need not be the zero polynomial. A valid candidate assignment requires $F(a_j)=0$ at every constraint point. QAP combines these separate conditions into one polynomial divisibility condition; it does not turn the candidate assignment itself into a single polynomial.

Section 2.1 compared two ways to work with remainders: integers modulo a prime $p$, written $\mathbb Z/(p)$, and polynomials modulo an irreducible polynomial $m(X)$, written $K[X]/(m(X))$. Both use a chosen modulus to treat objects through their remainders. QAP uses the same idea, but its moduli are not irreducible polynomials used to construct a finite field. Instead, each constraint point $a_j$ gives a linear polynomial $X-a_j$.

This is the polynomial analogue of the **Chinese remainder theorem** from number theory. The integer theorem combines congruences modulo several pairwise coprime integers into one congruence modulo their product. The same algebraic pattern holds for polynomials: for distinct points $a_j$, the linear polynomials $X-a_j$ are pairwise coprime, so conditions at each point can be combined into one condition modulo their product $Z_D(X)$.

| Integer congruences | Polynomial conditions in QAP |
| --- | --- |
| Individual modulus $p_j$ | Modulus $X-a_j$ for a constraint point |
| Integer $n$ is divisible by each $p_j$ | Residual polynomial $F$ vanishes at each $a_j$, or $F\equiv0\pmod{X-a_j}$ |
| Combined modulus $M=\prod_j p_j$ | Combined modulus $Z_D(X)=\prod_j(X-a_j)$ |
| Check all zero remainders using one condition modulo the product | Check all constraint residuals using $F\equiv0\pmod{Z_D}$ |

The mechanism for combining conditions at several constraint points can also be expressed by the polynomial Chinese remainder theorem as the isomorphism

$$K[X]/(Z_D)\cong\prod_{j=1}^{m}K[X]/(X-a_j)\cong K^m.$$

Thus, $F(a_j)=0$ for every constraint point exactly when the remainder of $F$ modulo the combined modulus $Z_D$ is zero. QAP checks this single **remainder condition for a common modulus**. The polynomial $Z_D$ is not a new arithmetic constraint; it is the modulus that collects the individual constraint points into one check.

Here, a **constraint matrix** means a matrix that collects the coefficients appearing across several arithmetic constraints. In the standard QAP form, constraint $j$ is written as the product of two linear forms equaling a third linear form. A linear form is a weighted sum of candidate-assignment coordinates:

$$\left(\sum_{i=0}^{n-1}a_{j,i}z_i\right)\left(\sum_{i=0}^{n-1}b_{j,i}z_i\right)=\sum_{i=0}^{n-1}c_{j,i}z_i.$$

Here $\mathbf z=(z_0,\ldots,z_{n-1})^T$ is the candidate assignment. The coefficients $a_{j,i}$, $b_{j,i}$, and $c_{j,i}$ belong to the first factor, second factor, and right-hand side, respectively. Stack the coefficient row vectors for each of these three positions across all constraints to form three matrices, $\mathbf A=(a_{j,i})$, $\mathbf B=(b_{j,i})$, and $\mathbf C=(c_{j,i})$. Rows correspond to constraints and columns to assignment coordinates, so each matrix has dimensions $m\times n$. All constraints can then be expressed in one vector equation:

$$ (\mathbf A\mathbf z)\circ(\mathbf B\mathbf z)=\mathbf C\mathbf z,$$

The symbol $\circ$ denotes the **Hadamard product**, which multiplies corresponding vector entries. For example, $(2,5)^T\circ(3,4)^T=(6,20)^T$.

There are three matrices because each constraint in this **standard form** has three coefficient lists: one for the first factor, one for the second factor, and one for the right-hand side. This is not specific to the two gates in Figure 03-9; it is shared by QAP constraints expressed in this form. It does not mean that every arithmetization must use three matrices. A computation that does not fit the form directly may first be split into several constraints by introducing intermediate values.

A **wire** carries an input or an intermediate value through a circuit. The matrix columns correspond to the coordinates of the candidate assignment, which lists the constant and wire values. Figure 03-8 uses a multiplication gate with distinct input wires $x,y$ and output wire $t$ to show which wire value each of the three coefficient rows selects.

<QAPGateWireMapping number="03-8" :en="true" />

In Figure 03-8, the candidate assignment is $\mathbf z=(1,x,y,t)^T=(1,3,5,15)^T$. The multiplication gate $G_1$ imposes $x\cdot y=t$. The coefficient row $\mathbf a_1^T=(0,1,0,0)$ for the left factor selects input wire $x$; $\mathbf b_1^T=(0,0,1,0)$ for the right factor selects input wire $y$; and $\mathbf c_1^T=(0,0,0,1)$ for the right-hand side selects output wire $t$. Thus,

$$ (\mathbf a_1^T\mathbf z)(\mathbf b_1^T\mathbf z)=\mathbf c_1^T\mathbf z $$

represents $3\cdot5=15$ for this assignment. A coefficient 1 selects a coordinate; a 0 leaves it unused in this constraint. Stacking these coefficient rows for all constraints forms the three matrices $\mathbf A,\mathbf B,\mathbf C$. The figure shows the correspondence for one multiplication gate. In the earlier square-and-add-one computation, both inputs of the first gate are the same wire $r_0$, so the rows of $\mathbf A$ and $\mathbf B$ both select the coordinate for $r_0$. The addition condition for the complete computation is also put in standard form and added as another row.

For the complete example, the candidate assignment, including the constant $1$, is the column vector

$$\mathbf z=(1,r_0,r_1,r_2)^T=(1,3,9,10)^T.$$

The three coefficient matrices for this example are

$$\mathbf A=\begin{bmatrix}0&1&0&0\\1&0&1&0\end{bmatrix},\qquad
\mathbf B=\begin{bmatrix}0&1&0&0\\1&0&0&0\end{bmatrix},\qquad
\mathbf C=\begin{bmatrix}0&0&1&0\\0&0&0&1\end{bmatrix}.$$

For example, row 1 of $\mathbf A$ and $\mathbf B$ selects wire $r_0$, while row 1 of $\mathbf C$ selects $r_1$. In row 2, $\mathbf A$ adds the constant $1$ and $r_1$, $\mathbf B$ selects the constant $1$, and $\mathbf C$ selects $r_2$. Multiplying each matrix by the assignment vector returns the three values for every constraint row:

$$\mathbf A\mathbf z=(3,10)^T,\qquad \mathbf B\mathbf z=(3,1)^T,\qquad \mathbf C\mathbf z=(9,10)^T.$$

Applying the Hadamard product defined above gives

$$ (\mathbf A\mathbf z)\circ(\mathbf B\mathbf z)=\mathbf C\mathbf z $$

expresses both constraints, $r_0\cdot r_0=r_1$ and $(r_1+1)\cdot1=r_2$, in one vector equation. In general, $A,B,C$ do not name particular input or output wires; their rows are linear forms that may combine several wire values.

The second row represents an **addition gate** in the original circuit. We write $r_1+1=r_2$ as $(r_1+1)\cdot1=r_2$ to put the constraint into the common form “product of two linear forms equals a linear form.” The factor $1$ is the constant wire already included in $\mathbf z$; this notation does not add a multiplication gate to the original computation.

The preceding $F,G$ example isolates the algebraic idea; Figure 03-9 applies it to the computation from Section 1, placing its two gate conditions at distinct points.

<StudyDiagram id="03-15" number="03-9" :en="true" />

In Figure 03-9, each table row is one arithmetic constraint, and the final column gives its residual after substituting the candidate assignment. Here, $\rho_1=3\cdot3-9=0$ and $\rho_2=10\cdot1-10=0$. Interpolating the values at the constraint points and combining them as $F(X)=A(X)B(X)-C(X)$ gives $F(X)=3X^2+8X+6$. This polynomial is not identically zero, but it evaluates to zero at the constraint points 1 and 2 and is divisible by the vanishing polynomial $Z_D(X)$. The residual polynomial records the residuals at the constraint points.

The figure uses a simple order: substitute $\mathbf z$ into each row's linear forms, then interpolate the resulting values at constraint points $a_j$ to obtain $A(X),B(X),C(X)$. In the standard QAP definition, first interpolate the columns of the constraint matrices to obtain per-wire polynomials $A_i(X),B_i(X),C_i(X)$, then combine them using the assignment coordinates $z_i$:

$$A(X)=\sum_i z_iA_i(X),\qquad B(X)=\sum_i z_iB_i(X),\qquad C(X)=\sum_i z_iC_i(X).$$

The polynomials $A_i(X)$ and so on are not wire values; they record each wire's coefficient in the corresponding linear form across constraints. By linearity of interpolation, combining the columns first and substituting row values first give the same result. Thus at each constraint point $a_j$, $A(a_j)=(\mathbf A\mathbf z)_j$, $B(a_j)=(\mathbf B\mathbf z)_j$, and $C(a_j)=(\mathbf C\mathbf z)_j$.

If each constraint holds, the residual polynomial $F=AB-C$ vanishes at every $a_j$. Thus all constraints hold exactly when

$$AB-C=HZ_D.$$

Here $H$ is the quotient polynomial, not the witness itself. **QAP verification requires the existence of such a polynomial $H$, or equivalently a zero remainder.** If rational functions in $K(X)$ were allowed, one could always write $H=F/Z_D$ for nonzero $Z_D$, so requiring a polynomial quotient is essential.

Two distinctions matter. First, $F\equiv0\pmod{Z_D}$ means zero remainder, not that $F$ is the zero polynomial; $F=X^3+6$ above is nonzero. For $m\ge2$, $Z_D$ factors into linear terms and $K[X]/(Z_D)$ is not a field. This quotient serves a different purpose from constructing a coefficient field using an irreducible polynomial. Second, control degrees. With ordinary interpolation, $\deg A,\deg B,\deg C<m$ and $m\ge2$. A nonzero $F$ has degree at most $2m-2$, so if divisible, its quotient satisfies $\deg H\le m-2$. When $F=0$, take $H=0$. These bounds apply to this interpolation form; modifications such as **blinding** (adding randomness to hide polynomials used in a proof) require revised bounds.

A later random-point test checks whether $F-HZ_D$ is zero for fixed, degree-bounded $F,H$. It must not allow the quotient value to be chosen after seeing the point. Reuse this correspondence in [Session 4's QAP construction](./session-04#_4-1-from-r1cs-to-qap) and the [interpolation and divisibility guide](./terms/polynomials).


### 3.6 IOP: locally querying a fixed message {#iop-fri-overview}

There is a proof framework in which a verifier checks properties of a prover's large message by querying only a few locations instead of reading the entire message. An IOP incorporates these local queries into a multi-round interaction. This section explains IOP's correctness requirements and its use with execution traces; the next section introduces FRI for low-degree testing.

An **IOP (Interactive Oracle Proof)** is an interactive proof in which the prover and verifier exchange messages over several rounds. Here, an **oracle** is a long message fixed by the prover. Instead of receiving the whole message, the verifier can query only selected locations. Fixing each round's message before those queries lets the verifier use a few values to inspect a property of a large table. A **challenge** is a random value chosen by the verifier for a check; a **query** asks for the value at a selected position in the fixed table.

#### 3.6.1 Completeness and soundness required of IOPs and FRI {#iop-fri-completeness-soundness}

Local queries alone do not guarantee a correct proof. An IOP must also satisfy two requirements: accept correct claims and make false claims difficult to accept. The probabilities below are over the verifier's random challenges and query locations.

- **Completeness:** If the claim being checked is true and an honest prover sends the correct oracles, the verifier accepts with high probability. If the completeness error is $\varepsilon_c$, the acceptance probability is at least $1-\varepsilon_c$.
- **Soundness:** If the claim is false, then for any cheating prover and any oracles it sends, the verifier's acceptance probability is bounded by a small value. This upper bound is the **soundness error** $\varepsilon_s$.

In an IOP, an oracle being tested must be fixed before the verifier chooses the randomness used to test it. If a prover could change table entries after seeing the query locations, it could tailor just those answers and soundness would fail. Thus, in each round, the prover fixes the message before the verifier chooses the random challenge or query locations for that message.

FRI is an IOP that performs a **proximity test**. It tests whether a candidate table is close to a Reed–Solomon codeword, that is, an evaluation table of a low-degree polynomial; it does not itself test the execution trace's transition constraints. If the candidate table is an actual low-degree evaluation table, the honest prover's folded tables satisfy the folding relations and are accepted by completeness. If the candidate table is farther than the chosen proximity threshold from every low-degree evaluation table, soundness bounds the probability that a cheating prover can make it accepted by the soundness error. For a table between the exact-codeword case and the “far” threshold, these two requirements alone may not determine the acceptance result. To prove that a computation is correct, the protocol must also check separately that its execution trace satisfies the step-by-step constraints.

#### 3.6.2 Inspecting an execution trace as an oracle {#iop-execution-trace}

For this session's motivating example, think of the oracle as the general computation's **execution trace** from Section 1, or an evaluation table obtained by encoding that trace as a polynomial. An execution trace records the state at each computation step. Given the public input and output, we want to check that the initial state matches the input, each step follows the program's transition rule, and the final state matches the output. Reading every step of a large computation is costly, so we use an IOP to query only selected entries of a trace-derived table. Reading a few entries of a raw table is not enough by itself to verify the whole computation; an encoding of the constraints and consistency checks are also needed. FRI, introduced next, tests whether a table is close to evaluations of a low-degree polynomial. It does not by itself check the computation's transition rules.

Figure 03-10 illustrates a **public-coin** IOP using a trace-derived evaluation table. A query is not a request for the prover to send a new message; it is the verifier's local read from a fixed oracle. The figure does not decide whether the table came from a low-degree polynomial. The next section explains how a few queries can test that property.

<StudyDiagram id="03-13" number="03-10" :en="true" />

### 3.7 FRI: proximity testing for low-degree polynomial evaluation tables {#fri-proximity-testing}

FRI stands for **Fast Reed–Solomon IOP of Proximity**. It is a protocol that uses interaction and oracle queries to test closeness to Reed–Solomon codewords. To make the meaning of “closeness” precise, first define a **low-degree polynomial evaluation table**. Let $K$ be the coefficient field, let $D\subseteq K$ be a set of distinct evaluation points, and assume $|D|>d$. For a polynomial $f(X)\in K[X]$ of degree less than $d$, the column of values $(f(x))_{x\in D}$ is a low-degree polynomial evaluation table. The set of all such tables is

$$\mathcal C_{D,d}=\{(f(x))_{x\in D}: f\in K[X],\ \deg f<d\}.$$

This is precisely the set of codewords in the Reed–Solomon code from Section 3.4. Thus a low-degree polynomial evaluation table is not just any list of values: it is obtained by evaluating one polynomial with the required degree bound at every point of $D$.

A candidate table $t=(t_x)_{x\in D}$ sent by the prover need not belong to this set. We measure its difference from a low-degree evaluation table by the number of positions at which their entries disagree. The **Hamming distance** between tables $t$ and $u$ is $d_H(t,u)=|\{x\in D:t_x\ne u_x\}|$. Define the **relative distance** from $t$ to $\mathcal C_{D,d}$ by

$$\Delta(t,\mathcal C_{D,d})=\min_{u\in\mathcal C_{D,d}}\frac{d_H(t,u)}{|D|}.$$

In other words, relative distance is the fraction of entries that differ from the closest low-degree polynomial evaluation table.

To make the scale concrete, let $D$ be a 1024-point evaluation domain over a finite field that supports FRI; for example, $D$ can be a multiplicative subgroup of order 1024 in $\mathbb F_{12289}$. Consider polynomials of degree at most 255. The set of their evaluation tables is $\mathcal C_{D,256}$. This Reed–Solomon code has length 1024, dimension 256, and minimum distance $1024-256+1=769$. Thus any two distinct low-degree evaluation tables differ in at least 769 positions.

Let $c$ be one valid evaluation table. The prover's candidate table $t$ assigns one value to each of the 1024 points in $D$; suppose it differs from $c$ at just 32 positions. Then $d_H(t,c)=32$. Any other valid evaluation table $u$ differs from $c$ in at least 769 positions, so the triangle inequality gives $d_H(t,u)\ge769-32=737$. Therefore $c$ is the closest table, and

$$\Delta(t,\mathcal C_{D,256})=\frac{32}{1024}=\frac{1}{32}\approx3.125\%.$$

The candidate is about 3.1% of its positions away from a degree-at-most-255 evaluation table. In contrast, if $t$ differs from $c$ at 384 positions, then every other valid table $u$ differs from $t$ in at least $769-384=385$ positions. So $c$ remains the closest table and the relative distance is $384/1024=3/8=37.5\%$. If we set the relative-distance threshold to $\varepsilon=1/16=6.25\%$, the first table is within the threshold by the distance definition, while the second is far beyond it.

The verifier does not possess a particular polynomial $f$ or its evaluation table $c$. If $\Delta(t,\mathcal C_{D,d})\le\varepsilon$, then $t$ is said to be within relative distance $\varepsilon$ of such a table. The verifier needs to test whether the prover's table $t$ is close to **some** evaluation table of a polynomial of degree at most 255. Therefore it cannot directly compare $t$ with a known correct table. In FRI, after the candidate table is fixed, random challenges are used to fold the evaluation tables, and a small number of queried positions check consistency between successive tables. The following subsection and Session 6 work through the folding and query checks.

A **proximity test** checks this kind of closeness without reading the entire table. The verifier queries a small number of randomly chosen locations and decides probabilistically whether the candidate table is close to one with the required property. FRI (Fast Reed–Solomon Interactive Oracle Proof of Proximity) is an IOP that tests proximity to Reed–Solomon codewords, that is, evaluation tables of low-degree polynomials. FRI does not reconstruct the closest polynomial; it tests the claim that the candidate table is within a specified distance of one.

Starting with degree bound 255 in this example, each fold reduces both the table size and the degree bound: $1024\to512\to256\to128\to64\to32\to16\to8\to4$, and $255\to127\to63\to31\to15\to7\to3\to1\to0$. The final table has four points, and the verifier can check whether it is the evaluation table of a degree-zero, or constant, polynomial. Instead of reading all 1024 entries, the verifier checks folding consistency at a small number of randomly selected positions. Figure 03-11 shows this interaction. The relative-distance example alone does not guarantee that FRI accepts a candidate table. FRI has completeness for valid low-degree evaluation tables and soundness that rejects tables beyond the specified proximity threshold with high probability. The soundness error depends on protocol parameters such as the query count. Session 6 covers the complete protocol checks.

<StudyDiagram id="03-14" number="03-11" :en="true" />

FRI's evaluation tables and challenges use finite-field arithmetic. Some constructions choose challenges or evaluation points from an **extension field**, which has more elements than the base field. Here, the **evaluation domain** is the set $D$ of input points at which the polynomial is evaluated. A larger challenge set can help reduce the chance that a false relation passes by coincidence; this connects to the Schwartz–Zippel bound in Section 4.2. FRI does not require an extension field: the field and evaluation domain depend on the protocol's security and efficiency choices.

#### 3.7.1 Folding: reducing an evaluation table in FRI {#fri-polynomial-folding}

The previous section introduced FRI as an IOP that tests the proximity of a candidate table to low-degree polynomial evaluation tables. Here we focus on the **folding** operation that reduces the table. It combines the values at $x$ and $-x$ using a challenge $\alpha$ and places one resulting value at $x^2$. Equations and a numerical example make this operation concrete.

FRI repeats folding, so both the evaluation-table size and the degree bound shrink at each stage. Figure 03-12 illustrates a sequence in which the table size decreases from 64 to 4 and the degree bound from 16 to 1, halving at each round. These counts illustrate the progression; they are not fixed parameters for every FRI implementation.

<StudyDiagram id="03-11" number="03-12" :en="true" />

Folding does not mean arbitrarily discarding half the table, and it is different from convolution in signal processing. Nor does the ability to compute a folded table prove that the original table came from a low-degree polynomial. This section explains the operation itself; Session 6 covers the complete FRI protocol, including post-commitment challenges, query consistency checks, and the final degree test.

In $K[X]$, separate coefficients by the parity of their exponents. For example,

$$f(X)=3+2X+5X^2+X^3=(3+5X^2)+X(2+X^2).$$

Writing $Y=X^2$ gives $f_{\mathrm{even}}(Y)=3+5Y$ and $f_{\mathrm{odd}}(Y)=2+Y$. Generally, $\deg f<2m$ implies that both parts have degree below $m$. This decomposition is unique. It is not reduction modulo $X^2$: the higher-degree information is retained in the new variable $Y$.

Can we do this using only evaluations, without knowing the coefficients? If the characteristic is not 2 and $x\ne0$, then

$$f_{\mathrm{even}}(x^2)=\frac{f(x)+f(-x)}2,\qquad
f_{\mathrm{odd}}(x^2)=\frac{f(x)-f(-x)}{2x}.$$

Division uses inverses in the coefficient field $K$. For a challenge $\alpha\in K$, define

$$\operatorname{Fold}_{\alpha}[f](x^2)
=\frac{f(x)+f(-x)}2+\alpha\frac{f(x)-f(-x)}{2x}.$$

For a low-degree input polynomial, this is the evaluation table of $f_{\mathrm{even}}(Y)+\alpha f_{\mathrm{odd}}(Y)$, with half the degree bound. Replacing $x$ by $-x$ gives the same value.

Figure 03-13 summarizes this correspondence: two values in the original table yield the even and odd parts, which are combined with the challenge to form the next table.

<StudyDiagram id="03-8" number="03-13" :en="true" />

Figure 03-13 separates the before-and-after evaluation tables into two scatter plots. The left shows the eight original entries $(x,f(x))$; the right shows the four folded entries $(Y,f'(Y))$, with horizontal coordinates $x$ and $Y=x^2$, respectively. Two circles with the same number and color on the left form one pair and correspond to the square with that number and color on the right. The summary above the plots shows the number of evaluation points shrinking from 8 to 4 and the degree bound changing from less than 4 to less than 2. Coordinates use integer representatives from 0 to 16 for elements of $\mathbb F_{17}$, and arithmetic is modulo 17. These are finite-field values, so the points are not connected like a real-number graph. Table 03-3 works through all four pairs. For pair 2, $(x,-x)=(2,15)$, the values $f(2)=1$ and $f(15)=11$ give 6 for both the even and odd parts; the new value at $Y=4$ is $f'(4)=6+2\cdot6=1$.

In the table, let $E=f_{\mathrm{even}}(Y)$ and $O=f_{\mathrm{odd}}(Y)$. The last column is $E+2O$; every value is reduced modulo 17.

<div class="captioned-table" id="table-03-3" role="group" aria-labelledby="table-caption-03-3">

<p class="table-caption" id="table-caption-03-3"><strong>Table 03-3: Folding calculations in F₁₇ (α=2)</strong></p>

| Pair $(x,-x)$ | $Y=x^2$ | $f(x)$ | $f(-x)$ | $E$ | $O$ | $E+2O=f'(Y)$ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| $(1,16)$ | 1 | 11 | 5 | 8 | 3 | 14 |
| $(2,15)$ | 4 | 1 | 11 | 6 | 6 | 1 |
| $(4,13)$ | 16 | 2 | 11 | 15 | 1 | 0 |
| $(8,9)$ | 13 | 1 | 16 | 0 | 15 | 13 |

</div>

Choose a domain $D$ excluding zero and closed under negation. Squaring maps each pair $\{x,-x\}$ to one point, so $D'=\{x^2:x\in D\}$ has half as many elements. The order-eight multiplicative subgroup $\{1,2,4,8,16,15,13,9\}$ of $\mathbb F_{17}$ squares to $\{1,4,16,13\}$ and then to $\{1,16\}$.

**Being able to fold a table does not establish that the original table has low degree.** The formula also works on arbitrary tables. FRI fixes each table before choosing a random challenge, then checks consistency between layers and the final degree condition. See the [worked example in Session 6](./session-06.md#fri-worked-example).

The field $\mathbb F_8$ in [Section 2.2](#extension-field-construction) has characteristic 2, where $x=-x$ and $2=0$, so these divisions are unavailable. This discussion concerns multiplicative folding in odd characteristic; characteristic-two constructions require a different treatment, using additive evaluation domains.


---

## 4. The Schwartz–Zippel lemma

### 4.1 Motivation: how can we check polynomial identities?

Suppose we want to check whether $f(X)$ and $g(X)$ are the same polynomial. Comparing all coefficients works, but can itself burden the verifier for a polynomial encoding a large computation. The goal is to establish equality, not to read coefficients. Can we reduce the number of evaluation points we inspect?

**Question:** Can we determine identity with high probability by evaluating at just one random point, without inspecting the entire polynomial?

Here, **identity** means equality as polynomials, including all coefficients, not merely equal values at one chosen input. For example, compare $f(X)=X^2+1$ and $g(X)=4X-2$. Comparing coefficients immediately shows that they differ: $f$ is quadratic and $g$ is linear. But when a large polynomial is represented by its coefficient list, reading the whole list takes work proportional to its length. Instead, form their difference:

$$h(X)=f(X)-g(X)=X^2-4X+3=(X-1)(X-3).$$

At $X=1$ or $X=3$, the difference is zero, so a test at either point misses the fact that the polynomials differ. At $X=0$, however, $h(0)=3$, and one evaluation detects the mismatch. Thus $h(r)\ne0$ proves that the polynomials differ, while $h(r)=0$ alone does not prove identity.

<StudyDiagram id="03-9" number="03-14" :en="true" />

Figure 03-14 shows the two graphs crossing at $x=1$ and $x=3$, while their values differ at $x=0$. The real-number plot is only an intuition for why agreement at one point does not establish polynomial identity. The Schwartz–Zippel probability bound is derived from the number of roots over a finite field, not from this real graph.

The polynomials in the diagram must be fixed before the test point is chosen. Otherwise, a prover that sees the point could select a polynomial having that point as a root. Section 4.2 shows that for a fixed polynomial of degree at most $d$, the chance of such an accidental zero at a random point is at most $d/|S|$.

### 4.2 Statement of the lemma: the multivariate version

> **Schwartz–Zippel lemma:** Let $f(X_1, \dots, X_n) \in \mathbb{F}[X_1, \dots, X_n]$ be a polynomial that is not identically zero, with total degree $d$. If the values of the variables are chosen independently (each choice does not affect the others) and uniformly (each element has the same chance) from a nonempty finite set $S \subseteq \mathbb{F}$, then
> $$\Pr[f(r_1, \dots, r_n) = 0] \le \frac{d}{|S|}.$$

For one variable, $n=1$, this is exactly the fact from Section 3.2 that a polynomial has at most $d$ roots. The multivariate version extends it inductively. Sketch the proof in class by induction on $n$.
For the original sources of the lemma, see Schwartz [1] and Zippel [2].

### 4.3 What the lemma tells us

To compare two polynomials, take $h=f-g$. If they differ, $h$ is nonzero, so accidental zero evaluation has probability at most $d/|S|$. Sample coordinates independently and uniformly from $S$. The sampling set must be large enough relative to degree; if the current field is too small, consider an extension field. Independent repetition also helps when the one-test miss probability is below 1.

What becomes small here is the number of points checked. Computing an evaluation is not automatically cheap. The argument also fails if polynomials can be chosen after seeing the test point. A proof system must fix them first and authenticate the required evaluations.

Figure 03-14 introduced this example as a graph. Here, Figure 03-15 and Table 03-4 count the candidate points where the difference is zero. Figure 03-16 then extends the picture to multiple variables, where zeros can form a grid rather than a set of at most $d$ points.

<PolynomialVisual kind="testing" number="15" :en="true" />



<div class="captioned-table" id="table-03-4" role="group" aria-labelledby="table-caption-03-4">

<p class="table-caption" id="table-caption-03-4"><strong>Table 03-4：Candidate test points and values of the difference polynomial</strong></p>

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| h(x) | 3 | 0 | -1 | 0 | 3 | 8 | 15 |

</div>

<div class="captioned-table" id="table-03-5" role="group" aria-labelledby="table-caption-03-5">

<p class="table-caption" id="table-caption-03-5"><strong>Table 03-5：A larger sample set lowers the false-acceptance bound</strong></p>

| Condition | Upper bound on a false zero result |
| --- | --- |
| &#124;S&#124; = 7 | 28.57% |
| &#124;S&#124; = 17 | 11.76% |
| &#124;S&#124; = 31 | 6.45% |

</div>

Schwartz–Zippel bounds for a fixed nonzero polynomial of total degree d=2, with independent uniform coordinates. These are theoretical bounds, not measurements; the polynomial is fixed before sampling.

### 4.4 The complexity-theoretic significance

#### 4.4.1 Polynomial identity testing (PIT)

As an algorithm, choose a random point $r$ and answer “identically zero” exactly when $h(r)=0$. This is the **polynomial identity testing** problem (**PIT**).

If $h$ is the zero polynomial, every sample gives the right answer. If it is nonzero, the answer can be wrong only when the sample happens to be a root; the Schwartz–Zippel lemma bounds that probability. Thus, for the question “Is $h$ identically zero?”, the algorithm can answer Yes incorrectly only on a No instance.

#### 4.4.2 Complexity classes and proof systems

If we reverse the question to “Is $h$ nonzero?”, the error direction reverses: the algorithm can answer No incorrectly only on a Yes instance.

Randomized polynomial-time decision algorithms with these one-sided error directions are called **coRP** (the complement of RP; for this question, “Is $h$ identically zero?”) and **RP** (**Randomized Polynomial time**; here, “Is $h$ nonzero?”), respectively. **BPP** (**Bounded-error Probabilistic Polynomial time**) allows bounded error on either answer, for example at most $1/3$. “Polynomial time” is measured against the input description length, not just the polynomial's degree. With an efficiently evaluable representation and a suitable sampling space, PIT for identity is in coRP, and coRP is contained in BPP. The direction of error is what connects this analysis to soundness.

Here, a **PCP (Probabilistically Checkable Proof)** is a proof format in which a verifier checks correctness by reading only a few randomly selected locations instead of the entire proof. The IOP defined earlier combines this partial-query approach with interaction over several rounds. The Schwartz–Zippel lemma provides **the mathematical foundation for polynomial identity tests used in PCPs and IOPs**. In many SNARKs (Succinct Non-interactive Arguments of Knowledge, proof systems with short proofs that can be checked without interaction) and STARKs (Scalable Transparent Arguments of Knowledge, proof systems designed to scale without a secret trusted setup), the prover asserts that a polynomial relation holds. Rather than checking the entire relation, the verifier checks evaluations at random points, or random linear combinations (sums formed using random coefficients). The Schwartz–Zippel lemma justifies checking at random points without examining the whole object.

*(We will study concrete applications in the later sessions of Act II on FRI and PCPs/IOPs. Today we first establish why this technique supports soundness.)*

---

::: tip Connection to PLONK: finite fields, interpolation and random checks
PLONK (the proof system studied in Session 12) places gate values at points in a finite-field domain $H$ and interpolates each column as a polynomial. This $H$ represents circuit rows; it is distinct in role from the set used to sample soundness challenges. For copy constraints, the prover commits to the witness columns first, then random challenges mix values with position labels. Session 12 bounds the chance of accidental equality for a false relation using polynomial degree. See [Session 12's gate constraints](./session-12#_2-2-the-basic-constraint) and [permutation argument](./session-12#_3-2-the-idea-behind-the-permutation-argument), keeping the evaluation domain distinct from challenge points.
:::

## 5. Understanding the sampling set S and its error probability {#_5-exercises-concrete-examples-of-identity-testing}

Before turning to exercises, work through what changes when we vary the sampling set $S$. The coefficient field $\mathbb{F}$ and the set $S$ of candidate test points have different roles.

### 5.1 S is the set of candidate test points

$S$ is a nonempty finite subset of $\mathbb{F}$. It may be the whole field or just some elements; it need not itself be a field or subgroup. For one variable, choose uniform $r\in S$. For multiple variables, choose each coordinate independently and uniformly from $S$. Fix both $S$ and the polynomial before sampling.

For example, in $\mathbb{F}_{101}$ we may choose $S=\{0,1,\ldots,9\}$. Polynomial arithmetic remains **modulo 101**, not modulo 10. The field contains only 101 distinct elements: listing integers from 0 through 201 does not create 202 distinct test points, because values repeat modulo 101.

### 5.2 How does a larger set change the bound?

Compare Section 4's $f(X)=X^2+1$ and $g(X)=4X-2$, now over $\mathbb{F}_{101}$. Their difference is

$$h(X)=f(X)-g(X)=(X-1)(X-3).$$

It has degree 2 and exactly two roots, 1 and 3. The test incorrectly reports equality precisely when $r$ hits a root. Its **actual error probability** is therefore

$$\Pr[h(r)=0]=\frac{|S\cap\{1,3\}|}{|S|}.$$

Without knowing the roots, a degree bound $d$ gives the **error upper bound**

$$\Pr[h(r)=0]\le\min\left(1,\frac{d}{|S|}\right).$$

A probability cannot exceed 1. When $d/|S|\ge1$, the lemma supplies no useful small-error guarantee.

<div class="captioned-table" id="table-03-6" role="group" aria-labelledby="table-caption-03-6">

<p class="table-caption" id="table-caption-03-6"><strong>Table 03-6：Sampling sets and error probabilities for a quadratic polynomial</strong></p>

| Sampling set $S\subseteq\mathbb{F}_{101}$ | $\lvert S\rvert$ | Roots in $S$ | Actual error probability | Degree-2 upper bound |
| --- | --- | --- | --- | --- |
| $\{1,3\}$ | 2 | 2 | $1$ (100%) | $1$ |
| $\{0,1,2,3\}$ | 4 | 2 | $1/2$ (50%) | $1/2$ |
| $\{4,5,6,7\}$ | 4 | 0 | $0$ | $1/2$ |
| $\{0,1,\ldots,9\}$ | 10 | 2 | $1/5$ (20%) | $1/5$ |
| $\{0,1,\ldots,99\}$ | 100 | 2 | $1/50$ (2%) | $1/50$ |
| $\mathbb{F}_{101}$ | 101 | 2 | $2/101$ (about 1.98%) | $2/101$ |

</div>

Even two sets of size 4 can have different actual probabilities. **$d/|S|$ is not always the actual error probability.** With degree fixed, enlarging the set lowers the upper bound, but switching to an arbitrary different set need not monotonically lower the actual probability. A proof system cannot rely on knowing and avoiding the roots of a dishonest polynomial, so it uses a bound independent of their locations.

### 5.2.1 Sampling 100,000 times in Ruby {#sampling-experiment-data}

The table above gives **exact probabilities**, calculated by counting roots. We can also simulate the same experiment in Ruby and compare the **observed frequencies** from a finite sample. On each trial, choose one $r$ uniformly from $S$. If $h(r)=0$, count it as a false match: two different polynomials were treated as equal. The table reports 100,000 trials for each set.

<div class="captioned-table" id="table-03-7" role="group" aria-labelledby="table-caption-03-7">

<p class="table-caption" id="table-caption-03-7"><strong>Table 03-7：Observed frequencies and exact probabilities in a seeded Ruby experiment</strong></p>

| Sampling set $S$ | Trials | False matches | Observed frequency | Exact probability |
| --- | ---: | ---: | ---: | ---: |
| $\{1,3\}$ | 100,000 | 100,000 | 100% | 100% |
| $\{0,1,2,3\}$ | 100,000 | 50,065 | 50.065% | 50% |
| $\{4,5,6,7\}$ | 100,000 | 0 | 0% | 0% |
| $\{0,1,\ldots,9\}$ | 100,000 | 19,916 | 19.916% | 20% |
| $\{0,1,\ldots,99\}$ | 100,000 | 2,035 | 2.035% | 2% |
| $\mathbb{F}_{101}$ | 100,000 | 1,964 | 1.964% | $2/101\approx1.980\%$ |

</div>

For example, with $\{0,1,\ldots,99\}$ the exact probability is $2/100=2\%$, while the simulation observed about 2.035%. A finite run of 100,000 trials need not match the exact probability. For $\{4,5,6,7\}$, which contains neither root, this polynomial is never missed; both the observed and exact rates are 0%. However, the degree-only upper bound is 50%, as shown in Table 03-6. That bound still applies when the root locations are unknown. **The observed frequencies illustrate this example; they do not replace the guarantee in the Schwartz–Zippel lemma.**

Table 03-7 is simulation output from the code on this page, not external observational data. Use Ruby 4.0.x to reproduce it. The displayed values were generated with Ruby 4.0.5 (revision 64336ffd0e) [6], seed 20_261_203, and 100,000 trials for each set. The sets are processed in table order.

```ruby
sets = [
  ["{1,3}", [1, 3]],
  ["{0,1,2,3}", [0, 1, 2, 3]],
  ["{4,5,6,7}", [4, 5, 6, 7]],
  ["{0,...,9}", (0...10).to_a],
  ["{0,...,99}", (0...100).to_a],
  ["F101", (0..100).to_a]
]

rng = Random.new(20_261_203)
trials = 100_000

sets.each do |label, points|
  misses = trials.times.count do
    r = points[rng.rand(points.length)]
    ((r - 1) * (r - 3)) % 101 == 0
  end
  rate = 100.0 * misses / trials
  puts format("%-12s %6d/%d  %.4f%%", label, misses, trials, rate)
end
```

### 5.3 Required set size and repeated tests

To guarantee one-test error at most $\varepsilon$, it suffices that

$$|S|\ge\frac{d}{\varepsilon}.$$

For $d=2$ and a target of 1%, this requires at least 200 distinct candidates. The field $\mathbb{F}_{101}$ cannot supply them.

An alternative is to **test the same fixed polynomial at fresh independent points**. Report inequality if any evaluation is nonzero; report equality only if every evaluation is zero. If one-test error is bounded by $\rho<1$, the probability of missing the difference in all $k$ tests is at most $\rho^k$.

For $S=\{0,1,\ldots,15\}\subset\mathbb{F}_{101}$ and $d=2$, the bound is $1/8$ for one test, $1/64$ (about 1.56%) for two, $1/512$ (about 0.195%) for three, and $2^{-42}$ for fourteen. Re-evaluating the same point does not help. The polynomial must not be changed between tests. This argument concerns testing a fixed polynomial; Session 6 separately examines conditions for repetition of interactive proofs more generally.

### 5.4 Repetition cannot always compensate for a small field

With $S=\{1,3\}$ in Table 03-6, every test misses the difference, however often it is repeated. Sampling the entire field need not fix the problem either. The formal polynomial

$$u(X)=X^{101}-X$$

over $\mathbb{F}_{101}$ is nonzero, yet $u(a)=0$ for every element of that field. Its degree is 101 and the set size is 101, giving the uninformative bound 1. **Equality of formal polynomials differs from equality of their values on a finite set.**

One solution is to embed the coefficients naturally into an extension field of the same characteristic and use more candidate points. The field $\mathbb{F}_{101^2}$ has 10201 elements. Testing $u$ over that field gives upper bound $101/10201=1/101$; for the earlier quadratic the bound is $2/10201$. The polynomial remains fixed before sampling. Extension-field arithmetic has implementation and computational costs, so choose the sampling space together with the number of repetitions.

### 5.5 Why use a subset rather than the whole field?

The lemma does not require $S$ to be closed under addition or multiplication. Subject to the required error bound, choose a set that is easy to sample uniformly or compatible with other checks. For instance, a set of $2^b$ distinct elements in a sufficiently large prime field admits a one-to-one correspondence with uniform $b$-bit strings. But shrinking the set worsens $d/|S|$, so sampling convenience alone is insufficient justification.

A domain chosen for fast polynomial evaluation need not be the same set used to sample soundness challenges. For example, let $Z_D(X)=\prod_{a\in D}(X-a)$ vanish on a constraint domain $D$. Even if two polynomials differ by a nonzero multiple $Z_D(X)H(X)$, sampling only inside $D$ cannot detect that difference. Keep these roles separate when reading the QAP identities in Session 4.

First choose a degree bound $d$ and acceptable error $\varepsilon$, then select the field, sampling set, and number of independent tests. Finally check that the polynomial is fixed before sampling, sampling is uniform, and evaluations are authentic. With these points understood, vary the sets in Table 03-6 and calculate both the bound and the actual probability as an exercise.

### 5.6 Measuring complexity: query count is not running time

Let $h=f-g$ have $n$ variables and total degree at most $d\ge1$. Write $m=|S|>d$ and let $k$ be the number of independent tests. Each test samples $n$ coordinates and evaluates $h$ once; it does not enumerate the $m^n$ points of $S^n$.

In the **field-operation model**, count each field addition or multiplication as one operation. If one evaluation costs $C_{\mathrm{eval}}$ operations, $k$ tests cost $O(kC_{\mathrm{eval}})$ field operations. The representation matters:

- **A univariate coefficient list:** Horner's rule evaluates a polynomial by nesting additions and multiplications in the form $a_0+X(a_1+X(\cdots+Xa_d))$. It evaluates a degree-$d$ polynomial in $O(d)$ field operations, giving $O(kd)$ for the tests. Direct coefficient comparison also takes $O(d)$ operations when the lists are already available; random testing is not automatically faster.
- **An arithmetic circuit:** With $L$ addition, subtraction, and multiplication gates, evaluating every gate once costs $O(L)$ field operations, or $O(kL)$ for $k$ points. The benefit is avoiding expansion of a compact multivariate expression into a potentially enormous list of monomials.
- **Oracle access to values:** There are $k$ queries. This does not include the cost of computing the values or authenticating values supplied by a prover. Polynomial commitments introduce additional costs that must be counted separately.

For **bit complexity**, an element of $\mathbb{F}_q$ requires $\Theta(\log_2 q)$ bits. If $A(q)$ bounds the bit cost of a field operation, evaluation costs $O(kC_{\mathrm{eval}}A(q))$, plus sampling and point-generation costs. Enlarging the field can increase this cost even if the operation count is unchanged. For example, represent $\mathbb{F}_{p^t}$ modulo a fixed irreducible polynomial. Ordinary coefficient multiplication and reduction use $O(t^2)$ base-field operations per extension-field multiplication. This count excludes constructing the field or finding its defining irreducible polynomial.

### 5.7 Trading randomness against error

Assume the elements of $S$ can be generated efficiently. If $m=2^b$, sampling one coordinate uniformly uses exactly $b$ independent random bits, so $k$ tests in $n$ variables use $knb$ bits. For general $m$, generate a $\lceil\log_2 m\rceil$-bit integer and reject it if it is at least $m$. This uses an expected $O(\log m)$ bits per coordinate. Simply reducing a random integer modulo $m$ can introduce bias. If $S$ is supplied as an explicit list, reading and storing that list also has a cost.

For target error $2^{-\lambda}$ and $m>d$, it suffices that

$$\left(\frac{d}{m}\right)^k\le 2^{-\lambda},\qquad k\ge\left\lceil\frac{\lambda}{\log_2(m/d)}\right\rceil.$$

Choose the smallest power-of-two set size with $m\ge2d$. Then $k=\lambda$ tests suffice, using $O(\lambda L)$ field operations for circuit evaluation and $O(\lambda n\log(d+1))$ random bits. Alternatively, one test suffices with $m\ge d2^\lambda$. If points are generated from indices, there is no need to store or enumerate this enormous set: randomness costs only $O(n(\log(d+1)+\lambda))$ bits. However, the field must contain enough distinct elements, and evaluation must take place in that field.

For the quadratic example in Section 5.3, compare two ways to reach error at most $2^{-40}$:

- Use 16 points in $\mathbb{F}_{101}$. Fourteen evaluations give the bound $2^{-42}$ and use $14\times4=56$ random bits in one variable.
- Use $2^{41}$ points for a single evaluation. The bound is $2/2^{41}=2^{-40}$ and sampling uses 41 random bits. This set cannot fit in $\mathbb{F}_{101}$. Since $101^7>2^{41}$, for example, an injective mapping from indices into $\mathbb{F}_{101^7}$ supplies enough points, at the cost of extension-field arithmetic and element generation.

The first approach evaluates repeatedly in a small field; the second evaluates once in a larger field. Saving 15 random bits does not by itself make the second faster. Compare evaluation count, bit cost per field operation, and field preparation together. These are error bounds for this test alone, not security guarantees for an entire proof system.

### 5.8 Implementation assumptions behind the complexity classification

The coRP classification in Section 4.4.2 assumes that field arithmetic and sampling are efficient, and that the polynomial representation supports efficient evaluation. For example, a sufficiently large field and an efficiently generated power-of-two sampling set avoid the variable running time of rejection sampling.

For arithmetic-circuit inputs, running time is measured against the **input length, including the circuit description**, not just the polynomial's degree. A circuit with $L$ binary multiplication gates can reach degree $2^L$ through repeated squaring, but the degree bound takes only $O(L)$ bits to write. Evaluating the circuit directly over a suitable finite field avoids constructing the expanded coefficient list. A **black box**, whose internal computation is hidden and can be accessed only by querying inputs and receiving outputs, may take more than polynomial time even when the number of queries is small. Field arithmetic and random-point generation must also take polynomial time in the input length.

Schwartz–Zippel bounds the error probability; a complexity analysis must also count **the input representation, evaluation method, field operations, and random-point generation**. See Anup Rao's lecture notes in the references for arithmetic-circuit PIT.

---

## Recap and next session

Today we studied fields and polynomials as tools for later checks. Review which property enabled which operation through the following points.

- The basics of finite fields $\mathbb{F}_p$ and polynomial rings $\mathbb{F}_p[X]$, and the correspondence between coefficient and evaluation representations through Lagrange interpolation.
- The Schwartz–Zippel lemma: polynomial identities can be tested probabilistically at one random point without inspecting the entire polynomial.
- The lemma's role as the theoretical basis of polynomial identity testing, widely used in PCPs and IOPs.

In Session 4, we begin concrete arithmetization techniques: R1CS (Rank-1 Constraint System, representing computation with constraints on products of linear forms, which are sums of variables multiplied by coefficients), QAP (Quadratic Arithmetic Program, collecting constraints into polynomial divisibility), and AIR (Algebraic Intermediate Representation, representing computation as a trace table with polynomial constraints on state transitions). We will also connect them to circuit complexity through the Cook–Levin theorem and examine why this translation is theoretically justified from a complexity-theoretic perspective.

---

## References and further reading

[1] Schwartz, J. T., “[Fast Probabilistic Algorithms for Verification of Polynomial Identities](https://doi.org/10.1145/322217.322225),” *Journal of the ACM*, 27(4), pp. 701–717, 1980. DOI: 10.1145/322217.322225.

[2] Zippel, R., “[Probabilistic Algorithms for Sparse Polynomials](https://doi.org/10.1007/3-540-09519-5_73),” in *Symbolic and Algebraic Computation*, EUROSAM ’79, Lecture Notes in Computer Science, vol. 72, pp. 216–226, Springer, 1979. DOI: 10.1007/3-540-09519-5_73.

[3] Motwani, Raghavan, *[Randomized Algorithms](https://www.cambridge.org/core/books/randomized-algorithms/6A3E5CD760B0DDBA3794A100EE2843E8)*, Chapter 7 (the algorithmic context of polynomial identity testing). — publisher’s book information

[4] Anup Rao, "[Lecture 15: Error reduction, Schwartz-Zippel, Polynomial identity testing](https://homes.cs.washington.edu/~anuprao/pubs/cse431sp24/lecture15.pdf)," CSE 431, 2024 — lecture notes on arithmetic-circuit PIT and randomized complexity.

[5] [SageMath: Quotients of Univariate Polynomial Rings](https://doc.sagemath.org/html/en/reference/polynomial_rings/sage/rings/polynomial/polynomial_quotient_ring.html) — polynomial rings and quotient constructions.

[6] Ruby Core Team, “[Ruby 4.0.5 Released](https://www.ruby-lang.org/en/news/2026/05/20/ruby-4-0-5-released/),” 20 May 2026. — Release information for the runtime used in the simulation.

## Suggested classroom questions

- Before presenting the lemma, ask whether checking just one point instead of comparing entire polynomials could really be sufficient, and whether this seems intuitively doubtful.
- First establish the univariate fact that there are at most $d$ roots, then ask students to predict what might happen in multiple variables. This helps make the lemma's formulation intuitive.
- Include an exercise asking what happens if $|S|$ is too small, with students constructing concrete counterexamples. This makes the meaning of the lemma's assumptions tangible.

---

## Session 3 exercise

Check the lecture concepts with calculations and concrete examples in the [Session 3 exercise](../exercises/session-03).
