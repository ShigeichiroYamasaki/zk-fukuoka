# Session 7 exercise: elliptic curves, pairings, and assumptions

[Session 7: Elliptic curves and pairings](../learn/session-07) · [Exercises index](./)

Check bilinearity and distinguish computational assumptions.

## Exercise 1: Use bilinearity

For $P=g^3,Q=h^4$, express $e(P,Q)$ as a power of $e(g,h)$. If the group order is 13, give the exponent in $0$–$12$.

::: details Sample answer
Bilinearity yields $e(P,Q)=e(g,h)^{12}$, whose exponent remains $12$ modulo 13.
:::

## Exercise 2: Classify elliptic curve points

On $y^2=x^3+2x+2$ over $\mathbb F_{17}$, determine which of $(5,1)$ and $(5,2)$ belongs to the curve and give its inverse.

::: details Sample answer
The right side is $137\equiv1$. The left sides are $1$ and $4$. Only $(5,1)$ is on the curve, and its inverse is $(5,16)$.
:::

## Exercise 3: Distinguish assumptions

Compare the inputs and goals of the discrete logarithm problem and the $q$-SDH problem.

::: details Sample answer
Discrete logarithm asks for $x$ given $g,g^x$. In $q$-SDH, powers of a secret exponent are encoded as group elements; the goal is to produce a chosen $c$ and a corresponding element of the form $g^{1/(x+c)}$, with $c\ne-x$.
:::

