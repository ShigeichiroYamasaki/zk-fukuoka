# Session 10 exercise: PCP and IOP

[Session 10: The PCP theorem and IOP framework](../learn/session-10) · [Exercises index](./)

Compare verifier access in PCP, IP, and IOP, then map the proof-system components.

## Exercise 1: Classify verifier access

Match each description to PCP, IP, or IOP: read a few positions in one fixed proof; receive an ordinary message each round; query parts of oracles fixed in successive rounds.

::: details Sample answer
The order is PCP, IP, IOP. PCP and IOP use partial access, and IOP can supply oracles across rounds.
:::

## Exercise 2: Interpret an approximation gap

In a gap problem, a YES instance has a solution satisfying every constraint, while a NO instance admits at most a $7/8$ fraction. Why would an algorithm with a $0.9$ approximation guarantee distinguish them?

::: details Sample answer
In YES it returns a solution satisfying at least $0.9$. In NO no solution exceeds $7/8=0.875$. Evaluate the returned solution’s satisfaction fraction to distinguish them.
:::

## Exercise 3: Match components to roles

Match arithmetization, FRI, polynomial commitments, and Fiat–Shamir to translating into constraints, testing low-degree proximity, binding values with verifiable openings, and removing interaction.

::: details Sample answer
Those roles match in the given order. A concrete construction must also align the ordering of openings and challenges and the security conditions of its components.
:::

