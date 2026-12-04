# Session 11 exercise: Groth16 and QAP

[Session 11: Groth16](../learn/session-11) · [Exercises index](./)

Relate the QAP relation, Groth16 verification, and the setup trapdoor.

## Exercise 1: Read QAP residuals

At QAP points $1,2,3$, suppose $a(X)b(X)-c(X)$ evaluates to $0,1,0$. Is it divisible by $(X-1)(X-2)(X-3)$?

::: details Sample answer
No. The row at $2$ has a nonzero residual, so $X-2$ is not a factor.
:::

## Exercise 2: Identify the verification terms

In the Groth16 verification equation, where do the group elements associated with $A,B,C$, $\mathrm{IC}$, and $\alpha,\beta,\gamma,\delta$ come from? What does bilinearity enable?

::: details Sample answer
$A,B,C$ come from the proof; $\mathrm{IC}$ is computed from public inputs and the verification key. The remaining elements encode setup values. Bilinearity lets the verifier check relations involving products of exponents via an equation in the target group.
:::

## Exercise 3: Distinguish setup secrets from public keys

Distinguish the published verification key from the secret scalars used during setup. Which property can their disclosure endanger?

::: details Sample answer
The group elements in the verification key are public. Disclosure of the underlying secret scalars can enable proofs of false statements, endangering soundness. Secure distributed generation relies on at least one honest contributor discarding their secret contribution.
:::
