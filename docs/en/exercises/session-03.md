---
outline: [2, 3]
---

# Session 3 exercises: finite fields, polynomials, and probabilistic checking

Updated: December 4, 2026

[Session 3 lesson](../learn/session-03) · [Exercises index](./)

These exercises use hand calculations to review finite-field arithmetic, polynomial interpolation, Reed–Solomon codes, FRI folding, and the Schwartz–Zippel lemma. Try each problem first, then compare your reasoning with the sample solution.

## Exercise 1: The Schwartz–Zippel lemma and choosing test points

### Problem

Compute $2/5$ in $\mathbb F_7$. Then let $h(X)=X(X-1)$. When a test point $r$ is chosen uniformly from a set $S$, find the probability that $h(r)=0$ and compare it with the Schwartz–Zippel bound.

1. $S=\mathbb F_7=\{0,1,2,3,4,5,6\}$
2. $S=\{0,1,2,3\}$

### Sample solution

Since $5\cdot3=15\equiv1\pmod7$, $5^{-1}=3$ and $2/5=2\cdot3=6$.

The roots of $h$ are 0 and 1, and its degree is 2. In case 1, two of the seven candidate points are roots, so the probability is $2/7$. This equals the bound $\deg(h)/|S|=2/7$. In case 2, two of the four candidates are roots, so the probability is $1/2$, equal to the bound $2/4=1/2$. A smaller test set can produce a larger upper bound.

## Exercise 2: Polynomial arithmetic over a finite field

### Problem

Calculate the following in $\mathbb F_7[X]$, reducing every coefficient modulo 7.

1. Expand $(X+3)(X+5)$.
2. Evaluate the resulting polynomial at $X=2$.
3. Substitute $X=2$ into the unexpanded product and check that the result agrees.

### Sample solution

Expansion gives $X^2+8X+15$. Reducing its coefficients modulo 7 gives

$$
(X+3)(X+5)=X^2+X+1\quad\text{in }\mathbb F_7[X].
$$

At $X=2$, the result is $2^2+2+1=7\equiv0\pmod7$. Substituting into the original product gives $(2+3)(2+5)=5\cdot7\equiv5\cdot0=0\pmod7$, as expected. The coefficients and values are computed in the finite field, while powers of the indeterminate $X$ follow the rules of the polynomial ring $\mathbb F_7[X]$.

## Exercise 3: Lagrange interpolation and Reed–Solomon codes

### Problem

Let $f(X)\in\mathbb F_7[X]$ have degree at most 2 and pass through $(0,1),(1,2),(2,5)$.

1. Recover $f(X)$ from the three points.
2. Find its codeword $(f(0),f(1),f(2),f(3),f(4))$ on the evaluation set $D=\{0,1,2,3,4\}$.
3. Suppose the received sequence is $(1,2,4,3,3)$. Explain why one error can be corrected and recover the incorrect value.

### Sample solution

The unique polynomial of degree at most 2 through the three points is $f(X)=X^2+1$. Its evaluation sequence on $D$ is

$$
(f(0),f(1),f(2),f(3),f(4))=(1,2,5,3,3).
$$

This is a length-5, dimension-3 Reed–Solomon code. The difference of two distinct polynomials of degree at most 2 is a nonzero polynomial of degree at most 2, so it has at most two roots. Thus distinct codewords differ in at least three positions, and the minimum distance is 3. A code with minimum distance 3 uniquely corrects one error at an unknown position. The third received value is the only discrepancy; evaluating the recovered polynomial gives $f(2)=5$, so the corrected sequence is $(1,2,5,3,3)$.

## Exercise 4: Calculate an FRI fold

### Problem

Over $\mathbb F_{17}$, let

$$
f(X)=3+2X+5X^2+X^3.
$$

Separate the even and odd parts, and use challenge $\alpha=3$ to:

1. Find $f_{\mathrm{even}}(Y)$ and $f_{\mathrm{odd}}(Y)$.
2. Compute the folded polynomial $f'(Y)=f_{\mathrm{even}}(Y)+\alpha f_{\mathrm{odd}}(Y)$ and compare its degree with the original.
3. Use $x=2$ and $-x=15$ to calculate $f'(x^2)$ from the two evaluation-table values. Check that it agrees with direct evaluation of the folded polynomial.

### Sample solution

We can write

$$
f(X)=(3+5X^2)+X(2+X^2),
$$

so $f_{\mathrm{even}}(Y)=3+5Y$ and $f_{\mathrm{odd}}(Y)=2+Y$. Therefore,

$$
f'(Y)=(3+5Y)+3(2+Y)=9+8Y\quad\text{in }\mathbb F_{17}[Y].
$$

The original polynomial has degree 3, while the folded polynomial has degree 1. The evaluation values are $f(2)=1$ and $f(15)=11$. Hence

$$
f'(4)=\frac{1+11}{2}+3\frac{1-11}{2\cdot2}=6+3\cdot6=24\equiv7\pmod{17}.
$$

Here division uses inverses in $\mathbb F_{17}$: $2^{-1}=9$ and $4^{-1}=13$. Direct evaluation also gives $f'(4)=9+8\cdot4=41\equiv7\pmod{17}$. The two table values combine to the same next evaluation as the polynomial formula.

## Review

| Topic | What the exercise checks |
| --- | --- |
| Schwartz–Zippel lemma | The size of the test set affects the error bound |
| Finite fields and polynomial rings | Distinguish coefficient arithmetic from polynomial evaluation |
| Lagrange interpolation and RS codes | Recover a polynomial from values and correct an error using minimum distance |
| FRI folding | Combine values at $x$ and $-x$ to produce a lower-degree polynomial |

