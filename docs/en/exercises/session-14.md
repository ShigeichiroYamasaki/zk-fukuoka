# Session 14 exercise: comparing protocols

[Session 14: An integrated view across Acts I–III](../learn/session-14) · [Exercises index](./)

Compare completeness, soundness, zero knowledge, and practical design choices across protocols.

## Exercise 1: Fix comparison conditions

Give two scheme-specific fields and two common conditions for a comparison of Groth16, KZG-based PLONK, and FRI-based STARKs.

::: details Sample answer
Record setup type and security assumptions by scheme. Fix the computation and target security across the comparison. Also align hardware and implementation conditions when comparing prover times.
:::

## Exercise 2: Distinguish security properties

Match these failures to completeness, soundness, and zero knowledge: a correct proof is rejected; a false statement is accepted; a proof of a true statement reveals secret information.

::: details Sample answer
They concern completeness, soundness, and zero knowledge, respectively. Assess the first two under the specified execution conditions and probability bounds.
:::

## Exercise 3: Re-evaluate after changing a requirement

Name a candidate when secret setup is forbidden and identify the remaining questions. Then say what to measure if setup is allowed and communication becomes the top priority.

::: details Sample answer
A representative hash-and-FRI STARK is a candidate. Check proof size, verification time, and privacy mechanisms if required. If setup is allowed, include Groth16 and KZG-based PLONK and compare bytes for the proof and transmitted auxiliary data under the same conditions.
:::

