# Session 6 exercise: FRI folding and soundness amplification

[Session 6: Low-degree testing and soundness amplification](../learn/session-06) · [Exercises index](./)

Check a degree-reducing fold and repeated soundness error.

## Exercise 1: Even–odd decomposition and degree

Write $f(X)=2+3X+X^2+2X^3$ as $f_e(X^2)+Xf_o(X^2)$. Over $\mathbb F_{11}$, find $f'=f_e+\alpha f_o$ for $\alpha=2$ and give its degree.

::: details Sample answer
$f_e(Y)=2+Y$, $f_o(Y)=3+2Y$, and $f'(Y)=8+5Y$. The degree drops from three to one.
:::

## Exercise 2: Check a fold from two evaluations

Compute $f(1),f(-1)$ from Exercise 1. Recover $f_e(1),f_o(1)$ using half the sum and half the difference, then check $f'(1)$.

::: details Sample answer
$f(1)=8$ and $f(-1)=9$ modulo 11. Since $2^{-1}=6$, we get $f_e(1)=3$ and $f_o(1)=5$. Then $3+2\cdot5=2$ modulo 11, agreeing with $f'(1)$.
:::

## Exercise 3: Conditions for repetition

Three independently randomized checks each accept a false statement with probability at most $1/4$. Bound the chance that all accept. Compare with running the exact same check three times using the same randomness.

::: details Sample answer
With independence, the bound is $1/64$. Reusing the exact same check repeats the same event, so the bound in general remains $1/4$.
:::

