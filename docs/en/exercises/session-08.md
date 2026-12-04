# Session 8 exercise: polynomial commitments

[Session 8: Polynomial commitments and commitment theory](../learn/session-08) · [Exercises index](./)

Connect an evaluation opening to its quotient polynomial.

## Exercise 1: Compute the quotient polynomial

Evaluate $f(X)=X^2+2X+1$ at $x=3$ and find $q(X)=(f(X)-f(3))/(X-3)$.

::: details Sample answer
$f(3)=16$ and $f(X)-16=(X-3)(X+5)$, so $q(X)=X+5$.
:::

## Exercise 2: Examine a false opening

For the same $f$ over a field of characteristic 17, suppose someone claims $f(3)=15$. Find the remainder when $f(X)-15$ is divided by $X-3$ and explain what KZG is checking.

::: details Sample answer
The remainder is $f(3)-15=1$. KZG checks the relation $f(X)-y=(X-x)q(X)$ for the committed $f$, using a commitment to the quotient and a pairing equation.
:::

## Exercise 3: Separate Merkle authentication from FRI

Suppose a prover commits to evaluations of a high-degree polynomial and returns a valid Merkle path. Does the path establish low degree? Explain FRI’s role.

::: details Sample answer
The Merkle path authenticates the value and position in the committed table. FRI tests whether that table is close to the evaluations of a polynomial satisfying the degree bound.
:::

