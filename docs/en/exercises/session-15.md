# Session 15 exercise: recursion, folding, and applications

[Session 15: Directions for further development](../learn/session-15) · [Exercises index](./)

Distinguish recursive proofs, folding, and GKR/sumcheck, then read the Ethereum application snapshot.

## Exercise 1: Separate recursion, folding, and compression

For a sequential computation, explain the roles of recursive verification of an earlier proof, folding an accumulated instance, and final compression.

::: details Sample answer
Recursion includes prior proof verification in the next proved computation. Folding combines a new instance with the accumulated relation. Compression produces a succinct proof suitable for presentation.
:::

## Exercise 2: Work through the first sumcheck round

Find the sum of $g(x,y)=x+y$ over Boolean inputs and $h(X)=\sum_{y\in\{0,1\}}g(X,y)$. Give the first check and the value that must ultimately be verified.

::: details Sample answer
The sum is $4$ and $h(X)=2X+1$. Check the degree bound and $h(0)+h(1)=4$ first. Ultimately verify $g(r_1,r_2)$ by independent evaluation or another appropriate mechanism.
:::

## Exercise 3: Verify the Ethereum proposal’s status

Check [EIP-8025](https://eips.ethereum.org/EIPS/eip-8025) for its status and its specification of re-execution. Can the EIP status alone establish inclusion in a particular upgrade?

::: details Sample answer
Record the status and the date checked. In the specification discussed in the lesson, execution proofs supplement checks and nodes continue re-execution. Consult core developer records separately for fork inclusion.
:::

## Exercise 4: Evaluate post-quantum security end to end

Suppose a hash-and-FRI inner proof is compressed with Groth16 and the final verifier checks only the outer proof. Why does assessing the inner proof alone fall short?

::: details Sample answer
Acceptance also depends on the outer Groth16 proof, which retains pairing-based assumptions. Evaluate the inner hash and Fiat–Shamir construction and plan the migration of the outer proof system and final verifier.
:::
