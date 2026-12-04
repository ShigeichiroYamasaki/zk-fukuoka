# Session 9 exercise: Fiat–Shamir and ROM

[Session 9: The Fiat–Shamir transform and ROM](../learn/session-09) · [Exercises index](./)

Identify the Fiat–Shamir transcript and explain what ROM does not establish.

## Exercise 1: Recompute the challenge

For public statement $x$, first commitment $t$, and response $s$, write what the prover sends after the Fiat–Shamir transform and what the verifier does.

::: details Sample answer
Both parties encode the same context and $x,t$ and derive $c$ by the same rule. The prover typically sends $(t,s)$. The verifier recomputes $c$ and checks $x,t,c,s$.
:::

## Exercise 2: Find bias in conversion to a field

Reduce a uniform three-bit value $0$–$7$ modulo 7. What are the probabilities of $0$ and $1$? Give one unbiased conversion.

::: details Sample answer
Both $0$ and $7$ reduce to zero, giving probability $1/4$; one has probability $1/8$. Resample independently on $7$ and the accepted values $0$–$6$ each have probability $1/7$.
:::

## Exercise 3: Interpret a ROM guarantee

Evaluate the claim that a scheme proved secure in the ROM has the same guarantee with any concrete hash function.

::: details Sample answer
The ROM assumes query access to an ideal random function. A proof in that model does not automatically establish security under arbitrary concrete hash instantiations.
:::

