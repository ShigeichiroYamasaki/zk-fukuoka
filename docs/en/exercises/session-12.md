# Session 12 exercise: PLONK gates and copy constraints

[Session 12: PLONK](../learn/session-12) · [Exercises index](./)

Check how PLONK selectors enforce gates and why copy constraints are separate.

## Exercise 1: Select an operation

Give selector tuples for multiplication and addition in $q_La+q_Rb+q_Oc+q_Mab+q_C=0$. Find $c$ in each case for $a=3,b=4$.

::: details Sample answer
In $(q_L,q_R,q_O,q_M,q_C)$ order, multiplication uses $(0,0,-1,1,0)$ and gives $c=12$; addition uses $(1,1,-1,0,0)$ and gives $c=7$, interpreted as field elements.
:::

## Exercise 2: Distinguish gate constraints from wiring

Row one satisfies $3\cdot4=12$ and row two satisfies $10+1=11$. If row two’s left input should be row one’s output, which constraint fails?

::: details Sample answer
Both local gate constraints pass, but the copy constraint linking row one’s output and row two’s left input fails in a field where $12\ne10$.
:::

## Exercise 3: Explain why values alone are insufficient

Suppose two source cells contain $(3,5)$ and their designated destinations contain $(5,3)$ in order. Does comparing the multisets of values detect the wiring error?

::: details Sample answer
No, both multisets are equal. The permutation argument combines values with cell-position information to check the designated correspondence.
:::

